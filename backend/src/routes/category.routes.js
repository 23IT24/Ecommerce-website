import { Router } from "express";
import { body } from "express-validator";
import { listCategories, createCategory, updateCategory, deleteCategory } from "../controllers/category.controller.js";
import { auth } from "../middleware/auth.js";
import { adminOnly } from "../middleware/adminOnly.js";

const r = Router();

r.get("/", listCategories);

r.post("/",
  auth, adminOnly,
  body("name").isLength({ min: 2 }),
  body("slug").isLength({ min: 2 }),
  createCategory
);

r.put("/:id", auth, adminOnly, updateCategory);
r.delete("/:id", auth, adminOnly, deleteCategory);

export default r;
