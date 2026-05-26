const pool = require('../services/mysql.service');

const insertEventBand = async (eventBand) => {
  await pool.execute(
    'INSERT IGNORE INTO event_bands (event_id, band_id) VALUES (?, ?)',
    [eventBand.event_id, eventBand.band_id]
  );
};

module.exports = { insertEventBand };
