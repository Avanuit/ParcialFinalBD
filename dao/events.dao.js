const pool = require('../services/mysql.service');

const insertEvent = async (event) => {
  await pool.execute(
    'INSERT IGNORE INTO events (event_id, name, date, venue_id) VALUES (?, ?, ?, ?)',
    [event.event_id, event.name, event.date, event.venue_id]
  );
};

module.exports = { insertEvent };
