USE cpms_placement_portal;

-- Preserve the legacy college schema tables before creating the REST API's
-- normalized placement_drives/applications tables with their own columns.
SET @has_legacy_drive = (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='placement_drives' AND COLUMN_NAME='drive_id');
SET @has_new_drive = (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='placement_drives' AND COLUMN_NAME='id');
SET @rename_drive = IF(@has_legacy_drive>0 AND @has_new_drive=0 AND (SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='legacy_placement_drives')=0, 'RENAME TABLE placement_drives TO legacy_placement_drives', 'SELECT 1');
PREPARE cpms_stmt FROM @rename_drive; EXECUTE cpms_stmt; DEALLOCATE PREPARE cpms_stmt;

SET @has_legacy_apps = (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='applications' AND COLUMN_NAME='application_id');
SET @has_new_apps = (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='applications' AND COLUMN_NAME='id');
SET @rename_apps = IF(@has_legacy_apps>0 AND @has_new_apps=0 AND (SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='legacy_applications')=0, 'RENAME TABLE applications TO legacy_applications', 'SELECT 1');
PREPARE cpms_stmt FROM @rename_apps; EXECUTE cpms_stmt; DEALLOCATE PREPARE cpms_stmt;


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
