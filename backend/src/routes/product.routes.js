import { Router } from "express";
import { body } from "express-validator";
import { listProducts, getProduct, createProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminOnly.js";

const r = Router();

r.get("/", listProducts);
r.get("/:id", getProduct);

r.post("/",
  auth, adminOnly,
  body("title").isLength({ min: 2 }),
  body("categoryId").isLength({ min: 1 }),
  body("price").isNumeric(),
  createProduct
);

r.put("/:id", auth, adminOnly, updateProduct);
r.delete("/:id", auth, adminOnly, deleteProduct);

export default r;
