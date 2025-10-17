import express from "express";
import sendEmail from "../controllers/emailController";

const router = express.Router();

router.post("/", sendEmail);

module.exports = router;
