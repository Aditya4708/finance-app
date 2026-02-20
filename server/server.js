import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";

dotenv.config();

const app = express();

/*
---------------------------------------------------
MIDDLEWARE
---------------------------------------------------
*/
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/*
---------------------------------------------------
DATABASE CONNECTION
---------------------------------------------------
*/
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  });

/*
---------------------------------------------------
ROUTES
---------------------------------------------------
*/
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);

/*
---------------------------------------------------
HEALTH CHECK ROUTE
---------------------------------------------------
*/
app.get("/", (req, res) => {
  res.send("Finance API Running Successfully 🚀");
});

/*
---------------------------------------------------
GLOBAL ERROR HANDLER
---------------------------------------------------
*/
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong",
    error: err.message,
  });
});

/*
---------------------------------------------------
START SERVER
---------------------------------------------------
*/
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});