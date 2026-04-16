import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { doctorService } from '@/services/doctorService';
import type { Database } from '@/integrations/supabase/types';

type DoctorInsert = Database['public']['Tables']['doctors']['Insert'];

export const useDoctors = () => {
  return useQuery({
    queryKey: ['doctors'],
    queryFn: () => doctorService.getDoctors(),
  });
};

export const useDoctorsByDepartment = (departmentId: string) => {
  return useQuery({
    queryKey: ['doctors', departmentId],
    queryFn: () => doctorService.getDoctorsByDepartment(departmentId),
    enabled: !!departmentId,
  });
};

export const useDoctor = (id: string) => {
  return useQuery({
    queryKey: ['doctors', id],
    queryFn: () => doctorService.getDoctor(id),
    enabled: !!id,
  });
};

export const useAvailableSlots = (doctorId: string, date: string) => {
  return useQuery({
    queryKey: ['availableSlots', doctorId, date],
    queryFn: () => doctorService.getAvailableSlots(doctorId, date),
    enabled: !!doctorId && !!date,
  });
};

export const useCreateDoctor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (doctor: DoctorInsert) => doctorService.createDoctor(doctor),
    onSuccess: (_, doctor) => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
      queryClient.invalidateQueries({ queryKey: ['doctors', doctor.department_id] });
    },
  });
};

export const useUpdateDoctor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<DoctorInsert> }) =>
      doctorService.updateDoctor(id, updates),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
      queryClient.invalidateQueries({ queryKey: ['doctors', id] });
    },
  });
};

export const useDeleteDoctor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => doctorService.deleteDoctor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
    },
  });
};
