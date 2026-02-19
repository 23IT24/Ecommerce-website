import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { getCart, addToCart, updateCartItem, removeCartItem } from "../controllers/cart.controller.js";

const r = Router();

r.get("/", auth, getCart);
r.post("/add", auth, addToCart);
r.put("/update", auth, updateCartItem);
r.delete("/remove/:productId", auth, removeCartItem);

export default r;
