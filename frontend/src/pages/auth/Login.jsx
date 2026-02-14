import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      /*
        BACKEND CAN RETURN EITHER:
        1) { token, user: { role } }
        2) { token, role }
      */

      const token = res.data.token;
      const role = res.data.user?.role || res.data.role;

      if (!token || !role) {
        alert("Invalid login response from server");
        return;
      }

      // ✅ STORE TOKEN & ROLE
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      // ✅ NAVIGATION BASED ON ROLE
      if (role === "Buyer") {
        navigate("/buyer", { replace: true });
      } else if (role === "Seller") {
        navigate("/seller", { replace: true });
      } else {
        alert("Invalid role");
      }

    } catch (err) {
      console.error("Login error:", err);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" style={{ position: "relative" }}>
      
      {/* 🔙 Back to Home */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          padding: "8px 14px",
          backgroundColor: "#6c757d",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        ⬅ Back to Home
      </button>

      <div className="login-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="register-text">
          New user? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
