import { useState, useEffect } from "react";
import { Check, AlertCircle, Loader, Copy, CheckCircle } from "lucide-react";
import { apiConfig } from "@/services/apiConfig";
import { toast } from "sonner";

interface Diagnostics {
  supabaseUrl: string;
  supabaseKey: string;
  isConnected: boolean;
  tablesStatus: Record<string, boolean>;
}

const SetupGuide = () => {
  const [diagnostics, setDiagnostics] = useState<Diagnostics | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    runDiagnostics();
  }, []);

  const runDiagnostics = async () => {
    setLoading(true);
    try {
      const result = await apiConfig.diagnostics();
      setDiagnostics(result);
    } catch (error) {
      console.error("Diagnostic error:", error);
      toast.error("Failed to run diagnostics");
    } finally {
      setLoading(false);
    }
  };

  const copySQL = (sql: string) => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    toast.success("SQL copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const createTableSQL = `-- ⚠️ RUN THIS IN SUPABASE SQL EDITOR FIRST (Step 1)
-- Go to: https://app.supabase.com → Select Project → SQL Editor → New Query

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
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);

-- Enable Row Level Security
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (IMPORTANT: Allow public access)
DROP POLICY IF EXISTS "Allow all for authenticated users" ON departments;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON doctors;
DROP POLICY IF EXISTS "Allow all for authenticated users" ON appointments;

CREATE POLICY "Allow public read access" ON departments FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON doctors FOR SELECT USING (true);
CREATE POLICY "Allow public read/write" ON appointments FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON appointments FOR UPDATE USING (true);`;

  const seedDataSQL = `-- ⚠️ RUN THIS IN SUPABASE SQL EDITOR (Step 2 - After running table creation)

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
ON CONFLICT DO NOTHING;`;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-gray-600">Running diagnostics...</p>
        </div>
      </div>
    );
  }

  const allTablesReady = diagnostics && 
    diagnostics.isConnected && 
    Object.values(diagnostics.tablesStatus).every(v => v);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <div className="max-w-4xl mx-auto py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🚀 Setup Guide</h1>
          <p className="text-gray-600">Complete setup for appointment booking system</p>
        </div>

        {/* Current Status */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border-l-4 border-blue-600">
          <h2 className="text-xl font-bold text-gray-900 mb-4">✅ Current Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Supabase URL */}
            <div className="flex items-center gap-3">
              {diagnostics?.supabaseUrl === '✅ Configured' ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">Supabase URL</p>
                <p className="font-medium text-gray-900">{diagnostics?.supabaseUrl}</p>
              </div>
            </div>

            {/* Supabase Key */}
            <div className="flex items-center gap-3">
              {diagnostics?.supabaseKey === '✅ Configured' ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">API Key</p>
                <p className="font-medium text-gray-900">{diagnostics?.supabaseKey}</p>
              </div>
            </div>

            {/* Connection */}
            <div className="flex items-center gap-3">
              {diagnostics?.isConnected ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">Database Connection</p>
                <p className="font-medium text-gray-900">
                  {diagnostics?.isConnected ? '✅ Connected' : '❌ Failed'}
                </p>
              </div>
            </div>

            {/* Tables */}
            <div className="flex items-center gap-3">
              {Object.values(diagnostics?.tablesStatus || {}).every(v => v) ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">Database Tables</p>
                <p className="font-medium text-gray-900">
                  {Object.values(diagnostics?.tablesStatus || {}).filter(v => v).length}/3 Ready
                </p>
              </div>
            </div>
          </div>

          {/* Table Details */}
          {diagnostics && Object.keys(diagnostics.tablesStatus).length > 0 && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Table Status:</p>
              <div className="space-y-2">
                {Object.entries(diagnostics.tablesStatus).map(([table, ready]) => (
                  <div key={table} className="flex items-center gap-2 text-sm">
                    {ready ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-gray-600">
                      {table.charAt(0).toUpperCase() + table.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Setup Steps */}
        {!allTablesReady && (
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <h3 className="text-lg font-bold text-gray-900 mb-3">📋 Step 1: Create Tables</h3>
              <p className="text-sm text-gray-600 mb-4">
                Go to <a href="https://app.supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  Supabase Dashboard
                </a>, select your project, go to SQL Editor → New Query, and paste:
              </p>
              <div className="bg-gray-900 text-white p-4 rounded-lg mb-4 overflow-x-auto">
                <pre className="text-xs font-mono whitespace-pre-wrap break-words">
                  {createTableSQL}
                </pre>
              </div>
              <button
                onClick={() => copySQL(createTableSQL)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Copy className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy SQL'}
              </button>
              <p className="text-sm text-gray-600 mt-3">Then click the RUN button and wait for success ✅</p>
            </div>

            {/* Step 2 */}
            {diagnostics?.tablesStatus.departments && (
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                <h3 className="text-lg font-bold text-gray-900 mb-3">🌱 Step 2: Insert Sample Data</h3>
                <p className="text-sm text-gray-600 mb-4">
                  In the same SQL Editor, create a new query and paste:
                </p>
                <div className="bg-gray-900 text-white p-4 rounded-lg mb-4 overflow-x-auto">
                  <pre className="text-xs font-mono whitespace-pre-wrap break-words">
                    {seedDataSQL}
                  </pre>
                </div>
                <button
                  onClick={() => copySQL(seedDataSQL)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <Copy className="w-4 h-4" />
                  Copy Seed SQL
                </button>
                <p className="text-sm text-gray-600 mt-3">Click RUN and wait for success ✅</p>
              </div>
            )}

            {/* Step 3 */}
            {allTablesReady ? (
              <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-2">✅ Setup Complete!</h3>
                    <p className="text-green-800 mb-3">Your appointment booking system is ready.</p>
                    <a
                      href="/patient/book"
                      className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Go to Book Appointment →
                    </a>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* Success State */}
        {allTablesReady && (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-900 mb-2">🎉 All Set!</h2>
            <p className="text-green-800 mb-6">Your hospital appointment system is fully operational.</p>
            <div className="flex gap-3 justify-center">
              <a
                href="/patient/book"
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
              >
                Book Appointment
              </a>
              <a
                href="/"
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium"
              >
                Go Home
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SetupGuide;
