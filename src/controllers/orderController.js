const pool = require("../config/db");
const redisClient = require("../config/redis");

// API 4 - Place Order
const placeOrder = async (req, res) => {
  try {
    const { user_id, medicine_id, quantity } = req.body;

    const medicine = await pool.query(
      "SELECT * FROM medicines WHERE medicine_id = $1",
      [medicine_id]
    );

    if (medicine.rows.length === 0) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    const med = medicine.rows[0];

    if (med.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    const lockKey = `medicine:${medicine_id}:lock`;

    const lock = await redisClient.set(lockKey, "locked", {
      NX: true,
      EX: 10,
    });

    if (!lock) {
      return res.status(409).json({
        message: "Medicine is currently locked.",
      });
    }

    await pool.query(
      "UPDATE medicines SET stock = stock - $1 WHERE medicine_id = $2",
      [quantity, medicine_id]
    );

    const total = quantity * med.price;

    const order = await pool.query(
      `INSERT INTO orders(user_id, medicine_id, quantity, total_amount)
       VALUES($1,$2,$3,$4)
       RETURNING *`,
      [user_id, medicine_id, quantity, total]
    );

    await redisClient.del(lockKey);

    res.status(201).json({
      success: true,
      order: order.rows[0],
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// API 5 - Get Order Details
const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM orders WHERE order_id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  placeOrder,
  getOrderDetails,
};