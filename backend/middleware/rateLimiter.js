const rateLimit = require("express-rate-limit");

// Applies to every /api request. Generous enough that normal browsing
// (property searches, image loads triggering multiple calls, etc.)
// never comes close to it — this is a backstop against scraping/abuse,
// not a UX-facing throttle.
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true, // adds RateLimit-* response headers
  legacyHeaders: false,
  message: {
    message: "Too many requests from this IP. Please try again later.",
  },
});

// Much stricter — login/register/forgot-password are the classic
// targets for brute-force and credential-stuffing attacks, so these
// get a tight cap regardless of how loose the general API limit is.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // only failed attempts count toward the cap
  message: {
    message: "Too many attempts. Please try again in 15 minutes.",
  },
});

module.exports = { generalLimiter, authLimiter };