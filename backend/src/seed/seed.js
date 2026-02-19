import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Coupon from "../models/Coupon.js";

function slugify(s) {
  return String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

await connectDB(process.env.MONGO_URI);

console.log("🌱 Seeding database...");

await Promise.all([
  User.deleteMany({}),
  Category.deleteMany({}),
  Product.deleteMany({}),
  Coupon.deleteMany({})
]);

const adminPass = "Admin@123";
const admin = await User.create({
  name: "Admin",
  email: "admin@demo.com",
  phone: "0000000000",
  passwordHash: await bcrypt.hash(adminPass, 10),
  role: "ADMIN"
});

const categories = await Category.insertMany([
  { name: "Dresses", slug: "dresses" },
  { name: "Groceries", slug: "groceries" },
  { name: "Toys", slug: "toys" },
  { name: "Furniture", slug: "furniture" },
  { name: "Appliances", slug: "appliances" }
]);

const catBySlug = Object.fromEntries(categories.map(c => [c.slug, c]));

const products = [
  { title: "Women Floral Dress", category: "dresses", price: 1499, discountPrice: 999, brand: "Lav Fashion", images: ["https://picsum.photos/seed/dress1/600/400"] },
  { title: "Men Casual Shirt", category: "dresses", price: 1099, discountPrice: 799, brand: "Urban Wear", images: ["https://picsum.photos/seed/shirt1/600/400"] },
  { title: "Basmati Rice 5kg", category: "groceries", price: 699, brand: "FreshKart", images: ["https://picsum.photos/seed/rice1/600/400"] },
  { title: "Cooking Oil 1L", category: "groceries", price: 199, brand: "PureDrop", images: ["https://picsum.photos/seed/oil1/600/400"] },
  { title: "Remote Control Car", category: "toys", price: 899, discountPrice: 699, brand: "ToyZone", images: ["https://picsum.photos/seed/toy1/600/400"] },
  { title: "Soft Teddy Bear", category: "toys", price: 499, brand: "Cuddle", images: ["https://picsum.photos/seed/teddy1/600/400"] },
  { title: "Wooden Coffee Table", category: "furniture", price: 3999, discountPrice: 3499, brand: "HomeCraft", images: ["https://picsum.photos/seed/table1/600/400"] },
  { title: "Office Chair Ergonomic", category: "furniture", price: 5999, discountPrice: 4999, brand: "WorkWell", images: ["https://picsum.photos/seed/chair1/600/400"] },
  { title: "Mixer Grinder 750W", category: "appliances", price: 2499, discountPrice: 1999, brand: "KitchenPro", images: ["https://picsum.photos/seed/mixer1/600/400"] },
  { title: "Electric Kettle 1.5L", category: "appliances", price: 1299, discountPrice: 999, brand: "HeatQuick", images: ["https://picsum.photos/seed/kettle1/600/400"] }
];

await Product.insertMany(products.map(p => ({
  title: p.title,
  description: "High quality product. Fast delivery. COD available.",
  categoryId: catBySlug[p.category]._id,
  price: p.price,
  discountPrice: p.discountPrice ?? null,
  stock: 100,
  images: p.images,
  brand: p.brand,
  ratingAvg: 4.3
})));

const now = new Date();
const addDays = (d) => new Date(now.getTime() + d*24*60*60*1000);

await Coupon.insertMany([
  { code: "SAVE10", type: "PERCENT", value: 10, minOrder: 500, maxDiscount: 200, expiryDate: addDays(30), isActive: true },
  { code: "FLAT50", type: "FLAT", value: 50, minOrder: 300, maxDiscount: 50, expiryDate: addDays(30), isActive: true },
  { code: "FREESHIP", type: "FLAT", value: 40, minOrder: 400, maxDiscount: 40, expiryDate: addDays(30), isActive: true }
]);

console.log("✅ Seed complete");
console.log("Admin login:");
console.log("  email:", admin.email);
console.log("  password:", adminPass);

process.exit(0);
