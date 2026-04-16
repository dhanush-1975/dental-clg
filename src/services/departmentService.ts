import { mockDepartments } from "./mockData";

type Department = any;

export const departmentService = {
  async getDepartments() {
    return Promise.resolve(mockDepartments as Department[]);
  },

  async getDepartment(id: string) {
    const mockDept = mockDepartments.find(d => d.id === id);
    if (mockDept) return Promise.resolve(mockDept as Department);
    throw new Error('Department not found');
  },
};
