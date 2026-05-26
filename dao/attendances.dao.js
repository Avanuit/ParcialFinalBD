const pool = require('../services/mysql.service');

const insertAttendance = async (attendance) => {
  await pool.execute(
    'INSERT IGNORE INTO attendances (attendance_id, person_id, event_id) VALUES (?, ?, ?)',
    [attendance.attendance_id, attendance.person_id, attendance.event_id]
  );
};

module.exports = { insertAttendance };
