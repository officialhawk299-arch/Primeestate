import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../css/Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/forgot-password", { email });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* ================= LEFT PHOTO PANEL ================= */}
      <div className="login-photo-panel">
        <div className="login-photo-caption">
          <h2>Find Your Sweet Home</h2>
          <p>Browse verified listings in just a few clicks.</p>
        </div>
      </div>

      {/* ================= RIGHT FORM PANEL ================= */}
      <div className="login-form-panel">
        <div className="login-card">
          {submitted ? (
            <>
              <h1>Check Your Email</h1>
              <p className="login-subtitle">
                If an account exists for <strong>{email}</strong>, we've
                generated a password reset link for it.
              </p>

              <div className="register-link">
                <Link to="/login">Back to Login</Link>
              </div>
            </>
          ) : (
            <>
              <h1>Forgot Password</h1>

              <p className="login-subtitle">
                Enter your email and we'll help you reset your password.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="login-btn"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>

              <div className="register-link">
                Remembered your password? <Link to="/login">Login</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;