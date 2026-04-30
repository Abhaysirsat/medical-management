/* ============================================================
   MediConnect - Patient Portal JavaScript
   ============================================================ */

const API = 'http://localhost:8000/api';
const DEMO_STORE_KEY = 'mediconnect_demo_state';
const REMEMBER_EMAIL_KEY = 'mediconnect_remember_email';
const DEMO_PATIENT_NAME = 'Abhay Sirsat';
const LEGACY_DEMO_PATIENT_NAME = 'Priya Mehta';

const demoDefaults = {
  profile: {
    id: 1,
    name: DEMO_PATIENT_NAME,
    email: 'patient@demo.com',
    phone: '+91 98765 43210',
    dob: '1996-08-14',
    gender: 'Female',
    blood_group: 'B+',
    address: 'Pune, Maharashtra',
    height: 164,
    weight: 58,
    blood_pressure: '118/76',
    blood_sugar: '92',
    heart_rate: '74',
    allergies: 'Penicillin',
    conditions: 'None'
  },
  doctors: [
    {
      id: 1,
      name: 'Ananya Rao',
      specialty: 'Cardiology',
      experience: 12,
      rating: 4.8,
      reviews: 148,
      fee: 900,
      tags: ['Cardiology', 'ECG'],
      availability: 'Mon-Fri',
      location: 'In-clinic',
      license_no: 'MH-23891',
      bio: 'Consultant cardiologist focused on preventive heart care.'
    },
    {
      id: 2,
      name: 'Rohan Iyer',
      specialty: 'Dermatology',
      experience: 8,
      rating: 4.6,
      reviews: 96,
      fee: 650,
      tags: ['Skin', 'Online'],
      availability: 'Tue-Sat',
      location: 'Online',
      license_no: 'MH-18840',
      bio: 'Dermatologist treating acne, allergies, and chronic skin conditions.'
    },
    {
      id: 3,
      name: 'Meera Shah',
      specialty: 'General Medicine',
      experience: 15,
      rating: 4.9,
      reviews: 212,
      fee: 500,
      tags: ['Fever', 'Diabetes'],
      availability: 'Daily',
      location: 'In-clinic',
      license_no: 'MH-12774',
      bio: 'Family physician with experience in long-term primary care.'
    }
  ],
  appointments: [
    {
      id: 101,
      doctor_name: 'Dr. Ananya Rao',
      specialty: 'Cardiology',
      date: '2026-05-03',
      time: '10:00 AM',
      type: 'in-clinic',
      status: 'confirmed',
      reason: 'Follow-up consultation'
    },
    {
      id: 102,
      doctor_name: 'Dr. Rohan Iyer',
      specialty: 'Dermatology',
      date: '2026-05-07',
      time: '03:00 PM',
      type: 'online',
      status: 'confirmed',
      reason: 'Skin rash'
    },
    {
      id: 91,
      doctor_name: 'Dr. Meera Shah',
      specialty: 'General Medicine',
      date: '2026-03-18',
      time: '11:00 AM',
      type: 'in-clinic',
      status: 'completed',
      reason: 'Fever'
    },
    {
      id: 88,
      doctor_name: 'Dr. Ananya Rao',
      specialty: 'Cardiology',
      date: '2026-02-11',
      time: '09:00 AM',
      type: 'in-clinic',
      status: 'cancelled',
      cancel_reason: 'Schedule conflict',
      cancelled_at: '2026-02-09'
    }
  ],
  records: [
    {
      id: 1,
      title: 'Annual Blood Test',
      type: 'Blood Test',
      date: '2026-03-20',
      source: 'HealthFirst Labs',
      notes: 'Routine checkup',
      created_at: '2026-03-21',
      file_name: 'annual-blood-test.pdf',
      file_url: '#'
    },
    {
      id: 2,
      title: 'Chest X-Ray',
      type: 'X-Ray',
      date: '2026-01-12',
      source: 'City Care Hospital',
      notes: 'Clear report',
      created_at: '2026-01-13'
    }
  ],
  prescriptions: [
    {
      id: 501,
      doctor_name: 'Ananya Rao',
      specialty: 'Cardiology',
      date: '2026-04-18',
      valid_until: '2026-06-18',
      status: 'active',
      diagnosis: 'Mild hypertension',
      instructions: 'Take medicines after meals.',
      general_notes: 'Reduce salt intake and walk daily.',
      medicines: [
        {
          name: 'Amlodipine',
          strength: '5mg',
          dosage: '1 tablet',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Morning after breakfast'
        },
        {
          name: 'Vitamin D3',
          strength: '1000 IU',
          dosage: '1 tablet',
          frequency: 'Once daily',
          duration: '60 days'
        }
      ]
    },
    {
      id: 489,
      doctor_name: 'Meera Shah',
      specialty: 'General Medicine',
      date: '2026-02-22',
      valid_until: '2026-03-01',
      status: 'expired',
      diagnosis: 'Viral fever',
      medicines: [
        {
          name: 'Paracetamol',
          strength: '500mg',
          dosage: '1 tablet',
          frequency: 'As needed',
          duration: '3 days'
        }
      ]
    }
  ],
  reports: [
    {
      id: 701,
      test_name: 'Complete Blood Count',
      doctor_name: 'Meera Shah',
      date: '2026-04-10',
      status: 'ready',
      lab_name: 'HealthFirst Labs',
      sample_type: 'Blood',
      remarks: 'All values are acceptable.',
      file_url: '#',
      results: [
        { parameter: 'Hemoglobin', value: '13.1', unit: 'g/dL', reference_range: '12-15', flag: '' },
        { parameter: 'WBC Count', value: '7200', unit: '/uL', reference_range: '4000-11000', flag: '' },
        { parameter: 'Platelets', value: '2.4', unit: 'lakh/uL', reference_range: '1.5-4.5', flag: '' }
      ]
    },
    {
      id: 702,
      test_name: 'Lipid Profile',
      doctor_name: 'Ananya Rao',
      date: '2026-04-24',
      status: 'pending',
      results: []
    }
  ],
  medicines: [
    { id: 301, name: 'Paracetamol 500', generic_name: 'Paracetamol', dosage_form: 'Tablet', category: 'Painkillers', price: 28, in_stock: true },
    { id: 302, name: 'Amlodipine 5', generic_name: 'Amlodipine', dosage_form: 'Tablet', category: 'Cardiac', price: 72, in_stock: true },
    { id: 303, name: 'Vitamin D3', generic_name: 'Cholecalciferol', dosage_form: 'Capsule', category: 'Vitamins', price: 140, in_stock: true },
    { id: 304, name: 'Cetirizine', generic_name: 'Cetirizine', dosage_form: 'Tablet', category: 'Antihistamines', price: 35, in_stock: false }
  ],
  orders: [
    { id: 9001, item_count: 2, total: 168, status: 'delivered', created_at: '2026-04-15', address: 'Pune, Maharashtra', payment_method: 'cod' }
  ],
  bills: [
    {
      id: 801,
      invoice_no: 'MC-2026-0801',
      description: 'Cardiology consultation',
      doctor_name: 'Ananya Rao',
      date: '2026-04-18',
      due_date: '2026-05-02',
      amount: 900,
      status: 'pending',
      items: [{ name: 'Consultation fee', amount: 900 }]
    },
    {
      id: 802,
      invoice_no: 'MC-2026-0802',
      description: 'CBC lab test',
      doctor_name: 'Meera Shah',
      date: '2026-04-10',
      due_date: '2026-04-20',
      amount: 450,
      status: 'paid',
      paid_at: '2026-04-11',
      payment_method: 'UPI',
      items: [{ name: 'CBC test', amount: 450 }]
    }
  ],
  notifications: [
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment confirmed',
      message: 'Your cardiology appointment is confirmed for 3 May.',
      created_at: '2026-04-29T08:00:00',
      is_read: false
    },
    {
      id: 2,
      type: 'lab',
      title: 'Lab report ready',
      message: 'Your CBC report is now available.',
      created_at: '2026-04-25T10:30:00',
      is_read: false
    },
    {
      id: 3,
      type: 'billing',
      title: 'Payment pending',
      message: 'Invoice MC-2026-0801 is awaiting payment.',
      created_at: '2026-04-22T12:00:00',
      is_read: true
    }
  ],
  contacts: [
    { id: 1, name: 'Arjun Mehta', relation: 'Spouse', phone: '+91 99887 76655', is_primary: true }
  ]
};

