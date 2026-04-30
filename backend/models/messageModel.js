const db = require('../config/db');

async function createMessage(message) {
  const sql = `
    INSERT INTO contact_messages (name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(sql, [
    message.name,
    message.email,
    message.phone || null,
    message.subject || null,
    message.message
  ]);

  return result.insertId;
}

async function getAllMessages() {
  const [rows] = await db.execute('SELECT * FROM contact_messages ORDER BY created_at DESC');
  return rows;
}

module.exports = {
  createMessage,
  getAllMessages
};
