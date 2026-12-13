
import React, { useEffect, useMemo, useState } from "react";
import { usePlacement } from "../../context/PlacementContext";

// =====================================================
// HELPERS
// =====================================================

const parseList = (value) => {
  if (Array.isArray(value)) return value;

  if (!value) return [];

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return value.split(",").map((item) => item.trim()).filter(Boolean);
    }
  }

  return [];
};

const getDriveId = (drive) =>
  drive?.id ?? drive?.drive_id ?? drive?.driveId;

const getCompany = (drive) =>
  drive?.company ??
  drive?.company_name ??
  drive?.companyName ??
  "Company";

const getLogo = (drive) =>
  drive?.companyLogo ??
  drive?.company_logo ??
  drive?.logo_url ??
  drive?.logo ??
  drive?.company_logo_url ??
  "";

const getRole = (drive) =>
  drive?.role ?? drive?.job_role ?? drive?.jobRole ?? "Not specified";

const getPackage = (drive) =>
  drive?.package ?? drive?.ctc ?? drive?.salary ?? "Not specified";

const getDeadline = (drive) =>
  drive?.deadline ?? drive?.registration_deadline ?? "";

const getLocation = (drive) =>
  drive?.location ?? drive?.job_location ?? drive?.jobLocation ?? "Campus";

const getSkills = (drive) =>
  parseList(drive?.skills ?? drive?.required_skills ?? drive?.requiredSkills);

const getBranches = (drive) =>
  parseList(
    drive?.branches ??
    drive?.eligible_branches ??
    drive?.eligibleBranches
  );

const getEligibilityLabel = (drive) =>
  drive?.eligibility ??
  drive?.eligibility_criteria ??
  drive?.eligibilityCriteria ??
  "Eligibility criteria not provided";

// =====================================================
// DATE HELPERS
// =====================================================

