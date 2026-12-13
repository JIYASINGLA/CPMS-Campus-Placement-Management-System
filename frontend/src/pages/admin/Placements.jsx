import { useMemo, useState } from "react";

function Placements({
  activeMenu,
  setActiveMenu,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedPlacement, setSelectedPlacement] =
    useState(null);

  const [placements, setPlacements] = useState([
    {
      id: 1,
      student: "Jiya Singla",
      studentId: "22CSE101",
      company: "TCS",
      role: "Graduate Engineer",
      package: "₹7 LPA",
      date: "20 Aug 2026",
      status: "Selected",
    },
    {
      id: 2,
      student: "Arjun Kumar",
      studentId: "22IT144",
      company: "Infosys",
      role: "Systems Engineer",
      package: "₹6.5 LPA",
      date: "18 Aug 2026",
      status: "Selected",
    },
    {
      id: 3,
      student: "Neha Verma",
      studentId: "22CSE131",
      company: "Microsoft",
      role: "Software Engineer",
      package: "₹12 LPA",
      date: "16 Aug 2026",
      status: "Selected",
    },
  ]);

  /* =====================================================
     SEARCH + FILTER
  ===================================================== */

  const filteredPlacements = useMemo(() => {
    const query = search.toLowerCase().trim();

    return placements.filter((item) => {
      const matchesSearch =
        item.student
          .toLowerCase()
          .includes(query) ||
        item.studentId
          .toLowerCase()
          .includes(query) ||
        item.company
          .toLowerCase()
          .includes(query) ||
        item.role
          .toLowerCase()
          .includes(query);

      const matchesFilter =
        filter === "All" ||
        item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [placements, search, filter]);

  /* =====================================================
     CALCULATE STATS
  ===================================================== */

  const totalPlaced = placements.length;

  const averagePackage = useMemo(() => {
    const values = placements.map((item) =>
      Number(
        item.package
          .replace("₹", "")
          .replace(" LPA", "")
          .trim()
      )
    );

    if (!values.length) {
      return "₹0 LPA";
    }

    const average =
      values.reduce(
        (sum, value) => sum + value,
        0
      ) / values.length;

    return `₹${average.toFixed(1)} LPA`;
  }, [placements]);

  const highestPackage = useMemo(() => {
    if (!placements.length) {
      return "₹0 LPA";
    }

    const highest = Math.max(
      ...placements.map((item) =>
        Number(
          item.package
            .replace("₹", "")
            .replace(" LPA", "")
            .trim()
        )
      )
    );

    return `₹${highest} LPA`;
  }, [placements]);

  /* =====================================================
     DELETE PLACEMENT
  ===================================================== */

  const deletePlacement = (id) => {
    const placement = placements.find(
      (item) => item.id === id
    );

    if (!placement) {
      return;
    }

    const confirmed = window.confirm(
      `Remove placement record for ${placement.student}?`
    );

    if (!confirmed) {
      return;
    }

    setPlacements((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setSelectedPlacement(null);

    alert("Placement record removed.");
  };

  return (
    <>
      <div className="placements-admin-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="admin-page-header">

          <div>

            <span className="page-kicker">
              PLACEMENT OUTCOMES
            </span>

            <h2>
              Placements
            </h2>

            <p>
              Track selected students and placement
              outcomes.
            </p>

          </div>

        </div>

        {/* =================================================
            SUMMARY
        ================================================= */}

        <div className="placement-summary">

          <Summary
            label="Students Placed"
            value={totalPlaced}
            icon="★"
            type="green"
          />

          <Summary
            label="Placement Rate"
            value="38.9%"
            icon="↗"
            type="blue"
          />

          <Summary
            label="Average Package"
            value={averagePackage}
            icon="₹"
            type="purple"
          />

          <Summary
            label="Highest Package"
            value={highestPackage}
            icon="◆"
            type="orange"
          />

        </div>

        {/* =================================================
            SEARCH + FILTER
        ================================================= */}

        <div className="placement-toolbar">

          <div className="placement-search">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search student, company or role..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <div className="placement-filters">

            {[
              "All",
              "Selected",
            ].map((item) => (

              <button
                type="button"
                key={item}
                className={
                  filter === item
                    ? "placement-filter active"
                    : "placement-filter"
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
            TABLE CARD
        ================================================= */}

        <div className="admin-table-card">

          <div className="placement-table-header">

            <div>
              <span className="panel-label">
                PLACEMENT RECORDS
              </span>

              <h3>
                Selected Students
              </h3>
            </div>

            <span className="record-count">
              {filteredPlacements.length} Records
            </span>

          </div>

          <div className="admin-data-table-wrapper">

            <table className="admin-data-table">

              <thead>

                <tr>
                  <th>Student</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Package</th>
                  <th>Selection Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredPlacements.length === 0 ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="empty-table"
                    >
                      <div className="empty-placement">
                        <div className="empty-icon">
                          📋
                        </div>

                        <strong>
                          No placement records found
                        </strong>

                        <span>
                          Try another search or filter.
                        </span>
                      </div>
                    </td>
                  </tr>

                ) : (

                  filteredPlacements.map((item) => (

                    <tr key={item.id}>

                      <td>

                        <div className="placement-person">

                          <div className="placement-avatar">
                            {getInitials(
                              item.student
                            )}
                          </div>

                          <div>

                            <strong>
                              {item.student}
                            </strong>

                            <span>
                              {item.studentId}
                            </span>

                          </div>

                        </div>

                      </td>

                      <td>
                        <strong className="company-name">
                          {item.company}
                        </strong>
                      </td>

                      <td>
                        {item.role}
                      </td>

                      <td>
                        <strong className="package-value">
                          {item.package}
                        </strong>
                      </td>

                      <td>
                        {item.date}
                      </td>

                      <td>

                        <span className="selected-pill">
                          ✓ {item.status}
                        </span>

                      </td>

                      <td>

                        <button
                          type="button"
                          className="table-view-btn"
                          onClick={() =>
                            setSelectedPlacement(item)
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

      </div>

      {/* =================================================
          PLACEMENT DETAILS MODAL
      ================================================= */}

      {selectedPlacement && (

        <div
          className="placement-modal-overlay"
          onMouseDown={(e) => {

            if (
              e.target ===
              e.currentTarget
            ) {
              setSelectedPlacement(null);
            }

          }}
        >

          <div className="placement-modal">

            {/* HEADER */}

            <div className="placement-modal-header">

              <div className="placement-modal-person">

                <div className="placement-modal-avatar">
                  {getInitials(
                    selectedPlacement.student
                  )}
                </div>

                <div>

                  <span className="modal-kicker">
                    PLACEMENT RECORD
                  </span>

                  <h2>
                    {selectedPlacement.student}
                  </h2>

                  <p>
                    {selectedPlacement.studentId}
                  </p>

                </div>

              </div>

              <button
                type="button"
                className="modal-x"
                onClick={() =>
                  setSelectedPlacement(null)
                }
              >
                ×
              </button>

            </div>

            {/* STATUS */}

            <div className="placement-success-banner">

              <div className="success-icon">
                ✓
              </div>

              <div>
                <span>
                  PLACEMENT STATUS
                </span>

                <strong>
                  Successfully Selected
                </strong>
              </div>

              <span className="selected-pill">
                {selectedPlacement.status}
              </span>

            </div>

            {/* INFO */}

            <div className="placement-modal-grid">

              <PlacementInfo
                label="Company"
                value={
                  selectedPlacement.company
                }
              />

              <PlacementInfo
                label="Role"
                value={
                  selectedPlacement.role
                }
              />

              <PlacementInfo
                label="Package"
                value={
                  selectedPlacement.package
                }
              />

              <PlacementInfo
                label="Selection Date"
                value={
                  selectedPlacement.date
                }
              />

              <PlacementInfo
                label="Student ID"
                value={
                  selectedPlacement.studentId
                }
              />

              <PlacementInfo
                label="Status"
                value={
                  selectedPlacement.status
                }
              />

            </div>

            {/* ACTIONS */}

            <div className="placement-modal-actions">

              <button
                type="button"
                className="delete-placement-btn"
                onClick={() =>
                  deletePlacement(
                    selectedPlacement.id
                  )
                }
              >
                Remove Record
              </button>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() =>
                  setSelectedPlacement(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

      <PlacementsCSS />

    </>
  );
}

/* =========================================================
   GET INITIALS
========================================================= */

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) =>
      word.charAt(0).toUpperCase()
    )
    .join("");
}

/* =========================================================
   SUMMARY
========================================================= */

function Summary({
  label,
  value,
  icon,
  type,
}) {
  return (
    <div
      className={`placement-summary-card ${type}`}
    >

      <div className="summary-top">

        <div>
          <span>
            {label}
          </span>

          <strong>
            {value}
          </strong>
        </div>

        <div className="summary-icon">
          {icon}
        </div>

      </div>

    </div>
  );
}

/* =========================================================
   PLACEMENT INFO
========================================================= */

function PlacementInfo({
  label,
  value,
}) {
  return (
    <div className="placement-modal-info">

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
   CSS
========================================================= */

function PlacementsCSS() {
  return (
    <style>{`

      .placements-admin-page {
        width: 100%;
        animation: placementFade .25s ease;
        padding-bottom: 35px;
      }

      @keyframes placementFade {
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
        color: #0f172a;
        font-size: 27px;
      }

      .admin-page-header p {
        margin: 0;
        color: #64748b;
        font-size: 12px;
      }

      /* SUMMARY */

      .placement-summary {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .placement-summary-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 16px;
        padding: 18px;
        box-shadow:
          0 7px 25px
          rgba(15,23,42,.03);
        position: relative;
        overflow: hidden;
      }

      .placement-summary-card::after {
        content: "";
        position: absolute;
        right: -25px;
        bottom: -35px;
        width: 90px;
        height: 90px;
        border-radius: 50%;
        background: rgba(37,99,235,.035);
      }

      .placement-summary-card.green {
        border-left: 4px solid #16a34a;
      }

      .placement-summary-card.blue {
        border-left: 4px solid #2563eb;
      }

      .placement-summary-card.purple {
        border-left: 4px solid #7c3aed;
      }

      .placement-summary-card.orange {
        border-left: 4px solid #f59e0b;
      }

      .summary-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 10px;
      }

      .placement-summary-card span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
      }

      .placement-summary-card strong {
        display: block;
        color: #0f172a;
        margin-top: 6px;
        font-size: 22px;
      }

      .summary-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8fafc;
        color: #2563eb;
        font-size: 15px;
        font-weight: 800;
      }

      .green .summary-icon {
        background: #dcfce7;
        color: #15803d;
      }

      .blue .summary-icon {
        background: #dbeafe;
        color: #2563eb;
      }

      .purple .summary-icon {
        background: #ede9fe;
        color: #7c3aed;
      }

      .orange .summary-icon {
        background: #fef3c7;
        color: #a16207;
      }

      /* TOOLBAR */

      .placement-toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        margin-bottom: 18px;
      }

      .placement-search {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 320px;
        padding: 0 11px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: white;
      }

      .placement-search input {
        width: 100%;
        border: 0;
        outline: 0;
        padding: 10px 0;
        color: #172033;
        font-family: inherit;
        font-size: 10px;
      }

      .placement-filters {
        display: flex;
        gap: 6px;
      }

      .placement-filter {
        border: 1px solid #dbe3ef;
        background: white;
        color: #64748b;
        padding: 8px 11px;
        border-radius: 8px;
        font-size: 8px;
        font-weight: 700;
        cursor: pointer;
      }

      .placement-filter.active {
        background: #eff6ff;
        color: #2563eb;
        border-color: #bfdbfe;
      }

      /* TABLE */

      .admin-table-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 20px;
        box-shadow:
          0 7px 25px
          rgba(15,23,42,.03);
      }

      .placement-table-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 16px;
      }

      .panel-label {
        color: #94a3b8;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .placement-table-header h3 {
        margin: 5px 0 0;
        font-size: 16px;
        color: #172033;
      }

      .record-count {
        color: #64748b;
        font-size: 8px;
        padding-top: 4px;
      }

      .admin-data-table-wrapper {
        overflow-x: auto;
      }

      .admin-data-table {
        width: 100%;
        min-width: 850px;
        border-collapse: collapse;
      }

      .admin-data-table th {
        text-align: left;
        color: #94a3b8;
        font-size: 8px;
        padding: 11px;
        border-bottom: 1px solid #edf1f5;
        white-space: nowrap;
      }

      .admin-data-table td {
        padding: 14px 11px;
        font-size: 9px;
        border-bottom: 1px solid #edf1f5;
        color: #475569;
      }

      .placement-person {
        display: flex;
        align-items: center;
        gap: 9px;
      }

      .placement-avatar {
        width: 35px;
        height: 35px;
        border-radius: 10px;
        background: #dbeafe;
        color: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 9px;
        font-weight: 800;
        flex-shrink: 0;
      }

      .placement-person strong {
        display: block;
        color: #172033;
        font-size: 10px;
      }

      .placement-person span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        margin-top: 3px;
      }

      .company-name {
        color: #172033;
      }

      .package-value {
        color: #15803d;
      }

      .selected-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 5px 8px;
        background: #dcfce7;
        color: #15803d;
        border-radius: 20px;
        font-size: 7px;
        font-weight: 800;
        white-space: nowrap;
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
      }

      /* EMPTY */

      .empty-table {
        padding: 0 !important;
      }

      .empty-placement {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 45px 20px;
        text-align: center;
      }

      .empty-icon {
        font-size: 30px;
        margin-bottom: 8px;
      }

      .empty-placement strong {
        color: #172033;
        font-size: 13px;
      }

      .empty-placement span {
        margin-top: 4px;
        color: #94a3b8;
        font-size: 9px;
      }

      /* MODAL */

      .placement-modal-overlay {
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

      .placement-modal {
        width: min(600px, 100%);
        max-height: 90vh;
        overflow-y: auto;
        padding: 25px;
        background: white;
        border-radius: 20px;
        box-shadow:
          0 30px 90px
          rgba(15,23,42,.3);
        animation: placementModalIn .2s ease;
      }

      @keyframes placementModalIn {
        from {
          opacity: 0;
          transform: translateY(10px) scale(.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .placement-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
      }

      .placement-modal-person {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .placement-modal-avatar {
        width: 55px;
        height: 55px;
        border-radius: 14px;
        background: linear-gradient(
          135deg,
          #dbeafe,
          #ede9fe
        );
        color: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 17px;
        font-weight: 900;
      }

      .modal-kicker {
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .placement-modal-person h2 {
        margin: 4px 0;
        color: #0f172a;
        font-size: 20px;
      }

      .placement-modal-person p {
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
        cursor: pointer;
        font-size: 19px;
        flex-shrink: 0;
      }

      .modal-x:hover {
        background: #e2e8f0;
      }

      .placement-success-banner {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 13px;
        margin-bottom: 16px;
        border: 1px solid #bbf7d0;
        border-radius: 11px;
        background: #f0fdf4;
      }

      .success-icon {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        background: #dcfce7;
        color: #15803d;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
      }

      .placement-success-banner > div:nth-child(2) {
        flex: 1;
      }

      .placement-success-banner > div:nth-child(2) span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        font-weight: 800;
      }

      .placement-success-banner > div:nth-child(2) strong {
        display: block;
        margin-top: 3px;
        color: #15803d;
        font-size: 9px;
      }

      .placement-modal-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }

      .placement-modal-info {
        padding: 13px;
        border: 1px solid #edf1f5;
        border-radius: 10px;
        background: #fafcff;
      }

      .placement-modal-info span {
        display: block;
        color: #94a3b8;
        font-size: 7px;
        margin-bottom: 5px;
      }

      .placement-modal-info strong {
        color: #172033;
        font-size: 10px;
      }

      .placement-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 20px;
        padding-top: 17px;
        border-top: 1px solid #edf1f5;
      }

      .delete-placement-btn,
      .modal-close-btn {
        padding: 10px 13px;
        border-radius: 9px;
        cursor: pointer;
        font-size: 9px;
        font-weight: 700;
      }

      .delete-placement-btn {
        border: 1px solid #fecaca;
        background: white;
        color: #dc2626;
      }

      .delete-placement-btn:hover {
        background: #fef2f2;
      }

      .modal-close-btn {
        border: 0;
        background: #2563eb;
        color: white;
      }

      .modal-close-btn:hover {
        background: #1d4ed8;
      }

      /* RESPONSIVE */

      @media (max-width: 950px) {

        .placement-summary {
          grid-template-columns: repeat(2, 1fr);
        }

        .placement-toolbar {
          flex-direction: column;
          align-items: stretch;
        }

        .placement-search {
          width: 100%;
        }

      }

      @media (max-width: 600px) {

        .placement-summary {
          grid-template-columns: 1fr;
        }

        .placement-filters {
          flex-wrap: wrap;
        }

        .placement-modal-grid {
          grid-template-columns: 1fr;
        }

        .placement-modal-actions {
          flex-direction: column;
        }

        .placement-modal-actions button {
          width: 100%;
        }

      }

    `}</style>
  );
}

export default Placements;