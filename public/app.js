const productList = document.getElementById("productList");
const recommendationList = document.getElementById("recommendationList");
const selectedProductBox = document.getElementById("selectedProduct");
const explanationBox = document.getElementById("explanation");
const refreshButton = document.getElementById("refreshButton");

const formatPrice = (price) => `$${price}`;

const createProductCard = (product, onClick) => {
  const card = document.createElement("button");
  card.className = "card product-card";
  card.type = "button";

  card.innerHTML = `
    <h3>${product.name}</h3>
    <p><strong>Category:</strong> ${product.category}</p>
    <p><strong>Price:</strong> ${formatPrice(product.price)}</p>
    <p><strong>Rating:</strong> ${product.rating}</p>
  `;

  card.addEventListener("click", () => onClick(product._id));
  return card;
};

const createRecommendationCard = (product) => {
  const card = document.createElement("div");
  card.className = "card recommendation-card";

  card.innerHTML = `
    <h3>${product.name}</h3>
    <p><strong>Category:</strong> ${product.category}</p>
    <p><strong>Price:</strong> ${formatPrice(product.price)}</p>
    <p><strong>Rating:</strong> ${product.rating}</p>
    <p><strong>Score:</strong> ${product.similarityScore}</p>
  `;

  return card;
};

const renderProducts = (products) => {
  productList.innerHTML = "";

  products.forEach((product) => {
    productList.appendChild(createProductCard(product, loadRecommendations));
  });
};

const renderRecommendations = (data) => {
  const { selectedProduct, recommendedProducts, explanation } = data;

  selectedProductBox.innerHTML = `
    <h3>${selectedProduct.name}</h3>
    <p><strong>Category:</strong> ${selectedProduct.category}</p>
    <p><strong>Price:</strong> ${formatPrice(selectedProduct.price)}</p>
    <p><strong>Rating:</strong> ${selectedProduct.rating}</p>
  `;

  explanationBox.innerHTML = `
    <p><strong>Method:</strong> ${explanation.method}</p>
    <p><strong>Vector:</strong> ${explanation.vectorUsed.join(", ")}</p>
    <p>${explanation.note}</p>
  `;

  recommendationList.innerHTML = "";

  if (!recommendedProducts.length) {
    recommendationList.innerHTML = "<p>No recommendations found.</p>";
    return;
  }

  recommendedProducts.forEach((product) => {
    recommendationList.appendChild(createRecommendationCard(product));
  });
};

const loadProducts = async () => {
  productList.innerHTML = "<p>Loading products...</p>";

  try {
    const response = await fetch("/api/products");
    const data = await response.json();
    explanationBox.innerHTML = `
      <p><strong>Data source:</strong> ${data.mode === "demo" ? "Demo mode (MongoDB not connected)" : "MongoDB"}</p>
      <p>This project still supports MongoDB. Demo mode lets you run the app without local database setup.</p>
    `;
    renderProducts(data.products);
  } catch (error) {
    productList.innerHTML = "<p>Could not load products.</p>";
  }
};

const loadRecommendations = async (productId) => {
  recommendationList.innerHTML = "<p>Loading recommendations...</p>";

  try {
    const response = await fetch(`/api/recommendations/${productId}`);
    const data = await response.json();
    renderRecommendations(data);
  } catch (error) {
    recommendationList.innerHTML = "<p>Could not load recommendations.</p>";
  }
};

refreshButton.addEventListener("click", loadProducts);
loadProducts();
