import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Chat.css";

const Chat = () => {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // IMAGE
  const fileInputRef = useRef(null);

  // VOICE
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  /* ---------------- AUTO REPLY LOGIC ---------------- */
  const getAutoReply = (userText) => {
    const text = userText.toLowerCase();

    if (text.includes("hi") || text.includes("hello")) {
      return "Hello! How can I help you today? 😊";
    }

    if (text.includes("price") || text.includes("cost")) {
      return "The price depends on the property. Please tell me which property you are interested in.";
    }

    if (text.includes("location") || text.includes("address")) {
      return "The property is located in a prime area with good transport and facilities.";
    }

    if (text.includes("visit") || text.includes("schedule")) {
      return "Sure! Please share your preferred date and time to schedule a visit.";
    }

    if (text.includes("loan") || text.includes("emi")) {
      return "Bank loan and EMI options are available for this property.";
    }

    return "Thanks for your message! Our team will contact you soon 😊";
  };

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage = {
      type: "text",
      content: message,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    const userText = message;
    setMessage("");

    // AUTO REPLY (BOT BASED ON TEXT)
    setTimeout(() => {
      const botReply = {
        type: "text",
        content: getAutoReply(userText),
        sender: "bot",
      };

      setMessages((prev) => [...prev, botReply]);
    }, 800);
  };

  /* ---------------- IMAGE UPLOAD ---------------- */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setMessages((prev) => [
      ...prev,
      { type: "image", content: imageURL, sender: "user" },
    ]);

    // Auto reply for image
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "text",
          content: "Image received. Our team will review it.",
          sender: "bot",
        },
      ]);
    }, 800);

    e.target.value = "";
  };

  /* ---------------- VOICE RECORD ---------------- */
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });
        const audioURL = URL.createObjectURL(audioBlob);

        setMessages((prev) => [
          ...prev,
          { type: "audio", content: audioURL, sender: "user" },
        ]);

        // Auto reply for voice
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              type: "text",
              content: "Voice message received. We will respond shortly.",
              sender: "bot",
            },
          ]);
        }, 800);
      };

      mediaRecorderRef.current.start();
    } catch (err) {
      alert("Microphone permission denied");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  };

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    const chatBox = document.querySelector(".chat-messages");
    if (chatBox) {
      chatBox.scrollTop = chatBox.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chat-page">
      {/* HEADER */}
      <div className="chat-header">
        <button
          className="back-btn"
          onClick={() => navigate("/buyer-dashboard")}
        >
          ← Back
        </button>
        <h3>Chat</h3>
      </div>

      {/* MESSAGES */}
      <div className="chat-messages">
        {messages.map((msg, index) => {
          if (msg.type === "text") {
            return (
              <div key={index} className={`chat-bubble ${msg.sender}`}>
                {msg.content}
              </div>
            );
          }

          if (msg.type === "image") {
            return (
              <div key={index} className={`chat-bubble ${msg.sender}`}>
                <img src={msg.content} alt="uploaded" className="chat-image" />
              </div>
            );
          }

          if (msg.type === "audio") {
            return (
              <div key={index} className={`chat-bubble ${msg.sender}`}>
                <audio controls src={msg.content}></audio>
              </div>
            );
          }

          return null;
        })}
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <input
          type="file"
          ref={fileInputRef}
          hidden
          accept="image/*"
          onChange={handleImageUpload}
        />

        <button
          className="icon-btn"
          onClick={() => fileInputRef.current.click()}
        >
          📎
        </button>

        <button
          className="record-btn"
          onMouseDown={startRecording}
          onMouseUp={stopRecording}
        >
          🎙 Hold
        </button>

        <button className="send-btn" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
