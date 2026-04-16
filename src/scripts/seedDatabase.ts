// Run this to populate your database with sample data
// Execute in browser console or as a script

import { supabase } from "@/integrations/supabase/client";

export const seedDatabaseWithSampleData = async () => {
  try {
    console.log("🌱 Starting database seed...");

    // Sample Departments
    const departments = [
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

    // Sample Doctors
    const doctors = [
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

    // Insert Departments
    console.log("📚 Inserting departments...");
    const { error: deptError } = await supabase
      .from("departments")
      .insert(departments);

    if (deptError) {
      console.error("❌ Error inserting departments:", deptError);
    } else {
      console.log("✅ Departments inserted successfully");
    }

    // Insert Doctors
    console.log("👨‍⚕️ Inserting doctors...");
    const { error: docError } = await supabase
      .from("doctors")
      .insert(doctors);

    if (docError) {
      console.error("❌ Error inserting doctors:", docError);
    } else {
      console.log("✅ Doctors inserted successfully");
    }

    // Create available slots for each doctor (next 7 days)
    console.log("⏰ Creating available time slots...");
    const slots = [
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

    const appointmentSlots = [];
    for (let docIndex = 0; docIndex < doctors.length; docIndex++) {
      for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
        const date = new Date();
        date.setDate(date.getDate() + dayOffset);
        const dateStr = date.toISOString().split("T")[0];

        for (let slotIndex = 0; slotIndex < slots.length; slotIndex++) {
          appointmentSlots.push({
            id: `slot-${docIndex}-${dayOffset}-${slotIndex}`,
            doctor_id: doctors[docIndex].id,
            available_date: dateStr,
            time_slot: slots[slotIndex],
            is_available: true
          });
        }
      }
    }

    const { error: slotError } = await supabase
      .from("appointment_slots")
      .insert(appointmentSlots);

    if (slotError) {
      console.error("❌ Error inserting slots:", slotError);
    } else {
      console.log(`✅ ${appointmentSlots.length} appointment slots created`);
    }

    console.log("🎉 Database seeding completed successfully!");
    return { success: true };
  } catch (error) {
    console.error("❌ Seed error:", error);
    return { success: false, error };
  }
};
