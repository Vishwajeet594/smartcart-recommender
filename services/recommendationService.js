const buildFeatureVector = (product) => {
  return [product.price / 1000, product.rating / 5];
};

const dotProduct = (vectorA, vectorB) => {
  return vectorA.reduce((sum, value, index) => sum + value * vectorB[index], 0);
};

const magnitude = (vector) => {
  return Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
};

const cosineSimilarity = (vectorA, vectorB) => {
  const denominator = magnitude(vectorA) * magnitude(vectorB);

  if (denominator === 0) {
    return 0;
  }

  return dotProduct(vectorA, vectorB) / denominator;
};

const getRecommendations = (targetProduct, allProducts, limit = 4) => {
  const targetVector = buildFeatureVector(targetProduct);

  const recommendations = allProducts
    .filter((product) => product._id.toString() !== targetProduct._id.toString())
    .map((product) => {
      const comparisonVector = buildFeatureVector(product);
      const similarityScore = cosineSimilarity(targetVector, comparisonVector);
      const sameCategoryBonus = product.category === targetProduct.category ? 0.15 : 0;
      const finalScore = similarityScore + sameCategoryBonus;

      return {
        _id: product._id,
        name: product.name,
        category: product.category,
        price: product.price,
        rating: product.rating,
        similarityScore: Number(finalScore.toFixed(3))
      };
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);

  return recommendations;
};

module.exports = {
  buildFeatureVector,
  cosineSimilarity,
  getRecommendations
};
