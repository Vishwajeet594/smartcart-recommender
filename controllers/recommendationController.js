const { getRecommendations } = require("../services/recommendationService");
const { getAllProducts, getProductById, isDemoMode } = require("../repositories/productRepository");

const fetchRecommendations = async (req, res) => {
  try {
    const { productId } = req.params;
    const limit = Number(req.query.limit) || 4;

    const targetProduct = await getProductById(productId);

    if (!targetProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    const allProducts = await getAllProducts();
    const recommendations = getRecommendations(targetProduct, allProducts, limit);

    return res.json({
      mode: isDemoMode() ? "demo" : "mongodb",
      selectedProduct: targetProduct,
      explanation: {
        vectorUsed: ["price / 1000", "rating / 5"],
        method: "cosine similarity + same category bonus",
        note: "Products with close price and rating values get higher scores."
      },
      recommendedProducts: recommendations
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  fetchRecommendations
};
