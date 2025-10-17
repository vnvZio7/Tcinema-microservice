import express from "express";
// import { adminOnly, protect } from "../middlewares/authMiddleware";
import {
  createProvince,
  deleteProvince,
  getProvinceById,
  getProvinces,
  updateProvince,
} from "../controllers/provinceController";

const router = express.Router();

// Province Management Routes
router.get("/", getProvinces);
router.get("/:id", getProvinceById);

// router.post("/", protect, adminOnly, createProvince);
// router.put("/:id", protect, adminOnly, updateProvince);
// router.delete("/:id", protect, adminOnly, deleteProvince);

module.exports = router;
