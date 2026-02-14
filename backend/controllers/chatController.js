import Chat from "../models/Chat.js";

export const sendMessage = async (req, res) => {
  const { chatId, sender, type, content } = req.body;

  // Buyer message save
  const buyerMsg = await Chat.create({
    chatId,
    sender,
    type,
    content
  });

  // AUTO REPLY (seller)
  let sellerReply = null;

  if (sender === "buyer" && type === "text") {
    sellerReply = await Chat.create({
      chatId,
      sender: "seller",
      type: "text",
      content: "Thank you for your message 👍 I will contact you shortly."
    });
  }

  res.json(
    sellerReply ? [buyerMsg, sellerReply] : [buyerMsg]
  );
};
