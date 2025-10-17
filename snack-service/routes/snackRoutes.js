import express from "express";
import {
  createSnack,
  deleteSnack,
  getSnackById,
  getSnacks,
  updateSnack,
} from "../controllers/snackController";

const router = express.Router();

// Snack Management Routes
router.get("/", getSnacks);
router.get("/:id", getSnackById);

// router.post("/", protect, adminOnly, createSnack);
// router.put("/:id", protect, adminOnly, updateSnack);
// router.delete("/:id", protect, adminOnly, deleteSnack);

module.exports = router;
