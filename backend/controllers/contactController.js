const Message = require('../models/messageModel');

async function submitContactForm(req, res, next) {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }

    const messageId = await Message.createMessage({
      name,
      email,
      phone,
      subject,
      message
    });

    res.status(201).json({
      message: 'Message submitted successfully',
      message_id: messageId
    });
  } catch (error) {
    next(error);
  }
}

async function getMessages(req, res, next) {
  try {
    const messages = await Message.getAllMessages();
    res.json({ messages });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  submitContactForm,
  getMessages
};
