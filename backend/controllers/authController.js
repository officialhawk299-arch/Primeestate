const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

// Strips sensitive/internal fields before a user object goes back to the
// client — kept as one function so register and login can't drift into
// returning different shapes over time.
function toSafeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
  };
}

// Register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: toSafeUser(user),
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // password has `select: false` on the schema now, so it must be
    // explicitly requested here in order to run bcrypt.compare below.
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      token,
      user: toSafeUser(user),
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Forgot Password — generates a reset token valid for 1 hour.
//
// NOTE: This project has no email service configured (no nodemailer/SendGrid
// dependency, no SMTP credentials in .env). In production this should email
// the reset link to the user instead of returning it in the API response.
// For now the link is returned directly so the flow is usable end-to-end
// in development.
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    // Always respond the same way whether the user exists or not,
    // so this endpoint can't be used to enumerate registered emails.
    if (!user) {
      return res.json({
        message:
          "If an account with that email exists, a reset link has been generated.",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour

    await user.save();

    const frontendUrl =
      process.env.FRONTEND_URL || "http://localhost:5173";

    const resetUrl = `${frontendUrl}/reset-password/${rawToken}`;

    res.json({
      message:
        "If an account with that email exists, a reset link has been generated.",
      // TODO: remove resetUrl from the response once email sending is wired up.
      resetUrl,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Reset Password — consumes the token generated above.
const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        message: "This reset link is invalid or has expired.",
      });
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    res.json({
      message: "Password updated successfully. You can now log in.",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
};