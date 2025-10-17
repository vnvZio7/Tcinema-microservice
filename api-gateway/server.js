import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
require("dotenv").config();
import cors from "cors";
import { adminOnly, protect } from "./middlewares/authMiddleware";
const app = express();

// Hoặc chỉ cho phép domain frontend, ví dụ:
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(
  "/api/snacks",
  createProxyMiddleware({
    target: "http://snack-service:8085",
    changeOrigin: true,
  })
);

app.use(
  "/api/cinemas",
  createProxyMiddleware({
    target: "http://cinema-service:8081",
    changeOrigin: true,
  })
);

app.use(
  "/api/rooms",
  createProxyMiddleware({
    target: "http://cinema-service:8081",
    changeOrigin: true,
  })
);
app.use(
  "/api/payment",
  createProxyMiddleware({
    target: "http://payment-service:8086",
    changeOrigin: true,
  })
);
app.use(
  "/api/email",
  createProxyMiddleware({
    target: "http://email-service:8088",
    changeOrigin: true,
  })
);
app.use(
  "/api/provinces",
  createProxyMiddleware({
    target: "http://cinema-service:8081",
    changeOrigin: true,
  })
);

app.use(
  "/api/types",
  createProxyMiddleware({
    target: "http://cinema-service:8081",
    changeOrigin: true,
  })
);
app.use(
  "/api/movies",
  createProxyMiddleware({
    target: "http://movie-service:8082",
    changeOrigin: true,
  })
);

app.use(
  "/api/movies-admin",
  protect,
  adminOnly,
  createProxyMiddleware({
    target: "http://movie-service:8082",
    changeOrigin: true,
    pathRewrite: { "^/api/movies-admin": "/api/movies" },
  })
);
app.use(
  "/api/bookings",
  createProxyMiddleware({
    target: "http://booking-service:8083",
    changeOrigin: true,
  })
);

app.use(
  "/api/bookings-users",
  protect,
  createProxyMiddleware({
    target: "http://booking-service:8083",
    changeOrigin: true,
    pathRewrite: { "^/api/bookings-users": "/api/bookings" },
  })
);

app.use(
  "/api/bookings-admin",
  protect,
  adminOnly,
  createProxyMiddleware({
    target: "http://booking-service:8083",
    changeOrigin: true,
    pathRewrite: { "^/api/bookings-admin": "/api/bookings" },
  })
);

app.use(
  "/api/showtimes",
  createProxyMiddleware({
    target: "http://booking-service:8083",
    changeOrigin: true,
    pathRewrite: { "^/api/showtimes": "/api/showtimes" },
  })
);

app.use(
  "/api/showtimes-admin",
  protect,
  adminOnly,
  createProxyMiddleware({
    target: "http://booking-service:8083",
    changeOrigin: true,
    pathRewrite: { "^/api/showtimes-admin": "/api/showtimes" },
  })
);

app.use(
  "/api/users",
  createProxyMiddleware({
    target: "http://user-service:8084",
    changeOrigin: true,
  })
);
app.use(
  "/api/auth",
  createProxyMiddleware({
    target: "http://user-service:8084",
    changeOrigin: true,
  })
);
app.use(
  "/api/admin",
  protect,
  adminOnly,
  createProxyMiddleware({
    target: "http://user-service:8084",
    changeOrigin: true,
  })
);
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
});
