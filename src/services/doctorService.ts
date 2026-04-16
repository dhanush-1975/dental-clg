import { mockDoctors, mockTimeSlots } from "./mockData";
import { localDB } from "./localDB";

type Doctor = any;
type DoctorInsert = any;

export const doctorService = {
  async getDoctors() {
    return Promise.resolve(mockDoctors as Doctor[]);
  },

  async getDoctorsByDepartment(departmentId: string) {
    return Promise.resolve(mockDoctors.filter(d => d.department_id === departmentId) as Doctor[]);
  },

  async getDoctor(id: string) {
    const mockDoctor = mockDoctors.find(d => d.id === id);
    if (mockDoctor) return Promise.resolve(mockDoctor as Doctor);
    throw new Error('Doctor not found');
  },

  async createDoctor(doctor: DoctorInsert) {
    return Promise.resolve({ ...doctor, id: `doc_${Date.now()}` });
  },

  async updateDoctor(id: string, updates: Partial<DoctorInsert>) {
    return Promise.resolve({ id, ...updates });
  },

  async deleteDoctor(id: string) {
    return Promise.resolve();
  },

  async getAvailableSlots(doctorId: string, date: string) {
    try {
      const appointments = localDB.getAppointments().filter((a: any) => 
        a.doctor_id === doctorId && 
        a.appointment_date === date && 
        a.status === 'confirmed'
      );

      const bookedSlots = new Set(appointments.map((a: any) => a.time_slot));
      const availableSlots = mockTimeSlots
        .map((slot, idx) => ({
          id: `slot-${doctorId}-${date}-${idx}`,
          doctor_id: doctorId,
          available_date: date,
          time_slot: slot,
          is_available: !bookedSlots.has(slot)
        }))
        .filter(slot => slot.is_available);

      return Promise.resolve(availableSlots);
    } catch (err) {
      return Promise.resolve(mockTimeSlots.map((slot, idx) => ({
        id: `slot-${doctorId}-${date}-${idx}`,
        doctor_id: doctorId,
        available_date: date,
        time_slot: slot,
        is_available: true
      })));
    }
  },
};
