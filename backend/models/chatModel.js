const db = require('../config/db');

async function createMessage({ sender, receiver, message }) {
  const sql = `
    INSERT INTO messages (sender, receiver, message)
    VALUES (?, ?, ?)
  `;

  const [result] = await db.execute(sql, [sender, receiver, message]);
  return result.insertId;
}

async function getMessages() {
  const [rows] = await db.execute(`
    SELECT message_id, sender, receiver, message, timestamp
    FROM messages
    ORDER BY timestamp ASC, message_id ASC
  `);

  return rows;
}

module.exports = {
  createMessage,
  getMessages
};
