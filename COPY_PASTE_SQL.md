![alt text](<WhatsApp Image 2026-04-14 at 10.02.30 PM (2).jpeg>)# 🔧 COPY-PASTE READY: SUPABASE SETUP

## ⚠️ IMPORTANT: Follow these exact steps!

---

## STEP 1️⃣: CREATE TABLES (Copy-paste this)

### Go Here:

```
https://app.supabase.com
→ Select your project
→ Click "SQL Editor" (left sidebar)
→ Click "New Query"
```

### PASTE THIS ENTIRE CODE:

```sql
-- Create departments table
CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_en VARCHAR NOT NULL,
  name_kn VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  specialization VARCHAR,
  available_slots TEXT[] DEFAULT ARRAY[
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
  ],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name VARCHAR NOT NULL,
  patient_phone VARCHAR NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  appointment_date DATE NOT NULL,
  time_slot VARCHAR NOT NULL,
  token_number VARCHAR NOT NULL UNIQUE,
  status VARCHAR DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indices for better performance
CREATE INDEX IF NOT EXISTS idx_doctors_department_id ON doctors(department_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_department_id ON appointments(department_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_phone ON appointments(patient_phone);
CREATE INDEX IF NOT EXISTS idx_appointments_appointment_date ON appointments(appointment_date);

-- Enable Row Level Security
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Allow all for authenticated users" ON departments FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated users" ON doctors FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated users" ON appointments FOR ALL USING (true);
```

### Click: **RUN** button (blue)

⏳ Wait for it to complete...
✅ You should see: "Success" message

---

## STEP 2️⃣: SEED DATA (Copy-paste this)

### Still in SQL Editor:

```
→ Click "New Query" again
```

### PASTE THIS CODE:

```sql
-- Insert sample departments
INSERT INTO departments (name_en, name_kn) VALUES
  ('Orthodontics', 'ಆರ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Oral Surgery', 'ಮೌಖಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ'),
  ('Pedodontics', 'ಪೀಡೋಡಾಂಟಿಕ್ಸ್'),
  ('Periodontics', 'ಪೆರಿಯೊಡಾಂಟಿಕ್ಸ್'),
  ('Prosthodontics', 'ಪ್ರಾಸ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Conservative Dentistry', 'ಕನ್ಸರ್ವೇಟಿವ್ ಡೆಂಟಿಸ್ಟ್ರಿ'),
  ('Oral Medicine & Radiology', 'ಮೌಖಿಕ ಔಷಧ ಮತ್ತು ರೇಡಿಯಾಲಜಿ')
ON CONFLICT DO NOTHING;

-- Insert sample doctors
INSERT INTO doctors (name, department_id, specialization) VALUES
  ('Dr. Ananya Sharma', (SELECT id FROM departments WHERE name_en = 'Orthodontics'), 'Braces & Aligners'),
  ('Dr. Rajesh Kumar', (SELECT id FROM departments WHERE name_en = 'Orthodontics'), 'Interceptive Orthodontics'),
  ('Dr. Priya Reddy', (SELECT id FROM departments WHERE name_en = 'Oral Surgery'), 'Impaction Surgery'),
  ('Dr. Suresh Patil', (SELECT id FROM departments WHERE name_en = 'Oral Surgery'), 'Implantology'),
  ('Dr. Meena Gowda', (SELECT id FROM departments WHERE name_en = 'Pedodontics'), 'Pediatric Dentistry'),
  ('Dr. Vikram Singh', (SELECT id FROM departments WHERE name_en = 'Periodontics'), 'Gum Surgery'),
  ('Dr. Lakshmi Rao', (SELECT id FROM departments WHERE name_en = 'Prosthodontics'), 'Crown & Bridge'),
  ('Dr. Arun Hegde', (SELECT id FROM departments WHERE name_en = 'Conservative Dentistry'), 'Root Canal Treatment'),
  ('Dr. Kavitha Nair', (SELECT id FROM departments WHERE name_en = 'Oral Medicine & Radiology'), 'Oral Diagnosis')
ON CONFLICT DO NOTHING;

-- Optional: Insert sample appointments
INSERT INTO appointments (patient_name, patient_phone, department_id, doctor_id, appointment_date, time_slot, token_number, status) VALUES
  ('Rajesh Kumar', '9876543210',
    (SELECT id FROM departments WHERE name_en = 'Orthodontics'),
    (SELECT id FROM doctors WHERE name = 'Dr. Ananya Sharma'),
    CURRENT_DATE + INTERVAL '2 days', '09:00 AM', 'RRDCH-1001', 'confirmed')
ON CONFLICT DO NOTHING;
```

