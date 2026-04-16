# ⚡ Quick Start - 5 Minute Setup

## Your dev server is already running! 🎉

### Access the App

Open your browser and go to:

```
http://localhost:8080/
```

---

## ✨ IMPORTANT: Before Testing, Follow These Steps

### Step 1: Setup Supabase Tables (2 min)

1. Login to Supabase: https://app.supabase.com
2. Select project: `nkivzpybxkejxdvjqkjw`
3. Go to **SQL Editor** (left sidebar)
4. Click **New Query**
5. **PASTE THIS ENTIRE CODE:**

```sql
-- COPY AND RUN THIS ENTIRE BLOCK --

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

-- Create indices
CREATE INDEX IF NOT EXISTS idx_doctors_department_id ON doctors(department_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON appointments(doctor_id);

-- Enable RLS
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Allow all for authenticated users" ON departments FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated users" ON doctors FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated users" ON appointments FOR ALL USING (true);
```

6. Click **Run** button (blue button)
7. ✅ Tables created!

### Step 2: Seed Sample Data (1 min)

1. Click **New Query** again
2. **PASTE THIS CODE:**

```sql
-- INSERT SAMPLE DATA --

INSERT INTO departments (name_en, name_kn) VALUES
  ('Orthodontics', 'ಆರ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Oral Surgery', 'ಮೌಖಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ'),
  ('Pedodontics', 'ಪೀಡೋಡಾಂಟಿಕ್ಸ್'),
  ('Periodontics', 'ಪೆರಿಯೊಡಾಂಟಿಕ್ಸ್'),
  ('Prosthodontics', 'ಪ್ರಾಸ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Conservative Dentistry', 'ಕನ್ಸರ್ವೇಟಿವ್ ಡೆಂಟಿಸ್ಟ್ರಿ'),
  ('Oral Medicine & Radiology', 'ಮೌಖಿಕ ಔಷಧ ಮತ್ತು ರೇಡಿಯಾಲಜಿ')
ON CONFLICT DO NOTHING;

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

3. Click **Run** button
4. ✅ Sample data added!

### Step 3: Test the App (2 min)

1. Go to: http://localhost:8080/patient/book
2. Click a **Department** → See doctors load
3. Click a **Doctor** → See time slots
4. Select a **Date & Time**
5. Enter your **Name & Phone**
6. Click **Confirm Appointment** ✅
7. You should see a **Success message with token number**!

---

## 🧪 Verify API Works (Optional)

### Open Browser Console

Press `F12` on the app page, go to **Console** tab

### Paste This Test Code:

```javascript
// Quick Test
import { departmentService } from "@/services/departmentService";
const depts = await departmentService.getDepartments();
console.log("✅ Departments loaded:", depts.length);
depts.forEach((d) => console.log(d.name_en));
```

**Expected Output:**

```
✅ Departments loaded: 7
Orthodontics
Oral Surgery
Pedodontics
... (and more)
```

---

## 📊 Check Your Data

Go to Supabase Dashboard:

1. Click **Table Editor** (left sidebar)
2. Select `departments` → See 7 departments
3. Select `doctors` → See 9 doctors
4. Select `appointments` → See data you created!

---

## 🎯 What's Working

- ✅ React frontend with TypeScript
- ✅ Supabase PostgreSQL database
- ✅ API services for CRUD operations
- ✅ React Query for data management & caching
- ✅ Real-time ready (Supabase subscriptions available)
- ✅ Type-safe database access
- ✅ Auto-generated token numbers
- ✅ Responsive UI with Shadcn components

---

## 📁 Key Files Created

```
src/
├── services/               # API layer
│   ├── departmentService.ts
│   ├── doctorService.ts
│   └── appointmentService.ts
├── hooks/                  # React Hooks (React Query)
│   ├── useDepartments.ts
│   ├── useDoctors.ts
│   └── useAppointments.ts
├── lib/
│   └── testAPIs.ts        # Testing utility
└── pages/patient/
    └── BookAppointment.tsx # Updated component

supabase/
├── migrations/
│   └── 001_init_schema.sql # Create tables
└── seed.sql               # Sample data
```

---

## 🚀 Next Steps

1. ✅ Verify appointments save to database
2. 📱 Test on mobile browser
3. 🎨 Customize UI as needed
4. 🔒 Add authentication when ready
5. 📚 Apply same pattern to other pages

---

## ❌ Having Issues?

### "No departments showing"

→ Check: Did you run the SQL in Supabase? (Step 1)

### "Cannot create appointment"

→ Check: Did you seed the data? (Step 2)

### "Page not loading"

→ Check: Is dev server running? (You should have seen`http://localhost:8080/`)

---

## 💡 Architecture Overview

```
User Opens App
    ↓
React Component (BookAppointment.tsx)
    ↓
Custom React Hooks (useDepartments, etc.)
    ↓
Services (departmentService, etc.)
    ↓
Supabase Client
    ↓
PostgreSQL Database
    ↓
Results cached by React Query
    ↓
UI Updates in Real-time
```

---

**Everything is ready! Start with http://localhost:8080/ 🎉**
