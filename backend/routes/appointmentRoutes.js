const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, appointmentController.bookAppointment);
router.get('/', protect, appointmentController.getAppointments);
router.put('/:id', protect, appointmentController.rescheduleAppointment);
router.delete('/:id', protect, appointmentController.cancelAppointment);

module.exports = router;
