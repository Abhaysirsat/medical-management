const express = require('express');
const contactController = require('../controllers/contactController');

const router = express.Router();

router.post('/', contactController.submitContactForm);
router.get('/messages', contactController.getMessages);

module.exports = router;
