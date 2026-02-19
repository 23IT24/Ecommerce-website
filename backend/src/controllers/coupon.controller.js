import { validationResult } from "express-validator";
import Coupon from "../models/Coupon.js";

export async function applyCoupon(req, res) {
  const { code, subTotal } = req.body;
  const coupon = await Coupon.findOne({ code: String(code || "").toUpperCase(), isActive: true });
  if (!coupon) return res.status(400).json({ message: "Invalid coupon" });

  if (new Date(coupon.expiryDate).getTime() < Date.now()) return res.status(400).json({ message: "Coupon expired" });
  if (Number(subTotal) < coupon.minOrder) return res.status(400).json({ message: `Min order ₹${coupon.minOrder}` });

  let discount = 0;
  if (coupon.type === "PERCENT") discount = (Number(subTotal) * coupon.value) / 100;
  else discount = coupon.value;

  discount = Math.min(discount, coupon.maxDiscount);
  discount = Math.max(0, Math.floor(discount));

  res.json({ coupon: { code: coupon.code, discount } });
}

export async function listCoupons(req, res) {
  const coupons = await Coupon.find({}).sort({ createdAt: -1 });
  res.json({ coupons });
}

export async function createCoupon(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const data = req.body;
  data.code = String(data.code).toUpperCase();
  const coupon = await Coupon.create(data);
  res.status(201).json({ coupon });
}
