import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
} from "../controllers/authController";
const jwt = require("jsonwebtoken");

import { protect } from "../middlewares/authMiddleware";
const passport = require("passport");

const router = express.Router();

// Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
// router.put("/profile", protect, updateUserProfile);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account", // 👈 ép hiện màn hình chọn tài khoản
    session: false,
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:3000/",
  }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign(
      {
        id: user.id,
        name: user.fullname,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    // if (!redirect.startsWith(process.env.FRONTEND_URL)) {
    //   redirect = process.env.FRONTEND_URL;
    // }
    const redirectUrl = `${process.env.CLIENT_URL}/auth/google?token=${token}&user=${user}`;
    res.redirect(redirectUrl);
  }
);

module.exports = router;
