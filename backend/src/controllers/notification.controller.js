import Notification from "../models/Notification.js";

export async function listMyNotifications(req, res) {
  const notifications = await Notification.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(200);
  res.json({ notifications });
}

export async function markRead(req, res) {
  const n = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { read: true },
    { new: true }
  );
  if (!n) return res.status(404).json({ message: "Not found" });
  res.json({ notification: n });
}

export async function createNotification(userId, title, message) {
  await Notification.create({ userId, title, message });
}
