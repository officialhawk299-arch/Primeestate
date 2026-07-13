const Property = require("../models/Property");
const ApiError = require("../utils/ApiError");

// Escapes regex metacharacters so user-supplied search text is treated
// as a literal substring match, not as regex syntax — prevents both
// broken search results (e.g. a location containing a period) and
// ReDoS from adversarial patterns.
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildPropertyFilter({
  location,
  minPrice,
  maxPrice,
  propertyType,
  bedrooms,
  bathrooms,
  status,
}) {
  const query = {};

  if (location) {
    query.location = { $regex: escapeRegex(location), $options: "i" };
  }

  if (propertyType) {
    query.propertyType = propertyType;
  }

  if (status) {
    query.status = status;
  }

  if (bedrooms) {
    query.bedrooms = Number(bedrooms);
  }

  if (bathrooms) {
    query.bathrooms = Number(bathrooms);
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  return query;
}

function parseAmenities(rawAmenities) {
  if (!rawAmenities) return [];
  return rawAmenities
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function listProperties(filters) {
  const query = buildPropertyFilter(filters);

  return Property.find(query)
    .populate("owner", "name email")
    .sort({ featured: -1, createdAt: -1 });
}

async function listPropertiesByOwner(ownerId) {
  return Property.find({ owner: ownerId }).sort({ createdAt: -1 });
}

async function getPropertyById(id) {
  const property = await Property.findById(id).populate("owner", "name email");

  if (!property) {
    throw new ApiError(404, "Property not found");
  }

  return property;
}

async function createProperty({ body, files, ownerId }) {
  const images = files ? files.map((file) => file.path) : [];

  const property = new Property({
    title: body.title,
    price: Number(body.price),
    location: body.location,
    description: body.description,
    images,
    image: images.length > 0 ? images[0] : "",
    propertyType: body.propertyType || "House",
    status: body.status || "For Sale",
    bedrooms: Number(body.bedrooms) || 3,
    bathrooms: Number(body.bathrooms) || 2,
    garage: Number(body.garage) || 1,
    area: Number(body.area) || 1800,
    yearBuilt: Number(body.yearBuilt) || new Date().getFullYear(),
    amenities: parseAmenities(body.amenities),
    featured: body.featured === "true",
    owner: ownerId,
  });

  await property.save();
  return property;
}

// Throws if the property doesn't exist or the requester isn't the owner.
// Centralized here so every mutating operation (update/delete/feature)
// enforces the same rule the same way.
async function getOwnedPropertyOrThrow(id, requesterId) {
  const property = await Property.findById(id);

  if (!property) {
    throw new ApiError(404, "Property not found");
  }

  if (property.owner.toString() !== requesterId) {
    throw new ApiError(403, "You are not authorized to modify this property.");
  }

  return property;
}

async function updateProperty({ id, body, files, ownerId }) {
  const property = await getOwnedPropertyOrThrow(id, ownerId);

  const numericFields = ["price", "bedrooms", "bathrooms", "garage", "area", "yearBuilt"];
  const stringFields = ["title", "location", "description", "propertyType", "status"];

  for (const field of stringFields) {
    if (body[field] !== undefined) property[field] = body[field];
  }

  for (const field of numericFields) {
    if (body[field] !== undefined) property[field] = Number(body[field]);
  }

  if (body.featured !== undefined) {
    property.featured = body.featured === "true";
  }

  if (body.amenities !== undefined) {
    property.amenities = parseAmenities(body.amenities);
  }

  if (files && files.length > 0) {
    const images = files.map((file) => file.path);
    property.images = images;
    property.image = images[0];
  }

  await property.save();
  return property;
}

async function deleteProperty(id, ownerId) {
  const property = await getOwnedPropertyOrThrow(id, ownerId);
  await property.deleteOne();
}

async function toggleFeatured(id, ownerId) {
  const property = await getOwnedPropertyOrThrow(id, ownerId);
  property.featured = !property.featured;
  await property.save();
  return property;
}

module.exports = {
  listProperties,
  listPropertiesByOwner,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  toggleFeatured,
};