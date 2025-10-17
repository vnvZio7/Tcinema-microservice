require("dotenv").config();
import express from "express";

import authRoutes from "./routes/authRoutes";
import adminRoutes from "./routes/adminRoutes";
import userRoutes from "./routes/userRoutes";
const passport = require("passport");
const session = require("express-session");

import sequelize from "./config/sequelize";
import { configLoginWithGoogle } from "./controllers/authController";

const app = express();

// Passport config

passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((user, done) => {
  done(null, user);
});

// Middleware
app.use(express.json());
// Middleware
app.use(session({ secret: "secret", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());
configLoginWithGoogle();
//Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);

// Connect Database

async function connectWithRetry(retries = 5, delay = 5000) {
  for (let i = 0; i < retries; i++) {
    try {
      await sequelize.authenticate();
      console.log("Kết nối DB thành công!");
      return sequelize;
    } catch (error) {
      console.log(
        `Kết nối DB thất bại, thử lại lần ${i + 1} sau ${delay / 1000}s...`
      );
      await new Promise((res) => setTimeout(res, delay));
    }
  }
  throw new Error("Không thể kết nối DB sau nhiều lần thử");
}
//Start Server
const PORT = process.env.PORT || 8084;
(async () => {
  try {
    await connectWithRetry();
    console.log("✅ Kết nối MySQL thành công.");

    app.listen(PORT, () => {
      console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Không thể kết nối MySQL:", err);
  }
})();

// app.listen(PORT, "0.0.0.0", () =>
//   console.log(`Server running on port: ${PORT} `)
// );
