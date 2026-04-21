const express = require("express");
const { fetchRecommendations } = require("../controllers/recommendationController");

const router = express.Router();

router.get("/:productId", fetchRecommendations);

module.exports = router;
