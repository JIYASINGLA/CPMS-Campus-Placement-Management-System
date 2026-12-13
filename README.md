# 🎓 CPMS — Campus Placement Management System

A web-based **Campus Placement Management System (CPMS)** that simplifies and automates campus recruitment for students, recruiters, placement administrators, and mentors.

CPMS provides a centralized platform where students manage profiles and applications, recruiters manage job opportunities, placement administrators monitor the overall process, and mentors track the students in their assigned classes.

---

## 📌 Project Overview

CPMS replaces the manual placement process with a digital, organized workflow covering:

- Student registration and profile management
- Company and job management
- Eligibility checking
- Job application management and status tracking
- Placement drive management
- Student placement records
- Mentor and class tracking
- Admin monitoring and management

---

## ✨ Key Features

### 👨‍🎓 Student Module

- Create and manage profiles, academic details, skills and qualifications
- Upload and manage resumes
- View placement opportunities and check job eligibility
- Apply for eligible jobs and track applications and statuses
- View placement details

### 🏢 Recruiter / Company Module

- Create company profiles
- Post jobs with requirements and eligibility criteria
- View applicants, shortlist students, and update application statuses
- Manage recruitment drives

### 👨‍💼 Admin / Placement Cell (TPO) Module

- Manage students, companies, jobs, and placement drives
- Monitor applications and manage eligibility criteria
- Track selected students and maintain placement records
- View placement statistics
- Import authorized student records (CSV roster)
- Create and manage mentor accounts
- Assign mentors to classes, sections, and groups

### 👨‍🏫 Mentor Tracking Module

The mentor dashboard helps teachers monitor students assigned to their classes. It shows:

- CPMS account created / not signed up
- Placement drive application submitted / not applied
- Eligible / not eligible for a selected drive
- First matching eligibility reason (marks, CGPA, backlog, branch, or incomplete profile)
- Student registration counts
- Recent application activity

Mentor access is restricted **on the server** to the mentor's assigned class, section, and group. Changing URL filters cannot grant access to another class.

The dashboard refreshes every 5 seconds using polling. This is near-real-time polling, not a WebSocket connection.

---

## 🔐 Authentication & Authorization

| Role | Main Responsibilities |
|---|---|
| Student | Profile, jobs, and applications |
| Recruiter | Jobs, applicants, and recruitment |
| Admin / TPO | Complete system management |
| Mentor / Teacher | Assigned student and class tracking |

Users are redirected to their role's dashboard after login. The Admin account also acts as the TPO account.

---

## 📊 Student Dashboard

Total Applications · Active Applications · Shortlisted · Selected · Available Jobs · Recent Applications · Upcoming Placement Drives

## 📋 My Applications

Statuses: Applied, Under Review, Shortlisted, Interview Scheduled, Selected, Rejected.

## 💼 Job Opportunities

Students can browse jobs and view company, title, location, salary/package, required skills, eligibility criteria, deadline, and description. They can apply from the job details page if eligible.

## 🎯 Eligibility Management

Eligibility is verified against CGPA, branch, graduation year, backlogs, required skills, and other company-specific requirements.

---

## 🛠️ Tech Stack

- **Frontend:** React.js, JavaScript, HTML5, CSS3, React Router, Context API (Vite)
- **Backend:** Node.js, Express.js, REST APIs, JWT, bcrypt, multer, csv-parser
- **Database:** MySQL (via `mysql2`)
- **Tools:** Visual Studio Code, Git, GitHub, Figma

---

## 🏗️ Project Architecture

```text
CPMS
│
├── backend                          
│   ├── college-core                 
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   ├── adminController.js
│   │   │   ├── authController.js
│   │   │   ├── dashboardController.js
│   │   │   ├── driveController.js
│   │   │   ├── notificationController.js
│   │   │   ├── profileController.js
│   │   │   ├── studentDriveController.js
│   │   │   └── teacherController.js
│   │   ├── middleware
│   │   │   ├── adminMiddleware.js
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   ├── uploadCSV.js
│   │   │   ├── uploadJD.js
│   │   │   └── uploadResume.js
│   │   ├── routes
│   │   │   ├── adminRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   ├── driveRoutes.js
│   │   │   ├── healthRoutes.js
│   │   │   ├── notificationRoutes.js
│   │   │   ├── profileRoutes.js
│   │   │   ├── studentRoutes.js
│   │   │   └── teacherRoutes.js
│   │   ├── scripts
│   │   │   └── createAdmin.js
│   │   ├── sql
│   │   │   ├── 001_schema.sql
│   │   │   └── 002_sample_data.sql
│   │   ├── utils
│   │   │   ├── dbQuery.js
│   │   │   ├── eligibility.js
│   │   │   └── fileUrl.js
│   │   ├── .env
│   │   ├── package.json
│   │   ├── sample-authorized-students.csv
│   │   └── server.js
│   ├── middleware
│   │   └── authMiddleware.js
│   ├── routes
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── compatRoutes.js          
│   │   ├── interviewRoutes.js
│   │   ├── placementRoutes.js
│   │   ├── studentProfileRoutes.js
│   │   └── teacherRoutes.js
│   ├── .env
│   ├── db.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── database
│   ├── cpms_database.sql
│   └── 003_mentor_class_tracking.sql
│
├── frontend
│   ├── src
│   │   ├── context
│   │   │   └── PlacementContext.jsx
│   │   ├── pages
│   │   │   ├── admin
│   │   │   │   ├── AdminApplications.jsx
│   │   │   │   ├── AdminInterviews.jsx
│   │   │   │   ├── AdminNotifications.jsx
│   │   │   │   ├── AdminPlacementDrives.jsx
│   │   │   │   ├── AdminSettings.jsx
│   │   │   │   ├── Placements.jsx
│   │   │   │   ├── ReportsAnalytics.jsx
│   │   │   │   ├── Students.jsx
│   │   │   │   └── Teachers.jsx
│   │   │   ├── student
│   │   │   │   ├── MyApplications.jsx
│   │   │   │   ├── PlacementDrives.jsx
│   │   │   │   ├── StudentInterviews.jsx
│   │   │   │   ├── StudentNotifications.jsx
│   │   │   │   ├── StudentProfile.jsx
│   │   │   │   ├── StudentResume.jsx
│   │   │   │   └── StudentSkills.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Auth.css
│   │   │   ├── Auth.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   └── TeacherDashboard.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
└── README.md
```

