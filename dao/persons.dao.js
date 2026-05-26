const pool = require('../services/mysql.service');

const insertPerson = async (person) => {
  await pool.execute(
    'INSERT IGNORE INTO persons (person_id, full_name, id_number, age, age_status) VALUES (?, ?, ?, ?, ?)',
    [person.person_id, person.full_name, person.id_number, person.age, person.age_status]
  );
};

module.exports = { insertPerson };
