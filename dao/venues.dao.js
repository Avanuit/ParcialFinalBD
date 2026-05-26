const pool = require('../services/mysql.service');

const insertVenue = async (venue) => {
  const [result] = await pool.execute(
    'INSERT INTO venues (name, city) VALUES (?, ?)',
    [venue.name, venue.city]
  );
  return result.insertId;
};

module.exports = { insertVenue };
