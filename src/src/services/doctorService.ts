import { supabase } from "@/integrations/supabase/client";
import { mockDoctors, mockTimeSlots } from "./mockData";
import type { Database } from "@/integrations/supabase/types";

type Doctor = Database['public']['Tables']['doctors']['Row'];
type DoctorInsert = Database['public']['Tables']['doctors']['Insert'];

export const doctorService = {
  // Get all doctors
  async getDoctors() {
    try {
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .order('name', { ascending: true });

      if (error) {
        console.warn('⚠️ Supabase error, using mock data:', error.message);
        return mockDoctors as Doctor[];
      }

      if (!data || data.length === 0) {
        console.info('ℹ️ No doctors in database, using mock data');
        return mockDoctors as Doctor[];
      }

      return data as Doctor[];
    } catch (err) {
      console.warn('⚠️ Connection error, using mock data:', err);
      return mockDoctors as Doctor[];
    }
  },

  // Get doctors by department
  async getDoctorsByDepartment(departmentId: string) {
    try {
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .eq('department_id', departmentId)
        .order('name', { ascending: true });

      if (error) {
        console.warn('⚠️ Supabase error, using mock data:', error.message);
        return mockDoctors.filter(d => d.department_id === departmentId) as Doctor[];
      }

      if (!data || data.length === 0) {
        console.info('ℹ️ No doctors for this department, using mock data');
        return mockDoctors.filter(d => d.department_id === departmentId) as Doctor[];
      }

      return data as Doctor[];
    } catch (err) {
      console.warn('⚠️ Connection error, using mock data:', err);
      return mockDoctors.filter(d => d.department_id === departmentId) as Doctor[];
    }
  },

  // Get single doctor
  async getDoctor(id: string) {
    try {
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        const mockDoctor = mockDoctors.find(d => d.id === id);
        if (mockDoctor) return mockDoctor as Doctor;
        throw error;
      }
      return data as Doctor;
    } catch (err) {
      console.warn('⚠️ Error fetching doctor:', err);
      const mockDoctor = mockDoctors.find(d => d.id === id);
      if (mockDoctor) return mockDoctor as Doctor;
      throw err;
    }
  },

  // Create doctor
  async createDoctor(doctor: DoctorInsert) {
    const { data, error } = await supabase
      .from('doctors')
      .insert([doctor])
      .select()
      .single();

    if (error) {
      console.error('Error creating doctor:', error);
      throw error;
    }
    return data as Doctor;
  },

  // Update doctor
  async updateDoctor(id: string, updates: Partial<DoctorInsert>) {
    const { data, error } = await supabase
      .from('doctors')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating doctor:', error);
      throw error;
    }
    return data as Doctor;
  },

  // Delete doctor
  async deleteDoctor(id: string) {
    const { error } = await supabase
      .from('doctors')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting doctor:', error);
      throw error;
    }
  },

  // Get available time slots for a doctor on a specific date
  async getAvailableSlots(doctorId: string, date: string) {
    try {
      // Try to get booked appointments from database
      const { data: appointments, error: appointmentError } = await supabase
        .from('appointments')
        .select('time_slot')
        .eq('doctor_id', doctorId)
        .eq('appointment_date', date)
        .eq('status', 'confirmed');

      // If query fails, use all mock slots (no bookings)
      if (appointmentError) {
        console.warn('⚠️ Could not fetch bookings, using all available slots');
        return mockTimeSlots.map((slot, idx) => ({
          id: `slot-${doctorId}-${date}-${idx}`,
          doctor_id: doctorId,
          available_date: date,
          time_slot: slot,
          is_available: true
        }));
      }

      // Filter out booked slots
      const bookedSlots = new Set(appointments?.map(a => a.time_slot) || []);
      const availableSlots = mockTimeSlots
        .map((slot, idx) => ({
          id: `slot-${doctorId}-${date}-${idx}`,
          doctor_id: doctorId,
          available_date: date,
          time_slot: slot,
          is_available: !bookedSlots.has(slot)
        }))
        .filter(slot => slot.is_available);

      return availableSlots;
    } catch (err) {
      console.warn('⚠️ Error fetching slots, using all available:', err);
      // Fallback: return all mock slots
      return mockTimeSlots.map((slot, idx) => ({
        id: `slot-${doctorId}-${date}-${idx}`,
        doctor_id: doctorId,
        available_date: date,
        time_slot: slot,
        is_available: true
      }));
    }
  },
};
