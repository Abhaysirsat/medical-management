const Appointment = require('../models/appointmentModel');

async function bookAppointment(req, res, next) {
  try {
    const { doctor_id, doctor_name, specialty, date, time, type, reason } = req.body;

    if (!date || !time) {
      return res.status(400).json({ message: 'Appointment date and time are required' });
    }

    const appointmentId = await Appointment.createAppointment({
      user_id: req.user.id,
      doctor_id,
      doctor_name,
      specialty,
      date,
      time,
      type,
      reason
    });

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment_id: appointmentId
    });
  } catch (error) {
    next(error);
  }
}

async function getAppointments(req, res, next) {
  try {
    const appointments = await Appointment.getAppointmentsByUser(req.user.id, req.query.status);
    res.json({ appointments });
  } catch (error) {
    next(error);
  }
}

async function rescheduleAppointment(req, res, next) {
  try {
    const updatedRows = await Appointment.updateAppointment(req.params.id, req.user.id, req.body);

    if (!updatedRows) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.json({ message: 'Appointment updated successfully' });
  } catch (error) {
    next(error);
  }
}

async function cancelAppointment(req, res, next) {
  try {
    const updatedRows = await Appointment.cancelAppointment(req.params.id, req.user.id);

    if (!updatedRows) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  bookAppointment,
  getAppointments,
  rescheduleAppointment,
  cancelAppointment
};
