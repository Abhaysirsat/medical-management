const db = require('../config/db');

async function createUser(user) {
  const sql = `
    INSERT INTO users (name, email, password, phone, dob, gender, blood_group)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(sql, [
    user.name,
    user.email,
    user.password,
    user.phone || null,
    user.dob || null,
    user.gender || null,
    user.blood_group || null
  ]);

  return result.insertId;
}

async function findUserByEmail(email) {
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function findUserById(id) {
  const [rows] = await db.execute(
    'SELECT id, name, email, phone, dob, gender, blood_group, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById
};
