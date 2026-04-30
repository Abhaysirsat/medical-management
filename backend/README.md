# MediConnect Backend

Beginner-friendly Node.js, Express, and MySQL backend for the MediConnect patient portal.

## Features

- User registration
- User login with JWT authentication
- Appointment booking, listing, rescheduling, and cancellation
- Contact form message submission
- Simple patient-doctor chat
- MVC folder structure

## Project Structure

```text
backend
  config
    db.js
  controllers
    appointmentController.js
    authController.js
    contactController.js
  database
    schema.sql
  middleware
    authMiddleware.js
  models
    appointmentModel.js
    messageModel.js
    userModel.js
  routes
    appointmentRoutes.js
    authRoutes.js
    chatRoutes.js
    contactRoutes.js
  .env.example
  package.json
  server.js
```

## Command Prompt Setup

Use these commands in Windows Command Prompt from the main project folder:

```bat
cd backend
npm install
copy .env.example .env
```

Open `backend\.env` and update your MySQL username and password.

Create the database and tables:

```bat
mysql -u root -p < database\schema.sql
```

Run the backend:

```bat
npm run dev
```

Or run without nodemon:

```bat
npm start
```

The backend runs at:

```text
http://localhost:8000
```

## API Routes

### Register

```text
POST /api/auth/register
```

Body:

```json
{
  "name": "Abhay Sirsat",
  "email": "abhay@example.com",
  "password": "password123",
  "phone": "+91 9876543210",
  "dob": "2000-01-01",
  "gender": "Male",
  "blood_group": "B+"
}
```

### Login

```text
POST /api/auth/login
```

Body:

```json
{
  "email": "abhay@example.com",
  "password": "password123"
}
```

### Book Appointment

```text
POST /api/appointments
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

Body:

```json
{
  "doctor_id": 1,
  "doctor_name": "Dr. Ananya Rao",
  "specialty": "Cardiology",
  "date": "2026-05-03",
  "time": "10:00 AM",
  "type": "in-clinic",
  "reason": "Follow-up consultation"
}
```

### Get Appointments

```text
GET /api/appointments
GET /api/appointments?status=upcoming
GET /api/appointments?status=past
GET /api/appointments?status=cancelled
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

### Contact Form

```text
POST /api/contact
```

Body:

```json
{
  "name": "Abhay Sirsat",
  "email": "abhay@example.com",
  "phone": "+91 9876543210",
  "subject": "Need help",
  "message": "Please contact me about my appointment."
}
```

### Chat Messages

Get all chat messages:

```text
GET /api/chat
```

Send a patient message:

```text
POST /api/chat/patient
```

Header:

```text
Authorization: Bearer YOUR_TOKEN
```

Body:

```json
{
  "message": "Hello doctor, I have a question about my appointment."
}
```

Send a doctor reply:

```text
POST /api/chat/doctor
```

Body:

```json
{
  "message": "Please continue your medication and book a follow-up if needed."
}
```
