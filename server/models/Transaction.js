import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    type: { type: String, enum: ["income", "expense"] },
    amount: Number,
    category: String,
    categoryIcon: String,
    description: String,
    date: { type: Date, default: Date.now },
    isRecurring: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);