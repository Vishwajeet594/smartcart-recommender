const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const recommendationRoutes = require("./routes/recommendationRoutes");
const { getAllProducts, getProductById, isDemoMode } = require("./repositories/productRepository");

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

connectDB();

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json({
      mode: isDemoMode() ? "demo" : "mongodb",
      products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/api/products/:productId", async (req, res) => {
  try {
    const product = await getProductById(req.params.productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

app.use("/api/recommendations", recommendationRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
