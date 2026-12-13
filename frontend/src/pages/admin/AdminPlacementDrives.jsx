import { useMemo, useState } from "react";

function AdminPlacementDrives({
  activeMenu,
  setActiveMenu,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedDrive, setSelectedDrive] =
    useState(null);

  const [showDriveModal, setShowDriveModal] =
    useState(false);

  const [editingDrive, setEditingDrive] =
    useState(null);

  const [drives, setDrives] = useState([
    {
      id: 1,
      company: "Microsoft",
      role: "Software Engineer",
      package: "₹12 LPA",
      applicants: 184,
      deadline: "28 Aug 2026",
      status: "Active",
      eligibility: "B.Tech CSE, CGPA 7.5+",
      location: "Bangalore",
      description:
        "Software engineering opportunity for students with strong programming and problem-solving skills.",
    },

    {
      id: 2,
      company: "Deloitte",
      role: "Business Analyst",
      package: "₹8 LPA",
      applicants: 142,
      deadline: "30 Aug 2026",
      status: "Active",
      eligibility: "B.Tech / MBA, CGPA 7.0+",
      location: "Gurugram",
      description:
        "Business Analyst role focused on analytics, problem solving and business communication.",
    },

    {
      id: 3,
      company: "Accenture",
      role: "Frontend Developer",
      package: "₹6.5 LPA",
      applicants: 210,
      deadline: "02 Sep 2026",
      status: "Active",
      eligibility: "B.Tech CSE / IT, CGPA 6.5+",
      location: "Pune",
      description:
        "Frontend development role involving React, JavaScript and modern web technologies.",
    },

    {
      id: 4,
      company: "TCS",
      role: "Graduate Engineer",
      package: "₹7 LPA",
      applicants: 275,
      deadline: "05 Sep 2026",
      status: "Upcoming",
      eligibility: "B.Tech CSE / IT / ECE",
      location: "Pan India",
      description:
        "Graduate Engineer opportunity for fresh engineering graduates.",
    },
  ]);

  const [driveForm, setDriveForm] = useState({
    company: "",
    role: "",
    package: "",
    deadline: "",
    eligibility: "",
    location: "",
    description: "",
    status: "Upcoming",
  });

  /* =====================================================
     OPEN ADD MODAL
  ===================================================== */

  const openAddDrive = () => {
    setEditingDrive(null);

    setDriveForm({
      company: "",
      role: "",
      package: "",
      deadline: "",
      eligibility: "",
      location: "",
      description: "",
      status: "Upcoming",
    });

    setShowDriveModal(true);
  };

  /* =====================================================
     OPEN EDIT MODAL
  ===================================================== */

  const openEditDrive = (drive) => {
    setEditingDrive(drive);

    setDriveForm({
      company: drive.company,
      role: drive.role,
      package: drive.package,
      deadline: drive.deadline,
      eligibility: drive.eligibility,
      location: drive.location,
      description: drive.description,
      status: drive.status,
    });

    setShowDriveModal(true);
  };

  /* =====================================================
     CLOSE DRIVE MODAL
  ===================================================== */

  const closeDriveModal = () => {
    setShowDriveModal(false);
    setEditingDrive(null);

    setDriveForm({
      company: "",
      role: "",
      package: "",
      deadline: "",
      eligibility: "",
      location: "",
      description: "",
      status: "Upcoming",
    });
  };

  /* =====================================================
     SAVE DRIVE
  ===================================================== */

  const saveDrive = (e) => {
    e.preventDefault();

    if (
      !driveForm.company.trim() ||
      !driveForm.role.trim() ||
      !driveForm.package.trim() ||
      !driveForm.deadline.trim()
    ) {
      alert(
        "Please enter company, role, package and deadline."
      );
      return;
    }

    if (editingDrive) {
      setDrives((prev) =>
        prev.map((drive) =>
          drive.id === editingDrive.id
            ? {
                ...drive,
                company:
                  driveForm.company.trim(),
                role:
                  driveForm.role.trim(),
                package:
                  driveForm.package.trim(),
                deadline:
                  driveForm.deadline.trim(),
                eligibility:
                  driveForm.eligibility.trim() ||
                  "Not specified",
                location:
                  driveForm.location.trim() ||
                  "Not specified",
                description:
                  driveForm.description.trim() ||
                  "No description added.",
                status: driveForm.status,
              }
            : drive
        )
      );

      alert(
        "Placement drive updated successfully."
      );
    } else {
      const newDrive = {
        id: Date.now(),

        company:
          driveForm.company.trim(),

        role:
          driveForm.role.trim(),

        package:
          driveForm.package.trim(),

        applicants: 0,

        deadline:
          driveForm.deadline.trim(),

        eligibility:
          driveForm.eligibility.trim() ||
          "Not specified",

        location:
          driveForm.location.trim() ||
          "Not specified",

        description:
          driveForm.description.trim() ||
          "No description added.",

        status:
          driveForm.status,
      };

      setDrives((prev) => [
        newDrive,
        ...prev,
      ]);

      alert(
        "Placement drive created successfully."
      );
    }

    closeDriveModal();
  };

  /* =====================================================
     CLOSE / REOPEN DRIVE
  ===================================================== */

  const toggleDriveStatus = (drive) => {
    const newStatus =
      drive.status === "Closed"
        ? "Active"
        : "Closed";

    setDrives((prev) =>
      prev.map((item) =>
        item.id === drive.id
          ? {
              ...item,
              status: newStatus,
            }
          : item
      )
    );

    setSelectedDrive((prev) =>
      prev && prev.id === drive.id
        ? {
            ...prev,
            status: newStatus,
          }
        : prev
    );

    alert(
      newStatus === "Closed"
        ? `${drive.company} drive closed successfully.`
        : `${drive.company} drive reopened successfully.`
    );
  };

  /* =====================================================
     DELETE DRIVE
  ===================================================== */

  const deleteDrive = (id) => {
    const drive = drives.find(
      (item) => item.id === id
    );

    if (!drive) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${drive.company} placement drive?`
    );

    if (!confirmed) return;

    setDrives((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setSelectedDrive(null);

    alert("Placement drive deleted successfully.");
  };

  /* =====================================================
     SEARCH + FILTER
  ===================================================== */

  const filteredDrives = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return drives.filter((drive) => {
      const matchesSearch =
        drive.company
          .toLowerCase()
          .includes(query) ||
        drive.role
          .toLowerCase()
          .includes(query) ||
        drive.location
          .toLowerCase()
          .includes(query);

      const matchesFilter =
        filter === "All" ||
        drive.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [drives, search, filter]);

  /* =====================================================
     STATS
  ===================================================== */

  const totalDrives =
    drives.length;

  const activeDrives =
    drives.filter(
      (drive) =>
        drive.status === "Active"
    ).length;

  const upcomingDrives =
    drives.filter(
      (drive) =>
        drive.status === "Upcoming"
    ).length;

  const closedDrives =
    drives.filter(
      (drive) =>
        drive.status === "Closed"
    ).length;

  return (
    <>
      <div className="drives-admin-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="admin-page-header">

          <div>

            <span className="page-kicker">
              DRIVE MANAGEMENT
            </span>

            <h2>
              Placement Drives
            </h2>

            <p>
              Create, monitor and manage company placement drives.
            </p>

          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={openAddDrive}
          >
            + Create Drive
          </button>

        </div>

        {/* =================================================
            STATS
        ================================================= */}

        <div className="drive-admin-stats">

          <Mini
            title="Total Drives"
            value={totalDrives}
          />

          <Mini
            title="Active"
            value={activeDrives}
          />

          <Mini
            title="Upcoming"
            value={upcomingDrives}
          />

          <Mini
            title="Closed"
            value={closedDrives}
          />

        </div>

        {/* =================================================
            SEARCH + FILTER
        ================================================= */}

        <div className="drive-toolbar">

          <div className="drive-search">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search company or role..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          <div className="drive-filters">

            {[
              "All",
              "Active",
              "Upcoming",
              "Closed",
            ].map((item) => (

              <button
                type="button"
                key={item}
                className={
                  filter === item
                    ? "drive-filter active"
                    : "drive-filter"
                }
                onClick={() =>
                  setFilter(item)
                }
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        {/* =================================================
            DRIVE GRID
        ================================================= */}

        <div className="admin-drive-grid">

          {filteredDrives.length === 0 ? (

            <div className="drive-empty">

              <div>
                ◈
              </div>

              <h3>
                No placement drives found
              </h3>

              <p>
                Try another search or create a new placement drive.
              </p>

              <button
                type="button"
                onClick={openAddDrive}
              >
                + Create Drive
              </button>

            </div>

          ) : (

            filteredDrives.map(
              (drive) => (

                <div
                  className="admin-drive-card"
                  key={drive.id}
                >

                  <div className="admin-drive-card-top">

                    <div className="admin-company-icon">
                      {drive.company.charAt(
                        0
                      )}
                    </div>

                    <span
                      className={
                        drive.status ===
                        "Active"
                          ? "active-drive"
                          : drive.status ===
                            "Upcoming"
                          ? "upcoming-drive"
                          : "closed-drive"
                      }
                    >
                      {drive.status}
                    </span>

                  </div>

                  <h3>
                    {drive.company}
                  </h3>

                  <p>
                    {drive.role}
                  </p>

                  <div className="drive-location">
                    📍 {drive.location}
                  </div>

                  <div className="drive-detail-grid">

                    <div>

                      <span>
                        PACKAGE
                      </span>

                      <strong>
                        {drive.package}
                      </strong>

                    </div>

                    <div>

                      <span>
                        APPLICANTS
                      </span>

                      <strong>
                        {drive.applicants}
                      </strong>

                    </div>

                    <div>

                      <span>
                        DEADLINE
                      </span>

                      <strong>
                        {drive.deadline}
                      </strong>

                    </div>

                  </div>

                  <div className="drive-card-actions">

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedDrive(
                          drive
                        )
                      }
                    >
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        openEditDrive(
                          drive
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="danger-btn"
                      onClick={() =>
                        toggleDriveStatus(
                          drive
                        )
                      }
                    >
                      {drive.status ===
                      "Closed"
                        ? "Reopen"
                        : "Close"}
                    </button>

                  </div>

                </div>

              )
            )

          )}

        </div>

      </div>

      {/* =====================================================
          VIEW DRIVE MODAL
      ===================================================== */}

      {selectedDrive && (

        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedDrive(null);
            }

          }}
        >

          <div className="admin-modal">

            <div className="drive-modal-header">

              <div className="drive-modal-company">

                <div className="modal-company-icon">
                  {selectedDrive.company.charAt(
                    0
                  )}
                </div>

                <div>

                  <span className="modal-kicker">
                    PLACEMENT DRIVE
                  </span>

                  <h2>
                    {selectedDrive.company}
                  </h2>

                  <p>
                    {selectedDrive.role}
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="modal-x"
                onClick={() =>
                  setSelectedDrive(null)
                }
              >
                ×
              </button>

            </div>

            <div className="drive-status-banner">

              <div>
                <span>
                  DRIVE STATUS
                </span>

                <strong>
                  {selectedDrive.status}
                </strong>
              </div>

              <div>
                <span>
                  PACKAGE
                </span>

                <strong>
                  {selectedDrive.package}
                </strong>
              </div>

            </div>

            <div className="drive-modal-info-grid">

              <DriveInfo
                label="Role"
                value={
                  selectedDrive.role
                }
              />

              <DriveInfo
                label="Applicants"
                value={
                  selectedDrive.applicants
                }
              />

              <DriveInfo
                label="Deadline"
                value={
                  selectedDrive.deadline
                }
              />

              <DriveInfo
                label="Location"
                value={
                  selectedDrive.location
                }
              />

              <DriveInfo
                label="Eligibility"
                value={
                  selectedDrive.eligibility
                }
              />

            </div>

            <div className="drive-description">

              <span>
                DESCRIPTION
              </span>

              <p>
                {selectedDrive.description}
              </p>

            </div>

            <div className="drive-modal-actions">

              <button
                type="button"
                className="modal-secondary-btn"
                onClick={() =>
                  setSelectedDrive(null)
                }
              >
                Close
              </button>

              <button
                type="button"
                className="modal-edit-btn"
                onClick={() => {
                  const drive =
                    selectedDrive;

                  setSelectedDrive(
                    null
                  );

                  openEditDrive(drive);
                }}
              >
                Edit Drive
              </button>

              <button
                type="button"
                className="modal-primary-btn"
                onClick={() =>
                  toggleDriveStatus(
                    selectedDrive
                  )
                }
              >
                {selectedDrive.status ===
                "Closed"
                  ? "Reopen Drive"
                  : "Close Drive"}
              </button>

            </div>

            <button
              type="button"
              className="modal-delete-btn"
              onClick={() =>
                deleteDrive(
                  selectedDrive.id
                )
              }
            >
              Delete Placement Drive
            </button>

          </div>

        </div>

      )}

      {/* =====================================================
          ADD / EDIT MODAL
      ===================================================== */}

      {showDriveModal && (

        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closeDriveModal();
            }

          }}
        >

          <div className="admin-modal drive-form-modal">

            <div className="form-modal-header">

              <div>

                <span className="modal-kicker">
                  DRIVE MANAGEMENT
                </span>

                <h2>
                  {editingDrive
                    ? "Edit Placement Drive"
                    : "Create Placement Drive"}
                </h2>

                <p>
                  {editingDrive
                    ? "Update company and placement details."
                    : "Add a new company placement opportunity."}
                </p>

              </div>

              <button
                type="button"
                className="modal-x"
                onClick={
                  closeDriveModal
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={saveDrive}
            >

              <div className="form-section-title">
                Company Information
              </div>

              <div className="drive-form-grid">

                <FormInput
                  label="Company Name"
                  value={
                    driveForm.company
                  }
                  placeholder="e.g. Infosys"
                  required
                  onChange={(value) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        company: value,
                      })
                    )
                  }
                />

                <FormInput
                  label="Job Role"
                  value={
                    driveForm.role
                  }
                  placeholder="e.g. Software Engineer"
                  required
                  onChange={(value) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        role: value,
                      })
                    )
                  }
                />

                <FormInput
                  label="Package"
                  value={
                    driveForm.package
                  }
                  placeholder="e.g. ₹8 LPA"
                  required
                  onChange={(value) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        package: value,
                      })
                    )
                  }
                />

                <FormInput
                  label="Location"
                  value={
                    driveForm.location
                  }
                  placeholder="e.g. Bangalore"
                  onChange={(value) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        location: value,
                      })
                    )
                  }
                />

                <FormInput
                  label="Application Deadline"
                  value={
                    driveForm.deadline
                  }
                  placeholder="e.g. 15 Sep 2026"
                  required
                  onChange={(value) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        deadline: value,
                      })
                    )
                  }
                />

                <div className="form-input">

                  <label>
                    Status
                  </label>

                  <select
                    value={
                      driveForm.status
                    }
                    onChange={(event) =>
                      setDriveForm(
                        (prev) => ({
                          ...prev,
                          status:
                            event.target
                              .value,
                        })
                      )
                    }
                  >

                    <option value="Upcoming">
                      Upcoming
                    </option>

                    <option value="Active">
                      Active
                    </option>

                    <option value="Closed">
                      Closed
                    </option>

                  </select>

                </div>

              </div>

              <div className="form-section-title">
                Eligibility
              </div>

              <div className="form-input">

                <label>
                  Eligibility Criteria
                </label>

                <input
                  value={
                    driveForm.eligibility
                  }
                  placeholder="e.g. B.Tech CSE, CGPA 7.0+"
                  onChange={(event) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        eligibility:
                          event.target.value,
                      })
                    )
                  }
                />

              </div>

              <div className="form-input">

                <label>
                  Drive Description
                </label>

                <textarea
                  rows="4"
                  value={
                    driveForm.description
                  }
                  placeholder="Describe the job role and placement opportunity..."
                  onChange={(event) =>
                    setDriveForm(
                      (prev) => ({
                        ...prev,
                        description:
                          event.target
                            .value,
                      })
                    )
                  }
                />

              </div>

              <div className="form-modal-actions">

                <button
                  type="button"
                  className="modal-secondary-btn"
                  onClick={
                    closeDriveModal
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="modal-primary-btn"
                >
                  {editingDrive
                    ? "Save Changes"
                    : "Create Drive"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      <PlacementDrivesCSS />

    </>
  );
}

/* =========================================================
   STAT
========================================================= */

function Mini({
  title,
  value,
}) {
  return (
    <div className="drive-admin-mini">
      <span>
        {title}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

/* =========================================================
   DRIVE INFO
========================================================= */

function DriveInfo({
  label,
  value,
}) {
  return (
    <div className="drive-modal-info">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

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
  required = false,
}) {
  return (
    <div className="form-input">

      <label>
        {label}

        {required && (
          <span className="required-star">
            *
          </span>
        )}
      </label>

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
      />

    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

function PlacementDrivesCSS() {
  return (
    <style>{`

      .drives-admin-page {
        width: 100%;
        animation: drivesFade .25s ease;
      }

      @keyframes drivesFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* HEADER */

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
        margin: 5px 0;
        font-size: 27px;
        color: #0f172a;
      }

      .admin-page-header p {
        margin: 0;
        color: #64748b;
        font-size: 12px;
      }

      .admin-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
        padding: 11px 15px;
        border-radius: 9px;
        font-weight: 800;
        font-size: 10px;
        cursor: pointer;
        transition: .2s ease;
      }

      .admin-primary-btn:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
      }

      /* STATS */

      .drive-admin-stats {
        display: grid;
        grid-template-columns: repeat(4,1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .drive-admin-mini {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 15px;
        padding: 17px;
        box-shadow: 0 6px 22px rgba(15,23,42,.03);
      }

      .drive-admin-mini span {
        color: #94a3b8;
        font-size: 8px;
      }

      .drive-admin-mini strong {
        display: block;
        font-size: 22px;
        margin-top: 6px;
        color: #0f172a;
      }

      /* TOOLBAR */

      .drive-toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        margin-bottom: 18px;
      }

      .drive-search {
        width: 320px;
        display: flex;
        align-items: center;
        gap: 8px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: white;
        padding: 0 11px;
      }

      .drive-search input {
        width: 100%;
        border: 0;
        outline: 0;
        padding: 10px 0;
        font-family: inherit;
        font-size: 10px;
      }

      .drive-filters {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }

      .drive-filter {
        border: 1px solid #dbe3ef;
        background: white;
        color: #64748b;
        padding: 8px 11px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
      }

      .drive-filter.active {
        background: #eff6ff;
        color: #2563eb;
        border-color: #bfdbfe;
      }

      /* DRIVE GRID */

      .admin-drive-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 18px;
      }

      .admin-drive-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 20px;
        box-shadow: 0 7px 25px rgba(15,23,42,.03);
        transition: .2s ease;
      }

      .admin-drive-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 30px rgba(15,23,42,.06);
      }

      .admin-drive-card-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .admin-company-icon,
      .modal-company-icon {
        width: 48px;
        height: 48px;
        border-radius: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(
          135deg,
          #dbeafe,
          #ede9fe
        );
        color: #2563eb;
        font-size: 18px;
        font-weight: 900;
      }

      .active-drive,
      .upcoming-drive,
      .closed-drive {
        padding: 5px 8px;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
      }

      .active-drive {
        color: #15803d;
        background: #dcfce7;
      }

      .upcoming-drive {
        color: #2563eb;
        background: #dbeafe;
      }

      .closed-drive {
        color: #64748b;
        background: #f1f5f9;
      }

      .admin-drive-card h3 {
        margin: 16px 0 3px;
        font-size: 15px;
        color: #172033;
      }

      .admin-drive-card > p {
        color: #64748b;
        font-size: 9px;
        margin: 0;
      }

      .drive-location {
        margin-top: 9px;
        color: #64748b;
        font-size: 8px;
      }

      .drive-detail-grid {
        display: grid;
        grid-template-columns: repeat(3,1fr);
        gap: 8px;
        margin: 17px 0;
      }

      .drive-detail-grid div {
        background: #f8fafc;
        padding: 10px;
        border-radius: 8px;
      }

      .drive-detail-grid span {
        display: block;
        color: #94a3b8;
        font-size: 6px;
        margin-bottom: 4px;
        font-weight: 800;
      }

      .drive-detail-grid strong {
        font-size: 9px;
        color: #172033;
      }

      .drive-card-actions {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 7px;
      }

      .drive-card-actions button {
        padding: 8px;
        border: 1px solid #dbe3ef;
        background: white;
        color: #2563eb;
        border-radius: 8px;
        cursor: pointer;
        font-size: 8px;
        font-weight: 700;
      }

      .drive-card-actions button:hover {
        background: #eff6ff;
      }

      .drive-card-actions .danger-btn {
        color: #dc2626;
      }

      .drive-card-actions .danger-btn:hover {
        background: #fef2f2;
      }

      /* EMPTY */

      .drive-empty {
        grid-column: 1 / -1;
        text-align: center;
        padding: 55px 20px;
        border: 1px dashed #dbe3ef;
        background: white;
        border-radius: 18px;
      }

      .drive-empty > div {
        font-size: 32px;
        color: #2563eb;
      }

      .drive-empty h3 {
        margin: 10px 0 5px;
        font-size: 15px;
      }

      .drive-empty p {
        margin: 0 0 15px;
        color: #94a3b8;
        font-size: 9px;
      }

      .drive-empty button {
        border: 0;
        background: #2563eb;
        color: white;
        padding: 9px 14px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 9px;
        font-weight: 700;
      }

      /* MODAL */

      .admin-modal-overlay {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: center;
        background: rgba(15,23,42,.62);
        backdrop-filter: blur(5px);
        padding: 20px;
      }

      .admin-modal {
        width: min(580px,100%);
        max-height: 90vh;
        overflow-y: auto;
        background: white;
        border-radius: 20px;
        padding: 25px;
        position: relative;
        box-shadow: 0 30px 90px rgba(15,23,42,.28);
        animation: driveModalOpen .2s ease;
      }

      @keyframes driveModalOpen {
        from {
          opacity: 0;
          transform: translateY(10px) scale(.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .drive-modal-header,
      .form-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
      }

      .drive-modal-company {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .modal-kicker {
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .drive-modal-company h2,
      .form-modal-header h2 {
        margin: 4px 0;
        font-size: 21px;
        color: #0f172a;
      }

      .drive-modal-company p,
      .form-modal-header p {
        margin: 0;
        color: #64748b;
        font-size: 9px;
      }

      .modal-x {
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 9px;
        background: #f1f5f9;
        color: #475569;
        font-size: 19px;
        cursor: pointer;
        flex-shrink: 0;
      }

      .modal-x:hover {
        background: #e2e8f0;
      }

      .drive-status-banner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 13px 15px;
        background: #fafcff;
        border: 1px solid #edf1f5;
        border-radius: 11px;
        margin-bottom: 15px;
      }

      .drive-status-banner span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        font-weight: 800;
        margin-bottom: 4px;
      }

      .drive-status-banner strong {
        color: #2563eb;
        font-size: 10px;
      }

      .drive-modal-info-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 10px;
      }

      .drive-modal-info {
        padding: 12px;
        border: 1px solid #edf1f5;
        border-radius: 9px;
        background: #fafcff;
      }

      .drive-modal-info span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        margin-bottom: 4px;
      }

      .drive-modal-info strong {
        color: #172033;
        font-size: 10px;
        line-height: 1.4;
      }

      .drive-description {
        margin-top: 15px;
        padding: 14px;
        border: 1px solid #edf1f5;
        border-radius: 10px;
        background: #fafcff;
      }

      .drive-description > span {
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
      }

      .drive-description p {
        margin: 7px 0 0;
        color: #475569;
        font-size: 9px;
        line-height: 1.6;
      }

      .drive-modal-actions,
      .form-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 20px;
        padding-top: 17px;
        border-top: 1px solid #edf1f5;
      }

      .modal-secondary-btn,
      .modal-edit-btn,
      .modal-primary-btn,
      .modal-delete-btn {
        padding: 10px 13px;
        border-radius: 9px;
        cursor: pointer;
        font-size: 9px;
        font-weight: 800;
      }

      .modal-secondary-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
      }

      .modal-edit-btn {
        border: 1px solid #bfdbfe;
        background: #eff6ff;
        color: #2563eb;
      }

      .modal-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
      }

      .modal-delete-btn {
        width: 100%;
        border: 0;
        background: transparent;
        color: #dc2626;
        margin-top: 10px;
      }

      .modal-delete-btn:hover {
        background: #fef2f2;
      }

      /* FORM */

      .form-section-title {
        margin: 20px 0 13px;
        padding-bottom: 8px;
        border-bottom: 1px solid #edf1f5;
        color: #172033;
        font-size: 11px;
        font-weight: 800;
      }

      .drive-form-grid {
        display: grid;
        grid-template-columns: repeat(2,1fr);
        gap: 13px;
      }

      .form-input {
        margin-bottom: 13px;
      }

      .form-input label {
        display: block;
        margin-bottom: 6px;
        color: #334155;
        font-size: 9px;
        font-weight: 700;
      }

      .required-star {
        margin-left: 3px;
        color: #dc2626;
      }

      .form-input input,
      .form-input textarea,
      .form-input select {
        width: 100%;
        padding: 10px 11px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: #fbfcfe;
        outline: none;
        color: #172033;
        font-family: inherit;
        font-size: 10px;
      }

      .form-input textarea {
        resize: vertical;
      }

      .form-input input:focus,
      .form-input textarea:focus,
      .form-input select:focus {
        border-color: #2563eb;
        background: white;
        box-shadow: 0 0 0 3px rgba(37,99,235,.08);
      }

      /* RESPONSIVE */

      @media (max-width: 1000px) {

        .drive-admin-stats {
          grid-template-columns: repeat(2,1fr);
        }

        .admin-drive-grid {
          grid-template-columns: 1fr;
        }

      }

      @media (max-width: 700px) {

        .admin-page-header,
        .drive-toolbar {
          flex-direction: column;
          align-items: stretch;
        }

        .drive-search {
          width: 100%;
        }

        .drive-admin-stats {
          grid-template-columns: 1fr;
        }

        .drive-detail-grid,
        .drive-form-grid,
        .drive-modal-info-grid {
          grid-template-columns: 1fr;
        }

        .drive-card-actions {
          grid-template-columns: 1fr;
        }

        .drive-modal-actions,
        .form-modal-actions {
          flex-direction: column;
        }

        .drive-modal-actions button,
        .form-modal-actions button {
          width: 100%;
        }

        .drive-status-banner {
          flex-direction: column;
          align-items: flex-start;
        }

      }

    `}</style>
  );
}

export default AdminPlacementDrives;