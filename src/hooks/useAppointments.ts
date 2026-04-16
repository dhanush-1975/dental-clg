import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentService } from '@/services/appointmentService';
import type { Database } from '@/integrations/supabase/types';

type AppointmentInsert = Database['public']['Tables']['appointments']['Insert'];

export const useAppointments = () => {
  return useQuery({
    queryKey: ['appointments'],
    queryFn: () => appointmentService.getAppointments(),
  });
};

export const useAppointmentsByPatient = (patientPhone: string) => {
  return useQuery({
    queryKey: ['appointments', 'patient', patientPhone],
    queryFn: () => appointmentService.getAppointmentsByPatient(patientPhone),
    enabled: !!patientPhone,
  });
};

export const useAppointmentsByDoctor = (doctorId: string) => {
  return useQuery({
    queryKey: ['appointments', 'doctor', doctorId],
    queryFn: () => appointmentService.getAppointmentsByDoctor(doctorId),
    enabled: !!doctorId,
  });
};

export const useAppointmentsByDate = (date: string) => {
  return useQuery({
    queryKey: ['appointments', 'date', date],
    queryFn: () => appointmentService.getAppointmentsByDate(date),
    enabled: !!date,
  });
};

export const useAppointment = (id: string) => {
  return useQuery({
    queryKey: ['appointments', id],
    queryFn: () => appointmentService.getAppointment(id),
    enabled: !!id,
  });
};

export const useCreateAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (appointment: AppointmentInsert) =>
      appointmentService.createAppointment(appointment),
    onSuccess: (_, appointment) => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      queryClient.invalidateQueries({
        queryKey: ['appointments', 'patient', appointment.patient_phone],
      });
      queryClient.invalidateQueries({
        queryKey: ['appointments', 'doctor', appointment.doctor_id],
      });
      queryClient.invalidateQueries({
        queryKey: ['appointments', 'date', appointment.appointment_date],
      });
    },
  });
};

export const useUpdateAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<AppointmentInsert> }) =>
      appointmentService.updateAppointment(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};

export const useCancelAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => appointmentService.cancelAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};

export const useDeleteAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => appointmentService.deleteAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};
