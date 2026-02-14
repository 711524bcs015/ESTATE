import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./SellerDashboard.css";

function SellerDashboard() {
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  /* 📍 AUTO LOCATION */
  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
      );
      const data = await res.json();
      const addr = data.address;

      setLocation(
        addr.suburb ||
          addr.village ||
          addr.town ||
          addr.city ||
          ""
      );
    });
  };

  /* ✍️ MANUAL LOCATION */
  const enableManualLocation = () => {
    setLocation("");
  };

  /* 🏠 POST PROPERTY */
  const postProperty = async () => {
    if (!title || !price || !location || (!image && !imageUrl)) {
      alert("Fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("location", location);

    // ✅ FIX: Normalize image URL (Unsplash / external)
    let finalImageUrl = imageUrl.trim();
    if (
      finalImageUrl &&
      finalImageUrl.includes("images.unsplash.com") &&
      !finalImageUrl.includes("?")
    ) {
      finalImageUrl += "?w=800&auto=format";
    }

    formData.append("imageUrl", finalImageUrl);

    // ✅ FILE UPLOAD (unchanged)
    if (image) {
      formData.append("image", image);
    }

    await axios.post(
      "http://localhost:5000/api/property/add",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Property posted ✅");

    setTitle("");
    setPrice("");
    setLocation("");
    setImage(null);
    setImageUrl("");
  };

  return (
    <div className="seller-bg">
      <div className="seller-card">
        <h2>🏠 Seller Control Panel</h2>

        <input
          placeholder="Property Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Price ₹"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* 📍 LOCATION */}
        <div className="location-row">
          <input
            placeholder="City / Village"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={getLocation}>📍 Use My Location</button>
          <button onClick={enableManualLocation}>
            ✍️ Type City / Area
          </button>
        </div>

        {/* 📸 IMAGE UPLOAD */}
        <label>Upload Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setImageUrl("");
          }}
        />

        <p style={{ textAlign: "center", margin: "10px 0" }}>OR</p>

        {/* 🌐 IMAGE URL */}
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => {
            setImageUrl(e.target.value);
            setImage(null);
          }}
        />

        <div className="btn-row">
          <button className="post-btn" onClick={postProperty}>
            Post Property
          </button>

          <button className="logout-btn" onClick={() => nav("/")}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default SellerDashboard;