const auth = {
  setToken: (token) => localStorage.setItem('patient_token', token),
  getToken: () => localStorage.getItem('patient_token'),
  clear: () => {
    localStorage.removeItem('patient_token');
    localStorage.removeItem('patient_user');
  },
  setUser: (user) => localStorage.setItem('patient_user', JSON.stringify(user)),
  getUser: () => {
    try {
      const user = JSON.parse(localStorage.getItem('patient_user'));
      if (user?.name === LEGACY_DEMO_PATIENT_NAME) {
        const updatedUser = { ...user, name: DEMO_PATIENT_NAME };
        localStorage.setItem('patient_user', JSON.stringify(updatedUser));
        return updatedUser;
      }
      return user;
    } catch {
      return null;
    }
  }
};

function rememberEmail(email) {
  localStorage.setItem(REMEMBER_EMAIL_KEY, email);
}

function getRememberedEmail() {
  return localStorage.getItem(REMEMBER_EMAIL_KEY) || '';
}

function clearRememberedEmail() {
  localStorage.removeItem(REMEMBER_EMAIL_KEY);
}

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

function demoState() {
  const saved = localStorage.getItem(DEMO_STORE_KEY);
  if (saved) {
    try {
      const state = JSON.parse(saved);
      if (state?.profile?.name === LEGACY_DEMO_PATIENT_NAME) {
        state.profile.name = DEMO_PATIENT_NAME;
        saveDemoState(state);
      }
      return state;
    } catch {}
  }
  const initial = clone(demoDefaults);
  localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(initial));
  return initial;
}

