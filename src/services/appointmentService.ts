import { localDB } from "./localDB";

type Appointment = any;
type AppointmentInsert = any;

export const appointmentService = {
  async getAppointments() {
    return Promise.resolve(localDB.getAppointments());
  },

  async getAppointmentsByPatient(patientPhone: string) {
    const all = localDB.getAppointments();
    return Promise.resolve(all.filter((a: any) => a.patient_phone === patientPhone));
  },

  async getAppointmentsByDoctor(doctorId: string) {
    const all = localDB.getAppointments();
    return Promise.resolve(all.filter((a: any) => a.doctor_id === doctorId));
  },

  async getAppointmentsByDate(date: string) {
    const all = localDB.getAppointments();
    return Promise.resolve(all.filter((a: any) => a.appointment_date === date));
  },

  async getAppointment(id: string) {
    const all = localDB.getAppointments();
    const appt = all.find((a: any) => a.id === id);
    if (!appt) throw new Error("Not found");
    return Promise.resolve(appt);
  },

  async createAppointment(appointment: AppointmentInsert) {
    const token = appointment.token_number || `RRDCH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppt = { ...appointment, token_number: token, status: "confirmed" };
    localDB.addAppointment(newAppt);
    return Promise.resolve(newAppt);
  },

  async updateAppointment(id: string, updates: Partial<AppointmentInsert>) {
    localDB.updateAppointmentStatus(id, updates.status || "confirmed");
    return Promise.resolve({ id, ...updates });
  },

  async cancelAppointment(id: string) {
    localDB.updateAppointmentStatus(id, "cancelled");
    return Promise.resolve({ id, status: "cancelled" });
  },

  async deleteAppointment(id: string) {
    const all = localDB.getAppointments().filter((a: any) => a.id !== id);
    localDB.saveAppointments(all);
    return Promise.resolve();
  },
};
