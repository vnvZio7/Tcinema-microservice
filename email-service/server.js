require("dotenv").config();
import express from "express";

import emailRoutes from "./routes/emailRoutes";

const app = express();

// Middleware
app.use(express.json());
//Routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/email", emailRoutes);
const PORT = process.env.PORT;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running on port: ${PORT} `)
);
