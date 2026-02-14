import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema(
  {
    chatId: String,
    sender: {
      type: String,
      enum: ["buyer", "seller"]
    },
    type: {
      type: String,
      enum: ["text", "image", "audio"]
    },
    content: String // text OR file path
  },
  { timestamps: true }
);

export default mongoose.model("ChatMessage", chatMessageSchema);
