import mongoose from "mongoose";

export default mongoose.model(
  "Payment",
  new mongoose.Schema({
    property: String,
    amount: Number,
    email: String
  }, { timestamps: true })
);
