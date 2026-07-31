const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getOrderDetails,
} = require("../controllers/orderController");

router.post("/place", placeOrder);
router.get("/:id", getOrderDetails);

module.exports = router;