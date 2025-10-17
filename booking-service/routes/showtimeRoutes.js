import express from "express";
// import { adminOnly, protect } from "../middlewares/authMiddleware";
import {
  createShowtime,
  // deleteShowtime,
  getShowtimeById,
  getShowtimes,
  // updateShowtime,
  getShowtimeByIdAndDate,
  getGenres,
  getShowtimesByIds,
  getAllShowtimes,
} from "../controllers/showtimeController";

const router = express.Router();

// Showtime Management Routes
router.get("/", getShowtimes);
router.get("/genres", getGenres);
router.get("/all-showtimes", getAllShowtimes);
router.post("/by-ids", getShowtimesByIds);
router.get("/:movie_id", getShowtimeById);
router.get("/:movie_id/:date", getShowtimeByIdAndDate);

router.post("/", createShowtime);
// router.put("/:id", updateShowtime);
// // router.delete("/:id", protect, adminOnly, deleteShowtime);

module.exports = router;
