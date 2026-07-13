require("dotenv").config();

const favoriteRoutes = require("./routes/favorites");
const notificationRoutes = require("./routes/notifications");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const connectDB = require("./db");

const propertyRoute = require("./routes/properties");
const authRoutes = require("./routes/auth");
const errorHandler = require("./middleware/errorHandler");
const { generalLimiter } = require("./middleware/rateLimiter");

const app = express();

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);
app.use(express.json());
app.use(mongoSanitize()); // strips $ and . from req.body/params/query keys
app.use("/api", generalLimiter);

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoute);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.send("Real Estate API is running...");
});

// Must be registered after all routes, before app.listen().
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});