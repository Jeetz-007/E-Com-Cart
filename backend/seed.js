import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js";

dotenv.config();

const seedProducts = [
  { name: "T-Shirt", price: 499 },
  { name: "Hoodie", price: 1199 },
  { name: "Sneakers", price: 2999 },
  { name: "Cap", price: 299 },
  { name: "Backpack", price: 1499 },
  { name: "Mug", price: 249 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(seedProducts);
    console.log("Products seeded successfully");
    process.exit();
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

seed();
