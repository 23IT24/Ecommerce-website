import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Coupon from "../models/Coupon.js";
import { createNotification } from "./notification.controller.js";
import { sendEmail } from "../utils/sendEmail.js";

function calcSubTotal(items) {
  return items.reduce((sum, i) => sum + i.priceAtTime * i.qty, 0);
}

export async function createOrder(req, res) {
  const { address, couponCode } = req.body;

  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

  // Validate stock + fetch product titles
  const items = [];
  for (const it of cart.items) {
    const p = await Product.findById(it.productId);
    if (!p) return res.status(400).json({ message: "A product in cart no longer exists" });
    if (p.stock < it.qty) return res.status(400).json({ message: `Not enough stock for ${p.title}` });

    const unitPrice = p.discountPrice ?? p.price;
    items.push({ productId: p._id, title: p.title, price: unitPrice, qty: it.qty });
  }

  const subTotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  let discount = 0;
  let appliedCode = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: String(couponCode).toUpperCase(), isActive: true });
    if (coupon && new Date(coupon.expiryDate).getTime() >= Date.now() && subTotal >= coupon.minOrder) {
      appliedCode = coupon.code;
      if (coupon.type === "PERCENT") discount = (subTotal * coupon.value) / 100;
      else discount = coupon.value;
      discount = Math.min(discount, coupon.maxDiscount);
      discount = Math.max(0, Math.floor(discount));
    }
  }

  const finalTotal = Math.max(0, subTotal - discount);

  const order = await Order.create({
    userId: req.user.id,
    items,
    address,
    payment: { method: "COD", status: "PENDING" },
    coupon: { code: appliedCode, discountAmount: discount },
    totals: { subTotal, discount, finalTotal },
    status: "PLACED",
    tracking: [{ status: "PLACED", time: new Date() }]
  });

  // Reduce stock
  for (const it of items) {
    await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.qty } });
  }

  // Clear cart
  await Cart.findOneAndUpdate({ userId: req.user.id }, { items: [] });

  // Notify user (in-app)
  await createNotification(req.user.id, "Order placed", `Your order ${order._id} has been placed.`);

  res.status(201).json({ order });
}

export async function myOrders(req, res) {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(200);
  res.json({ orders });
}

export async function getOrder(req, res) {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  // user can only view own order unless admin
  if (req.user.role !== "ADMIN" && order.userId.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  res.json({ order });
}

export async function adminListOrders(req, res) {
  const orders = await Order.find({}).sort({ createdAt: -1 }).limit(500).populate("userId", "name email phone");
  res.json({ orders });
}

export async function updateOrderStatus(req, res) {
  const { status } = req.body;
  const allowed = ["PLACED","CONFIRMED","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED"];
  if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });

  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  order.status = status;
  order.tracking.push({ status, time: new Date() });
  await order.save();

  // Notify user + admin on delivered
  const user = await User.findById(order.userId).select("email name role");
  if (user) {
    await createNotification(user._id, "Order update", `Order ${order._id} is now ${status}.`);
    if (status === "DELIVERED") {
      await sendEmail({
        to: user.email,
        subject: "Order delivered",
        text: `Hi ${user.name}, your order ${order._id} has been delivered.`
      });
    }
  }

  // Admin notification (for demo, notify all admins)
  if (status === "DELIVERED") {
    const admins = await User.find({ role: "ADMIN" }).select("_id email name");
    for (const a of admins) {
      await createNotification(a._id, "Delivery completed", `Order ${order._id} delivered to customer.`);
    }
  }

  res.json({ order });
}
