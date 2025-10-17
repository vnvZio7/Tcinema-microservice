import express from "express";
// import { adminOnly, protect } from "../middlewares/authMiddleware";
import {
  createCinema,
  deleteCinema,
  getCinemaById,
  getCinemas,
  updateCinema,
  getCinemasByIds,
} from "../controllers/cinemaController";

const router = express.Router();

// Cinema Management Routes
router.get("/", getCinemas);
router.post("/by-ids", getCinemasByIds);
router.get("/:id", getCinemaById);

// router.post("/", protect, adminOnly, createCinema);
// router.put("/:id", protect, adminOnly, updateCinema);
// router.delete("/:id", protect, adminOnly, deleteCinema);

module.exports = router;
