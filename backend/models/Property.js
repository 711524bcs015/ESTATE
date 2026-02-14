import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    image: {
      type: String,
    },

    latitude: Number,
    longitude: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
