# 🚀 Smart Dental Care Connect - Complete Setup & Run Guide

## Prerequisites

- Node.js (v16+)
- Supabase account (free at supabase.com)
- Browser with console access

## Step 1️⃣: Supabase Database Setup

### 1.1 Create Tables & Schema

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project: `nkivzpybxkejxdvjqkjw`
3. Click **SQL Editor** in the left sidebar
4. Create a new query and paste the entire content from:
   - `supabase/migrations/001_init_schema.sql`
5. Click **Run**

✅ Tables created: `departments`, `doctors`, `appointments`, `users`

### 1.2 Seed Sample Data

1. In SQL Editor, create another query
2. Paste the entire content from: `supabase/seed.sql`
3. Click **Run**

✅ Sample data inserted:

- 7 Departments
- 9 Doctors
- 3 Sample Appointments

**Verify in Supabase:**

- Go to **Table Editor**
- You should see all tables with data

---

## Step 2️⃣: Install & Run Project

### 2.1 Install Dependencies

```bash
npm install
```

### 2.2 Verify .env File

Check that `.env` file has these variables:

```env
VITE_SUPABASE_PROJECT_ID="nkivzpybxkejxdvjqkjw"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5raXZ6cHlieGtlanhkdmpxa2p3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzkyODQsImV4cCI6MjA5MTcxNTI4NH0.TonhJjFJ6mbPnhhIbrUWtT7T2wgYMhTVan-lGoUg8Zs"
VITE_SUPABASE_URL="https://nkivzpybxkejxdvjqkjw.supabase.co"
```

### 2.3 Start Development Server

```bash
npm run dev
```

You'll see:

```
Local:   http://localhost:5173/
```

Open in your browser ✅

---

## Step 3️⃣: Test All APIs

### 3.1 Open Browser Console

1. Open your app: `http://localhost:5173/`
2. Open DevTools: Press `F12` or `Ctrl+Shift+I` (Windows)
3. Go to **Console** tab

### 3.2 Run API Tests

Paste this in the console:

```javascript
// Import the test utility
import { runTests } from "./src/lib/testAPIs.ts";

// Run all tests
await runTests();
```

Expected output:

```
✅ Departments fetched: 7 departments
✅ Doctors fetched for Orthodontics: 2 doctors
✅ Available slots for Dr. Ananya Sharma : 11 slots
✅ Appointments fetched: 3 appointments
✅ Appointment created: {...}
✅ Appointments for test patient: 1 appointments

✅ ALL TESTS PASSED! 🎉
```

---

## Step 4️⃣: Test the UI

### 4.1 Navigate to Book Appointment

```
http://localhost:5173/patient/book
```

### 4.2 Test the Flow

1. **Step 1**: Select Department
   - Should show: Orthodontics, Oral Surgery, etc.
   - Data is loaded from `departments` table ✅

2. **Step 2**: Select Doctor
   - Should show doctors for selected department
   - Data is loaded from `doctors` table ✅

3. **Step 3**: Select Date & Slot
   - Shows next 7 days
   - Shows available slots from database ✅
   - Unavailable slots are hidden

4. **Step 4**: Enter Details & Confirm
   - Fill in patient name and phone
   - Click "Confirm Appointment"
   - Should create record in `appointments` table ✅

### 4.3 Verify in Supabase

1. Go to Supabase Dashboard
2. Click **Table Editor**
3. Open `appointments` table
4. You should see your new appointment! ✅

---

## 📊 Complete API Flow Verification

### Test Each API Endpoint

#### 1. Get All Departments

```javascript
const depts = await departmentService.getDepartments();
console.log(depts); // Should show 7 departments
```

#### 2. Get Doctors by Department

```javascript
const doctorId = depts[0].id;
const docs = await doctorService.getDoctorsByDepartment(doctorId);
console.log(docs); // Should show doctors for that department
```

#### 3. Get Available Slots

```javascript
const date = new Date().toISOString().split("T")[0];
const doc = docs[0];
const slots = await doctorService.getAvailableSlots(doc.id, date);
console.log(slots); // Should show available time slots
```

#### 4. Get All Appointments

