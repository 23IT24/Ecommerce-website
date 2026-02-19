import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true }
}, { _id: false });

const TrackingSchema = new mongoose.Schema({
  status: { type: String, required: true },
  time: { type: Date, default: Date.now }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  items: { type: [OrderItemSchema], required: true },
  address: {
    line1: String, city: String, pincode: String, state: String
  },
  payment: {
    method: { type: String, enum: ["COD"], default: "COD" },
    status: { type: String, enum: ["PENDING", "PAID"], default: "PENDING" }
  },
  coupon: {
    code: { type: String, default: null },
    discountAmount: { type: Number, default: 0 }
  },
  totals: {
    subTotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    finalTotal: { type: Number, required: true }
  },
  status: {
    type: String,
    enum: ["PLACED","CONFIRMED","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED"],
    default: "PLACED",
    index: true
  },
  tracking: { type: [TrackingSchema], default: [] }
}, { timestamps: true });

export default mongoose.model("Order", OrderSchema);
