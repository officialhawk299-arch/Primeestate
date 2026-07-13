const express = require("express");
const router = express.Router();

const Favorite = require("../models/Favorite");
const Property = require("../models/Property");
const authMiddleware = require("../middleware/authMiddleware");
const notificationService = require("../services/notificationService");

// =====================================
// GET MY FAVORITES
// =====================================

router.get(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const favorites =
        await Favorite.find({
          user: req.user.id,
        })
        .populate("property")
        .sort({
          createdAt: -1,
        });

      res.json(favorites);

    }

    catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);
// =====================================
// ADD TO FAVORITES
// =====================================

router.post(
  "/:propertyId",
  authMiddleware,
  async (req, res) => {

    try {

      const property =
        await Property.findById(
          req.params.propertyId
        );

      if (!property) {

        return res.status(404).json({
          message: "Property not found",
        });

      }

      const alreadyExists =
        await Favorite.findOne({

          user: req.user.id,

          property: req.params.propertyId,

        });

      if (alreadyExists) {

        return res.status(400).json({

          message: "Property already in favorites",

        });

      }

      const favorite =
        new Favorite({

          user: req.user.id,

          property: req.params.propertyId,

        });

      await favorite.save();

      // Notify the property owner — unless they favorited their own
      // listing, which shouldn't generate a "someone favorited your
      // property" message about themselves. This is a non-critical
      // side effect, so its own try/catch keeps a notification failure
      // from turning a successful favorite into a failed response.
      try {

        if (property.owner.toString() !== req.user.id) {

          await notificationService.createFavoriteNotification({
            ownerId: property.owner,
            propertyId: property._id,
            propertyTitle: property.title,
          });

        }

      } catch (notifyError) {

        console.error("Failed to create notification:", notifyError.message);

      }

      res.status(201).json({

        message: "Added to favorites",

        favorite,

      });

    }

    catch (error) {

      res.status(500).json({

        message: error.message,

      });

    }

  }
);
// =====================================
// REMOVE FROM FAVORITES
// =====================================

router.delete(
  "/:propertyId",
  authMiddleware,
  async (req, res) => {

    try {

      const favorite =
        await Favorite.findOne({

          user: req.user.id,

          property: req.params.propertyId,

        });

      if (!favorite) {

        return res.status(404).json({

          message: "Favorite not found",

        });

      }

      await favorite.deleteOne();

      res.json({

        message: "Removed from favorites",

      });

    }

    catch (error) {

      res.status(500).json({

        message: error.message,

      });

    }

  }
);

// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;