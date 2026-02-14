import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import "./Payment.css";

function Payment() {
  const navigate = useNavigate();
  const { propertyId } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    card: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (
      !form.name ||
      !form.email ||
      !form.card ||
      !form.expiry ||
      !form.cvv
    ) {
      alert("Please fill all payment details");
      return;
    }

    alert(`Payment successful for property ${propertyId}`);
    navigate("/buyer");
  };

  return (
    <div className="payment-page">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate("/buyer")}>
        ← Back to Buyer Dashboard
      </button>

      <div className="payment-container">
        <h2>Secure Payment</h2>
        <p className="subtitle">Complete your property booking</p>

        <div className="payment-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="card"
            placeholder="Card Number"
            value={form.card}
            onChange={handleChange}
          />

          <div className="row">
            <input
              type="text"
              name="expiry"
              placeholder="MM / YY"
              value={form.expiry}
              onChange={handleChange}
            />

            <input
              type="password"
              name="cvv"
              placeholder="CVV"
              value={form.cvv}
              onChange={handleChange}
            />
          </div>

          <button className="pay-btn" onClick={handlePayment}>
            🔒 Pay Securely
          </button>

          <p className="secure-text">
            🔐 100% Secure Payment • SSL Encrypted
          </p>
        </div>
      </div>
    </div>
  );
}

export default Payment;
