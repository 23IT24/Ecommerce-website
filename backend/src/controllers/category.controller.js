import { validationResult } from "express-validator";
import Category from "../models/Category.js";

export async function listCategories(req, res) {
  const categories = await Category.find({}).sort({ name: 1 });
  res.json({ categories });
}

export async function createCategory(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, slug, imageUrl = "" } = req.body;
  const cat = await Category.create({ name, slug, imageUrl });
  res.status(201).json({ category: cat });
}

export async function updateCategory(req, res) {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!cat) return res.status(404).json({ message: "Category not found" });
  res.json({ category: cat });
}

export async function deleteCategory(req, res) {
  const cat = await Category.findByIdAndDelete(req.params.id);
  if (!cat) return res.status(404).json({ message: "Category not found" });
  res.json({ message: "Deleted" });
}