The active CPMS API uses the existing CPMS MySQL schema. The imported `backend/college-core/` modules are preserved as a reference package and use a different database model.

> **Note:** Never commit `.env` files or `node_modules/`. Each backend folder (`backend/` and `backend/college-core/`) has its own `.env`; create them locally from the examples below.

---

## 📂 Major Pages

- **Public:** Landing Page (`LandingPage.jsx`), Login / Register (`Auth.jsx`)
- **Student:** Dashboard, Profile, Resume, Skills, My Applications, Placement Drives, Interviews, Notifications
- **Mentor / Teacher:** Teacher Dashboard
- **Admin:** Dashboard, Students, Teachers, Placements, Placement Drives, Applications, Interviews, Notifications, Reports & Analytics, Settings

> The recruiter / company module is described under Key Features, but the current frontend has no recruiter pages yet.

---

## 🗄️ Database Entities

```text
Student, Company, Job, Application, PlacementDrive,
Placement, Admin, Teacher / Mentor, Notification
```

```text
Student ── Applications ── Job
   ├── Placement
   └── Class / Section / Group

Company ── Jobs
   └── Placement Drives

Teacher / Mentor ── Assigned Students
```

---

## 🚀 Installation & Setup

### Prerequisites

Node.js and npm, MySQL Server, Visual Studio Code, Git.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CPMS
```

### 2. Database Setup

The consolidated file contains the legacy college tables plus the normalized tables required by the REST API.

```bash
mysql -u root -p < database/cpms_database.sql
```

**Existing installations only:** if your `cpms_placement_portal` database was created from the earlier legacy schema, run the mentor class-tracking migration after confirming it matches your current database version:

```bash
mysql -u root -p cpms_placement_portal < database/003_mentor_class_tracking.sql
```

The migration renames the legacy placement-drive and application tables to `legacy_placement_drives` and `legacy_applications` before creating the normalized API tables.


### 3. Backend Setup — Active CPMS API

Create `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=cpms_placement_portal
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Use the exact database name defined in `database/cpms_database.sql`.

```bash
cd backend
npm install
npm run dev
```

The API defaults to `http://localhost:5000`.

### 4. Frontend Setup

From the project root:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

Open the Vite URL shown in the terminal.

### 5. Admin Account Setup

The TPO/Admin account manages the placement system.

The imported `backend/college-core/` package includes an admin creation script:

```bash
cd backend/college-core
npm install
node scripts/createAdmin.js tpo@yourcollege.edu ChangeThisPassword123
```
---

**Teacher management**
- `GET /api/teachers`
- `POST /api/teachers`
- `PUT /api/teachers/:id`
- `DELETE /api/teachers/:id`

**Mentor dashboard**
- `GET /api/teacher/me`
- `GET /api/teacher/students`
- `GET /api/teacher/registration-summary`
- `GET /api/teacher/recent-activity`
- `GET /api/teacher/registered-students`
- `GET /api/teacher/not-registered-students`

**Applications**
- `GET /api/applications`
- `POST /api/applications`
- `GET /api/applications/student/:studentId`
- `PATCH /api/applications/:id/status`
- `DELETE /api/applications/:id`

**Interviews**
- `GET /api/interviews/student/:studentId`

These endpoints follow the request URLs and payloads used by the supplied CPMS frontend. Database-backed end-to-end testing requires a configured MySQL server and valid credentials.

---

## 🔄 Placement Workflow

```text
Student Registration → Complete Profile → View Jobs → Eligibility Verification
→ Apply → Application Review → Shortlisting → Interview / Selection
→ Final Selection → Placement Record
```

---

## 🎨 UI/UX

Modern, responsive, dashboard-based interface with clean navigation, a consistent design system, role-based navigation, clear status indicators, and interactive statistics cards.

---

## 🔒 Security Considerations

- Authentication (JWT) and role-based authorization
- Protected routes and input/API validation
- Secure password hashing
- Database access control
- Server-side mentor access restrictions
- Environment variable protection

Never commit `.env` files, database passwords, JWT secrets, or production credentials to GitHub.

---

## 📈 Future Enhancements

Email notifications · Automated resume screening and parsing · AI job recommendations and resume analysis · Interview scheduling · Online aptitude tests · Real-time notifications · Advanced analytics and placement prediction · Student–recruiter chat · Automated eligibility filtering

---

## 🌟 Advantages

Reduces manual work and paperwork, centralizes placement information, saves time, improves application tracking and transparency, simplifies recruitment, makes placement data easier to analyze, and helps mentors monitor assigned students.

---
