const Booking = require("../models/booking.model");
const Showtime = require("../models/showtime.model");
const axios = require("axios");
const cron = require("node-cron");

// @desc    Get all Booking
// @route   Get /api/bookings/
// @access  Public
const getBookings = async (req, res) => {
  try {
    const user_id = req.headers["user-id"];
    const bookings = await Booking.find({ user_id });
    const showtimeIds = bookings.map((b) => b.showtime_id);
    const showtimes = await Showtime.findAll({
      where: { id: showtimeIds },
      raw: true,
    });
    const movieIds = showtimes.map((s) => s.movie_id); // movie_id là ObjectId trong Mongo
    // const movies = await Movie.find({ _id: { $in: movieIds } })
    //   .select("title runtime backdrop_path")
    //   .lean();
    const response = await axios.post(
      "http://api-gateway:8080/api/movies/by-ids",
      {
        ids: movieIds,
      }
    );
    const { movies } = response.data;
    const result = bookings.map((booking) => {
      const showtime = showtimes.find((s) => s.id === booking.showtime_id);
      const movie = movies.find(
        (m) => m._id.toString() === showtime.movie_id.toString()
      );

      return {
        ...booking.toObject(),
        showtime,
        movie: {
          _id: movie._id,
          title: movie.title,
          runtime: movie.runtime,
          backdrop_path: movie.backdrop_path,
        },
      };
    });

    res.json({ success: true, bookings: result });

    // res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ status: "success" });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getBookingsByShowtimeIds = async (req, res) => {
  try {
    const { ids } = req.body; // nhn mảng showtimeIds
    const bookings = await Booking.find({
      showtime_id: { $in: ids },
    }).lean();
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
// @desc    Get booking by ID
// @route   Get /api/bookings/:id
// @access  Public
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const checkSeats = (seats, selectedSeats) => {
  return !selectedSeats.some((item) => seats.includes(item));
};

// @desc    Create booking
// @route   POST /api/bookings/
// @access  Private
const createBooking = async (req, res) => {
  try {
    const user_id = req.headers["user-id"];
    const { showtime_id, selectedSeats, selectedSnacks, total_price } =
      req.body;
    const seats = await getSeatsBooked(showtime_id);
    console.log("seats", seats);
    console.log("selectedSeats", checkSeats(seats, selectedSeats));

    if (seats.length > 0 && !checkSeats(seats, selectedSeats)) {
      console.log("seatsfail", seats);
      res.json({
        success: false,
        message:
          "Ghế  đã có người khác nhanh tay hơn đặt. Vui lòng tải lại trang và đặt ghế khác",
      });
      return;
    }
    const booking = await Booking.create({
      user_id,
      showtime_id,
      total_price,
      booking_seats: selectedSeats,
      booking_snacks: selectedSnacks,
    });
    res.status(201).json({
      message: "Booking created successfully!",
      success: true,
      booking_id: booking._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getSeatsBooked = async (showtime_id) => {
  // Lấy tất cả booking theo showtimeId
  const bookings = await Booking.find({ showtime_id: showtime_id });

  // Gom tất cả ghế lại thành 1 list
  const bookedSeats = bookings.flatMap((b) => b.booking_seats.map((s) => s));
  return bookedSeats;
};

const getSeats = async (req, res) => {
  const { showtime_id } = req.params;
  const bookedSeats = await getSeatsBooked(showtime_id);
  res.json({ success: true, bookedSeats });
};
// @desc    Update booking by ID
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  try {
    const { status } = req.body;
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true } // trả về document mới và chạy validate
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking updated successfully!", updatedBooking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Delete booking by ID
// @route   DELETE /api/bookings/:id
// @access  Private
const deleteBooking = async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deleteOldUnsuccessfulBookings = async () => {
  try {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const result = await Booking.deleteMany({
      status: { $ne: "success" }, // status không phải 'success'
      createdAt: { $lt: tenMinutesAgo }, // tạo trước hơn 10 phút
    });
    console.log(
      `Deleted ${result.deletedCount} unsuccessful bookings older than 10 minutes.`
    );
  } catch (error) {
    console.error("Error deleting bookings:", error);
  }
};

// Chạy cron job mỗi phút
cron.schedule("* * * * *", () => {
  console.log("Running cron job to delete old unsuccessful bookings...");
  deleteOldUnsuccessfulBookings();
});

module.exports = {
  getBookings,
  getBookingById,
  updateBooking,
  createBooking,
  deleteBooking,
  getSeats,
  getAllBookings,
  getBookingsByShowtimeIds,
};
