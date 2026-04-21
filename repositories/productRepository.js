const Product = require("../models/Product");
const { getDemoProducts, getDemoProductById } = require("../utils/demoProducts");

const isDemoMode = () => process.env.USE_DEMO_DATA === "true";

const getAllProducts = async () => {
  if (isDemoMode()) {
    return getDemoProducts();
  }

  return Product.find();
};

const getProductById = async (productId) => {
  if (isDemoMode()) {
    return getDemoProductById(productId);
  }

  return Product.findById(productId);
};

module.exports = {
  isDemoMode,
  getAllProducts,
  getProductById
};
