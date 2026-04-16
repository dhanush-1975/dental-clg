# Smart Dental Care Connect - Frontend-Backend Integration Guide

## 🎯 Overview

Your frontend is now properly connected to Supabase backend with a clean service-based architecture using React Query for data management.

## 📂 File Structure Created

### Services Layer (`src/services/`)

- **departmentService.ts** - Handles all department operations (CRUD)
- **doctorService.ts** - Manages doctors and available time slots
- **appointmentService.ts** - Handles appointment booking and management

### Custom Hooks (`src/hooks/`)

- **useDepartments.ts** - React Query hooks for department data fetching
- **useDoctors.ts** - React Query hooks for doctors and slots
- **useAppointments.ts** - React Query hooks for appointment operations

### Updated Components

- **BookAppointment.tsx** - Now uses backend data instead of hardcoded values

## 🗄️ Supabase Database Schema

You need to create the following tables in your Supabase project:

### 1. Departments Table

```sql
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en VARCHAR NOT NULL,
  name_kn VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 2. Doctors Table

```sql
CREATE TABLE doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id),
  specialization VARCHAR,
  available_slots TEXT[] DEFAULT ARRAY['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'],
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Appointments Table

```sql
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name VARCHAR NOT NULL,
  patient_phone VARCHAR NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id),
  doctor_id UUID NOT NULL REFERENCES doctors(id),
  appointment_date DATE NOT NULL,
  time_slot VARCHAR NOT NULL,
  token_number VARCHAR NOT NULL,
  status VARCHAR DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### 4. Users Table (Optional - for authentication)

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  role VARCHAR DEFAULT 'patient' CHECK (role IN ('patient', 'student', 'admin', 'doctor')),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 How to Use

### 1. Import Services

```typescript
import { departmentService } from "@/services/departmentService";
import { doctorService } from "@/services/doctorService";
import { appointmentService } from "@/services/appointmentService";
```

### 2. Use Custom Hooks in Components

```typescript
import { useDepartments } from "@/hooks/useDepartments";
import { useDoctorsByDepartment, useAvailableSlots } from "@/hooks/useDoctors";
import { useCreateAppointment } from "@/hooks/useAppointments";

const MyComponent = () => {
  const { data: departments, isLoading } = useDepartments();
  const { data: doctors } = useDoctorsByDepartment(selectedDept);
  const { mutate: createAppointment } = useCreateAppointment();

  // Use data and mutate function
};
```

### 3. Data Flow

```
Component → Hook → Service → Supabase → Response
   ↓              ↓         ↓
State Update ← Cache Update ← Response
```

## 🔄 React Query Benefits

- **Automatic Caching** - Data is cached by query key
- **Background Refetching** - Stale data is automatically refetched
- **Optimistic Updates** - UI updates before server response
- **Error Handling** - Built-in error management
- **Loading States** - Easy access to loading/pending states

## 📝 Translation Keys Needed

Add these keys to your language files (`en.json`, `kn.json`):

```json
{
  "appt": {
    "selectDept": "Select Department",
    "selectDoctor": "Select Doctor",
    "selectSlot": "Select Time Slot",
    "confirm": "Confirm Appointment",
    "token": "Token",
    "patient": "Patient",
    "department": "Department",
    "doctor": "Doctor",
    "date": "Date",
    "time": "Time",
    "notificationSent": "Notification sent to",
    "print": "Print Token",
    "booked": "Appointment Booked",
    "fillDetails": "Please fill in all required details",
    "selectDate": "Select Date",
    "availableSlots": "Available Slots",
    "noSlots": "No available slots for this date",
    "patientName": "Patient Name",
    "phone": "Phone Number",
    "summary": "Booking Summary",
    "dateTime": "Date & Time",
    "booking": "Booking..."
  }
}
```

## 🔧 Next Steps

1. **Create Supabase Tables** - Use the SQL above in your Supabase SQL editor
2. **Seed Sample Data** - Add departments and doctors
3. **Test the Integration** - Run the app and test appointment booking
4. **Connect Other Pages** - Apply the same pattern to other features
5. **Add Authentication** - Implement user login with Supabase Auth

## 📚 Example: Using Services Directly

```typescript
// Get all departments
const depts = await departmentService.getDepartments();

// Get doctors for a department
const doctors = await doctorService.getDoctorsByDepartment("dept-id");

// Get available slots
const slots = await doctorService.getAvailableSlots("doctor-id", "2024-04-20");

// Create appointment
const appointment = await appointmentService.createAppointment({
  patient_name: "John Doe",
  patient_phone: "9876543210",
  department_id: "dept-id",
  doctor_id: "doctor-id",
  appointment_date: "2024-04-20",
  time_slot: "10:00 AM",
  status: "pending",
});
```

## 🐛 Troubleshooting

**Issue**: Data not loading

- Check Supabase URL and key in `.env`
- Verify table names and column names match
- Check browser console for errors

**Issue**: Appointments not saving

- Ensure all required fields are provided
- Check doctor_id and department_id exist in database
- Verify row-level security (RLS) policies

**Issue**: Types errors in TypeScript

- Run `npm run build` to check for type issues
- The types are auto-generated in `types.ts`

## 📖 Documentation Links

- [Supabase Docs](https://supabase.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