function saveDemoState(state) {
  localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(state));
}

function normalizeDoctorName(name) {
  return name.startsWith('Dr. ') ? name : `Dr. ${name}`;
}

function isUpcomingAppointment(appt) {
  return appt.status !== 'completed' && appt.status !== 'cancelled';
}

async function demoApi(method, endpoint, body = null) {
  const state = demoState();
  const url = new URL(endpoint, 'http://demo.local');
  const path = url.pathname;
  const params = url.searchParams;

  if (path === '/auth/login') {
    return {
      token: 'demo-token',
      user: {
        id: state.profile.id,
        name: state.profile.name,
        email: state.profile.email,
        blood_group: state.profile.blood_group,
        gender: state.profile.gender
      }
    };
  }

  if (path === '/auth/register') {
    state.profile = {
      ...state.profile,
      name: body.name,
      email: body.email,
      phone: body.phone,
      dob: body.dob,
      gender: body.gender,
      blood_group: body.blood_group
    };
    saveDemoState(state);
    return {
      token: 'demo-token',
      user: {
        id: state.profile.id,
        name: state.profile.name,
        email: state.profile.email,
        blood_group: state.profile.blood_group,
        gender: state.profile.gender
      }
    };
  }

  if (path === '/contact' && method === 'POST') {
    return {
      message: 'Message submitted successfully',
      message_id: Date.now()
    };
  }

  if (path === '/chat') {
    const messages = state.chatMessages || [];
    return { messages: clone(messages) };
  }

  if (path === '/chat/patient' && method === 'POST') {
    state.chatMessages = state.chatMessages || [];
    state.chatMessages.push({
      message_id: Date.now(),
      sender: 'patient',
      receiver: 'doctor',
      message: body.message,
      timestamp: new Date().toISOString()
    });
    saveDemoState(state);
    return { message: 'Patient message sent successfully', message_id: Date.now() };
  }

  if (path === '/chat/doctor' && method === 'POST') {
    state.chatMessages = state.chatMessages || [];
    state.chatMessages.push({
      message_id: Date.now(),
      sender: 'doctor',
      receiver: 'patient',
      message: body.message,
      timestamp: new Date().toISOString()
    });
    saveDemoState(state);
    return { message: 'Doctor reply sent successfully', message_id: Date.now() };
  }

  if (path === '/dashboard') {
    return {
      stats: {
        upcoming_appointments: state.appointments.filter(isUpcomingAppointment).length,
        active_prescriptions: state.prescriptions.filter((item) => item.status === 'active').length,
        lab_reports: state.reports.length,
        pending_bills: state.bills.filter((item) => item.status !== 'paid').length
      },
      upcoming_appointments: clone(state.appointments.filter(isUpcomingAppointment)),
      active_prescriptions: clone(state.prescriptions.filter((item) => item.status === 'active')),
      recent_labs: clone(state.reports),
      health_summary: clone(state.profile)
    };
  }

  if (path === '/profile') {
    if (method === 'PUT') {
      state.profile = { ...state.profile, ...body };
      auth.setUser({
        id: state.profile.id,
        name: state.profile.name,
        email: state.profile.email,
        blood_group: state.profile.blood_group,
        gender: state.profile.gender
      });
      saveDemoState(state);
    }
    if (method === 'DELETE') {
      localStorage.removeItem(DEMO_STORE_KEY);
      auth.clear();
      return { ok: true };
    }
    return clone(state.profile);
  }

  if (path === '/profile/password') return { ok: true };

  if (path === '/doctors/specialties') {
    return [...new Set(state.doctors.map((doctor) => doctor.specialty))].map((name, index) => ({
      id: index + 1,
      name
    }));
  }

  if (path === '/doctors') {
    const search = (params.get('search') || '').toLowerCase();
    const specialty = params.get('specialty') || '';
    const location = params.get('location') || '';
    const sort = params.get('sort') || 'rating';

    let doctors = state.doctors.filter((doctor) => {
      const matchesSearch =
        !search ||
        doctor.name.toLowerCase().includes(search) ||
        doctor.specialty.toLowerCase().includes(search);
      const matchesSpecialty =
        !specialty || doctor.specialty === specialty || String(doctor.id) === specialty;
      const matchesLocation =
        !location || doctor.location.toLowerCase() === location.toLowerCase();
      return matchesSearch && matchesSpecialty && matchesLocation;
    });

    doctors = doctors.sort((a, b) => {
      if (sort === 'fee_asc') return a.fee - b.fee;
      if (sort === 'fee_desc') return b.fee - a.fee;
      if (sort === 'experience') return b.experience - a.experience;
      return b.rating - a.rating;
    });

    return { doctors: clone(doctors) };
  }

  const doctorSlotsMatch = path.match(/^\/doctors\/(\d+)\/slots$/);
  if (doctorSlotsMatch) {
    return {
      slots: [
        { time: '09:00 AM', available: true },
        { time: '10:00 AM', available: true },
        { time: '11:00 AM', available: true },
        { time: '03:00 PM', available: true }
      ]
    };
  }

  const doctorMatch = path.match(/^\/doctors\/(\d+)$/);
  if (doctorMatch) {
    return clone(state.doctors.find((doctor) => doctor.id === Number(doctorMatch[1])) || state.doctors[0]);
  }

  if (path === '/appointments') {
    if (method === 'POST') {
      const doctor = state.doctors.find((item) => item.id === Number(body.doctor_id));
      state.appointments.unshift({
        id: Date.now(),
        doctor_name: normalizeDoctorName(doctor ? doctor.name : 'Doctor'),
        specialty: doctor ? doctor.specialty : 'General Medicine',
        date: body.date,
        time: body.time,
        type: body.type,
        status: 'confirmed',
        reason: body.reason
      });
      saveDemoState(state);
      return { ok: true };
    }

    const status = params.get('status');
    let appointments = state.appointments;
    if (status === 'upcoming') appointments = appointments.filter(isUpcomingAppointment);
    if (status === 'past') appointments = appointments.filter((item) => item.status === 'completed');
    if (status === 'cancelled') appointments = appointments.filter((item) => item.status === 'cancelled');
    return { appointments: clone(appointments) };
  }

  const summaryMatch = path.match(/^\/appointments\/(\d+)\/summary$/);
  if (summaryMatch) {
    return {
      diagnosis: 'Recovered well',
      notes: 'Continue routine care and follow up if symptoms return.'
    };
  }

  const appointmentMatch = path.match(/^\/appointments\/(\d+)$/);
  if (appointmentMatch) {
    const appointment = state.appointments.find((item) => item.id === Number(appointmentMatch[1]));
    if (appointment && method === 'PUT') {
      appointment.date = body.date;
      appointment.time = body.time;
      appointment.reason = body.reason || appointment.reason;
      appointment.status = 'confirmed';
      saveDemoState(state);
      return { ok: true };
    }
    if (appointment && method === 'DELETE') {
      appointment.status = 'cancelled';
      appointment.cancel_reason = 'Cancelled by patient';
      appointment.cancelled_at = new Date().toISOString().slice(0, 10);
      saveDemoState(state);
      return { ok: true };
    }
  }

  if (path === '/records') {
    if (method === 'POST') {
      state.records.unshift({
        id: Date.now(),
        title: body.get('title'),
        type: body.get('type'),
        date: body.get('date'),
        source: body.get('source'),
        notes: body.get('notes'),
        file_name: body.get('file') ? body.get('file').name : '',
        file_url: body.get('file') ? '#' : '',
        created_at: new Date().toISOString().slice(0, 10)
      });
      saveDemoState(state);
      return { ok: true };
    }

    const type = params.get('type') || '';
    const search = (params.get('search') || '').toLowerCase();
    const records = state.records.filter((record) => {
      const matchesType = !type || record.type === type;
      const matchesSearch =
        !search ||
        record.title.toLowerCase().includes(search) ||
        (record.source || '').toLowerCase().includes(search);
      return matchesType && matchesSearch;
    });
    return { records: clone(records) };
  }

  const recordMatch = path.match(/^\/records\/(\d+)$/);
  if (recordMatch) {
    const id = Number(recordMatch[1]);
    if (method === 'DELETE') {
      state.records = state.records.filter((record) => record.id !== id);
      saveDemoState(state);
      return { ok: true };
    }
    return clone(state.records.find((record) => record.id === id));
  }

  if (path === '/prescriptions') {
    const status = params.get('status');
    const prescriptions = state.prescriptions.filter((item) => {
      if (!status) return true;
      if (status === 'active') return item.status === 'active';
      if (status === 'expired') return item.status !== 'active';
      return item.status === status;
    });
    return { prescriptions: clone(prescriptions) };
  }

  const prescriptionMatch = path.match(/^\/prescriptions\/(\d+)$/);
  if (prescriptionMatch) {
    return clone(
      state.prescriptions.find((item) => item.id === Number(prescriptionMatch[1]))
    );
  }

  if (path === '/lab-reports') {
    const status = params.get('status') || '';
    const search = (params.get('search') || '').toLowerCase();
    const reports = state.reports.filter((report) => {
      const matchesStatus = !status || report.status === status;
      const matchesSearch = !search || report.test_name.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    });
    return { reports: clone(reports) };
  }

  const reportMatch = path.match(/^\/lab-reports\/(\d+)$/);
  if (reportMatch) {
    return clone(state.reports.find((report) => report.id === Number(reportMatch[1])));
  }

  if (path === '/medicines') {
    const category = params.get('category') || '';
    const search = (params.get('search') || '').toLowerCase();
    const medicines = state.medicines.filter((medicine) => {
      const matchesCategory = !category || medicine.category === category;
      const matchesSearch =
        !search ||
        medicine.name.toLowerCase().includes(search) ||
        medicine.generic_name.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
    return { medicines: clone(medicines) };
  }

  if (path === '/orders') {
    if (method === 'POST') {
      const total = body.items.reduce((sum, item) => {
        const medicine = state.medicines.find((entry) => entry.id === item.medicine_id);
        return sum + (medicine ? medicine.price * item.qty : 0);
      }, 0);

      const order = {
        id: Date.now(),
        item_count: body.items.reduce((sum, item) => sum + item.qty, 0),
        total,
        status: 'processing',
        created_at: new Date().toISOString().slice(0, 10),
        address: body.address,
        payment_method: body.payment_method
      };
      state.orders.unshift(order);
      saveDemoState(state);
      return { order_id: order.id };
    }
    return { orders: clone(state.orders) };
  }

  if (path === '/bills') {
    const status = params.get('status') || '';
    const search = (params.get('search') || '').toLowerCase();
    const bills = state.bills.filter((bill) => {
      const matchesStatus = !status || bill.status === status;
      const matchesSearch =
        !search ||
        bill.description.toLowerCase().includes(search) ||
        bill.invoice_no.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    });
    return { bills: clone(bills) };
  }

  const billPayMatch = path.match(/^\/bills\/(\d+)\/pay$/);
  if (billPayMatch) {
    const bill = state.bills.find((item) => item.id === Number(billPayMatch[1]));
    if (bill) {
      bill.status = 'paid';
      bill.payment_method = body.payment_method;
      bill.paid_at = new Date().toISOString().slice(0, 10);
      saveDemoState(state);
    }
    return { ok: true };
  }

  const billMatch = path.match(/^\/bills\/(\d+)$/);
  if (billMatch) {
    return clone(state.bills.find((bill) => bill.id === Number(billMatch[1])));
  }

  if (path === '/notifications') {
    return { notifications: clone(state.notifications) };
  }

  if (path === '/notifications/read-all') {
    state.notifications.forEach((item) => {
      item.is_read = true;
    });
    saveDemoState(state);
    return { ok: true };
  }

  const notificationMatch = path.match(/^\/notifications\/(\d+)(?:\/read)?$/);
  if (notificationMatch) {
    const id = Number(notificationMatch[1]);
    if (method === 'DELETE') {
      state.notifications = state.notifications.filter((item) => item.id !== id);
    } else {
      const notification = state.notifications.find((item) => item.id === id);
      if (notification) notification.is_read = true;
    }
    saveDemoState(state);
    return { ok: true };
  }

  if (path === '/emergency/contacts') {
    if (method === 'POST') {
      if (body.is_primary) {
        state.contacts.forEach((item) => {
          item.is_primary = false;
        });
      }
      state.contacts.push({ id: Date.now(), ...body });
      saveDemoState(state);
      return { ok: true };
    }
    return { contacts: clone(state.contacts) };
  }

  const contactMatch = path.match(/^\/emergency\/contacts\/(\d+)$/);
  if (contactMatch && method === 'DELETE') {
    state.contacts = state.contacts.filter((item) => item.id !== Number(contactMatch[1]));
    saveDemoState(state);
    return { ok: true };
  }

  if (path === '/emergency/sos') return { ok: true };

  if (path === '/emergency/hospitals') {
    return {
      hospitals: [
        { name: 'City Care Hospital', address: 'Baner Road', distance: 1.8, phone: '+9110800800' },
        { name: 'MediLife Emergency Centre', address: 'Aundh', distance: 3.2, phone: '+9110900900' }
      ]
    };
  }

  return {};
}

async function api(method, endpoint, body = null, isForm = false) {
  if (isDemoMode()) return demoApi(method, endpoint, body);

  const headers = {};
  const token = auth.getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isForm) headers['Content-Type'] = 'application/json';

  const opts = { method, headers };
  if (body) opts.body = isForm ? body : JSON.stringify(body);

  try {
    const res = await fetch(API + endpoint, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
  } catch (err) {
    console.error(`[API] ${method} ${endpoint}:`, err.message);
    if (
      err instanceof TypeError ||
      err.message.includes('fetch') ||
      err.message.includes('NetworkError')
    ) {
      throw new Error('Backend server is not running. Start it on http://localhost:8000 and try again.');
    }
    throw err;
  }
}

const GET = (ep) => api('GET', ep);
const POST = (ep, body, isForm) => api('POST', ep, body, isForm);
const PUT = (ep, body) => api('PUT', ep, body);
const DEL = (ep) => api('DELETE', ep);

function toast(msg, type = 'default', duration = 3500) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = `toast toast-${type} show`;
  setTimeout(() => el.classList.remove('show'), duration);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

function initTabs(containerSel) {
  document.querySelectorAll(`${containerSel} .tab-btn`).forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(`${containerSel} .tab-btn`).forEach((item) => item.classList.remove('active'));
      document.querySelectorAll(`${containerSel} .tab-pane`).forEach((pane) => pane.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById(target);
      if (pane) pane.classList.add('active');
    });
  });
}

