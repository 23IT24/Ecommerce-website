import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export async function listUsers(req, res) {
  const users = await User.find({ role: "USER" }).sort({ createdAt: -1 }).select("_id name email phone createdAt");
  res.json({ users });
}

export async function dashboard(req, res) {
  const [users, orders, products, pending] = await Promise.all([
    User.countDocuments({ role: "USER" }),
    Order.countDocuments({}),
    Product.countDocuments({}),
    Order.countDocuments({ status: { $ne: "DELIVERED" } }),
  ]);
  res.json({ stats: { users, orders, products, pendingDeliveries: pending } });
}
