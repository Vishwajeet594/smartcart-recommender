const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const sampleProducts = require("./data/products");

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    if (process.env.USE_DEMO_DATA === "true") {
      console.log("MongoDB is not available, so seed was skipped.");
      console.log("You can still run the app in demo mode with sample products.");
      process.exit();
    }

    await Product.deleteMany();
    const insertedProducts = await Product.insertMany(sampleProducts);

    console.log("Sample products inserted successfully");
    console.log(insertedProducts.map((product) => ({
      id: product._id.toString(),
      name: product.name
    })));

    process.exit();
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedProducts();