```javascript
const appointments = await appointmentService.getAppointments();
console.log(appointments); // Should show all appointments
```

#### 5. Get Appointments by Patient

```javascript
const myAppts = await appointmentService.getAppointmentsByPatient("9876543210");
console.log(myAppts); // Should show appointments for this phone
```

#### 6. Create New Appointment

```javascript
const newAppt = await appointmentService.createAppointment({
  patient_name: "John Doe",
  patient_phone: "9988776655",
  department_id: depts[0].id,
  doctor_id: docs[0].id,
  appointment_date: new Date().toISOString().split("T")[0],
  time_slot: "10:00 AM",
  status: "pending",
});
console.log(newAppt); // Should show created appointment with token
```

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────┐
│         React Component (BookAppointment)       │
│         - useState for form state               │
│         - useLanguage for translations          │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│      Custom Hooks (@/hooks/)                    │
│  - useDepartments()                             │
│  - useDoctorsByDepartment()                     │
│  - useAvailableSlots()                          │
│  - useCreateAppointment()                       │
│         (React Query powered)                   │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│      Service Layer (@/services/)                │
│  - departmentService.getDepartments()           │
│  - doctorService.getDoctorsByDepartment()       │
│  - doctorService.getAvailableSlots()            │
│  - appointmentService.createAppointment()       │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│    Supabase JS Client (@/integrations/)         │
│    - Sends queries to Supabase                  │
└──────────────────────┬──────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────┐
│      Supabase Remote Database (PostgreSQL)      │
│  - departments table                            │
│  - doctors table                                │
│  - appointments table                           │
│  - users table                                  │
└─────────────────────────────────────────────────┘
```

---

## ✅ Verification Checklist

- [ ] `.env` file has correct Supabase credentials
- [ ] SQL migrations executed in Supabase SQL Editor
- [ ] Sample data seeded in database
- [ ] `npm install` completed
- [ ] `npm run dev` started successfully
- [ ] App opens at http://localhost:5173/
- [ ] Departments visible in BookAppointment page
- [ ] Doctors load when department selected
- [ ] Time slots show available times
- [ ] Appointment can be created successfully
- [ ] Token number generated and shown
- [ ] API console tests pass

---

## 🐛 Troubleshooting

### Data Not Loading?

- ✅ Check Supabase credentials in `.env`
- ✅ Verify tables exist in Supabase Table Editor
- ✅ Check browser console for errors (F12)
- ✅ Verify RLS policies are allowing reads

### Button Not Responding?

- ✅ Check if appointment has all required fields
- ✅ Verify doctor_id and department_id exist in database
- ✅ Check network tab in DevTools for API errors

### Styling Issues?

- ✅ Run `npm install` to ensure all packages installed
- ✅ Clear browser cache (Ctrl+Shift+Del)
- ✅ Restart dev server

### Tests Failing?

- ✅ Ensure seed.sql was run in Supabase
- ✅ Check that tables were created from migration
- ✅ Verify no RLS policies blocking access

---

## 📚 Project Structure

```
src/
├── services/
│   ├── departmentService.ts    ← Department API
│   ├── doctorService.ts        ← Doctor API
│   └── appointmentService.ts   ← Appointment API
├── hooks/
│   ├── useDepartments.ts       ← React Query hooks
│   ├── useDoctors.ts           ← React Query hooks
│   └── useAppointments.ts      ← React Query hooks
├── pages/
│   └── patient/
│       └── BookAppointment.tsx ← Main component
├── integrations/
│   └── supabase/
│       ├── client.ts           ← Supabase client
│       └── types.ts            ← TypeScript types
└── lib/
    └── testAPIs.ts            ← API testing utility
```

---

## 🎯 Next Steps

1. ✅ Complete all steps above
2. ✅ Verify all APIs working
3. 📝 Add your language translations (update language files)
4. 🏗️ Apply same pattern to other pages (StudentPortal, AdminDashboard)
5. 🔒 Configure RLS policies for production
6. 📱 Test on mobile devices
7. 🚀 Deploy to production

---

## 📞 Support

For issues:

1. Check browser console (F12)
2. Check Supabase logs
3. Verify API endpoint responses
4. Run test suite again

**Happy coding! 🚀**
