# 🚀 COMPLETE SETUP & TROUBLESHOOTING GUIDE

## ⚡ Quick Start (5 Minutes)

Your app is **ALREADY RUNNING** at: **http://localhost:8080**

But before testing, you need to set up the database. Follow these steps:

---

## 🔧 STEP 1: Go to Setup Page

### Auto-Diagnostic & Setup Guide:

Open your browser and go to:

```
http://localhost:8080/admin/setup
```

This page will:
✅ Check if your Supabase connection is working  
✅ Verify if databases tables exist  
✅ Provide copy-paste SQL for missing tables  
✅ Guide you through the entire setup

---

## 📋 MANUAL SETUP (If Auto-Setup Doesn't Work)

### Option 1: Using the Setup Page (Recommended)

1. Go to **http://localhost:8080/admin/setup**
2. It will show you what's missing
3. Copy the SQL code shown
4. Paste it into Supabase SQL Editor
5. Run it and verify success

### Option 2: Manual SQL Setup

#### Go to Supabase:

```
https://app.supabase.com
→ Select your project: "nkivzpybxkejxdvjqkjw"
→ Click "SQL Editor" (left sidebar)
→ Click "New Query"
```

#### Step 1: Run Table Creation SQL

Paste and run this code first:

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

-- Create indices for performance
CREATE INDEX IF NOT EXISTS idx_doctors_department_id ON doctors(department_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_department_id ON appointments(department_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_phone ON appointments(patient_phone);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);

-- Enable Row Level Security (Important!)
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies - ALLOW PUBLIC ACCESS (Critical!)
DROP POLICY IF EXISTS "Allow all for authenticated users" ON departments;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON doctors;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON appointments;

CREATE POLICY "Allow public read" ON departments FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON doctors FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON appointments FOR UPDATE USING (true);
```

⏳ **Wait for success** (green checkmark)

---

#### Step 2: Seed Sample Data

Click "New Query" and paste this:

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
```

⏳ **Wait for success**

---

## ✅ VERIFICATION

### Go to Supabase Table Editor:

```
Supabase Dashboard
→ Table Editor (left sidebar)
→ You should see:
  ✅ departments (7 rows)
  ✅ doctors (9 rows)
  ✅ appointments (0 rows - will fill when users book)
```

---

## 🧪 TEST THE APP

### 1. Book an Appointment:

```
http://localhost:8080/patient/book
```

Expected steps:

1. **Select a Department** (loads from database)
2. **Select a Doctor** (filters by department)
3. **Select Date & Time** (shows available slots)
4. **Confirm** (get token number)

### 2. Verify Appointment Saved:

```
Supabase Dashboard
→ Table Editor
→ Click "appointments" table
→ See your booked appointment
```

---

## ❌ TROUBLESHOOTING

### Problem: "No departments showing"

**Solution:**

- [ ] Run SQL to create tables (Step 1 above)
- [ ] Run SQL to seed data (Step 2 above)
- [ ] Go to Supabase Table Editor and verify data exists
- [ ] Refresh the app: `Ctrl+Shift+R` or `Cmd+Shift+R`

### Problem: "Can't connect to database"

**Solution:**

- [ ] Check your `.env` file has correct Supabase credentials
- [ ] Verify you selected the correct Supabase project
- [ ] Check that VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are set
- [ ] Go to http://localhost:8080/admin/setup to run diagnostics

### Problem: "RLS policy errors"

**Solution:**

- [ ] Run the SQL above - it includes RLS policy creation
- [ ] Make sure to DROP old policies first (the SQL does this)
- [ ] Verify policies are created in Supabase: Authentication → Policies

### Problem: "Google Maps not showing"

**Solution:**

- [ ] Maps require no API key for embed
- [ ] Scroll down on home page to see the map
- [ ] Works in any browser - no special setup needed

---

## 🎯 API & Architecture

### Frontend

- **Framework:** React 18 + TypeScript
- **UI Library:** shadcn/ui + Tailwind CSS
- **State:** React Query + Context API
- **Running on:** http://localhost:8080

### Backend

- **Database:** Supabase PostgreSQL
- **Auth:** Supabase Auth (with RLS policies)
- **API:** Supabase REST API
- **All data calls are automatic** - no manual API setup needed!

### How the Booking Flow Works:

```
User selects department
     ↓
React Query calls: departmentService.getDepartments()
     ↓
Supabase returns departments (via REST API)
     ↓
Doctor dropdown filters by department_id
     ↓
On slot selection: appointmentService.createAppointment()
     ↓
Supabase inserts to appointments table
     ↓
Token generated automatically (RRDCH-XXXX format)
     ↓
User sees success confirmation
```

---

## 📞 CONNECTIONS ARE WORKING IF:

✅ http://localhost:8080/ loads without errors  
✅ http://localhost:8080/admin/setup shows "All Set!"  
✅ Departments appear in dropdown when booking  
✅ Doctors filter by department  
✅ Appointment saves with token number  
✅ Data appears in Supabase Table Editor  
✅ Google Maps shows on home page

---

## 🚀 NEXT STEPS

1. ✅ Save SQL from setup page / COPY_PASTE_SQL.md
2. ✅ Go to http://localhost:8080/admin/setup
3. ✅ Follow the steps in the setup guide
4. ✅ Test booking: http://localhost:8080/patient/book
5. ✅ Verify in Supabase dashboard
6. ✅ Everything working? You're done! 🎉

---

## 💡 KEY POINTS

- **No manual API setup needed** - everything is pre-configured
- **RLS policies MUST allow public access** (the SQL above does this)
- **Database tables must exist** in Supabase (the SQL creates them)
- **All connections are automatic** via Supabase JS client
- **Google Maps embed needs no API key** - just works!
- **Appointment booking has fallback** - even works offline with mock data

---

**Stuck?** Check:

1. http://localhost:8080/admin/setup (comprehensive diagnostics)
2. Browser console (F12) - shows any errors
3. Supabase dashboard - verify tables and data
4. .env file - confirm credentials are correct

Good luck! 🎉
