const express = require("express");
const router = express.Router();

const { authLimiter } = require("../middleware/rateLimiter");

const {
  register,
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

router.post("/register", authLimiter, register);

router.post("/login", authLimiter, login);

router.post("/forgot-password", authLimiter, forgotPassword);

router.post("/reset-password/:token", authLimiter, resetPassword);

module.exports = router;