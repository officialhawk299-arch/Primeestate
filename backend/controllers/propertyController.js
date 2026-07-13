const propertyService = require("../services/propertyService");
const asyncHandler = require("../utils/asyncHandler");

const getAllProperties = asyncHandler(async (req, res) => {
  const properties = await propertyService.listProperties(req.query);
  res.json(properties);
});

const getMyProperties = asyncHandler(async (req, res) => {
  const properties = await propertyService.listPropertiesByOwner(req.user.id);
  res.json(properties);
});

const getPropertyById = asyncHandler(async (req, res) => {
  const property = await propertyService.getPropertyById(req.params.id);
  res.json(property);
});

const createProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.createProperty({
    body: req.body,
    files: req.files,
    ownerId: req.user.id,
  });

  res.status(201).json({
    message: "Property added successfully.",
    property,
  });
});

const updateProperty = asyncHandler(async (req, res) => {
  const property = await propertyService.updateProperty({
    id: req.params.id,
    body: req.body,
    files: req.files,
    ownerId: req.user.id,
  });

  res.json({
    message: "Property updated successfully.",
    property,
  });
});

const deleteProperty = asyncHandler(async (req, res) => {
  await propertyService.deleteProperty(req.params.id, req.user.id);

  res.json({
    success: true,
    message: "Property deleted successfully.",
  });
});

const toggleFeatured = asyncHandler(async (req, res) => {
  const property = await propertyService.toggleFeatured(req.params.id, req.user.id);

  res.json({
    success: true,
    featured: property.featured,
    message: property.featured
      ? "Property marked as Featured."
      : "Property removed from Featured.",
  });
});

module.exports = {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  toggleFeatured,
};