const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    // ==========================
    // Images
    // ==========================

    images: [
      {
        type: String,
      },
    ],

    // Keep for backward compatibility
    image: {
      type: String,
      default: "",
    },

    // ==========================
    // Property Details
    // ==========================

    propertyType: {
      type: String,
      enum: [
        "House",
        "Apartment",
        "Villa",
        "Condo",
        "Townhouse",
        "Office",
        "Land",
      ],
      default: "House",
    },

    status: {
      type: String,
      enum: ["For Sale", "For Rent", "Sold"],
      default: "For Sale",
    },

    bedrooms: {
      type: Number,
      default: 3,
    },

    bathrooms: {
      type: Number,
      default: 2,
    },

    garage: {
      type: Number,
      default: 1,
    },

    area: {
      type: Number,
      default: 1800,
    },

    yearBuilt: {
      type: Number,
      default: new Date().getFullYear(),
    },

    amenities: [
      {
        type: String,
      },
    ],

    featured: {
      type: Boolean,
      default: false,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", propertySchema);