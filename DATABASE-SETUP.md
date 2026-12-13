# CPMS Database and Mentor Tracking Setup

## 1. Database

Create/import the consolidated database (includes the legacy college tables plus the normalized REST API tables):

```bash
mysql -u root -p < database/cpms_database.sql
```

For an existing `cpms_placement_portal` installation created from the earlier legacy database, run the migration:

```bash
mysql -u root -p cpms_placement_portal < database/003_mentor_class_tracking.sql
```

The migration preserves legacy placement-drive/application tables by renaming them to `legacy_placement_drives` and `legacy_applications` before creating the normalized API tables.

## 2. Backend

Edit `backend/college-core/.env` and set the actual MySQL username/password, database name (`cpms_placement_portal`), JWT secret and frontend URL. Then:

```bash
cd backend/college-core
npm install
node scripts/createAdmin.js tpo@yourcollege.edu ChangeThisPassword123
npm run dev
```

The Admin account is the TPO account. Change the example email/password to your own credentials.

## 3. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000
```

Then run `npm run dev`.

## 4. Student roster import

From the TPO/Admin dashboard, import the authorized student CSV. Use these headers:

```csv
roll_no,name,email,branch,batch,class_name,section,group_no,semester
```

`class_name` and `section` are required for mentor tracking. `group_no` and `semester` are optional. The authorized roster is the class list, so mentors can see a student who has not yet created a CPMS account.

## 5. Create mentor accounts

Sign in as TPO/Admin and open **Teachers**. Create a mentor account and assign a class, section and group. The teacher signs in with the supplied email and temporary password.

Mentor API endpoints are authenticated and server-side scoped to the mentor's assigned class/section/group. A mentor cannot change the URL filters to read another class. The mentor dashboard displays:

- CPMS account created / not signed up
- Drive application submitted / not applied
- Eligible / not eligible for the selected drive
- The first matching eligibility reason (marks, CGPA, backlog, branch, or incomplete profile)
- Registration counts and recent application activity

The mentor dashboard refreshes these records every 5 seconds. This is near-real-time polling, not a WebSocket push connection.

## Important

This source package has been syntax-checked, but a live MySQL integration test and full browser workflow test could not be run in this environment because no MySQL server/credentials are available. Configure the database before using the application. Do not use the sample credentials in production.
