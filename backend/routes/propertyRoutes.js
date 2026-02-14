import express from "express";
import multer from "multer";
import {
  addProperty,
  getProperties,
} from "../controllers/propertyController.js";

const router = express.Router();

/* 📸 MULTER CONFIG */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ✅ ROUTES */
router.post("/add", upload.single("image"), addProperty);
router.get("/", getProperties);

export default router;
