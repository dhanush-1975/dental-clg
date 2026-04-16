/**
 * API Test Utility - Tests all backend APIs
 * Run this from browser console or in your test suite
 */

import { departmentService } from "@/services/departmentService";
import { doctorService } from "@/services/doctorService";
import { appointmentService } from "@/services/appointmentService";

export const testAllAPIs = async () => {
  console.log("🧪 Starting API Tests...\n");

  try {
    // Test 1: Departments
    console.log("1️⃣  Testing Departments API...");
    const departments = await departmentService.getDepartments();
    console.log("✅ Departments fetched:", departments.length, "departments");
    console.table(departments);

    if (departments.length === 0) {
      throw new Error(
        "❌ No departments found. Please seed the database first."
      );
    }

    // Test 2: Doctors by Department
    console.log("\n2️⃣  Testing Doctors API...");
    const deptId = departments[0].id;
    const doctors = await doctorService.getDoctorsByDepartment(deptId);
    console.log(
      "✅ Doctors fetched for",
      departments[0].name_en + ":",
      doctors.length,
      "doctors"
    );
    console.table(doctors);

    // Test 3: Available Slots
    if (doctors.length > 0) {
      console.log("\n3️⃣  Testing Available Slots API...");
      const doctorId = doctors[0].id;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateString = tomorrow.toISOString().split("T")[0];

      const slots = await doctorService.getAvailableSlots(doctorId, dateString);
      console.log(
        "✅ Available slots for",
        doctors[0].name,
        ":",
        slots.length,
        "slots"
      );
      console.log("Slots:", slots);
    }

    // Test 4: Appointments
    console.log("\n4️⃣  Testing Appointments API...");
    const appointments = await appointmentService.getAppointments();
    console.log("✅ Appointments fetched:", appointments.length, "appointments");
    if (appointments.length > 0) {
      console.table(appointments);
    }

    // Test 5: Create Appointment (Test)
    console.log("\n5️⃣  Testing Create Appointment API...");
    if (doctors.length > 0) {
      const newAppointment = await appointmentService.createAppointment({
        patient_name: "Test Patient",
        patient_phone: "9999999999",
        department_id: deptId,
        doctor_id: doctors[0].id,
        appointment_date: new Date()
          .toISOString()
          .split("T")[0],
        time_slot: "10:00 AM",
        status: "pending",
      });
      console.log("✅ Appointment created:", newAppointment);
      console.table(newAppointment);
    }

    // Test 6: Get Appointments by Phone
    console.log("\n6️⃣  Testing Get Appointments By Phone...");
    const myAppointments = await appointmentService.getAppointmentsByPatient(
      "9999999999"
    );
    console.log(
      "✅ Appointments for test patient:",
      myAppointments.length,
      "appointments"
    );

    console.log("\n✅ ALL TESTS PASSED! 🎉");
    console.log("🚀 Your API is working correctly!");
    return true;
  } catch (error) {
    console.error("\n❌ TEST FAILED:", error);
    return false;
  }
};

// Helper function to run tests
export const runTests = async () => {
  const success = await testAllAPIs();
  if (success) {
    console.log(
      "\n📝 Next steps:\n1. Check Supabase dashboard for created data\n2. Start developing with confidence!\n"
    );
  }
};
