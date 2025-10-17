const User = require("../models/user.model");
const axios = require("axios");

// @desc    Get all Booking
// @route   Get /api/bookings/
// @access  Public
const getAllBookings = async (req, res) => {
  try {
    const {
      data: { bookings },
    } = await axios.get(
      `http://api-gateway:8080/api/bookings-admin/all-bookings`,
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );
    const showtimeIds = bookings.map((b) => b.showtime_id);
    const userIds = bookings.map((b) => b.user_id);

    const {
      data: { showtimes },
    } = await axios.post("http://api-gateway:8080/api/showtimes/by-ids", {
      ids: showtimeIds,
    });
    const movieIds = showtimes.map((s) => s.movie_id); // movie_id là ObjectId trong Mongo
    // const movies = await Movie.find({ _id: { $in: movieIds } })
    //   .select("_id title")
    //   .lean();

    const {
      data: { movies },
    } = await axios.post("http://api-gateway:8080/api/movies/by-ids", {
      ids: movieIds,
    });
    // Lấy danh sách user (Mysql)
    const users = await User.findAll({
      where: { id: userIds },
      attributes: ["id", "email"],
      raw: true, // để trả về plain object thay vì instance Sequelize
    });
    const result = bookings.map((booking) => {
      const showtime = showtimes.find((s) => s.id === booking.showtime_id);
      const movie = movies.find(
        (m) => m._id.toString() === showtime.movie_id.toString()
      );
      const user = users.find((u) => u.id === booking.user_id);

      return {
        _id: booking._id,
        email: user.email,
        movie_title: movie.title,
        show_date: showtime.start_time + " " + showtime.show_date,
        total_price: booking.total_price,
        payment_time: booking.payment_time,
      };
    });

    res.json({ success: true, allBookings: result });

    // res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getAllShows = async (req, res) => {
  try {
    // const showtimes = await Showtime.findAll();
    const {
      data: { showtimes },
    } = await axios.get("http://api-gateway:8080/api/showtimes/all-showtimes");
    const showtimeIds = showtimes.map((b) => b.id);
    const movieIds = showtimes.map((s) => s.movie_id);
    // const bookings = await Booking.find({
    //   showtime_id: { $in: showtimeIds },
    // }).lean();
    const {
      data: { bookings },
    } = await axios.post(
      "http://api-gateway:8080/api/bookings-admin/by-ids",
      {
        ids: showtimeIds,
      },
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );
    const roomIds = showtimes.map((b) => b.room_id);
    const {
      data: { rooms },
    } = await axios.post("http://api-gateway:8080/api/rooms/by-ids", {
      ids: roomIds,
    });
    const cinemaIds = rooms.map((e) => e.cinema_id);
    // const cinemas = await Cinema.findAll({
    //   where: { id: cinemaIds },
    //   //   attributes: ["name"],
    //   raw: true,
    // });
    const {
      data: { cinemas },
    } = await axios.post("http://api-gateway:8080/api/cinemas/by-ids", {
      ids: cinemaIds,
    });
    const address = rooms.map((e) => {
      return {
        id: e._id,
        name: cinemas.find((c) => (c.id = e.cinema_id)).name,
      };
    });
    // const showtimes = await Showtime.findAll({
    //   where: { id: showtimeIds },
    //   attributes: ["id", "show_date", "movie_id", "start_time"],
    //   raw: true,
    // });
    // const movieIds = showtimes.map((s) => s.movie_id); // movie_id là ObjectId trong Mongo
    // const movies = await Movie.find({ _id: { $in: movieIds } })
    //   .select("_id title")
    //   .lean();

    const {
      data: { movies },
    } = await axios.post("http://api-gateway:8080/api/movies/by-ids", {
      ids: movieIds,
    });
    // // Lấy danh sách user (Mysql)
    // const users = await User.findAll({
    //   where: { id: userIds },
    //   attributes: ["id", "email"],
    //   raw: true, // để trả về plain object thay vì instance Sequelize
    // });
    const result = showtimes.map((showtime) => {
      const bookingShowtime = bookings.filter(
        (s) => s.showtime_id === showtime.id
      );
      const total_price = bookingShowtime.reduce(
        (sum, b) => sum + b.total_price,
        0
      );
      const bookingSnacks = [];
      bookingShowtime.map((e) => {
        e.booking_snacks.map((s) => bookingSnacks.push(s.price));
      });
      const total_snacks = bookingSnacks.reduce((sum, b) => sum + b, 0);
      const movie = movies.find(
        (m) => m._id.toString() === showtime.movie_id.toString()
      );

      const cinema = address.find((a) => a.id === showtime.room_id);
      return {
        movie: movie.title,
        cinema: cinema.name,
        showtime: showtime.show_date + " " + showtime.start_time,
        booking: bookingShowtime.length,
        total_price: total_price - total_snacks,
        // _id: booking._id,
        // email: user.email,
        // movie_title: movie.title,
        // show_date: showtime.start_time + " " + showtime.show_date,
        // total_price: booking.total_price,
        // payment_time: booking.payment_time,
      };
    });

    res.json({ success: true, allShows: result });

    // res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getDashboardData = async (req, res) => {
  try {
    const {
      data: { bookings },
    } = await axios.get(
      `http://api-gateway:8080/api/bookings-admin/all-bookings`,
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );
    const {
      data: { showtimes },
    } = await axios.get("http://api-gateway:8080/api/showtimes/all-showtimes");
    const movieIds = showtimes.map((s) => s.movie_id);
    const {
      data: { movies },
    } = await axios.post("http://api-gateway:8080/api/movies/by-ids", {
      ids: movieIds,
    });

    const result = showtimes.map((showtime) => {
      const movie = movies.find(
        (m) => m._id.toString() === showtime.movie_id.toString()
      );
      return {
        ...showtime,
        movie,
      };
    });

    const totalUser = await User.count({
      where: {
        role: "USER",
      },
    });
    const dashboardData = {
      totalBookings: bookings.length,
      totalRevenue: bookings.reduce(
        (acc, booking) => acc + booking.total_price,
        0
      ),
      activeShows: result,
      totalUser,
    };
    res.json({ success: true, dashboardData });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getAllBookings, getAllShows, getDashboardData };
