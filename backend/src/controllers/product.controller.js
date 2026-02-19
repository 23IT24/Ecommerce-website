import { validationResult } from "express-validator";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

export async function listProducts(req, res) {
  const { search = "", category = "", min = "", max = "", sort = "new" } = req.query;

  const filter = {};
  if (category) {
    const cat = await Category.findOne({ slug: category });
    if (cat) filter.categoryId = cat._id;
    else filter.categoryId = null; // no results
  }

  if (search) {
    filter.$text = { $search: search };
  }

  if (min || max) {
    filter.price = {};
    if (min) filter.price.$gte = Number(min);
    if (max) filter.price.$lte = Number(max);
  }

  let q = Product.find(filter).populate("categoryId", "name slug");
  if (sort === "price_asc") q = q.sort({ price: 1 });
  else if (sort === "price_desc") q = q.sort({ price: -1 });
  else q = q.sort({ createdAt: -1 });

  const products = await q.limit(200);
  res.json({ products });
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id).populate("categoryId", "name slug");
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
}

export async function createProduct(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const data = req.body;
  const product = await Product.create(data);
  res.status(201).json({ product });
}

export async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Deleted" });
}
