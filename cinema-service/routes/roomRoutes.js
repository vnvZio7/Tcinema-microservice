import express from "express";
import {
  createRoom,
  deleteRoom,
  getRoomById,
  getRooms,
  getSeatMapById,
  updateRoom,
  getRoomsByIds,
} from "../controllers/roomController";

const router = express.Router();

// Room Management Routes
router.get("/", getRooms);
// router.get("/:id", protect, getRoomById);
router.get("/:id", getRoomById);
router.get("/:id/seats", getSeatMapById);
router.post("/by-ids", getRoomsByIds);
// router.post("/", protect, adminOnly, createRoom);
// router.put("/:id", protect, adminOnly, updateRoom);
// router.delete("/:id", protect, adminOnly, deleteRoom);

module.exports = router;
