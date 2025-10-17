import express from "express";
import {
  createType,
  deleteType,
  getTypeById,
  getTypes,
  updateType,
} from "../controllers/typeController";

const router = express.Router();

// Type Management Routes
router.get("/", getTypes);
router.get("/:id", getTypeById);

// router.post("/", protect, adminOnly, createType);
// router.put("/:id", protect, adminOnly, updateType);
// router.delete("/:id", protect, adminOnly, deleteType);

module.exports = router;
