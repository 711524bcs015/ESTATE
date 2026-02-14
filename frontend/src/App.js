import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import BuyerDashboard from "./pages/buyer/BuyerDashboard";
import SellerDashboard from "./pages/seller/SellerDashboard";

import Chat from "./pages/chat/Chat";
import Payment from "./pages/payment/Payment";
import Home from "./pages/Home";

/* 🔐 ROLE BASED PROTECTED ROUTE */
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // "Buyer" | "Seller"

  // ❌ Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Role mismatch (CASE SAFE)
  if (role && userRole !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <Routes>
      {/* 🏠 HOME */}
      <Route path="/" element={<Home />} />

      {/* 🔐 AUTH */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 👤 BUYER DASHBOARD */}
      <Route
        path="/buyer"
        element={
          <ProtectedRoute role="Buyer">
            <BuyerDashboard />
          </ProtectedRoute>
        }
      />

      {/* 🧑‍💼 SELLER DASHBOARD */}
      <Route
        path="/seller"
        element={
          <ProtectedRoute role="Seller">
            <SellerDashboard />
          </ProtectedRoute>
        }
      />

      {/* 💬 CHAT */}
      <Route
        path="/chat/:propertyId"
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />

      {/* 💳 PAYMENT */}
      <Route
        path="/payment/:propertyId"
        element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        }
      />

      {/* ❌ FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
