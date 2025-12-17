const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    student: { type: String, required: true },
    className: { type: String, required: true },
    amount: { type: Number, required: true },
    method: {
      type: String,
      enum: ["Cash", "UPI", "Card", "Online"],
      default: "Cash"
    },
    status: {
      type: String,
      enum: ["Paid", "Pending"],
      default: "Paid"
    },
    date: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);

