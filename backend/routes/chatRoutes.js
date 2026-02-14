import express from "express";
import ChatMessage from "../models/ChatMessage.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// GET CHAT
router.get("/:chatId", async (req, res) => {
  const messages = await ChatMessage.find({
    chatId: req.params.chatId
  });
  res.json(messages);
});

// SEND TEXT
router.post("/send", async (req, res) => {
  const msg = await ChatMessage.create(req.body);
  res.json([msg]);
});

// SEND IMAGE / AUDIO
router.post(
  "/upload",
  upload.single("file"),
  async (req, res) => {
    const msg = await ChatMessage.create({
      chatId: req.body.chatId,
      sender: req.body.sender,
      type: req.file.mimetype.startsWith("audio")
        ? "audio"
        : "image",
      content: req.file.path
    });
    res.json(msg);
  }
);

export default router;
