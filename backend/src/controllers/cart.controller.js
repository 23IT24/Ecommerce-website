import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ userId });
  if (!cart) cart = await Cart.create({ userId, items: [] });
  return cart;
}

export async function getCart(req, res) {
  const cart = await getOrCreateCart(req.user.id);
  const populated = await Cart.findById(cart._id).populate("items.productId", "title price discountPrice images stock");
  res.json({ cart: populated });
}

export async function addToCart(req, res) {
  const { productId, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const cart = await getOrCreateCart(req.user.id);
  const existing = cart.items.find(i => i.productId.toString() === productId);
  const unitPrice = product.discountPrice ?? product.price;

  if (existing) {
    existing.qty += Number(qty);
    existing.priceAtTime = unitPrice;
  } else {
    cart.items.push({ productId, qty: Number(qty), priceAtTime: unitPrice });
  }
  await cart.save();
  res.json({ message: "Added to cart" });
}

export async function updateCartItem(req, res) {
  const { productId, qty } = req.body;
  const cart = await getOrCreateCart(req.user.id);
  const item = cart.items.find(i => i.productId.toString() === productId);
  if (!item) return res.status(404).json({ message: "Item not in cart" });

  item.qty = Math.max(1, Number(qty));
  await cart.save();
  res.json({ message: "Updated" });
}

export async function removeCartItem(req, res) {
  const { productId } = req.params;
  const cart = await getOrCreateCart(req.user.id);
  cart.items = cart.items.filter(i => i.productId.toString() !== productId);
  await cart.save();
  res.json({ message: "Removed" });
}

export async function clearCart(userId) {
  const cart = await getOrCreateCart(userId);
  cart.items = [];
  await cart.save();
}
