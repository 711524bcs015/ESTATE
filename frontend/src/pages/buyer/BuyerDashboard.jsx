import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BuyerDashboard() {
  const [properties, setProperties] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/property")
      .then((res) => setProperties(res.data))
      .catch((err) =>
        console.error("Error fetching properties:", err)
      );
  }, []);

  const getImageSrc = (image) => {
    if (!image) {
      return "https://via.placeholder.com/300x200?text=No+Image";
    }

    // ✅ BASE64 IMAGE
    if (image.startsWith("data:image")) {
      return image;
    }

    // ✅ GOOGLE / UNSPLASH URL
    if (image.startsWith("http")) {
      return image;
    }

    // ✅ UPLOADED IMAGE
    return `http://localhost:5000${image}`;
  };

  return (
    <>
      <div className="navbar">
        <h2>🏘️ Discover Your Dream Home</h2>
        <button onClick={() => nav("/")}>Logout</button>
      </div>

      <div className="card-container">
        {properties.map((p) => (
          <div className="card" key={p._id}>
            <img
              src={getImageSrc(p.image)}
              alt={p.title}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/300x200?text=No+Image";
              }}
            />

            <h3>{p.title}</h3>
            <p>₹{p.price}</p>
            <p>{p.location}</p>

            <button onClick={() => nav(`/chat/${p._id}`)}>
              Chat
            </button>
            <button onClick={() => nav(`/payment/${p._id}`)}>
              Buy
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default BuyerDashboard;
