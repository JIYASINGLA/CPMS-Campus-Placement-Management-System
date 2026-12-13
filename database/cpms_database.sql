-- =====================================================
-- CPMS PLACEMENT MANAGEMENT SYSTEM
-- COMPLETE MYSQL SETUP + SAFE MIGRATION
-- =====================================================

-- =====================================================
-- 0. DATABASE
-- =====================================================

CREATE DATABASE IF NOT EXISTS cpms_placement_portal;

USE cpms_placement_portal;


-- =====================================================
-- 1. TEACHERS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_code VARCHAR(50) UNIQUE,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    department VARCHAR(100) NOT NULL
);


-- =====================================================
-- 2. STUDENTS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    roll_no VARCHAR(50) NOT NULL UNIQUE,
    branch VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    section VARCHAR(10) NOT NULL,
    group_no VARCHAR(20),
    class_name VARCHAR(100) NOT NULL,
    cgpa DECIMAL(4,2)
);


-- =====================================================
-- 3. ADMINS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS admins (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ADMIN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =====================================================
-- 4. COMPANIES TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS companies (
    company_id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(150) NOT NULL UNIQUE
);


-- =====================================================
-- 5. PLACEMENT DRIVES TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS legacy_placement_drives (
    drive_id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    job_role VARCHAR(150) NOT NULL,
    ctc DECIMAL(10,2),
    eligibility TEXT,
    registration_deadline DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'active',

    CONSTRAINT fk_drive_company
        FOREIGN KEY (company_id)
        REFERENCES companies(company_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);


-- =====================================================
-- 6. APPLICATIONS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS legacy_applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    drive_id INT NOT NULL,
    application_status VARCHAR(50) NOT NULL DEFAULT 'Applied',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_application_student
        FOREIGN KEY (student_id)
        REFERENCES students(student_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_application_drive
        FOREIGN KEY (drive_id)
        REFERENCES legacy_placement_drives(drive_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    UNIQUE (student_id, drive_id)
);


-- =====================================================
-- 7. SAFE STUDENT MIGRATION
-- Adds missing columns only if they do not exist
-- =====================================================

SET @student_email_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'students'
      AND COLUMN_NAME = 'email'
);

SET @sql = IF(
    @student_email_exists = 0,
    'ALTER TABLE students ADD COLUMN email VARCHAR(150) UNIQUE',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


SET @student_phone_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'students'
      AND COLUMN_NAME = 'phone'
);

SET @sql = IF(
    @student_phone_exists = 0,
    'ALTER TABLE students ADD COLUMN phone VARCHAR(20)',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


SET @student_password_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'students'
      AND COLUMN_NAME = 'password_hash'
);

SET @sql = IF(
    @student_password_exists = 0,
    'ALTER TABLE students ADD COLUMN password_hash VARCHAR(255)',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- =====================================================
-- 8. SAFE TEACHER MIGRATION
-- Adds missing columns only if they do not exist
-- =====================================================

SET @teacher_code_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'teachers'
      AND COLUMN_NAME = 'teacher_code'
);

SET @sql = IF(
    @teacher_code_exists = 0,
    'ALTER TABLE teachers ADD COLUMN teacher_code VARCHAR(50) UNIQUE',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


SET @teacher_phone_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'teachers'
      AND COLUMN_NAME = 'phone'
);

SET @sql = IF(
    @teacher_phone_exists = 0,
    'ALTER TABLE teachers ADD COLUMN phone VARCHAR(20)',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


SET @teacher_password_exists = (
    SELECT COUNT(*)
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = 'cpms_placement_portal'
      AND TABLE_NAME = 'teachers'
      AND COLUMN_NAME = 'password_hash'
);

SET @sql = IF(
    @teacher_password_exists = 0,
    'ALTER TABLE teachers ADD COLUMN password_hash VARCHAR(255)',
    'SELECT 1'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;


-- =====================================================
-- 9. GENERATE TEACHER CODES FOR OLD RECORDS
-- =====================================================

UPDATE teachers
SET teacher_code = CONCAT(
    'TCH',
    LPAD(teacher_id, 3, '0')
)
WHERE teacher_code IS NULL
   OR teacher_code = '';


-- =====================================================
-- 10. INITIAL TEACHERS
-- =====================================================

INSERT INTO teachers (
    teacher_code,
    name,
    email,
    department
)
SELECT
    'TCH001',
    'Dr. Anil Kumar',
    'anil@mmdu.edu.in',
    'Computer Science'
WHERE NOT EXISTS (
    SELECT 1
    FROM teachers
    WHERE email = 'anil@mmdu.edu.in'
);


INSERT INTO teachers (
    teacher_code,
    name,
    email,
    department
)
SELECT
    'TCH002',
    'Ms. Priya Sharma',
    'priya@mmdu.edu.in',
    'Computer Science'
WHERE NOT EXISTS (
    SELECT 1
    FROM teachers
    WHERE email = 'priya@mmdu.edu.in'
);


-- =====================================================
-- 11. INITIAL STUDENTS
-- =====================================================

INSERT INTO students (
    name,
    email,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
)
SELECT
    'Jiya Singla',
    'jiya@mmdu.edu.in',
    'CSE001',
    'CSE',
    7,
    'F',
    '1',
    'B.Tech CSE',
    9.12
WHERE NOT EXISTS (
    SELECT 1
    FROM students
    WHERE roll_no = 'CSE001'
);


INSERT INTO students (
    name,
    email,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
)
SELECT
    'Rahul Kumar',
    'rahul@mmdu.edu.in',
    'CSE002',
    'CSE',
    7,
    'F',
    '1',
    'B.Tech CSE',
    8.75
WHERE NOT EXISTS (
    SELECT 1
    FROM students
    WHERE roll_no = 'CSE002'
);


INSERT INTO students (
    name,
    email,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
)
SELECT
    'Neha Sharma',
    'neha@mmdu.edu.in',
    'CSE003',
    'CSE',
    7,
    'F',
    '2',
    'B.Tech CSE',
    9.01
WHERE NOT EXISTS (
    SELECT 1
    FROM students
    WHERE roll_no = 'CSE003'
);


INSERT INTO students (
    name,
    email,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
)
SELECT
    'Aman Verma',
    'aman@mmdu.edu.in',
    'CSE004',
    'CSE',
    7,
    'F',
    '2',
    'B.Tech CSE',
    8.60
WHERE NOT EXISTS (
    SELECT 1
    FROM students
    WHERE roll_no = 'CSE004'
);


INSERT INTO students (
    name,
    email,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
)
SELECT
    'Simran Kaur',
    'simran@mmdu.edu.in',
    'CSE005',
    'CSE',
    7,
    'F',
    '1',
    'B.Tech CSE',
    8.95
WHERE NOT EXISTS (
    SELECT 1
    FROM students
    WHERE roll_no = 'CSE005'
);


-- =====================================================
-- 12. ADMIN ACCOUNT
-- =====================================================
-- Email: admin@campus.com
-- Password: Admin@123
--
-- IMPORTANT:
-- The password_hash below must be a bcrypt hash
-- generated using bcryptjs.
--
-- To avoid creating duplicates, the account is
-- inserted only when the email does not exist.
-- =====================================================

INSERT INTO admins (
    name,
    email,
    phone,
    password_hash,
    role
)
SELECT
    'Placement Officer',
    'admin@campus.com',
    '9999999999',
    '$2b$10$OOAiVW37leu4zajPOxNdhO2Hb1bQSWfjCNmTxES75yMYnDZUc704a',
    'ADMIN'
WHERE NOT EXISTS (
    SELECT 1
    FROM admins
    WHERE email = 'admin@campus.com'
);

SELECT admin_id, name, email, role
FROM admins
WHERE email = 'admin@campus.com';

-- =====================================================
-- 13. COMPANIES
-- =====================================================

INSERT INTO companies (company_name)
SELECT 'Microsoft'
WHERE NOT EXISTS (
    SELECT 1
    FROM companies
    WHERE company_name = 'Microsoft'
);


INSERT INTO companies (company_name)
SELECT 'Google'
WHERE NOT EXISTS (
    SELECT 1
    FROM companies
    WHERE company_name = 'Google'
);


INSERT INTO companies (company_name)
SELECT 'TCS'
WHERE NOT EXISTS (
    SELECT 1
    FROM companies
    WHERE company_name = 'TCS'
);


-- =====================================================
-- 14. PLACEMENT DRIVES
-- =====================================================

INSERT INTO legacy_placement_drives (
    company_id,
    job_role,
    ctc,
    eligibility,
    registration_deadline,
    status
)
SELECT
    c.company_id,
    'Software Development Engineer',
    12.00,
    'CGPA 8.0+ and no active backlogs',
    '2026-09-30',
    'active'
FROM companies c
WHERE c.company_name = 'Microsoft'
AND NOT EXISTS (
    SELECT 1
    FROM legacy_placement_drives pd
    WHERE pd.company_id = c.company_id
      AND pd.job_role = 'Software Development Engineer'
);


INSERT INTO legacy_placement_drives (
    company_id,
    job_role,
    ctc,
    eligibility,
    registration_deadline,
    status
)
SELECT
    c.company_id,
    'Frontend Developer',
    10.00,
    'CGPA 7.5+ and CSE/IT students',
    '2026-10-05',
    'active'
FROM companies c
WHERE c.company_name = 'Google'
AND NOT EXISTS (
    SELECT 1
    FROM legacy_placement_drives pd
    WHERE pd.company_id = c.company_id
      AND pd.job_role = 'Frontend Developer'
);


INSERT INTO legacy_placement_drives (
    company_id,
    job_role,
    ctc,
    eligibility,
    registration_deadline,
    status
)
SELECT
    c.company_id,
    'Graduate Engineer Trainee',
    6.50,
    'CGPA 7.0+ and eligible branches',
    '2026-10-10',
    'active'
FROM companies c
WHERE c.company_name = 'TCS'
AND NOT EXISTS (
    SELECT 1
    FROM legacy_placement_drives pd
    WHERE pd.company_id = c.company_id
      AND pd.job_role = 'Graduate Engineer Trainee'
);


-- =====================================================
-- 15. SAMPLE APPLICATIONS
-- =====================================================

INSERT INTO legacy_applications (
    student_id,
    drive_id,
    application_status
)
SELECT
    s.student_id,
    pd.drive_id,
    'Applied'
FROM students s
JOIN legacy_placement_drives pd
    ON pd.job_role = 'Software Development Engineer'
JOIN companies c
    ON c.company_id = pd.company_id
WHERE c.company_name = 'Microsoft'
  AND s.roll_no IN ('CSE001', 'CSE002')
  AND NOT EXISTS (
      SELECT 1
      FROM legacy_applications a
      WHERE a.student_id = s.student_id
        AND a.drive_id = pd.drive_id
  );


INSERT INTO legacy_applications (
    student_id,
    drive_id,
    application_status
)
SELECT
    s.student_id,
    pd.drive_id,
    'Applied'
FROM students s
JOIN legacy_placement_drives pd
    ON pd.job_role = 'Frontend Developer'
JOIN companies c
    ON c.company_id = pd.company_id
WHERE c.company_name = 'Google'
  AND s.roll_no = 'CSE003'
  AND NOT EXISTS (
      SELECT 1
      FROM legacy_applications a
      WHERE a.student_id = s.student_id
        AND a.drive_id = pd.drive_id
  );


-- =====================================================
-- 16. FINAL VERIFICATION
-- =====================================================

SHOW TABLES;


-- =====================================================
-- ADMINS
-- =====================================================

SELECT
    admin_id,
    name,
    email,
    role,
    created_at
FROM admins;


-- =====================================================
-- STUDENTS
-- =====================================================

SELECT
    student_id,
    name,
    email,
    phone,
    roll_no,
    branch,
    semester,
    section,
    group_no,
    class_name,
    cgpa
FROM students;


-- =====================================================
-- TEACHERS
-- =====================================================

SELECT
    teacher_id,
    teacher_code,
    name,
    email,
    phone,
    department
FROM teachers;


-- =====================================================
-- COMPANIES
-- =====================================================

SELECT *
FROM companies;


-- =====================================================
-- PLACEMENT DRIVES
-- =====================================================

SELECT
    pd.drive_id,
    c.company_name,
    pd.job_role,
    pd.ctc,
    pd.eligibility,
    pd.registration_deadline,
    pd.status
FROM legacy_placement_drives pd
JOIN companies c
    ON c.company_id = pd.company_id;


-- =====================================================
-- APPLICATIONS
-- =====================================================

SELECT
    a.application_id,
    s.name AS student_name,
    c.company_name,
    pd.job_role,
    a.application_status,
    a.applied_at
FROM legacy_applications a
JOIN students s
    ON s.student_id = a.student_id
JOIN legacy_placement_drives pd
    ON pd.drive_id = a.drive_id
JOIN companies c
    ON c.company_id = pd.company_id;


-- =====================================================
-- TABLE STRUCTURES
-- =====================================================

DESCRIBE admins;

DESCRIBE students;

DESCRIBE teachers;

DESCRIBE companies;

DESCRIBE legacy_placement_drives;

DESCRIBE legacy_applications;


-- =====================================================
-- 13. CPMS FRONTEND COMPATIBILITY TABLES
-- =====================================================
CREATE TABLE IF NOT EXISTS interviews (
  interview_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  drive_id INT NULL,
  company_name VARCHAR(150) NOT NULL,
  role VARCHAR(150),
  interview_date DATE,
  interview_time TIME,
  mode VARCHAR(40) DEFAULT 'Online',
  location VARCHAR(255),
  status VARCHAR(40) DEFAULT 'Scheduled',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interview_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
  CONSTRAINT fk_interview_drive FOREIGN KEY (drive_id) REFERENCES legacy_placement_drives(drive_id) ON DELETE SET NULL
);


-- =====================================================
-- 10. UNIFIED REST API + MENTOR CLASS TRACKING TABLES
-- Apply the normalized REST API schema and mentor tracking tables.
-- Core backend tables required by the API (the earlier database file only
-- contained the legacy college tables, so these make the REST backend usable).
CREATE TABLE IF NOT EXISTS authorized_students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  branch VARCHAR(100) NOT NULL,
  batch YEAR NOT NULL,
  class_name VARCHAR(100) NULL,
  section VARCHAR(10) NULL,
  group_no VARCHAR(20) NULL,
  semester INT NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  KEY idx_authorized_email (email)
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('ADMIN','STUDENT','TEACHER') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  roll_no VARCHAR(20) NOT NULL UNIQUE,
  course VARCHAR(100) NOT NULL,
  branch VARCHAR(100) NOT NULL,
  batch YEAR NOT NULL,
  tenth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0,
  twelfth_percentage DECIMAL(5,2) NOT NULL DEFAULT 0,
  cgpa DECIMAL(4,2) NOT NULL DEFAULT 0,
  active_backlogs INT DEFAULT 0,
  phone_number VARCHAR(20),
  resume_path VARCHAR(255),
  profile_completed BOOLEAN DEFAULT FALSE,
  class_name VARCHAR(100) NULL,
  section VARCHAR(10) NULL,
  group_no VARCHAR(20) NULL,
  semester INT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_cpms_profile_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS placement_drives (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(100) NOT NULL,
  company_logo VARCHAR(255),
  package_lpa DECIMAL(7,2) NOT NULL DEFAULT 0,
  job_role VARCHAR(100) NOT NULL,
  jd_pdf_path VARCHAR(255),
  google_form_link VARCHAR(500),
  min_tenth DECIMAL(5,2) NOT NULL DEFAULT 0,
  min_twelfth DECIMAL(5,2) NOT NULL DEFAULT 0,
  min_cgpa DECIMAL(4,2) NOT NULL DEFAULT 0,
  max_backlogs INT DEFAULT 0,
  deadline DATETIME NOT NULL,
  location VARCHAR(100),
  description TEXT,
  status ENUM('ACTIVE','CLOSED') DEFAULT 'ACTIVE',
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cpms_drive_admin FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS drive_branches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  drive_id INT NOT NULL,
  branch VARCHAR(100) NOT NULL,
  CONSTRAINT fk_cpms_drive_branch FOREIGN KEY (drive_id) REFERENCES placement_drives(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS drive_eligibility (
  id INT AUTO_INCREMENT PRIMARY KEY,
  drive_id INT NOT NULL,
  student_id INT NOT NULL,
  eligible_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cpms_eligibility (drive_id,student_id),
  CONSTRAINT fk_cpms_elig_drive FOREIGN KEY (drive_id) REFERENCES placement_drives(id) ON DELETE CASCADE,
  CONSTRAINT fk_cpms_elig_student FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  drive_id INT NOT NULL,
  student_id INT NOT NULL,
  status ENUM('APPLIED','SHORTLISTED','INTERVIEW','SELECTED','REJECTED') DEFAULT 'APPLIED',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_cpms_application (drive_id,student_id),
  CONSTRAINT fk_cpms_app_drive FOREIGN KEY (drive_id) REFERENCES placement_drives(id) ON DELETE CASCADE,
  CONSTRAINT fk_cpms_app_student FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cpms_notification_student FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
);

-- Add placement class information to existing imported student records.

CREATE TABLE IF NOT EXISTS teacher_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  teacher_code VARCHAR(50) UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  department VARCHAR(100) NULL,
  phone VARCHAR(20) NULL,
  CONSTRAINT fk_cpms_teacher_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS mentor_assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  teacher_id INT NOT NULL,
  class_name VARCHAR(100) NOT NULL,
  section VARCHAR(10) NOT NULL,
  group_no VARCHAR(20) NOT NULL DEFAULT 'All',
  semester INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_mentor_scope (teacher_id,class_name,section,group_no),
  CONSTRAINT fk_cpms_mentor_assignment FOREIGN KEY (teacher_id) REFERENCES teacher_profiles(id) ON DELETE CASCADE
);

-- Extend the role enum safely for installations created by the earlier schema.
ALTER TABLE users MODIFY COLUMN role ENUM('ADMIN','STUDENT','TEACHER') NOT NULL;
