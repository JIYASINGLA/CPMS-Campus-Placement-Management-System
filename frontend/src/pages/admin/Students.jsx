import { useMemo, useState } from "react";

function Students() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddStudent, setShowAddStudent] = useState(false);

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Jiya Singla",
      initials: "JS",
      studentId: "22CSE101",
      branch: "CSE",
      semester: "7th",
      cgpa: "9.12",
      status: "Placement Ready",
      applications: 7,
      email: "jiya@college.edu",
      phone: "+91 XXXXX XXXXX",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      initials: "RS",
      studentId: "22CSE115",
      branch: "CSE",
      semester: "7th",
      cgpa: "8.72",
      status: "Interview",
      applications: 5,
      email: "rahul@college.edu",
      phone: "+91 XXXXX XXXXX",
    },
    {
      id: 3,
      name: "Ananya Gupta",
      initials: "AG",
      studentId: "22ECE204",
      branch: "ECE",
      semester: "7th",
      cgpa: "8.91",
      status: "Placement Ready",
      applications: 8,
      email: "ananya@college.edu",
      phone: "+91 XXXXX XXXXX",
    },
    {
      id: 4,
      name: "Arjun Kumar",
      initials: "AK",
      studentId: "22IT144",
      branch: "IT",
      semester: "7th",
      cgpa: "8.45",
      status: "Placed",
      applications: 6,
      email: "arjun@college.edu",
      phone: "+91 XXXXX XXXXX",
    },
  ]);

  const [newStudent, setNewStudent] = useState({
    name: "",
    studentId: "",
    branch: "CSE",
    semester: "7th",
    cgpa: "",
    email: "",
    phone: "",
    status: "Placement Ready",
  });

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query) ||
        student.branch.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || student.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter]);

  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
  };

  const handleAddStudent = (e) => {
    e.preventDefault();

    const name = newStudent.name.trim();
    const studentId = newStudent.studentId.trim();
    const cgpa = newStudent.cgpa.trim();

    if (!name || !studentId || !cgpa) {
      alert("Please fill Name, Student ID and CGPA.");
      return;
    }

    const studentIdExists = students.some(
      (student) =>
        student.studentId.toLowerCase() === studentId.toLowerCase()
    );

    if (studentIdExists) {
      alert("A student with this Student ID already exists.");
      return;
    }

    const cgpaNumber = Number(cgpa);

    if (
      Number.isNaN(cgpaNumber) ||
      cgpaNumber < 0 ||
      cgpaNumber > 10
    ) {
      alert("CGPA must be between 0 and 10.");
      return;
    }

    const student = {
      id: Date.now(),
      name,
      initials: getInitials(name),
      studentId,
      branch: newStudent.branch,
      semester: newStudent.semester,
      cgpa: cgpaNumber.toFixed(2),
      status: newStudent.status,
      applications: 0,
      email:
        newStudent.email.trim() || `${studentId.toLowerCase()}@college.edu`,
      phone:
        newStudent.phone.trim() || "+91 XXXXX XXXXX",
    };

    setStudents((prev) => [student, ...prev]);

    setNewStudent({
      name: "",
      studentId: "",
      branch: "CSE",
      semester: "7th",
      cgpa: "",
      email: "",
      phone: "",
      status: "Placement Ready",
    });

    setShowAddStudent(false);

    alert(`${name} has been added successfully.`);
  };

  return (
    <>
      <section className="admin-page">

        {/* ================= HEADER ================= */}

        <div className="admin-page-header">

          <div>
            <span className="page-kicker">
              STUDENT MANAGEMENT
            </span>

            <h2>Students</h2>

            <p>
              Manage registered students and placement readiness.
            </p>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={() => setShowAddStudent(true)}
          >
            + Add Student
          </button>

        </div>


        {/* ================= STATS ================= */}

        <div className="admin-page-stats">

          <MiniStat
            label="Total Students"
            value="1,250"
          />

          <MiniStat
            label="Placement Ready"
            value="842"
          />

          <MiniStat
            label="Interview Stage"
            value="342"
          />

          <MiniStat
            label="Placed"
            value="486"
          />

        </div>


        {/* ================= TABLE ================= */}

        <div className="admin-table-card">

          <div className="admin-table-tools">

            <div className="admin-search">
              <span>🔍</span>

              <input
                type="text"
                placeholder="Search student name, ID or branch..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-buttons">

              {[
                "All",
                "Placement Ready",
                "Interview",
                "Placed",
              ].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={
                    filter === item ? "filter-active" : ""
                  }
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>


          <div className="admin-data-table-wrapper">

            <table className="admin-data-table">

              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Branch</th>
                  <th>Semester</th>
                  <th>CGPA</th>
                  <th>Applications</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredStudents.length === 0 ? (

                  <tr>
                    <td
                      colSpan="8"
                      className="no-students"
                    >
                      No students found.
                    </td>
                  </tr>

                ) : (

                  filteredStudents.map((student) => (
                    <tr key={student.id}>

                      <td>
                        <div className="table-person">

                          <div className="table-avatar">
                            {student.initials}
                          </div>

                          <div>
                            <strong>
                              {student.name}
                            </strong>

                            <small>
                              {student.email}
                            </small>
                          </div>

                        </div>
                      </td>

                      <td>
                        {student.studentId}
                      </td>

                      <td>
                        {student.branch}
                      </td>

                      <td>
                        {student.semester}
                      </td>

                      <td>
                        <strong>
                          {student.cgpa}
                        </strong>
                      </td>

                      <td>
                        {student.applications}
                      </td>

                      <td>
                        <span
                          className={`status-pill ${
                            student.status
                              .toLowerCase()
                              .replaceAll(" ", "-")
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="table-view-btn"
                          onClick={() =>
                            setSelectedStudent(student)
                          }
                        >
                          View
                        </button>
                      </td>

                    </tr>
                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </section>


      {/* =====================================================
          VIEW STUDENT MODAL
      ===================================================== */}

      {selectedStudent && (
        <div
          className="admin-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedStudent(null);
            }
          }}
        >

          <div className="admin-modal">

            <button
              type="button"
              className="modal-x"
              onClick={() => setSelectedStudent(null)}
            >
              ×
            </button>

            <div className="modal-person">

              <div className="modal-person-avatar">
                {selectedStudent.initials}
              </div>

              <div>
                <h2>
                  {selectedStudent.name}
                </h2>

                <p>
                  {selectedStudent.studentId}
                </p>
              </div>

            </div>

            <div className="modal-info-grid">

              <Info
                label="Branch"
                value={selectedStudent.branch}
              />

              <Info
                label="Semester"
                value={selectedStudent.semester}
              />

              <Info
                label="CGPA"
                value={selectedStudent.cgpa}
              />

              <Info
                label="Applications"
                value={selectedStudent.applications}
              />

              <Info
                label="Email"
                value={selectedStudent.email}
              />

              <Info
                label="Phone"
                value={selectedStudent.phone}
              />

              <Info
                label="Status"
                value={selectedStudent.status}
              />

            </div>

            <button
              type="button"
              className="admin-primary-btn full-width"
              onClick={() => setSelectedStudent(null)}
            >
              Close
            </button>

          </div>

        </div>
      )}


      {/* =====================================================
          ADD STUDENT MODAL
      ===================================================== */}

      {showAddStudent && (
        <div
          className="admin-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddStudent(false);
            }
          }}
        >

          <div className="admin-modal add-student-modal">

            <div className="add-student-header">

              <div>
                <span className="modal-kicker">
                  STUDENT MANAGEMENT
                </span>

                <h2>
                  Add New Student
                </h2>

                <p>
                  Create a student profile for the placement portal.
                </p>
              </div>

              <button
                type="button"
                className="modal-x static"
                onClick={() => setShowAddStudent(false)}
              >
                ×
              </button>

            </div>


            <form onSubmit={handleAddStudent}>

              <div className="student-form-section">

                <div className="student-form-title">
                  Personal Information
                </div>

                <div className="student-form-grid">

                  <FormInput
                    label="Full Name"
                    placeholder="Enter student name"
                    value={newStudent.name}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        name: value,
                      }))
                    }
                    required
                  />

                  <FormInput
                    label="Student ID"
                    placeholder="e.g. 22CSE101"
                    value={newStudent.studentId}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        studentId: value,
                      }))
                    }
                    required
                  />

                  <FormInput
                    label="Email Address"
                    type="email"
                    placeholder="student@college.edu"
                    value={newStudent.email}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        email: value,
                      }))
                    }
                  />

                  <FormInput
                    label="Phone Number"
                    placeholder="+91 XXXXX XXXXX"
                    value={newStudent.phone}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        phone: value,
                      }))
                    }
                  />

                </div>

              </div>


              <div className="student-form-section">

                <div className="student-form-title">
                  Academic Information
                </div>

                <div className="student-form-grid">

                  <SelectInput
                    label="Branch"
                    value={newStudent.branch}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        branch: value,
                      }))
                    }
                    options={[
                      "CSE",
                      "ECE",
                      "IT",
                      "EEE",
                      "ME",
                      "CE",
                    ]}
                  />

                  <SelectInput
                    label="Semester"
                    value={newStudent.semester}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        semester: value,
                      }))
                    }
                    options={[
                      "1st",
                      "2nd",
                      "3rd",
                      "4th",
                      "5th",
                      "6th",
                      "7th",
                      "8th",
                    ]}
                  />

                  <FormInput
                    label="CGPA"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    placeholder="e.g. 8.75"
                    value={newStudent.cgpa}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        cgpa: value,
                      }))
                    }
                    required
                  />

                  <SelectInput
                    label="Placement Status"
                    value={newStudent.status}
                    onChange={(value) =>
                      setNewStudent((prev) => ({
                        ...prev,
                        status: value,
                      }))
                    }
                    options={[
                      "Placement Ready",
                      "Interview",
                      "Placed",
                    ]}
                  />

                </div>

              </div>


              <div className="add-student-actions">

                <button
                  type="button"
                  className="modal-cancel-btn"
                  onClick={() => setShowAddStudent(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-primary-btn"
                >
                  Add Student
                </button>

              </div>

            </form>

          </div>

        </div>
      )}


      <StudentsCSS />

    </>
  );
}


/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({ label, value }) {
  return (
    <div className="admin-mini-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


/* =========================================================
   INFO
========================================================= */

function Info({ label, value }) {
  return (
    <div className="modal-info">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}


/* =========================================================
   FORM INPUT
========================================================= */

function FormInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  max,
  step,
  required = false,
}) {
  return (
    <div className="form-input-wrapper">

      <label>
        {label}
        {required && (
          <span className="required-star">*</span>
        )}
      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />

    </div>
  );
}


/* =========================================================
   SELECT INPUT
========================================================= */

function SelectInput({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="form-input-wrapper">

      <label>{label}</label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

    </div>
  );
}


/* =========================================================
   CSS
========================================================= */

function StudentsCSS() {
  return (
    <style>{`

      .admin-page {
        width: 100%;
        animation: adminPageFade .25s ease;
      }

      @keyframes adminPageFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .admin-page-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 20px;
        margin-bottom: 25px;
      }

      .page-kicker {
        color: #94a3b8;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 1.3px;
      }

      .admin-page-header h2 {
        margin: 5px 0 0;
        font-size: 27px;
        color: #0f172a;
      }

      .admin-page-header p {
        margin: 6px 0 0;
        color: #64748b;
        font-size: 12px;
      }

      .admin-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
        padding: 11px 15px;
        border-radius: 9px;
        font-size: 10px;
        font-weight: 800;
        cursor: pointer;
        transition: .2s ease;
      }

      .admin-primary-btn:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
      }

      .admin-page-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .admin-mini-stat {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 15px;
        padding: 17px;
        box-shadow: 0 6px 22px rgba(15,23,42,.03);
      }

      .admin-mini-stat span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 600;
      }

      .admin-mini-stat strong {
        display: block;
        margin-top: 7px;
        font-size: 23px;
        color: #0f172a;
      }

      .admin-table-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 20px;
        box-shadow: 0 7px 25px rgba(15,23,42,.03);
      }

      .admin-table-tools {
        display: flex;
        justify-content: space-between;
        gap: 15px;
        margin-bottom: 18px;
      }

      .admin-search {
        display: flex;
        align-items: center;
        gap: 8px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        padding: 0 11px;
        width: 300px;
        background: white;
      }

      .admin-search input {
        border: 0;
        outline: 0;
        width: 100%;
        padding: 10px 0;
        font-family: inherit;
        font-size: 10px;
        color: #172033;
      }

      .filter-buttons {
        display: flex;
        gap: 5px;
        flex-wrap: wrap;
      }

      .filter-buttons button {
        border: 1px solid #dbe3ef;
        background: white;
        color: #64748b;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 8px;
        cursor: pointer;
        font-weight: 700;
      }

      .filter-buttons button.filter-active {
        color: #2563eb;
        background: #eff6ff;
        border-color: #bfdbfe;
      }

      .admin-data-table-wrapper {
        overflow-x: auto;
      }

      .admin-data-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 900px;
      }

      .admin-data-table th {
        text-align: left;
        color: #94a3b8;
        font-size: 8px;
        padding: 11px 9px;
        border-bottom: 1px solid #edf1f5;
        white-space: nowrap;
      }

      .admin-data-table td {
        padding: 13px 9px;
        border-bottom: 1px solid #edf1f5;
        color: #475569;
        font-size: 9px;
        white-space: nowrap;
      }

      .admin-data-table tbody tr:hover {
        background: #fafcff;
      }

      .table-person {
        display: flex;
        align-items: center;
        gap: 9px;
      }

      .table-person > div:last-child {
        min-width: 0;
      }

      .table-person strong {
        display: block;
        color: #172033;
      }

      .table-person small {
        display: block;
        margin-top: 3px;
        color: #94a3b8;
        font-size: 7px;
      }

      .table-avatar {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #dbeafe;
        color: #2563eb;
        font-size: 9px;
        font-weight: 800;
        flex-shrink: 0;
      }

      .table-view-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #2563eb;
        padding: 6px 9px;
        border-radius: 7px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
      }

      .table-view-btn:hover {
        background: #eff6ff;
        border-color: #bfdbfe;
      }

      .status-pill {
        padding: 5px 8px;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
      }

      .status-pill.placement-ready {
        color: #15803d;
        background: #dcfce7;
      }

      .status-pill.interview {
        color: #a16207;
        background: #fef3c7;
      }

      .status-pill.placed {
        color: #2563eb;
        background: #dbeafe;
      }

      .no-students {
        text-align: center;
        padding: 35px !important;
        color: #94a3b8 !important;
      }

      /* ================= MODAL ================= */

      .admin-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 99999;
        background: rgba(15,23,42,.62);
        backdrop-filter: blur(5px);
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
      }

      .admin-modal {
        width: min(550px,100%);
        max-height: 90vh;
        overflow-y: auto;
        background: white;
        border-radius: 20px;
        padding: 25px;
        position: relative;
        box-shadow: 0 30px 90px rgba(15,23,42,.25);
        animation: modalOpen .2s ease;
      }

      @keyframes modalOpen {
        from {
          opacity: 0;
          transform: translateY(10px) scale(.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .modal-x {
        position: absolute;
        right: 16px;
        top: 16px;
        border: 0;
        background: #f1f5f9;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        font-size: 18px;
        cursor: pointer;
        color: #475569;
      }

      .modal-x:hover {
        background: #e2e8f0;
      }

      .modal-x.static {
        position: static;
        flex-shrink: 0;
      }

      .modal-person {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 20px;
      }

      .modal-person-avatar {
        width: 55px;
        height: 55px;
        border-radius: 14px;
        background: #dbeafe;
        color: #2563eb;
        display: flex;
        justify-content: center;
        align-items: center;
        font-weight: 800;
        flex-shrink: 0;
      }

      .modal-person h2 {
        margin: 0;
        color: #0f172a;
        font-size: 20px;
      }

      .modal-person p {
        margin: 4px 0 0;
        color: #64748b;
        font-size: 10px;
      }

      .modal-info-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 12px;
        margin-bottom: 20px;
      }

      .modal-info {
        padding: 12px;
        border: 1px solid #edf1f5;
        border-radius: 9px;
        background: #fafcff;
      }

      .modal-info span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        margin-bottom: 4px;
      }

      .modal-info strong {
        font-size: 10px;
        color: #172033;
      }

      .full-width {
        width: 100%;
      }

      /* ================= ADD STUDENT ================= */

      .add-student-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 24px;
        padding-right: 35px;
      }

      .modal-kicker {
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .add-student-header h2 {
        margin: 5px 0 4px;
        color: #0f172a;
        font-size: 21px;
      }

      .add-student-header p {
        margin: 0;
        color: #64748b;
        font-size: 10px;
        line-height: 1.5;
      }

      .student-form-section {
        margin-bottom: 22px;
      }

      .student-form-title {
        margin-bottom: 13px;
        padding-bottom: 8px;
        border-bottom: 1px solid #edf1f5;
        color: #172033;
        font-size: 11px;
        font-weight: 800;
      }

      .student-form-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 13px;
      }

      .form-input-wrapper {
        margin-bottom: 2px;
      }

      .form-input-wrapper label {
        display: block;
        margin-bottom: 6px;
        color: #334155;
        font-size: 9px;
        font-weight: 700;
      }

      .required-star {
        color: #dc2626;
        margin-left: 3px;
      }

      .form-input-wrapper input,
      .form-input-wrapper select {
        width: 100%;
        padding: 10px 11px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: #fbfcfe;
        color: #172033;
        outline: none;
        font-family: inherit;
        font-size: 10px;
      }

      .form-input-wrapper input:focus,
      .form-input-wrapper select:focus {
        border-color: #2563eb;
        background: white;
        box-shadow: 0 0 0 3px rgba(37,99,235,.08);
      }

      .add-student-actions {
        display: flex;
        justify-content: flex-end;
        gap: 9px;
        padding-top: 18px;
        margin-top: 8px;
        border-top: 1px solid #edf1f5;
      }

      .modal-cancel-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
        padding: 10px 14px;
        border-radius: 9px;
        font-size: 10px;
        font-weight: 700;
        cursor: pointer;
      }

      .modal-cancel-btn:hover {
        background: #f8fafc;
      }

      /* ================= RESPONSIVE ================= */

      @media (max-width: 900px) {

        .admin-page-stats {
          grid-template-columns: repeat(2,1fr);
        }

        .admin-table-tools {
          flex-direction: column;
        }

        .admin-search {
          width: 100%;
        }

      }

      @media (max-width: 650px) {

        .admin-page-header {
          flex-direction: column;
        }

        .admin-page-stats {
          grid-template-columns: 1fr;
        }

        .student-form-grid,
        .modal-info-grid {
          grid-template-columns: 1fr;
        }

        .add-student-actions {
          flex-direction: column-reverse;
        }

        .add-student-actions button {
          width: 100%;
        }

      }

    `}</style>
  );
}

export default Students;