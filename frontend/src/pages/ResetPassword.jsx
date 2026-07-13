import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../services/api";
import "../css/Login.css";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      alert("Password updated successfully. Please log in.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      const message =
        err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : "This reset link is invalid or has expired.";
      alert(message);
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
          <h1>Reset Password</h1>

          <p className="login-subtitle">
            Choose a new password for your account.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="password">New Password</label>
              <div className="password-field">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>

          <div className="register-link">
            <Link to="/login">Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;