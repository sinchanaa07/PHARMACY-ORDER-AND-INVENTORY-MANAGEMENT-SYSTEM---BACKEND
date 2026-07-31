const express = require("express");
const router = express.Router();

const {
  createMedicine,
  updateStock,
  getMedicines,
  recommendMedicine,
} = require("../controllers/medicineController");

// API 1 - Add Medicine
router.post("/add", createMedicine);

// API 2 - Update Stock
router.put("/update-stock", updateStock);

// API 3 - Get Medicine List
router.get("/", getMedicines);

// API 7 - AI Medicine Recommendation
router.get("/recommend", recommendMedicine);

module.exports = router;