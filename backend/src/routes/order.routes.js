import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminOnly.js";
import { createOrder, myOrders, getOrder, adminListOrders, updateOrderStatus } from "../controllers/order.controller.js";

const r = Router();

r.post("/create", auth, createOrder);
r.get("/my", auth, myOrders);
r.get("/:id", auth, getOrder);

// admin
r.get("/admin/all/list", auth, adminOnly, adminListOrders);
r.put("/admin/:id/status", auth, adminOnly, updateOrderStatus);

export default r;
