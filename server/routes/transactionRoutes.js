import express from "express";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
---------------------------------------------------
CREATE TRANSACTION
POST /api/transactions
---------------------------------------------------
*/
router.post("/", protect, async (req, res) => {
  try {
    const { type, amount, category, description } = req.body;

    const transaction = await Transaction.create({
      user: req.user,
      type,
      amount,
      category,
      description,
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
---------------------------------------------------
GET ALL TRANSACTIONS (FOR LOGGED-IN USER)
GET /api/transactions
---------------------------------------------------
*/
router.get("/", protect, async (req, res) => {
  try {
    const transactions = await Transaction.find({
      user: req.user,
    }).sort({ date: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
---------------------------------------------------
DELETE TRANSACTION
DELETE /api/transactions/:id
---------------------------------------------------
*/
router.delete("/:id", protect, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      user: req.user,
    });

    if (!transaction)
      return res.status(404).json({ message: "Not found" });

    await transaction.deleteOne();

    res.json({ message: "Transaction deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
---------------------------------------------------
UPDATE TRANSACTION
PUT /api/transactions/:id
---------------------------------------------------
*/
router.put("/:id", protect, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true }
    );

    if (!transaction)
      return res.status(404).json({ message: "Not found" });

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;