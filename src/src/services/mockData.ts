// Mock data for testing when API is down
// This allows full feature testing without database

export const mockDepartments = [
  {
    id: "dept-001",
    name_en: "Orthodontics",
    name_kn: "ಆರ್ಥೊಡಾಂಟಿಕ್ಸ್",
    description_en: "Teeth alignment and bite correction",
    description_kn: "ಹಲ್ಲುಗಳ ಜೋಡಣೆ ಮತ್ತು ಕಚ್ಚುವಿಕೆ ತಿದ್ದುವಿಕೆ"
  },
  {
    id: "dept-002",
    name_en: "Oral Surgery",
    name_kn: "ಓರಲ್ ಸರ್ಜರಿ",
    description_en: "Surgical procedures and extractions",
    description_kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಹೊರತೆಗೆಯುವಿಕೆ"
  },
  {
    id: "dept-003",
    name_en: "Pediatric Dentistry",
    name_kn: "ಶಿಶು ದಂತೋಪಚಾರ",
    description_en: "Children's dental care",
    description_kn: "ಮಕ್ಕಳ ಹಲ್ಲಿನ ನಿರ್ವಾಹ"
  },
  {
    id: "dept-004",
    name_en: "Periodontics",
    name_kn: "ಪೆರಿಯೊಡಾಂಟಿಕ್ಸ್",
    description_en: "Gum and root treatment",
    description_kn: "ಬೀರುಳ್ಳು ಮತ್ತು ಬೇರಿನ ಚಿಕಿತ್ಸೆ"
  },
  {
    id: "dept-005",
    name_en: "Prosthodontics",
    name_kn: "ಪ್ರೋಸ್ಥೋಡೋನ್ಟಿಕ್ಸ್",
    description_en: "Dental implants and bridges",
    description_kn: "ದಂತ ಸಂರೋಪಣೆ ಮತ್ತು ಸೇತುವೆ"
  },
  {
    id: "dept-006",
    name_en: "Conservative Dentistry",
    name_kn: "ರಕ್ಷಣಾತ್ಮಕ ದಂತೋಪಚಾರ",
    description_en: "Fillings and cavity treatment",
    description_kn: "ತುಂಬುವಿಕೆ ಮತ್ತು ಕುಳಿ ಚಿಕಿತ್ಸೆ"
  }
];

export const mockDoctors = [
  {
    id: "doc-001",
    name: "Dr. Rajesh Kumar",
    specialization: "Orthodontist",
    department_id: "dept-001",
    email: "rajesh@rrdch.edu.in",
    phone: "+91 80 2860 0001",
    qualification: "BDS, MDS Orthodontics",
    experience_years: 10
  },
  {
    id: "doc-002",
    name: "Dr. Priya Sharma",
    specialization: "Oral Surgeon",
    department_id: "dept-002",
    email: "priya@rrdch.edu.in",
    phone: "+91 80 2860 0002",
    qualification: "BDS, MDS Oral Surgery",
    experience_years: 8
  },
  {
    id: "doc-003",
    name: "Dr. Anjali Singh",
    specialization: "Pediatric Dentist",
    department_id: "dept-003",
    email: "anjali@rrdch.edu.in",
    phone: "+91 80 2860 0003",
    qualification: "BDS, MDS Pediatric Dentistry",
    experience_years: 6
  },
  {
    id: "doc-004",
    name: "Dr. Arun Patel",
    specialization: "Periodontist",
    department_id: "dept-004",
    email: "arun@rrdch.edu.in",
    phone: "+91 80 2860 0004",
    qualification: "BDS, MDS Periodontics",
    experience_years: 12
  },
  {
    id: "doc-005",
    name: "Dr. Meera Gupta",
    specialization: "Prosthodontist",
    department_id: "dept-005",
    email: "meera@rrdch.edu.in",
    phone: "+91 80 2860 0005",
    qualification: "BDS, MDS Prosthodontics",
    experience_years: 9
  },
  {
    id: "doc-006",
    name: "Dr. Vikram Reddy",
    specialization: "Conservative Dentist",
    department_id: "dept-006",
    email: "vikram@rrdch.edu.in",
    phone: "+91 80 2860 0006",
    qualification: "BDS, MDS Conservative Dentistry",
    experience_years: 7
  }
];

export const mockTimeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM"
];

// Simulate API response time (0ms for instant testing)
const MOCK_DELAY = 0;

export const mockDepartmentService = {
  async getDepartments() {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    return mockDepartments;
  },

  async getDepartment(id: string) {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    return mockDepartments.find(d => d.id === id);
  }
};

export const mockDoctorService = {
  async getDoctorsByDepartment(departmentId: string) {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    return mockDoctors.filter(d => d.department_id === departmentId);
  },

  async getAvailableSlots(doctorId: string, date: string) {
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
    return mockTimeSlots.map((slot, idx) => ({
      id: `slot-${doctorId}-${date}-${idx}`,
      doctor_id: doctorId,
      available_date: date,
      time_slot: slot,
      is_available: true
    }));
  }
};
