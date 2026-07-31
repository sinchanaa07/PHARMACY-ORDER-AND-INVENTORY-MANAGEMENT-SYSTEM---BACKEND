const pool = require("../config/db");

const addMedicine = async (name, category, stock, price) => {
  const query = `
    INSERT INTO medicines (name, category, stock, price)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [name, category, stock, price];
  const result = await pool.query(query, values);

  return result.rows[0];
};

module.exports = { addMedicine };