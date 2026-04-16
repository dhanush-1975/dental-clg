-- Seed departments
INSERT INTO departments (name_en, name_kn) VALUES
  ('Orthodontics', 'ಆರ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Oral Surgery', 'ಮೌಖಿಕ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ'),
  ('Pedodontics', 'ಪೀಡೋಡಾಂಟಿಕ್ಸ್'),
  ('Periodontics', 'ಪೆರಿಯೊಡಾಂಟಿಕ್ಸ್'),
  ('Prosthodontics', 'ಪ್ರಾಸ್ಥೊಡಾಂಟಿಕ್ಸ್'),
  ('Conservative Dentistry', 'ಕನ್ಸರ್ವೇಟಿವ್ ಡೆಂಟಿಸ್ಟ್ರಿ'),
  ('Oral Medicine & Radiology', 'ಮೌಖಿಕ ಔಷಧ ಮತ್ತು ರೇಡಿಯಾಲಜಿ')
ON CONFLICT DO NOTHING;

-- Seed doctors for each department
INSERT INTO doctors (name, department_id, specialization) VALUES
  -- Orthodontics
  ('Dr. Ananya Sharma', (SELECT id FROM departments WHERE name_en = 'Orthodontics'), 'Braces & Aligners'),
  ('Dr. Rajesh Kumar', (SELECT id FROM departments WHERE name_en = 'Orthodontics'), 'Interceptive Orthodontics'),
  
  -- Oral Surgery
  ('Dr. Priya Reddy', (SELECT id FROM departments WHERE name_en = 'Oral Surgery'), 'Impaction Surgery'),
  ('Dr. Suresh Patil', (SELECT id FROM departments WHERE name_en = 'Oral Surgery'), 'Implantology'),
  
  -- Pedodontics
  ('Dr. Meena Gowda', (SELECT id FROM departments WHERE name_en = 'Pedodontics'), 'Pediatric Dentistry'),
  
  -- Periodontics
  ('Dr. Vikram Singh', (SELECT id FROM departments WHERE name_en = 'Periodontics'), 'Gum Surgery'),
  
  -- Prosthodontics
  ('Dr. Lakshmi Rao', (SELECT id FROM departments WHERE name_en = 'Prosthodontics'), 'Crown & Bridge'),
  
  -- Conservative
  ('Dr. Arun Hegde', (SELECT id FROM departments WHERE name_en = 'Conservative Dentistry'), 'Root Canal Treatment'),
  
  -- Oral Medicine
  ('Dr. Kavitha Nair', (SELECT id FROM departments WHERE name_en = 'Oral Medicine & Radiology'), 'Oral Diagnosis')
ON CONFLICT DO NOTHING;

-- Seed sample appointments
INSERT INTO appointments (patient_name, patient_phone, department_id, doctor_id, appointment_date, time_slot, token_number, status) VALUES
  ('Rajesh Kumar', '9876543210', 
    (SELECT id FROM departments WHERE name_en = 'Orthodontics'),
    (SELECT id FROM doctors WHERE name = 'Dr. Ananya Sharma'),
    CURRENT_DATE + INTERVAL '2 days', '09:00 AM', 'RRDCH-1001', 'confirmed'),
  
  ('Priya Singh', '9988776655',
    (SELECT id FROM departments WHERE name_en = 'Conservative Dentistry'),
    (SELECT id FROM doctors WHERE name = 'Dr. Arun Hegde'),
    CURRENT_DATE + INTERVAL '3 days', '10:00 AM', 'RRDCH-1002', 'confirmed'),
  
  ('Amit Patel', '9876549999',
    (SELECT id FROM departments WHERE name_en = 'Oral Surgery'),
    (SELECT id FROM doctors WHERE name = 'Dr. Priya Reddy'),
    CURRENT_DATE + INTERVAL '4 days', '11:00 AM', 'RRDCH-1003', 'pending')
ON CONFLICT DO NOTHING;
