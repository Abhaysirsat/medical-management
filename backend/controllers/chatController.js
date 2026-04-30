const Chat = require('../models/chatModel');

async function getMessages(req, res, next) {
  try {
    const messages = await Chat.getMessages();
    res.json({ messages });
  } catch (error) {
    next(error);
  }
}

async function sendPatientMessage(req, res, next) {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const messageId = await Chat.createMessage({
      sender: 'patient',
      receiver: 'doctor',
      message: message.trim()
    });

    res.status(201).json({
      message: 'Patient message sent successfully',
      message_id: messageId
    });
  } catch (error) {
    next(error);
  }
}

async function sendDoctorReply(req, res, next) {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const messageId = await Chat.createMessage({
      sender: 'doctor',
      receiver: 'patient',
      message: message.trim()
    });

    res.status(201).json({
      message: 'Doctor reply sent successfully',
      message_id: messageId
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getMessages,
  sendPatientMessage,
  sendDoctorReply
};
