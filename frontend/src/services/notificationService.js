const Notification = require("../models/Notification");
const ApiError = require("../utils/ApiError");

async function listForUser(userId) {
  return Notification.find({ recipient: userId })
    .populate("property", "title")
    .sort({ createdAt: -1 })
    .limit(50);
}

async function getUnreadCount(userId) {
  const count = await Notification.countDocuments({
    recipient: userId,
    read: false,
  });

  return count;
}

async function markAsRead(id, userId) {
  const notification = await Notification.findOne({
    _id: id,
    recipient: userId,
  });

  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  notification.read = true;
  await notification.save();
  return notification;
}

async function markAllAsRead(userId) {
  await Notification.updateMany(
    { recipient: userId, read: false },
    { $set: { read: true } }
  );
}

// Called from the favorites route when someone favorites a property —
// kept as its own named function (rather than a generic "create") so
// the call site stays self-documenting and the message format lives in
// exactly one place.
async function createFavoriteNotification({ ownerId, propertyId, propertyTitle }) {
  return Notification.create({
    recipient: ownerId,
    type: "favorite",
    property: propertyId,
    message: `Someone favorited your property "${propertyTitle}".`,
  });
}

module.exports = {
  listForUser,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  createFavoriteNotification,
};