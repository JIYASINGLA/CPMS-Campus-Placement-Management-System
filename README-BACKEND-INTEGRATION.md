# CPMS backend integration

The original CPMS frontend and its page structure/styles are retained. The backend keeps the CPMS MySQL schema and its existing authentication and placement-drive routes, and now includes a compatibility API layer for the frontend's application, interview, teacher-management, and teacher-dashboard requests.

The first archive's backend modules (controllers, middleware, utilities, route modules, scripts, and schema) are preserved under `backend/college-core/` as the imported College Placement backend reference. The active CPMS API uses the existing CPMS schema because the first archive uses a different data model (`users` / `student_profiles` rather than CPMS's `students` / `teachers` / `admins`). This avoids silently replacing the frontend's database contract.

## Setup

1. Install MySQL and run `database/cpms_database.sql` against MySQL. This creates the CPMS database and the interview table used by the student interview page.
2. Copy `backend/.env.example` to `backend/.env` and set your MySQL credentials and a private JWT secret.
3. In `backend/`, run `npm install`, then `npm run dev`.
4. In `frontend/`, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.
5. Open the Vite URL shown in the terminal. The API defaults to `http://localhost:5000`.

Do not commit `.env` files or real database credentials. Existing local `backend/.env` values are intentionally not documented here.

## Added frontend API compatibility

- `GET/POST/PUT/DELETE /api/teacher...` for the admin teacher screen
- `GET /api/teacher/me`, `/students`, `/registration-summary`, `/recent-activity`, `/registered-students`, `/not-registered-students`
- `GET/POST /api/applications`, `GET /api/applications/student/:studentId`, `PATCH /api/applications/:id/status`, `DELETE /api/applications/:id`
- `GET /api/interviews/student/:studentId`

The API is designed against the request URLs and payloads found in the supplied CPMS frontend. Database-backed end-to-end testing still requires your own MySQL service and credentials.
