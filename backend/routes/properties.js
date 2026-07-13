const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const propertyController = require("../controllers/propertyController");

router.get("/", propertyController.getAllProperties);

router.get("/my-properties", authMiddleware, propertyController.getMyProperties);

router.post(
  "/",
  authMiddleware,
  upload.array("images", 10),
  propertyController.createProperty
);

router.get("/:id", propertyController.getPropertyById);

router.put(
  "/:id",
  authMiddleware,
  upload.array("images", 10),
  propertyController.updateProperty
);

router.delete("/:id", authMiddleware, propertyController.deleteProperty);

router.patch("/:id/featured", authMiddleware, propertyController.toggleFeatured);

module.exports = router;