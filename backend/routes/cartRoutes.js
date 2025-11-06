import express from "express";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

const router = express.Router();

// GET cart
router.get("/", async (req, res) => {
  try {
    const items = await Cart.find().populate("productId");
    const formatted = items.map((it) => ({
      cartId: it._id,
      productId: it.productId._id,
      name: it.productId.name,
      price: it.productId.price,
      qty: it.qty,
    }));
    const total = formatted.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ items: formatted, total });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

// POST add to cart
router.post("/", async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ error: "Missing productId/qty" });

    let existing = await Cart.findOne({ productId });
    if (existing) {
      existing.qty += qty;
      await existing.save();
      return res.json(existing);
    } else {
      const newItem = await Cart.create({ productId, qty });
      return res.json(newItem);
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// PATCH update quantity
router.patch("/:id", async (req, res) => {
  try {
    const { qty } = req.body;
    const cartItem = await Cart.findById(req.params.id);
    if (!cartItem) return res.status(404).json({ error: "Item not found" });

    if (qty <= 0) {
      await Cart.findByIdAndDelete(req.params.id);
      return res.json({ removed: true });
    }

    cartItem.qty = qty;
    await cartItem.save();
    res.json(cartItem);
  } catch (err) {
    res.status(500).json({ error: "Failed to update cart" });
  }
});

// DELETE remove
router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete item" });
  }
});

export default router;
