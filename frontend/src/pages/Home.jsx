import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-root">
      {/* Glass Navbar */}
      <header className="glass-nav">
        <div className="brand">
          🏠 <span>EstateHub</span>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="nav-btn ghost">Login</Link>
          <Link to="/register" className="nav-btn solid">Register</Link>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-zone">
        <h1>
          One Platform. <br />
          <span>All Your Property Needs.</span>
        </h1>

        <p>
          Buy, sell and chat in real time — no brokers, no delays.
        </p>

        <div className="role-cards">
          <Link to="/register" className="role-card buyer">
            <h3>🏡 Buyer</h3>
            <p>Find verified properties & chat instantly</p>
            <span>Explore Homes →</span>
          </Link>

          <Link to="/register" className="role-card seller">
            <h3>🏗️ Seller</h3>
            <p>List properties & talk directly to buyers</p>
            <span>Post Property →</span>
          </Link>
        </div>
      </section>

      {/* Trust strip */}
      <section className="trust-strip">
        <div>🔐 Secure Auth</div>
        <div>💬 Live Chat</div>
        <div>🏘️ Verified Listings</div>
        <div>⚡ Fast & Simple</div>
      </section>

      <footer className="footer">
        © 2026 EstateHub • Built for Smart Real Estate
      </footer>
    </div>
  );
}