### Click: **RUN** button (blue)

⏳ Wait for it to complete...
✅ You should see: "Success" message

---

## STEP 3️⃣: VERIFY TABLES CREATED

### Go to: **Table Editor** (left sidebar)

```
You should see dropdown menu with:
✅ departments
✅ doctors
✅ appointments
✅ users (optional)
```

### Click on each table to verify:

```
departments
├─ 7 rows (Orthodontics, Oral Surgery, etc.)
├─ Columns: id, name_en, name_kn, created_at

doctors
├─ 9 rows (Dr. Ananya Sharma, Dr. Rajesh Kumar, etc.)
├─ Columns: id, name, department_id, specialization, available_slots

appointments
├─ 1 row (the sample we inserted)
├─ Columns: All booking details + token
```

✅ All tables exist? Perfect!

---

## STEP 4️⃣: TEST IN YOUR APP

### Open Browser:

```
http://localhost:8080/patient/book
```

### Expected to see:

```
Step 1: Department Selection
├─ Loading spinner
└─ 7 departments (from database!)

Step 2: Doctor Selection
├─ Loading spinner
└─ Doctors for selected department (from database!)

Step 3: Date & Time Selection
├─ Loading spinner
└─ Available time slots (calculated from database!)

Step 4: Confirmation
├─ Fill name and phone
└─ Click "Confirm Appointment"
    └─ See success message with token!
    └─ Appointment now in database!
```

---

## STEP 5️⃣: VERIFY APPOINTMENT SAVED

### Back in Supabase:

```
→ Go to Table Editor
→ Click on "appointments" table
→ See your new appointment with:
   ├─ patient_name: What you entered
   ├─ patient_phone: What you entered
   ├─ doctor_id: Selected doctor
   ├─ appointment_date: Selected date
   ├─ time_slot: Selected time
   ├─ token_number: Auto-generated (RRDCH-XXXX)
   └─ status: pending
```

✅ Everything saved? You did it! 🎉

---

## 🎯 WHAT YOU'VE ACCOMPLISHED

```
✅ Created database tables
✅ Seeded sample data
✅ Verified frontend loads data
✅ Booked appointment via UI
✅ Confirmed data in database
✅ Complete full-stack integration!
```

---

## ❌ TROUBLESHOOTING

### "SQL Error: relation does not exist"

→ Make sure you ran STEP 1 first (create tables)
→ Try running STEP 1 again

### "No departments showing in app"

→ Did you complete STEP 2 (seed data)?
→ Check Supabase Table Editor to verify data exists

### "Can't connect to database"

→ Check .env file has Supabase credentials
→ Check that tables exist in Supabase Table Editor

### "Appointment not saving"

→ Check all fields are filled
→ Check browser console (F12) for errors
→ Verify doctor_id exists in database

---

## ✅ DONE!

Once complete, your app will:

1. ✅ Load departments from database
2. ✅ Load doctors from database
3. ✅ Calculate available slots
4. ✅ Save appointments to database
5. ✅ Generate token numbers
6. ✅ Show success messages

**Total Time: 10 minutes** ⏱️

Now go to: **http://localhost:8080/patient/book** 🚀
