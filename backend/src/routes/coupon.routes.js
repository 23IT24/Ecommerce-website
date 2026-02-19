import { Router } from "express";
import { body } from "express-validator";
import { applyCoupon, listCoupons, createCoupon } from "../controllers/coupon.controller.js";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminOnly.js";

const r = Router();

r.post("/apply", auth, applyCoupon);

r.get("/", auth, adminOnly, listCoupons);

r.post("/",
  auth, adminOnly,
  body("code").isLength({ min: 3 }),
  body("type").isIn(["PERCENT", "FLAT"]),
  body("value").isNumeric(),
  body("expiryDate").isISO8601(),
  createCoupon
);

export default r;
