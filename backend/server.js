import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";

// routes
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import checkoutRoutes from "./routes/checkoutRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
// app.use(
//   cors({
//     origin: "http://localhost:5173", // allow frontend origin
//     methods: ["GET", "POST", "PATCH", "DELETE"],
//     credentials: true,
//   })
// )

app.use(bodyParser.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);




app.get("/", (req, res) => res.send("Mock E-Com Cart API Running 🚀"));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(process.env.PORT || 4000, () =>
      console.log(`Server running on http://localhost:${process.env.PORT || 4000}`)
    );
  })
  .catch((err) => console.error("MongoDB connection error:", err));
