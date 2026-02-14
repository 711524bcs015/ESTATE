import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();

/* 🔹 FIX FOR ES MODULE __dirname */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* 🔹 MIDDLEWARES */
app.use(cors());
app.use(express.json());

// ✅ ✅ ✅ THIS IS THE MISSING FIX
app.use(express.urlencoded({ extended: true }));

/* 🔹 STATIC IMAGE FOLDER */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* 🔹 ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/property", propertyRoutes);
app.use("/api/chat", chatRoutes);

/* 🔹 DATABASE */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () =>
      console.log("🚀 Server running on port 5000")
    );
  })
  .catch((err) => console.log("❌ DB Error:", err));
