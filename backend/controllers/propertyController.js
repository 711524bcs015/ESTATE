import Property from "../models/Property.js";

/* ➕ ADD PROPERTY */
export const addProperty = async (req, res) => {
  try {
    const {
      title,
      price,
      location,
      latitude,
      longitude,
      imageUrl,
    } = req.body;

    let image = "";

    // ✅ CASE 1: FILE UPLOAD
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    // ✅ CASE 2: IMAGE URL
    else if (imageUrl && imageUrl.trim() !== "") {
      image = imageUrl.trim();
    }

    // ❌ NO IMAGE PROVIDED
    else {
      return res.status(400).json({
        message: "Image file or image URL is required",
      });
    }

    const property = new Property({
      title,
      price,
      location,
      image,
      latitude,
      longitude,
    });

    await property.save();

    res.status(201).json({
      message: "Property added successfully",
      property,
    });
  } catch (error) {
    console.error("Add Property Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* 📥 GET ALL PROPERTIES */
export const getProperties = async (req, res) => {
  try {
    const properties = await Property.find().sort({
      createdAt: -1,
    });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
