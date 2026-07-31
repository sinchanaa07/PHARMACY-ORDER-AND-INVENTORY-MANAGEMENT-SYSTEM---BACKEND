const pool = require("../config/db");
const pharmacyEvent = require("../services/eventService");
const redisClient = require("../config/redis");

// ================= API 1 - Add Medicine =================
const createMedicine = async (req, res) => {
  try {
    const { name, category, stock, price } = req.body;

    const result = await pool.query(
      `INSERT INTO medicines(name, category, stock, price)
       VALUES($1,$2,$3,$4)
       RETURNING *`,
      [name, category, stock, price]
    );

    // Clear Redis cache
    await redisClient.del("medicines");

    res.status(201).json({
      success: true,
      message: "Medicine added successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ================= API 2 - Update Stock =================
const updateStock = async (req, res) => {
  try {
    const { medicine_id, quantity } = req.body;

    const result = await pool.query(
      `UPDATE medicines
       SET stock = stock + $1
       WHERE medicine_id = $2
       RETURNING *`,
      [quantity, medicine_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Medicine not found",
      });
    }

    // Clear Redis cache
    await redisClient.del("medicines");

    // Low Stock Event
    if (result.rows[0].stock < 10) {
      pharmacyEvent.emit("lowStock", result.rows[0]);
    }

    res.json({
      success: true,
      message: "Stock Updated Successfully",
      medicine: result.rows[0],
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ================= API 3 - Get Medicine List =================
const getMedicines = async (req, res) => {
  try {

    const cacheData = await redisClient.get("medicines");

    if (cacheData) {
      console.log("📦 Data from Redis");

      return res.json({
        success: true,
        source: "Redis Cache",
        data: JSON.parse(cacheData),
      });
    }

    const result = await pool.query(
      "SELECT * FROM medicines ORDER BY medicine_id"
    );

    await redisClient.setEx(
      "medicines",
      60,
      JSON.stringify(result.rows)
    );

    console.log("🗄️ Data from PostgreSQL");

    res.json({
      success: true,
      source: "PostgreSQL",
      data: result.rows,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ================= API 7 - AI Medicine Recommendation =================
const recommendMedicine = async (req, res) => {
  try {

    const { category } = req.query;

    const result = await pool.query(
      "SELECT * FROM medicines WHERE category = $1",
      [category]
    );

    res.json({
      success: true,
      recommendation: result.rows,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createMedicine,
  updateStock,
  getMedicines,
  recommendMedicine,
};