import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, index: true },
  description: { type: String, default: "" },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number, default: null },
  stock: { type: Number, default: 100 },
  images: { type: [String], default: [] },
  brand: { type: String, default: "" },
  ratingAvg: { type: Number, default: 4.2 },
}, { timestamps: true });

ProductSchema.index({ title: "text", description: "text", brand: "text" });

export default mongoose.model("Product", ProductSchema);