function initAuthTabs() {
  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.form;
      document.querySelectorAll('.auth-tab').forEach((item) => item.classList.remove('active'));
      document.querySelectorAll('.auth-form-pane').forEach((pane) => pane.classList.remove('active'));
      tab.classList.add('active');
      const pane = document.getElementById(target);
      if (pane) pane.classList.add('active');
    });
  });
}

function requireAuth() {
  const path = window.location.pathname;
  const onAuthPage = path.endsWith('index.html') || path.endsWith('/');
  if (!auth.getToken() && !onAuthPage) {
    window.location.href = 'index.html';
  }
}

function isDemoMode() {
  return auth.getToken() === 'demo-token';
}

function populateSidebarUser() {
  const user = auth.getUser();
  if (!user) return;
  const nameEl = document.getElementById('sidebar-user-name');
  const avatarEl = document.getElementById('sidebar-avatar');
  if (nameEl) nameEl.textContent = user.name || 'Patient';
  if (avatarEl) avatarEl.textContent = (user.name || 'P').charAt(0).toUpperCase();
}

function fmtDate(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

function downloadTextFile(filename, content, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function syncNotificationIndicators() {
  if (!auth.getToken()) return;
  try {
    const data = await GET('/notifications');
    const notifications = Array.isArray(data) ? data : data.notifications || [];
    const unreadCount = notifications.filter((item) => !item.is_read).length;

    document.querySelectorAll('.nav-badge').forEach((badge) => {
      if (badge.id === 'cart-count') return;
      badge.textContent = unreadCount;
      badge.style.display = unreadCount ? 'inline-flex' : 'none';
    });

    document.querySelectorAll('.notif-dot').forEach((dot) => {
      dot.style.display = unreadCount ? 'block' : 'none';
    });
  } catch {}
}

function logoutAllSessions() {
  const rememberedEmail = getRememberedEmail();
  auth.clear();
  localStorage.removeItem(DEMO_STORE_KEY);
  if (rememberedEmail) rememberEmail(rememberedEmail);
  window.location.href = 'index.html';
}

document.addEventListener('click', (event) => {
  if (event.target.classList.contains('modal-overlay')) {
    event.target.classList.remove('active');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  populateSidebarUser();
  initTabs('.page-tabs');
  syncNotificationIndicators();
});
