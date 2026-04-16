import { supabase } from "@/integrations/supabase/client";
import { mockDepartments } from "./mockData";
import type { Database } from "@/integrations/supabase/types";

type Department = Database['public']['Tables']['departments']['Row'];
type DepartmentInsert = Database['public']['Tables']['departments']['Insert'];

export const departmentService = {
  // Get all departments
  async getDepartments() {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .order('name_en', { ascending: true });

      if (error) {
        console.warn('⚠️ Supabase error, using mock data:', error.message);
        return mockDepartments as Department[];
      }
      
      // If data is empty, use mock data
      if (!data || data.length === 0) {
        console.info('ℹ️ No departments in database, using mock data');
        return mockDepartments as Department[];
      }
      
      return data as Department[];
    } catch (err) {
      console.warn('⚠️ Connection error, using mock data:', err);
      return mockDepartments as Department[];
    }
  },

  // Get single department
  async getDepartment(id: string) {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        // Try mock data
        const mockDept = mockDepartments.find(d => d.id === id);
        if (mockDept) return mockDept as Department;
        throw error;
      }
      return data as Department;
    } catch (err) {
      console.warn('⚠️ Error fetching department:', err);
      const mockDept = mockDepartments.find(d => d.id === id);
      if (mockDept) return mockDept as Department;
      throw err;
    }
  },

  // Create department
  async createDepartment(department: DepartmentInsert) {
    const { data, error } = await supabase
      .from('departments')
      .insert([department])
      .select()
      .single();

    if (error) {
      console.error('Error creating department:', error);
      throw error;
    }
    return data as Department;
  },

  // Update department
  async updateDepartment(id: string, updates: Partial<DepartmentInsert>) {
    const { data, error } = await supabase
      .from('departments')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating department:', error);
      throw error;
    }
    return data as Department;
  },

  // Delete department
  async deleteDepartment(id: string) {
    const { error } = await supabase
      .from('departments')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting department:', error);
      throw error;
    }
  },
};
