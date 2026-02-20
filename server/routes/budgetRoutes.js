import express from "express";
import Budget from "../models/Budget.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const budget = await Budget.create({
    ...req.body,
    user: req.user,
  });

  res.json(budget);
});

router.get("/", protect, async (req, res) => {
  const budgets = await Budget.find({ user: req.user });
  res.json(budgets);
});

export default router;   // 🔥 THIS LINE IS IMPORTANT