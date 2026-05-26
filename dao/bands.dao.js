const pool = require('../services/mysql.service');

const insertBand = async (band) => {
  await pool.execute(
    'INSERT IGNORE INTO bands (band_id, name, founded_year) VALUES (?, ?, ?)',
    [band.band_id, band.name, band.founded_year]
  );
};

module.exports = { insertBand };
