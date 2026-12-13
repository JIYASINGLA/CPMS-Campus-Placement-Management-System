
import { useCallback, useEffect, useMemo, useState } from "react";

const API = `${
  import.meta.env.VITE_API_URL || "http://localhost:5000"
}/api/admin/mentors`;

const empty = {
  name: "",
  teacherCode: "",
  email: "",
  password: "",
  department: "",
  className: "",
  section: "",
  group: "All",
  semester: "",
};

export default function Teachers() {
  const [mentors, setMentors] = useState([]);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(true);

  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("authToken");

  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token]
  );

  const load = useCallback(async () => {
    try {
      setError("");

      const response = await fetch(API, {
        headers,
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed (${response.status})`
        );
      }

      setMentors(Array.isArray(data.mentors) ? data.mentors : []);
    } catch (err) {
      setError(err.message || "Unable to load mentor records.");
    } finally {
      setLoading(false);
    }
  }, [headers]);

  useEffect(() => {
    load();
  }, [load]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(API, {
        method: "POST",
        headers,
        body: JSON.stringify({
          ...form,
          semester: form.semester || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Could not create mentor."
        );
      }

      setForm(empty);
      setSuccess("Mentor account created successfully.");
      await load();
    } catch (err) {
      setError(err.message || "Unable to create mentor.");
    } finally {
      setSaving(false);
    }
  };

  const departments = useMemo(
    () => [
      "All",
      ...new Set(
        mentors.map((m) => m.department).filter(Boolean)
      ),
    ],
    [mentors]
  );

  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        mentor.name,
        mentor.email,
        mentor.teacherCode,
        mentor.className,
        mentor.department,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        );

      const matchesDepartment =
        department === "All" ||
        mentor.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [mentors, search, department]);

  const assignedCount = mentors.filter(
    (m) => m.className && m.section
  ).length;

  const uniqueClasses = new Set(
    mentors
      .map((m) => m.className)
      .filter(Boolean)
  ).size;

  const fields = [
    {
      name: "name",
      label: "Mentor full name",
      placeholder: "Enter full name",
      type: "text",
      required: true,
      section: "personal",
    },
    {
      name: "teacherCode",
      label: "Employee / Teacher ID",
      placeholder: "e.g. TCH001",
      type: "text",
      section: "personal",
    },
    {
      name: "email",
      label: "Login email",
      placeholder: "mentor@college.edu",
      type: "email",
      required: true,
      section: "personal",
    },
    {
      name: "password",
      label: "Temporary password",
      placeholder: "Minimum 8 characters",
      type: "password",
      required: true,
      section: "personal",
      minLength: 8,
    },
    {
      name: "department",
      label: "Department",
      placeholder: "e.g. Computer Science",
      type: "text",
      section: "assignment",
    },
    {
      name: "className",
      label: "Class / Course",
      placeholder: "e.g. B.Tech CSE",
      type: "text",
      required: true,
      section: "assignment",
    },
    {
      name: "section",
      label: "Section",
      placeholder: "e.g. F",
      type: "text",
      required: true,
      section: "assignment",
    },
    {
      name: "group",
      label: "Student group",
      placeholder: "All",
      type: "text",
      section: "assignment",
    },
    {
      name: "semester",
      label: "Semester",
      placeholder: "e.g. 6",
      type: "number",
      section: "assignment",
      min: 1,
    },
  ];

  const Field = ({ field }) => (
    <label className="mentor-field">
      <span>
        {field.label}
        {field.required && <b className="required">*</b>}
      </span>

      <input
        name={field.name}
        type={field.type}
        value={form[field.name]}
        onChange={change}
        placeholder={field.placeholder}
        required={field.required}
        minLength={field.minLength}
        min={field.type === "number" ? 1 : undefined}
      />
    </label>
  );

  return (
    <main className="mentor-page">
      <style>{`
        .mentor-page {
          --mp-primary: #6557e8;
          --mp-primary-dark: #5143d0;
          --mp-text: var(--text-primary, #172033);
          --mp-muted: var(--text-secondary, #7b8497);
          --mp-border: var(--border-color, #e7eaf1);
          color: var(--mp-text);
          width: 100%;
          min-width: 0;
          padding: clamp(14px, 2.5vw, 30px);
          box-sizing: border-box;
        }

        .mentor-page * { box-sizing: border-box; }

        .mp-heading {
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:16px;
          margin-bottom:25px;
        }

        .mp-eyebrow {
          color:var(--mp-primary);
          font-size:11px;
          font-weight:800;
          letter-spacing:1.7px;
          text-transform:uppercase;
          margin-bottom:9px;
        }

        .mp-heading h1 {
          font-size:clamp(23px, 3vw, 31px);
          margin:0;
          letter-spacing:-1px;
          font-weight:800;
        }

        .mp-heading p {
          color:var(--mp-muted);
          margin:8px 0 0;
          font-size:14px;
          line-height:1.6;
        }

        .mp-btn {
          border:0;
          border-radius:10px;
          padding:11px 17px;
          font-weight:700;
          font-size:13px;
          cursor:pointer;
          transition:.2s;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:8px;
        }

        .mp-btn-primary {
          background:var(--mp-primary);
          color:white;
          box-shadow:0 5px 14px #6557e82b;
        }

        .mp-btn-primary:hover {
          background:var(--mp-primary-dark);
          transform:translateY(-1px);
        }

        .mp-btn-light {
          background:var(--bg-secondary, #f2f3f8);
          color:var(--mp-text);
          border:1px solid var(--mp-border);
        }

        .mp-btn:disabled {
          opacity:.6;
          cursor:not-allowed;
          transform:none;
        }

        .mp-stats {
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:14px;
          margin-bottom:24px;
        }

        .mp-stat {
          border:1px solid var(--mp-border);
          border-radius:15px;
          padding:19px;
          background:var(--bg-card, var(--bg-primary, #fff));
          min-width:0;
          box-shadow:0 3px 12px #1a254008;
        }

        .mp-stat-top {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:8px;
        }

        .mp-stat-icon {
          width:39px;
          height:39px;
          display:grid;
          place-items:center;
          border-radius:11px;
          font-size:19px;
          background:#eeeaff;
        }

        .mp-stat-label {
          color:var(--mp-muted);
          font-size:12px;
          font-weight:600;
        }

        .mp-stat strong {
          display:block;
          font-size:29px;
          margin-top:12px;
          letter-spacing:-1px;
        }

        .mp-stat small {
          display:block;
          color:var(--mp-muted);
          font-size:11px;
          margin-top:4px;
        }

        .mp-panel {
          background:var(--bg-card, var(--bg-primary, #fff));
          border:1px solid var(--mp-border);
          border-radius:17px;
          padding:clamp(15px, 2vw, 23px);
          margin-bottom:23px;
          box-shadow:0 4px 16px #1a254007;
          min-width:0;
        }

        .mp-panel-heading {
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:12px;
          margin-bottom:20px;
        }

        .mp-panel-heading h2 {
          font-size:17px;
          margin:0;
          font-weight:800;
        }

        .mp-panel-heading p {
          color:var(--mp-muted);
          margin:6px 0 0;
          font-size:12px;
        }

        .mp-section-label {
          display:flex;
          align-items:center;
          gap:9px;
          font-size:12px;
          font-weight:800;
          margin:22px 0 14px;
        }

        .mp-section-number {
          width:25px;
          height:25px;
          display:grid;
          place-items:center;
          background:#eeeaff;
          color:var(--mp-primary);
          border-radius:8px;
        }

        .mp-form-grid {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:16px;
        }

        .mentor-field {
          display:grid;
          gap:8px;
          min-width:0;
          font-size:12px;
          font-weight:700;
        }

        .mentor-field .required { color:#e05268; margin-left:3px; }

        .mentor-field input {
          width:100%;
          min-width:0;
          height:43px;
          border:1px solid var(--mp-border);
          border-radius:9px;
          background:var(--bg-primary, #fff);
          color:var(--mp-text);
          padding:0 12px;
          font-size:13px;
          outline:none;
          transition:.2s;
        }

        .mentor-field input:focus,
        .mp-search:focus {
          border-color:var(--mp-primary);
          box-shadow:0 0 0 3px #6557e81c;
        }

        .mp-form-footer {
          display:flex;
          align-items:center;
          justify-content:space-between;
          flex-wrap:wrap;
          gap:12px;
          border-top:1px solid var(--mp-border);
          margin-top:22px;
          padding-top:18px;
        }

        .mp-hint {
          color:var(--mp-muted);
          font-size:11px;
          line-height:1.5;
        }

        .mp-alert {
          border-radius:10px;
          padding:12px 15px;
          font-size:13px;
          margin-bottom:16px;
        }

        .mp-error {
          color:#bd354a;
          background:#fff0f2;
          border:1px solid #f7d0d7;
        }

        .mp-success {
          color:#168451;
          background:#eaf8f0;
          border:1px solid #c6ead5;
        }

        .mp-toolbar {
          display:flex;
          justify-content:space-between;
          align-items:center;
          flex-wrap:wrap;
          gap:12px;
          margin-bottom:17px;
        }

        .mp-search-wrap {
          flex:1;
          min-width:min(100%,220px);
          max-width:390px;
          position:relative;
        }

        .mp-search {
          width:100%;
          height:42px;
          border:1px solid var(--mp-border);
          border-radius:10px;
          padding:0 13px 0 38px;
          outline:none;
          background:var(--bg-primary, #fff);
          color:var(--mp-text);
          font-size:13px;
        }

        .mp-search-icon {
          position:absolute;
          left:13px;
          top:11px;
          color:var(--mp-muted);
        }

        .mp-select {
          height:42px;
          border:1px solid var(--mp-border);
          border-radius:10px;
          padding:0 12px;
          background:var(--bg-primary, #fff);
          color:var(--mp-text);
          font-size:13px;
          min-width:155px;
        }

        .mp-table-wrap {
          width:100%;
          overflow-x:auto;
          border:1px solid var(--mp-border);
          border-radius:12px;
        }

        .mp-table {
          width:100%;
          min-width:760px;
          border-collapse:collapse;
          font-size:12px;
          text-align:left;
        }

        .mp-table th {
          padding:14px 13px;
          color:var(--mp-muted);
          background:var(--bg-secondary, #f7f8fb);
          font-size:10px;
          text-transform:uppercase;
          letter-spacing:.7px;
          white-space:nowrap;
        }

        .mp-table td {
          padding:14px 13px;
          border-top:1px solid var(--mp-border);
        }

        .mp-table tr:hover td {
          background:var(--bg-secondary, #fafaff);
        }

        .mp-person {
          display:flex;
          align-items:center;
          gap:10px;
          min-width:170px;
        }

        .mp-avatar {
          width:37px;
          height:37px;
          flex-shrink:0;
          display:grid;
          place-items:center;
          border-radius:11px;
          background:#eeeaff;
          color:var(--mp-primary);
          font-weight:800;
          font-size:14px;
        }

        .mp-person strong {
          display:block;
          font-size:12px;
        }

        .mp-person small {
          color:var(--mp-muted);
          display:block;
          margin-top:4px;
          font-size:10px;
        }

        .mp-tag {
          display:inline-flex;
          align-items:center;
          padding:5px 9px;
          border-radius:20px;
          font-size:10px;
          font-weight:700;
          background:#eeeaff;
          color:var(--mp-primary);
          white-space:nowrap;
        }

        .mp-empty {
          text-align:center;
          padding:45px 15px;
          color:var(--mp-muted);
        }

        .mp-empty-icon {
          font-size:34px;
          margin-bottom:10px;
        }

        .mp-mobile-list {
          display:none;
          gap:12px;
        }

        .mp-mobile-card {
          border:1px solid var(--mp-border);
          border-radius:13px;
          padding:15px;
          min-width:0;
        }

        .mp-mobile-details {
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:13px;
          margin-top:16px;
        }

        .mp-mobile-details span {
          display:block;
          font-size:10px;
          color:var(--mp-muted);
          margin-bottom:5px;
        }

        .mp-mobile-details strong {
          font-size:12px;
          overflow-wrap:anywhere;
        }

        @media(max-width:900px) {
          .mp-stats { grid-template-columns:repeat(2,minmax(0,1fr)); }
        }

        @media(max-width:600px) {
          .mentor-page { padding:14px; }
          .mp-heading { align-items:flex-start; }
          .mp-heading .mp-btn { width:100%; }
          .mp-stats { gap:9px; }
          .mp-stat { padding:13px; }
          .mp-stat strong { font-size:24px; }
          .mp-stat-icon { width:33px; height:33px; }
          .mp-form-grid { grid-template-columns:1fr; }
          .mp-toolbar { align-items:stretch; }
          .mp-search-wrap { max-width:none; }
          .mp-select { width:100%; }
          .mp-table-wrap { display:none; }
          .mp-mobile-list { display:grid; }
          .mp-form-footer { align-items:stretch; }
          .mp-form-footer .mp-btn { width:100%; }
        }
      `}</style>

      <header className="mp-heading">
        <div>
          <div className="mp-eyebrow">Administration / Faculty</div>
          <h1>Mentor Management</h1>
          <p>
            Create faculty accounts, manage mentor records and
            organize student class assignments.
          </p>
        </div>

        <button
          className="mp-btn mp-btn-light"
          onClick={load}
          disabled={loading}
        >
          ↻ &nbsp; {loading ? "Refreshing..." : "Refresh Data"}
        </button>
      </header>

      {error && (
        <div className="mp-alert mp-error" role="alert">
          ⚠ {error}
        </div>
      )}

      {success && (
        <div className="mp-alert mp-success" role="status">
          ✓ {success}
        </div>
      )}

      <section className="mp-stats">
        <div className="mp-stat">
          <div className="mp-stat-top">
            <span className="mp-stat-label">Total Mentors</span>
            <span className="mp-stat-icon">♙</span>
          </div>
          <strong>{mentors.length}</strong>
          <small>Registered faculty accounts</small>
        </div>

        <div className="mp-stat">
          <div className="mp-stat-top">
            <span className="mp-stat-label">Assigned Mentors</span>
            <span className="mp-stat-icon">✓</span>
          </div>
          <strong>{assignedCount}</strong>
          <small>With class and section</small>
        </div>

        <div className="mp-stat">
          <div className="mp-stat-top">
            <span className="mp-stat-label">Unassigned</span>
            <span className="mp-stat-icon">⌑</span>
          </div>
          <strong>{mentors.length - assignedCount}</strong>
          <small>Require class assignment</small>
        </div>

        <div className="mp-stat">
          <div className="mp-stat-top">
            <span className="mp-stat-label">Unique Classes</span>
            <span className="mp-stat-icon">▦</span>
          </div>
          <strong>{uniqueClasses}</strong>
          <small>Classes represented</small>
        </div>
      </section>

      <section className="mp-panel">
        <div className="mp-panel-heading">
          <div>
            <h2>Create Mentor Account</h2>
            <p>
              Add login credentials and assign academic responsibilities.
            </p>
          </div>

          <button
            className="mp-btn mp-btn-light"
            type="button"
            onClick={() => setShowForm((v) => !v)}
          >
            {showForm ? "− Hide Form" : "+ Add Mentor"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={submit}>
            <div className="mp-section-label">
              <span className="mp-section-number">01</span>
              Personal & Login Information
            </div>

            <div className="mp-form-grid">
              {fields
                .filter((f) => f.section === "personal")
                .map((field) => (
                  <Field key={field.name} field={field} />
                ))}
            </div>

            <div className="mp-section-label">
              <span className="mp-section-number">02</span>
              Academic Class Assignment
            </div>

            <div className="mp-form-grid">
              {fields
                .filter((f) => f.section === "assignment")
                .map((field) => (
                  <Field key={field.name} field={field} />
                ))}
            </div>

            <div className="mp-form-footer">
              <span className="mp-hint">
                * Required fields. Password must contain at least 8 characters.
              </span>

              <button
                className="mp-btn mp-btn-primary"
                type="submit"
                disabled={saving}
              >
                {saving ? "Creating Account..." : "+ Create Mentor Account"}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="mp-panel">
        <div className="mp-panel-heading">
          <div>
            <h2>Assigned Mentors</h2>
            <p>
              View faculty accounts and their academic assignments.
            </p>
          </div>

          <span className="mp-tag">
            {filteredMentors.length} Records
          </span>
        </div>

        <div className="mp-toolbar">
          <div className="mp-search-wrap">
            <span className="mp-search-icon">⌕</span>
            <input
              className="mp-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search mentor, email or class..."
            />
          </div>

          <select
            className="mp-select"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === "All" ? "All Departments" : d}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="mp-empty">
            Loading mentor records...
          </div>
        ) : filteredMentors.length === 0 ? (
          <div className="mp-empty">
            <div className="mp-empty-icon">♙</div>
            <strong>No mentor records found</strong>
            <p>
              {mentors.length === 0
                ? "Create your first mentor account using the form above."
                : "Try changing your search or department filter."}
            </p>
          </div>
        ) : (
          <>
            <div className="mp-table-wrap">
              <table className="mp-table">
                <thead>
                  <tr>
                    <th>Mentor</th>
                    <th>Department</th>
                    <th>Class / Course</th>
                    <th>Section</th>
                    <th>Group</th>
                    <th>Semester</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMentors.map((m, i) => (
                    <tr key={`${m.id}-${m.className}-${m.section}-${i}`}>
                      <td>
                        <div className="mp-person">
                          <div className="mp-avatar">
                            {(m.name || "M").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong>{m.name || "Unnamed Mentor"}</strong>
                            <small>{m.email || "No email"}</small>
                          </div>
                        </div>
                      </td>

                      <td>{m.department || "—"}</td>
                      <td>{m.className || "—"}</td>
                      <td>{m.section || "—"}</td>
                      <td>
                        <span className="mp-tag">
                          {m.groupNo || "All"}
                        </span>
                      </td>
                      <td>{m.semester || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mp-mobile-list">
              {filteredMentors.map((m, i) => (
                <article
                  className="mp-mobile-card"
                  key={`${m.id}-${m.className}-${m.section}-${i}`}
                >
                  <div className="mp-person">
                    <div className="mp-avatar">
                      {(m.name || "M").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{m.name || "Unnamed Mentor"}</strong>
                      <small>{m.email || "No email"}</small>
                    </div>
                  </div>

                  <div className="mp-mobile-details">
                    <div>
                      <span>Department</span>
                      <strong>{m.department || "—"}</strong>
                    </div>
                    <div>
                      <span>Class / Course</span>
                      <strong>{m.className || "—"}</strong>
                    </div>
                    <div>
                      <span>Section</span>
                      <strong>{m.section || "—"}</strong>
                    </div>
                    <div>
                      <span>Group</span>
                      <strong>{m.groupNo || "All"}</strong>
                    </div>
                    <div>
                      <span>Semester</span>
                      <strong>{m.semester || "—"}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
