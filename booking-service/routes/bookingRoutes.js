import express from "express";
// import { adminOnly, protect } from "../middlewares/authMiddleware";
import {
  createBooking,
  deleteBooking,
  getBookingById,
  getBookings,
  updateBooking,
  getSeats,
  getAllBookings,
  getBookingsByShowtimeIds,
} from "../controllers/bookingController";

const router = express.Router();

// Booking Management Routes
router.get("/", getBookings);
router.get("/all-bookings", getAllBookings);
router.get("/:id", getBookingById);
router.get("/seats/:showtime_id", getSeats);

router.post("/by-ids", getBookingsByShowtimeIds);
router.post("/", createBooking);
router.put("/:id", updateBooking);
// router.delete("/:id", protect, adminOnly, deleteBooking);

module.exports = router;
