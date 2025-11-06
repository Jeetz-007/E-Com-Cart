import express from "express";
import Cart from "../models/cartModel.js";
import Receipt from "../models/receiptModel.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Name and email required" });

    const items = await Cart.find().populate("productId");
    if (!items.length) return res.status(400).json({ error: "Cart is empty" });

    const formatted = items.map((it) => ({
      name: it.productId.name,
      price: it.productId.price,
      qty: it.qty,
    }));

    const total = formatted.reduce((sum, i) => sum + i.price * i.qty, 0);

    const receipt = await Receipt.create({
      name,
      email,
      items: formatted,
      total,
    });

    await Cart.deleteMany({}); // clearing cart
    res.json({ receipt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Checkout failed" });
  }
});

export default router;
