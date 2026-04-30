const db = require('../config/db');

async function createAppointment(appointment) {
  const sql = `
    INSERT INTO appointments
      (user_id, doctor_id, doctor_name, specialty, appointment_date, appointment_time, appointment_type, reason, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(sql, [
    appointment.user_id,
    appointment.doctor_id || null,
    appointment.doctor_name || null,
    appointment.specialty || null,
    appointment.date,
    appointment.time,
    appointment.type || 'in-clinic',
    appointment.reason || null,
    appointment.status || 'confirmed'
  ]);

  return result.insertId;
}

async function getAppointmentsByUser(userId, status) {
  let sql = `
    SELECT
      id,
      doctor_id,
      COALESCE(doctor_name, CONCAT('Doctor #', doctor_id)) AS doctor_name,
      specialty,
      appointment_date AS date,
      appointment_time AS time,
      appointment_type AS type,
      reason,
      status,
      created_at
    FROM appointments
    WHERE user_id = ?
  `;
  const values = [userId];

  if (status === 'upcoming') {
    sql += ` AND status = 'confirmed' AND appointment_date >= CURDATE()`;
  } else if (status === 'past') {
    sql += ` AND (status = 'completed' OR appointment_date < CURDATE())`;
  } else if (status === 'cancelled') {
    sql += ` AND status = 'cancelled'`;
  }

  sql += ' ORDER BY appointment_date ASC, appointment_time ASC';

  const [rows] = await db.execute(sql, values);
  return rows;
}

async function updateAppointment(id, userId, appointment) {
  const sql = `
    UPDATE appointments
    SET appointment_date = ?, appointment_time = ?, reason = ?, status = 'confirmed'
    WHERE id = ? AND user_id = ?
  `;

  const [result] = await db.execute(sql, [
    appointment.date,
    appointment.time,
    appointment.reason || null,
    id,
    userId
  ]);

  return result.affectedRows;
}

async function cancelAppointment(id, userId) {
  const [result] = await db.execute(
    "UPDATE appointments SET status = 'cancelled' WHERE id = ? AND user_id = ?",
    [id, userId]
  );

  return result.affectedRows;
}

module.exports = {
  createAppointment,
  getAppointmentsByUser,
  updateAppointment,
  cancelAppointment
};
