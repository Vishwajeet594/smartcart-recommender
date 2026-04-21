const sampleProducts = require("../data/products");

const demoProducts = sampleProducts.map((product, index) => ({
  _id: `demo-product-${index + 1}`,
  ...product
}));

const getDemoProducts = () => demoProducts;

const getDemoProductById = (productId) => {
  return demoProducts.find((product) => product._id === productId) || null;
};

module.exports = {
  getDemoProducts,
  getDemoProductById
};
