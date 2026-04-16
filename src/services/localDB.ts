export const DB_KEYS = {
  APPOINTMENTS: 'smartcare_appointments',
  AUTH: 'smartcare_auth',
};

// Seed initial mock appointments if none exist
const DEFAULT_APPOINTMENTS = [
  { id: "1", patient_name: "Ramesh K.", patient_phone: "9876543210", department_id: "orthodontics", doctor_id: "doc1", appointment_date: new Date().toISOString().split('T')[0], time_slot: "10:00", status: "confirmed", created_at: new Date().toISOString() },
  { id: "2", patient_name: "Sunita M.", patient_phone: "9876543211", department_id: "oralSurgery", doctor_id: "doc2", appointment_date: new Date().toISOString().split('T')[0], time_slot: "10:30", status: "confirmed", created_at: new Date().toISOString() }
];

export const localDB = {
  getAppointments: () => {
    const data = localStorage.getItem(DB_KEYS.APPOINTMENTS);
    if (!data) {
      localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
      return DEFAULT_APPOINTMENTS;
    }
    return JSON.parse(data);
  },
  
  saveAppointments: (data: any[]) => {
    localStorage.setItem(DB_KEYS.APPOINTMENTS, JSON.stringify(data));
  },
  
  addAppointment: (appointment: any) => {
    const appointments = localDB.getAppointments();
    appointments.unshift({
      ...appointment,
      id: `appt_${Date.now()}`,
      created_at: new Date().toISOString()
    });
    localDB.saveAppointments(appointments);
  },
  
  updateAppointmentStatus: (id: string, status: string) => {
    const appointments = localDB.getAppointments();
    const idx = appointments.findIndex((a: any) => a.id === id);
    if (idx > -1) {
      appointments[idx].status = status;
      localDB.saveAppointments(appointments);
    }
  },

  // Auth Handling
  setAuth: (role: string, email: string) => {
    localStorage.setItem(DB_KEYS.AUTH, JSON.stringify({ role, email, timestamp: Date.now() }));
  },
  
  getAuth: () => {
    const auth = localStorage.getItem(DB_KEYS.AUTH);
    return auth ? JSON.parse(auth) : null;
  },
  
  logout: () => {
    localStorage.removeItem(DB_KEYS.AUTH);
  }
};
