const express = require('express');
const chatController = require('../controllers/chatController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', chatController.getMessages);
router.post('/patient', protect, chatController.sendPatientMessage);
router.post('/doctor', chatController.sendDoctorReply);

module.exports = router;
