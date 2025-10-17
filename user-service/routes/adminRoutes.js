import express from "express";
import {
  getAllBookings,
  getAllShows,
  getDashboardData,
} from "../controllers/adminController";

const router = express.Router();

// Auth Routes
router.get("/all-bookings", getAllBookings);
router.get("/all-shows", getAllShows);
router.get("/dashboard", getDashboardData);

module.exports = router;
