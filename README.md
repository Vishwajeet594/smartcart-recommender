# SmartCart Recommender

This project implements a product recommendation system for an e-commerce application using:

- Node.js
- Express
- MongoDB
- Basic recommendation logic without heavy ML libraries

It now includes:

- a backend API
- sample MongoDB data
- recommendation logic
- a small browser UI for demonstration
- automatic demo mode if MongoDB is not running

## 1. Project idea

We have products with:

- `name`
- `category`
- `price`
- `rating`

When a user opens a product page, we want to suggest similar products.

Example:

- If the user is viewing an iPhone, we should recommend other electronics with similar price and rating.
- If the user is viewing shoes, we should recommend other fashion products with good ratings.

## 2. Recommendation approach used here

This project uses a simple version of **cosine similarity** with a small category bonus.

We convert each product into a numeric vector:

```js
[price / 1000, rating / 5]
```

Example:

- iPhone 15 with price `799` and rating `4.8`
- vector becomes `[0.799, 0.96]`

Then we compare this vector with other products using cosine similarity.

### What cosine similarity means

Cosine similarity checks how close two vectors point in the same direction.

If two products have:

- similar prices
- similar ratings

their vectors will be close, and the similarity score will be high.

### Formula

```text
cosine similarity = (A . B) / (|A| * |B|)
```

Where:

- `A . B` is the dot product
- `|A|` and `|B|` are vector lengths

You do not need to memorize the math deeply to understand the implementation. Just remember:

- higher score = more similar
- lower score = less similar

### Why we also add category bonus

Even if two products have similar numbers, category matters in e-commerce.

For example:

- a laptop and vacuum cleaner may have somewhat similar numeric values
- but they are not good recommendations for each other

So we add a small bonus:

```js
sameCategoryBonus = 0.15
```

This helps push products from the same category higher in the result list.

## 3. Folder structure

```text
.
|-- config/
|   |-- db.js
|-- controllers/
|   |-- recommendationController.js
|-- data/
|   |-- products.js
|-- models/
|   |-- Product.js
|-- routes/
|   |-- recommendationRoutes.js
|-- services/
|   |-- recommendationService.js
|-- .env.example
|-- package.json
|-- public/
|   |-- app.js
|   |-- index.html
|   |-- styles.css
|-- README.md
|-- seed.js
|-- server.js
```

<!-- ## 4. How data is processed

### Step 1: Store products in MongoDB

Each product document has:

```js
{
  name: "iPhone 15",
  category: "Electronics",
  price: 799,
  rating: 4.8
}
```

### Step 2: User requests recommendations

API request:

```http
GET /api/recommendations/:productId
```

### Step 3: Find the selected product

We first fetch the product the user is viewing.

### Step 4: Compare it with all other products

For every other product:

1. Create a feature vector
2. Calculate cosine similarity
3. Add category bonus if category matches
4. Sort by score
5. Return top results

## 5. Setup instructions

### Install dependencies

```bash
npm install
```

### Create environment file

Copy `.env.example` into `.env` and keep your MongoDB URL there:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/recommendation_demo
```

### Seed sample data

```bash
npm run seed
```

This inserts sample products into MongoDB.

If MongoDB is not running, the project automatically switches to demo mode and uses built-in sample products so you can still test the app.

### Start the server

```bash
npm start
```

When the server starts:

- if MongoDB is available, the app uses real database data
- if MongoDB is not available, the app uses demo data

## 6. API endpoints

### Open demo UI

```http
GET /
```

This opens a simple frontend page where you can:

- view all products
- click a product
- see recommended products instantly
- test the project even without MongoDB running

### Get all products

```http
GET /api/products
```

### Get single product

```http
GET /api/products/:productId
```

### Get recommendations

```http
GET /api/recommendations/:productId
```

## 7. Sample data

Some sample products used:

```js
[
  { name: "iPhone 15", category: "Electronics", price: 799, rating: 4.8 },
  { name: "Samsung Galaxy S24", category: "Electronics", price: 749, rating: 4.7 },
  { name: "Noise Smartwatch", category: "Electronics", price: 199, rating: 4.2 },
  { name: "Dell Inspiron Laptop", category: "Electronics", price: 899, rating: 4.5 },
  { name: "Men's Running Shoes", category: "Fashion", price: 89, rating: 4.4 }
]
```

## 8. Example output

Suppose the selected product is:

```js
{
  "_id": "6611abc123...",
  "name": "iPhone 15",
  "category": "Electronics",
  "price": 799,
  "rating": 4.8
}
```

Example response:

```json
{
  "selectedProduct": {
    "_id": "6611abc123...",
    "name": "iPhone 15",
    "category": "Electronics",
    "price": 799,
    "rating": 4.8
  },
  "recommendedProducts": [
    {
      "_id": "6611def456...",
      "name": "Samsung Galaxy S24",
      "category": "Electronics",
      "price": 749,
      "rating": 4.7,
      "similarityScore": 1.149
    },
    {
      "_id": "6611ghi789...",
      "name": "Dell Inspiron Laptop",
      "category": "Electronics",
      "price": 899,
      "rating": 4.5,
      "similarityScore": 1.145
    },
    {
      "_id": "6611jkl012...",
      "name": "Noise Smartwatch",
      "category": "Electronics",
      "price": 199,
      "rating": 4.2,
      "similarityScore": 1.068
    }
  ]
}
```

The API also returns a small `explanation` object describing the recommendation method used.

Note:

- cosine similarity is normally between `0` and `1`
- here the final score can go above `1` because we add the category bonus

## 9. How to integrate this into your MERN project

If you already have a MERN e-commerce project, you do not need to rebuild everything.

### Backend integration

Add these parts into your backend:

1. Create a `Product` model if you do not already have one.
2. Add the recommendation service function.
3. Add the route:

```js
router.get("/recommendations/:productId", fetchRecommendations);
```

4. Use your existing MongoDB product collection.

If your current product schema already has more fields, that is fine. You only need:

- `category`
- `price`
- `rating`

### Frontend integration in React

On your product details page:

1. Get the current product ID from the URL.
2. Call:

```js
fetch(`/api/recommendations/${productId}`)
```

3. Store the response in state.
4. Show the recommended products below the main product.

Simple React example:

```jsx
useEffect(() => {
  const loadRecommendations = async () => {
    const response = await fetch(`/api/recommendations/${productId}`);
    const data = await response.json();
    setRecommendations(data.recommendedProducts);
  };

  loadRecommendations();
}, [productId]);
```

If you already have a product details page in React, you can place this request inside that page and show the returned cards in a "Recommended Products" section.

Then render:

```jsx
{recommendations.map((product) => (
  <div key={product._id}>
    <h4>{product.name}</h4>
    <p>{product.category}</p>
    <p>${product.price}</p>
    <p>Rating: {product.rating}</p>
  </div>
))}
```

## 10. Project scope

This approach is useful because:

- easy to understand
- no complex ML libraries
- practical for a real app
- can be improved later

Later, you can upgrade it by adding:

- user purchase history
- user browsing history
- brand preference
- text similarity using product description
- hybrid recommendations

## 11. Optional easier version without cosine similarity

If you want a simpler version, use this logic:

1. Find products in the same category
2. Sort by rating
3. Return top 4 products except the current one

That is not true similarity-based recommendation, but it can still work well for a lightweight implementation.

## 12. Final summary

In this project:

- MongoDB stores products
- Express provides the API
- recommendation logic compares price and rating
- category bonus makes results more relevant
- frontend can show recommendations on the product page

This provides a clean and practical recommendation module for a MERN e-commerce app. -->


