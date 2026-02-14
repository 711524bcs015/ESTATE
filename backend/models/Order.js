import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  buyerId: mongoose.Schema.Types.ObjectId,
  propertyId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  status: { type: String, default: "paid" }
});

export default mongoose.model("Order", orderSchema);