const parseDeadline = (deadline) => {
  if (!deadline) return null;

  if (deadline instanceof Date) {
    return Number.isNaN(deadline.getTime()) ? null : deadline;
  }

  const value = String(deadline).trim();

  // MySQL DATE: YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day, 23, 59, 59, 999);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDeadline = (deadline) => {
  const date = parseDeadline(deadline);

  if (!date) return "Not specified";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getDeadlineStatus = (drive) => {
  const dbStatus = String(drive?.status || "").toLowerCase();

  if (["closed", "inactive", "expired", "completed"].includes(dbStatus)) {
    return "Closed";
  }

  const deadlineDate = parseDeadline(getDeadline(drive));

  if (!deadlineDate) return "Deadline unavailable";

  if (deadlineDate < new Date()) return "Closed";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadlineDay = new Date(deadlineDate);
  deadlineDay.setHours(0, 0, 0, 0);

  const daysLeft = Math.ceil(
    (deadlineDay - today) / (1000 * 60 * 60 * 24)
  );

  return daysLeft <= 7 ? "Closing Soon" : "Open";
};

const isClosingSoon = (drive) =>
  getDeadlineStatus(drive) === "Closing Soon";

// =====================================================
// ELIGIBILITY
// =====================================================

const isEligible = (drive, student) => {
  if (!student) return false;

  const criteria = String(getEligibilityLabel(drive)).toLowerCase();

  if (
    !criteria ||
    criteria === "eligibility criteria not provided"
  ) {
    return false;
  }

  const cgpaValue =
    student.cgpa ??
    student.CGPA ??
    student.currentCgpa ??
    student.current_cgpa;

  const branchValue =
    student.branch ??
    student.department ??
    student.course ??
    student.branchName ??
    student.branch_name;

  const backlogValue =
    student.activeBacklogs ??
    student.active_backlogs ??
    student.backlogs ??
    student.backlogCount;

  // CGPA verification
  const cgpaMatch = criteria.match(/cgpa\s*(\d+(?:\.\d+)?)/);

  if (cgpaMatch) {
    const cgpa = Number(cgpaValue);

    if (!Number.isFinite(cgpa)) return false;

    if (cgpa < Number(cgpaMatch[1])) return false;
  }

  // Backlog verification
  if (
    criteria.includes("no active backlogs") ||
    criteria.includes("no backlogs")
  ) {
    if (backlogValue === undefined || backlogValue === null) {
      return false;
    }

    if (Number(backlogValue) > 0) return false;
  }

  // CSE/IT verification
  if (criteria.includes("cse/it") || criteria.includes("cse or it")) {
    const branch = String(branchValue || "").toLowerCase();

    if (!branch) return false;

    if (!branch.includes("cse") && !branch.includes("computer science") &&
        !branch.includes("it") && !branch.includes("information technology")) {
      return false;
    }
  }

  // Explicit branch list verification
  const eligibleBranches = getBranches(drive);

  if (eligibleBranches.length) {
    const branch = String(branchValue || "").toLowerCase();

    if (!branch) return false;

    const branchMatches = eligibleBranches.some((item) =>
      branch.includes(String(item).toLowerCase())
    );

    if (!branchMatches) return false;
  } else if (criteria.includes("eligible branches")) {
    // Cannot verify an unspecified branch list.
    return false;
  }

  return true;
};

// =====================================================
// COMPONENT
// =====================================================

function PlacementDrives() {
  const {
    drives = [],
    applyToDrive,
    drivesLoading,
  } = usePlacement();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Drives");
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [applying, setApplying] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // =====================================================
  // CURRENT STUDENT
  // =====================================================

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");

    if (!storedUser) {
      setCurrentUser(null);
      return;
    }

    try {
      setCurrentUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Invalid currentUser:", error);
      setCurrentUser(null);
    }
  }, []);

  const student = currentUser
    ? {
        ...currentUser,
        id:
          currentUser.studentId ??
          currentUser.student_id ??
          currentUser.id,
        name: currentUser.name || "",
        email: currentUser.email || "",
      }
    : null;

  // Keep selected modal data synchronized with context.
  useEffect(() => {
    if (!selectedDrive) return;

    const latestDrive = drives.find(
      (drive) =>
        Number(getDriveId(drive)) === Number(getDriveId(selectedDrive))
    );

    if (latestDrive) {
      setSelectedDrive(latestDrive);
    }
  }, [drives]);

  // =====================================================
  // FILTERS
  // =====================================================

  const filters = [
    "All Drives",
    "Eligible",
    "Applied",
    "Closing Soon",
  ];

  // =====================================================
  // FILTERED DRIVES
  // =====================================================

  const filteredDrives = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return [...drives]
      .filter((drive) => {
        const company = getCompany(drive).toLowerCase();
        const role = getRole(drive).toLowerCase();
        const location = getLocation(drive).toLowerCase();

        const matchesSearch =
          company.includes(searchText) ||
          role.includes(searchText) ||
          location.includes(searchText);

        let matchesFilter = true;

        if (activeFilter === "Eligible") {
          matchesFilter = isEligible(drive, student);
        }

        if (activeFilter === "Applied") {
          matchesFilter = drive.applied === true;
        }

        if (activeFilter === "Closing Soon") {
          matchesFilter = isClosingSoon(drive);
        }

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        const dateA = parseDeadline(getDeadline(a));
        const dateB = parseDeadline(getDeadline(b));

        if (!dateA) return 1;
        if (!dateB) return -1;

        return dateA - dateB;
      });
  }, [drives, search, activeFilter, student]);

  // =====================================================
  // APPLY TO DRIVE
  // =====================================================

  const handleApply = async (drive) => {
    if (!student?.id) {
      alert("Student information is not available. Please login again.");
      return;
    }

    if (drive.applied) {
      alert("You have already applied to this drive.");
      return;
    }

    const status = getDeadlineStatus(drive);

    if (status === "Closed") {
      alert("This placement drive is closed.");
      return;
    }

    if (status === "Deadline unavailable") {
      alert("The registration deadline is unavailable. Please contact the placement department.");
      return;
    }

    if (applying) return;

    if (typeof applyToDrive !== "function") {
      alert("Application service is unavailable. Please try again.");
      return;
    }

    try {
      setApplying(true);

      const result = await applyToDrive(student, {
        ...drive,
        id: getDriveId(drive),
        company: getCompany(drive),
        role: getRole(drive),
      });

      if (!result?.success) {
        throw new Error(
          result?.message || "Application submission failed."
        );
      }

      setSelectedDrive((previous) =>
        previous
          ? { ...previous, applied: true }
          : previous
      );

      alert(`Application submitted successfully for ${getCompany(drive)}!`);
    } catch (error) {
      console.error("Application error:", error);
      alert(error.message || "Unable to submit application.");
    } finally {
      setApplying(false);
    }
  };

  // =====================================================
  // COUNTS
  // =====================================================

  const appliedCount = drives.filter(
    (drive) => drive.applied === true
  ).length;

  const clearFilters = () => {
    setSearch("");
    setActiveFilter("All Drives");
  };

  // =====================================================
  // LOGO COMPONENT
  // =====================================================

  const CompanyLogo = ({ drive, modal = false }) => {
    const [imageFailed, setImageFailed] = useState(false);

    const logo = getLogo(drive);
    const company = getCompany(drive);

    return (
      <div className={modal ? "modal-company-logo" : "drive-company-logo"}>
        {logo && !imageFailed ? (
          <img
            src={logo}
            alt={`${company} logo`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          company.charAt(0).toUpperCase()
        )}
      </div>
    );
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="placement-page">

      <div className="placement-page-header">
        <div>
          <span className="placement-kicker">OPPORTUNITIES</span>
          <h1>Placement Drives</h1>
          <p>
            Explore companies, check eligibility and apply
            to opportunities that match your profile.
          </p>
        </div>

        <div className="placement-summary">
          <div className="summary-box">
            <strong>{drives.length}</strong>
            <span>Available Drives</span>
          </div>

          <div className="summary-box">
            <strong>{appliedCount}</strong>
            <span>Applied</span>
          </div>
        </div>
      </div>

      <section className="drive-controls">
        <div className="drive-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search company, role or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="clear-search"
            >
              ×
            </button>
          )}
        </div>

        <div className="drive-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`drive-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}

              {filter === "Applied" && (
                <span className="filter-count">{appliedCount}</span>
              )}
            </button>
          ))}
        </div>
      </section>

      <div className="result-bar">
        <div>
          Showing <strong>{filteredDrives.length}</strong> placement opportunities
        </div>
        <div className="result-sort">
          Sort by: <strong>Deadline</strong>
        </div>
      </div>

      <div className="placement-drive-list">
        {drivesLoading ? (
          <div className="empty-drive-state">
            <h2>Loading placement drives...</h2>
            <p>Please wait while opportunities are loaded.</p>
          </div>
        ) : filteredDrives.length === 0 ? (
          <div className="empty-drive-state">
            <div className="empty-drive-icon">⌕</div>
            <h2>No opportunities found</h2>
            <p>Try changing your search or filter.</p>
            <button type="button" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          filteredDrives.map((drive) => {
            const deadlineStatus = getDeadlineStatus(drive);
            const skills = getSkills(drive);
            const eligibilityLabel = getEligibilityLabel(drive);

            return (
              <div className="drive-card" key={getDriveId(drive)}>
                <CompanyLogo drive={drive} />

                <div className="drive-main-info">
                  <div className="drive-title-row">
                    <div>
                      <h2>{getCompany(drive)}</h2>
                      <h3>{getRole(drive)}</h3>
                    </div>

                    <span
                      className={`drive-open-tag ${
                        deadlineStatus === "Closing Soon"
                          ? "closing"
                          : deadlineStatus === "Closed"
                          ? "closed"
                          : ""
                      }`}
                    >
                      {deadlineStatus}
                    </span>
                  </div>

                  <div className="drive-meta-grid">
                    <div>
                      <span>PACKAGE</span>
                      <strong>{getPackage(drive)}</strong>
                    </div>

                    <div>
                      <span>LOCATION</span>
                      <strong>📍 {getLocation(drive)}</strong>
                    </div>

                    <div>
                      <span>DEADLINE</span>
                      <strong>📅 {formatDeadline(getDeadline(drive))}</strong>
                    </div>

                    <div>
                      <span>TYPE</span>
                      <strong>
                        {drive.type ??
                          drive.drive_type ??
                          drive.employment_type ??
                          "Full Time"}
                      </strong>
                    </div>
                  </div>

                  <div className="drive-skills">
                    <span className="skills-label">Skills</span>

                    {skills.length ? (
                      skills.map((skill, index) => (
                        <span
                          key={`${skill}-${index}`}
                          className="skill-pill"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="no-data">Not specified</span>
                    )}
                  </div>
                </div>

                <div className="drive-card-action">
                  <span className="eligibility-pill eligibility-unknown">
                    {eligibilityLabel}
                  </span>

                  <div className="drive-cgpa">
                    Min CGPA{" "}
                    <strong>
                      {drive.minCgpa ??
                        drive.min_cgpa ??
                        drive.minimum_cgpa ??
                        "Not specified"}
                    </strong>
                  </div>

                  {drive.applied ? (
                    <button
                      type="button"
                      className="applied-btn"
                      onClick={() => setSelectedDrive(drive)}
                    >
                      ✓ Applied
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="apply-drive-btn"
                      onClick={() => setSelectedDrive(drive)}
                    >
                      View Details →
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DETAILS MODAL */}

      {selectedDrive && (
        <div
          className="drive-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedDrive(null);
            }
          }}
        >
          <div className="drive-modal">

            <div className="modal-company-header">
              <CompanyLogo drive={selectedDrive} modal />

              <div>
                <span className="placement-kicker">PLACEMENT DRIVE</span>
                <h2>{getCompany(selectedDrive)}</h2>
                <p>{getRole(selectedDrive)}</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedDrive(null)}
              >
                ×
              </button>
            </div>

            <div className="modal-overview-grid">
              <OverviewItem label="Package" value={getPackage(selectedDrive)} />
              <OverviewItem label="Location" value={getLocation(selectedDrive)} />
              <OverviewItem
                label="Deadline"
                value={formatDeadline(getDeadline(selectedDrive))}
              />
              <OverviewItem
                label="Minimum CGPA"
                value={
                  selectedDrive.minCgpa ??
                  selectedDrive.min_cgpa ??
                  selectedDrive.minimum_cgpa ??
                  "Not specified"
                }
              />
            </div>

            <div className="modal-divider" />

            <section className="modal-section">
              <h3>Company Information</h3>

              <div className="eligibility-box">
                <div>
                  <span>Company</span>
                  <strong>{getCompany(selectedDrive)}</strong>
                </div>

                <div>
                  <span>Job Role</span>
                  <strong>{getRole(selectedDrive)}</strong>
                </div>

                <div>
                  <span>Employment Type</span>
                  <strong>
                    {selectedDrive.type ??
                      selectedDrive.drive_type ??
                      selectedDrive.employment_type ??
                      "Full Time"}
                  </strong>
                </div>

                <div>
                  <span>Drive Status</span>
                  <strong>{getDeadlineStatus(selectedDrive)}</strong>
                </div>
              </div>
            </section>

            <section className="modal-section">
              <h3>Eligibility</h3>

              <div className="eligibility-box">
                <div>
                  <span>Eligible Branches</span>
                  <strong>
                    {getBranches(selectedDrive).join(" · ") || "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Minimum CGPA</span>
                  <strong>
                    {selectedDrive.minCgpa ??
                      selectedDrive.min_cgpa ??
                      selectedDrive.minimum_cgpa ??
                      "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Eligibility Information</span>
                  <strong>{getEligibilityLabel(selectedDrive)}</strong>
                </div>
              </div>
            </section>

            <section className="modal-section">
              <h3>Required Skills</h3>

              <div className="modal-skills">
                {getSkills(selectedDrive).length ? (
                  getSkills(selectedDrive).map((skill, index) => (
                    <span key={`${skill}-${index}`}>{skill}</span>
                  ))
                ) : (
                  <p className="no-data">No specific skills provided.</p>
                )}
              </div>
            </section>

            <section className="modal-section">
              <h3>About the Opportunity</h3>

              <p className="drive-description">
                {selectedDrive.description ||
                  selectedDrive.job_description ||
                  selectedDrive.jobDescription ||
                  "No job description has been provided by the placement department."}
              </p>
            </section>

            {(selectedDrive.company_description ||
              selectedDrive.website ||
              selectedDrive.company_website ||
              selectedDrive.industry) && (
              <section className="modal-section">
                <h3>About the Company</h3>

                <p className="drive-description">
                  {selectedDrive.company_description ||
                    "Company description not provided."}
                </p>

                {selectedDrive.industry && (
                  <p className="drive-description">
                    <strong>Industry:</strong> {selectedDrive.industry}
                  </p>
                )}

                {(selectedDrive.website ||
                  selectedDrive.company_website) && (
                  <p className="drive-description">
                    <strong>Website:</strong>{" "}
                    <a
                      href={
                        selectedDrive.website ||
                        selectedDrive.company_website
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      {selectedDrive.website ||
                        selectedDrive.company_website}
                    </a>
                  </p>
                )}
              </section>
            )}

            <div className="modal-footer">
              <button
                type="button"
                className="modal-secondary-btn"
                onClick={() => setSelectedDrive(null)}
              >
                Close
              </button>

              {selectedDrive.applied ? (
                <button
                  type="button"
                  className="modal-applied-btn"
                  disabled
                >
                  ✓ Application Submitted
                </button>
              ) : (
                <button
                  type="button"
                  className="modal-apply-btn"
                  disabled={
                    applying ||
                    getDeadlineStatus(selectedDrive) === "Closed" ||
                    getDeadlineStatus(selectedDrive) === "Deadline unavailable"
                  }
                  onClick={() => handleApply(selectedDrive)}
                >
                  {applying
                    ? "Submitting..."
                    : getDeadlineStatus(selectedDrive) === "Closed"
                    ? "Drive Closed"
                    : getDeadlineStatus(selectedDrive) === "Deadline unavailable"
                    ? "Deadline Unavailable"
                    : "Apply Now →"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CSS */}

      <style>{`
        * { box-sizing: border-box; }

        .placement-page {
          width: 100%;
          padding-bottom: 40px;
          animation: placementFade .25s ease;
        }

        @keyframes placementFade {
          from { opacity: 0; transform: translateY(7px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .placement-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 25px;
          margin-bottom: 24px;
        }

        .placement-kicker {
          color: #64748b;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .placement-page-header h1 {
          margin: 6px 0 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .placement-page-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .placement-summary {
          display: flex;
          gap: 10px;
        }

        .summary-box {
          min-width: 125px;
          padding: 14px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 13px;
          box-shadow: 0 5px 20px rgba(15,23,42,.03);
        }

        .summary-box strong {
          display: block;
          color: #2563eb;
          font-size: 20px;
        }

        .summary-box span {
          display: block;
          margin-top: 4px;
          color: #94a3b8;
          font-size: 8px;
        }

        .drive-controls {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          padding: 14px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          margin-bottom: 15px;
        }

        .drive-search {
          width: 350px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 0 11px;
        }

        .drive-search span {
          color: #94a3b8;
          font-size: 17px;
        }

        .drive-search input {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          padding: 10px 0;
          font-family: inherit;
          font-size: 10px;
          color: #172033;
        }

        .clear-search {
          border: 0;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          font-size: 17px;
        }

        .drive-filters {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .drive-filter {
          border: 1px solid #e2e8f0;
          background: white;
          color: #64748b;
          padding: 8px 11px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .drive-filter.active {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
        }

        .filter-count {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          margin-left: 4px;
          min-width: 16px;
          height: 16px;
          border-radius: 50%;
          background: rgba(255,255,255,.2);
        }

        .result-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 13px 2px;
          color: #64748b;
          font-size: 9px;
        }

        .result-bar strong { color: #172033; }
        .result-sort { color: #94a3b8; }

        .placement-drive-list {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .drive-card {
          display: grid;
          grid-template-columns: 58px 1fr auto;
          gap: 17px;
          align-items: center;
          padding: 20px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 17px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
          transition: .2s ease;
        }

        .drive-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(15,23,42,.06);
          border-color: #dbeafe;
        }

        .drive-company-logo,
        .modal-company-logo {
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          border-radius: 15px;
          background: linear-gradient(135deg,#dbeafe,#ede9fe);
          color: #2563eb;
          font-size: 21px;
          font-weight: 900;
          flex-shrink: 0;
        }

        .drive-company-logo {
          width: 58px;
          height: 58px;
        }

        .drive-company-logo img,
        .modal-company-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 7px;
          background: white;
        }

        .drive-main-info { min-width: 0; }

        .drive-title-row {
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }

        .drive-title-row h2 {
          margin: 0;
          color: #172033;
          font-size: 15px;
        }

        .drive-title-row h3 {
          margin: 4px 0 0;
          color: #64748b;
          font-size: 11px;
          font-weight: 600;
        }

        .drive-open-tag {
          height: fit-content;
          padding: 5px 8px;
          border-radius: 20px;
          background: #f0fdf4;
          color: #15803d;
          font-size: 7px;
          font-weight: 800;
          white-space: nowrap;
        }

        .drive-open-tag.closing {
          background: #fff7ed;
          color: #ea580c;
        }

        .drive-open-tag.closed {
          background: #fee2e2;
          color: #b91c1c;
        }

        .drive-meta-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
          margin-top: 15px;
        }

        .drive-meta-grid span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: .6px;
          margin-bottom: 4px;
        }

        .drive-meta-grid strong {
          display: block;
          color: #475569;
          font-size: 9px;
        }

        .drive-skills {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
          margin-top: 13px;
        }

        .skills-label {
          color: #94a3b8;
          font-size: 8px;
          margin-right: 2px;
        }

        .skill-pill {
          padding: 5px 7px;
          border-radius: 6px;
          background: #f1f5f9;
          color: #475569;
          font-size: 7px;
          font-weight: 700;
        }

        .no-data {
          color: #94a3b8;
          font-size: 9px;
        }

        .drive-card-action {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 9px;
          min-width: 120px;
        }

        .eligibility-pill {
          max-width: 180px;
          padding: 6px 8px;
          border-radius: 10px;
          background: #dcfce7;
          color: #15803d;
          font-size: 7px;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .eligibility-unknown {
          background: #f1f5f9;
          color: #475569;
        }

        .drive-cgpa {
          color: #94a3b8;
          font-size: 8px;
        }

        .drive-cgpa strong { color: #475569; }

        .apply-drive-btn,
        .applied-btn {
          border: 0;
          padding: 9px 12px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .apply-drive-btn {
          background: #2563eb;
          color: white;
        }

        .apply-drive-btn:hover { background: #1d4ed8; }

        .applied-btn {
          background: #dcfce7;
          color: #15803d;
        }

        .empty-drive-state {
          text-align: center;
          padding: 60px 20px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 17px;
        }

        .empty-drive-icon { font-size: 35px; }

        .empty-drive-state h2 {
          margin: 12px 0 5px;
          color: #172033;
          font-size: 18px;
        }

        .empty-drive-state p {
          margin: 0 0 15px;
          color: #94a3b8;
          font-size: 10px;
        }

        .empty-drive-state button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 9px 13px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 9px;
          font-weight: 700;
        }

        .drive-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15,23,42,.62);
          backdrop-filter: blur(5px);
        }

        .drive-modal {
          width: min(720px,100%);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 30px 90px rgba(15,23,42,.28);
          animation: modalIn .2s ease;
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-company-header {
          display: grid;
          grid-template-columns: 58px 1fr auto;
          gap: 14px;
          align-items: center;
        }

        .modal-company-logo {
          width: 58px;
          height: 58px;
        }

        .modal-company-header h2 {
          margin: 4px 0;
          color: #172033;
          font-size: 20px;
        }

        .modal-company-header p {
          margin: 0;
          color: #64748b;
          font-size: 10px;
        }

        .modal-close {
          width: 34px;
          height: 34px;
          border: 0;
          border-radius: 9px;
          background: #f1f5f9;
          color: #475569;
          font-size: 20px;
          cursor: pointer;
        }

        .modal-overview-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 10px;
          margin-top: 25px;
        }

        .overview-item {
          padding: 13px;
          background: #f8fafc;
          border: 1px solid #e8edf4;
          border-radius: 10px;
          min-width: 0;
        }

        .overview-item span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          margin-bottom: 5px;
        }

        .overview-item strong {
          color: #172033;
          font-size: 10px;
          overflow-wrap: anywhere;
        }

        .modal-divider {
          height: 1px;
          background: #edf1f5;
          margin: 20px 0;
        }

        .modal-section { margin-bottom: 20px; }

        .modal-section h3 {
          margin: 0 0 9px;
          color: #172033;
          font-size: 12px;
        }

        .eligibility-box {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .eligibility-box > div {
          padding: 12px;
          border: 1px solid #e8edf4;
          border-radius: 10px;
          background: #fafcff;
          min-width: 0;
        }

        .eligibility-box span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-bottom: 5px;
        }

        .eligibility-box strong {
          color: #475569;
          font-size: 9px;
          overflow-wrap: anywhere;
        }

        .modal-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .modal-skills span {
          background: #eff6ff;
          color: #2563eb;
          padding: 6px 8px;
          border-radius: 7px;
          font-size: 8px;
          font-weight: 700;
        }

        .drive-description {
          margin: 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .drive-description a { color: #2563eb; }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          padding-top: 17px;
          border-top: 1px solid #edf1f5;
        }

        .modal-secondary-btn,
        .modal-apply-btn,
        .modal-applied-btn {
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .modal-secondary-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
        }

        .modal-apply-btn {
          border: 0;
          background: #2563eb;
          color: white;
        }

        .modal-apply-btn:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .modal-applied-btn {
          border: 0;
          background: #dcfce7;
          color: #15803d;
          cursor: default;
        }

        @media (max-width: 1000px) {
          .placement-page-header { flex-direction: column; }
          .drive-controls { flex-direction: column; }
          .drive-search { width: 100%; }
          .drive-meta-grid { grid-template-columns: repeat(2,1fr); }
        }

        @media (max-width: 750px) {
          .drive-card { grid-template-columns: 50px 1fr; }

          .drive-company-logo {
            width: 50px;
            height: 50px;
          }

          .drive-card-action {
            grid-column: 2;
            align-items: flex-start;
          }

          .placement-summary { width: 100%; }
          .summary-box { flex: 1; }

          .modal-overview-grid {
            grid-template-columns: repeat(2,1fr);
          }
        }

        @media (max-width: 550px) {
          .drive-meta-grid,
          .modal-overview-grid,
          .eligibility-box {
            grid-template-columns: 1fr;
          }

          .result-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }

          .drive-card-action { width: 100%; }

          .apply-drive-btn,
          .applied-btn { width: 100%; }

          .modal-company-header {
            grid-template-columns: 50px 1fr auto;
          }

          .modal-company-logo {
            width: 50px;
            height: 50px;
          }

          .drive-modal { padding: 18px; }
        }
      `}</style>
    </div>
  );
}

// =====================================================
// OVERVIEW ITEM
// =====================================================

function OverviewItem({ label, value }) {
  return (
    <div className="overview-item">
      <span>{label}</span>
      <strong>{value || "Not specified"}</strong>
    </div>
  );
}

export default PlacementDrives;
