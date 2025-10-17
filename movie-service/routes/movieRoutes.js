import express from "express";
// import { adminOnly, protect } from "../middlewares/authMiddleware";
import {
  getMovies,
  getNowPlayingMovies,
  getTrailers,
  getUpComingMovies,
  searchMovies,
  getMovieById,
  getMoviesByIds,
  getMovieReleaseById,
  createMovie,
} from "../controllers/movieController";

const router = express.Router();

// Movie Management Routes
router.get("/now-playing", getNowPlayingMovies);
router.get("/", getMovies);
router.get("/release/:movie_id", getMovieReleaseById);
router.get("/trailers", getTrailers);
router.get("/upcoming", getUpComingMovies);
router.get("/search", searchMovies);
router.post("/by-ids", getMoviesByIds);

router.get("/:movie_id", getMovieById);
router.post("/", createMovie);
// router.put("/:id", protect, adminOnly, updateMovie);
// router.delete("/:id", protect, adminOnly, deleteMovie);

module.exports = router;
