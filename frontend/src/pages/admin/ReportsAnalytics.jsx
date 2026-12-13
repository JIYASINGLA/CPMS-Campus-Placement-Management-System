import { useMemo, useState } from "react";

function ReportsAnalytics({
  activeMenu,
  setActiveMenu,
}) {
  const [selectedYear, setSelectedYear] =
    useState("2026");

  const [showExportMessage, setShowExportMessage] =
    useState(false);

  const yearlyData = {
    2021: [32, 40, 45, 51, 58, 64],
    2022: [39, 48, 55, 61, 70, 75],
    2023: [45, 54, 63, 72, 81, 87],
    2024: [52, 61, 69, 78, 88, 94],
    2025: [58, 67, 76, 84, 91, 101],
    2026: [62, 73, 82, 96, 108, 118],
  };

  const currentData =
    yearlyData[selectedYear] ||
    yearlyData["2026"];

  const topRecruiters = [
    {
      name: "TCS",
      hires: 46,
    },
    {
      name: "Accenture",
      hires: 31,
    },
    {
      name: "Microsoft",
      hires: 24,
    },
    {
      name: "Deloitte",
      hires: 18,
    },
  ];

  const reportStats = [
    {
      title: "Placement Rate",
      value: "38.9%",
      change: "+6.2%",
      icon: "↗",
      type: "blue",
    },
    {
      title: "Average Package",
      value: "₹7.8 LPA",
      change: "+12.4%",
      icon: "₹",
      type: "purple",
    },
    {
      title: "Highest Package",
      value: "₹18 LPA",
      change: "+8.1%",
      icon: "◆",
      type: "orange",
    },
    {
      title: "Recruitment Companies",
      value: "48",
      change: "+9 this year",
      icon: "▣",
      type: "green",
    },
  ];

  const placementBreakdown = [
    {
      label: "Placed",
      value: 486,
      total: 1250,
      type: "green",
    },
    {
      label: "Interview Stage",
      value: 342,
      total: 1250,
      type: "blue",
    },
    {
      label: "Application Stage",
      value: 271,
      total: 1250,
      type: "purple",
    },
    {
      label: "Not Placed",
      value: 151,
      total: 1250,
      type: "gray",
    },
  ];

  const totalHires = useMemo(() => {
    return topRecruiters.reduce(
      (sum, company) => sum + company.hires,
      0
    );
  }, []);

  const handleExport = () => {
    const reportText = `
CPMS - PLACEMENT REPORT
Year: ${selectedYear}

Placement Rate: 38.9%
Average Package: ₹7.8 LPA
Highest Package: ₹18 LPA
Recruitment Companies: 48

Top Recruiters
${topRecruiters
  .map(
    (item) =>
      `${item.name}: ${item.hires} students hired`
  )
  .join("\n")}

Placement Distribution
${placementBreakdown
  .map((item) => {
    const percentage = Math.round(
      (item.value / item.total) * 100
    );

    return `${item.label}: ${item.value} (${percentage}%)`;
  })
  .join("\n")}
    `.trim();

    const blob = new Blob([reportText], {
      type: "text/plain",
    });

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      `CPMS_Placement_Report_${selectedYear}.txt`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    setShowExportMessage(true);

    setTimeout(() => {
      setShowExportMessage(false);
    }, 2500);
  };

  return (
    <>
      <div className="reports-admin-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="admin-page-header">

          <div>

            <span className="page-kicker">
              DATA & ANALYTICS
            </span>

            <h2>
              Reports & Analytics
            </h2>

            <p>
              Analyze placement performance and
              recruitment trends.
            </p>

          </div>

          <div className="report-header-actions">

            <select
              className="report-year-select"
              value={selectedYear}
              onChange={(e) =>
                setSelectedYear(
                  e.target.value
                )
              }
            >

              <option value="2026">
                2026
              </option>

              <option value="2025">
                2025
              </option>

              <option value="2024">
                2024
              </option>

              <option value="2023">
                2023
              </option>

              <option value="2022">
                2022
              </option>

              <option value="2021">
                2021
              </option>

            </select>

            <button
              type="button"
              className="admin-primary-btn"
              onClick={handleExport}
            >
              ↓ Export Report
            </button>

          </div>

        </div>

        {/* =================================================
            EXPORT MESSAGE
        ================================================= */}

        {showExportMessage && (

          <div className="export-success-message">
            ✓ Report exported successfully.
          </div>

        )}

        {/* =================================================
            STAT CARDS
        ================================================= */}

        <div className="report-grid">

          {reportStats.map((stat) => (

            <ReportCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
              type={stat.type}
            />

          ))}

        </div>

        {/* =================================================
            MAIN ANALYTICS
        ================================================= */}

        <div className="report-layout">

          {/* YEARLY PERFORMANCE */}

          <div className="report-panel">

            <div className="report-panel-header">

              <div>

                <span className="page-kicker">
                  YEARLY PERFORMANCE
                </span>

                <h3>
                  Placement Growth
                </h3>

                <p>
                  Student placement trend for{" "}
                  {selectedYear}
                </p>

              </div>

              <div className="report-chart-badge">
                {currentData[
                  currentData.length - 1
                ]}{" "}
                Placements
              </div>

            </div>

            <div className="report-chart">

              <div className="chart-y-axis">

                <span>120</span>
                <span>90</span>
                <span>60</span>
                <span>30</span>
                <span>0</span>

              </div>

              <div className="report-chart-main">

                <div className="report-grid-lines">

                  <div />
                  <div />
                  <div />
                  <div />
                  <div />

                </div>

                <div className="report-bars">

                  {currentData.map(
                    (value, index) => (

                      <div
                        className="report-bar-wrapper"
                        key={index}
                      >

                        <strong>
                          {value}
                        </strong>

                        <div
                          className="report-bar"
                          style={{
                            height:
                              `${Math.max(
                                25,
                                value * 1.55
                              )}px`,
                          }}
                        />

                        <span>
                          {2021 + index}
                        </span>

                      </div>

                    )
                  )}

                </div>

              </div>

            </div>

          </div>

          {/* TOP RECRUITERS */}

          <div className="report-panel">

            <div className="report-panel-header">

              <div>

                <span className="page-kicker">
                  TOP RECRUITERS
                </span>

                <h3>
                  Companies by Hiring
                </h3>

                <p>
                  Total hires: {totalHires}
                </p>

              </div>

            </div>

            <div className="report-company-list">

              {topRecruiters.map(
                (company, index) => {

                  const percentage =
                    (company.hires /
                      topRecruiters[0]
                        .hires) *
                    100;

                  return (

                    <div
                      className="report-company"
                      key={company.name}
                    >

                      <div className="report-company-top">

                        <div className="report-company-name">

                          <div
                            className={`company-rank rank-${index + 1}`}
                          >
                            {index + 1}
                          </div>

                          <span>
                            {company.name}
                          </span>

                        </div>

                        <strong>
                          {company.hires}
                        </strong>

                      </div>

                      <div className="report-track">

                        <div
                          style={{
                            width:
                              `${percentage}%`,
                          }}
                        />

                      </div>

                    </div>

                  );
                }
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            PLACEMENT DISTRIBUTION
        ================================================= */}

        <div className="report-bottom-grid">

          <div className="report-panel">

            <div className="report-panel-header">

              <div>

                <span className="page-kicker">
                  PLACEMENT STATUS
                </span>

                <h3>
                  Student Distribution
                </h3>

              </div>

              <strong className="overall-placement-rate">
                38.9%
              </strong>

            </div>

            <div className="distribution-list">

              {placementBreakdown.map(
                (item) => {

                  const percentage =
                    Math.round(
                      (item.value /
                        item.total) *
                        100
                    );

                  return (

                    <div
                      className="distribution-row"
                      key={item.label}
                    >

                      <div className="distribution-top">

                        <span>
                          {item.label}
                        </span>

                        <strong>
                          {item.value} ·{" "}
                          {percentage}%
                        </strong>

                      </div>

                      <div className="distribution-track">

                        <div
                          className={`distribution-fill ${item.type}`}
                          style={{
                            width:
                              `${percentage}%`,
                          }}
                        />

                      </div>

                    </div>

                  );
                }
              )}

            </div>

          </div>

          {/* INSIGHTS */}

          <div className="report-panel insights-panel">

            <div>

              <span className="page-kicker">
                KEY INSIGHTS
              </span>

              <h3>
                Placement Highlights
              </h3>

            </div>

            <div className="insight-list">

              <Insight
                icon="↗"
                title="Placement rate increased"
                message="Placement performance improved by 6.2% this year."
                type="green"
              />

              <Insight
                icon="₹"
                title="Package growth"
                message="Average package increased to ₹7.8 LPA."
                type="blue"
              />

              <Insight
                icon="★"
                title="Top hiring partner"
                message="TCS has hired the highest number of students."
                type="purple"
              />

              <Insight
                icon="◆"
                title="Recruiter growth"
                message="9 new recruiting companies joined this year."
                type="orange"
              />

            </div>

          </div>

        </div>

      </div>

      <ReportsAnalyticsCSS />

    </>
  );
}

/* =========================================================
   REPORT CARD
========================================================= */

function ReportCard({
  title,
  value,
  change,
  icon,
  type,
}) {
  return (
    <div
      className={`report-card ${type}`}
    >

      <div className="report-card-top">

        <div>

          <span>
            {title}
          </span>

          <strong>
            {value}
          </strong>

          <small>
            {change} from previous period
          </small>

        </div>

        <div className="report-card-icon">
          {icon}
        </div>

      </div>

    </div>
  );
}

/* =========================================================
   INSIGHT
========================================================= */

function Insight({
  icon,
  title,
  message,
  type,
}) {
  return (
    <div className="insight-item">

      <div
        className={`insight-icon ${type}`}
      >
        {icon}
      </div>

      <div>

        <strong>
          {title}
        </strong>

        <p>
          {message}
        </p>

      </div>

    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

function ReportsAnalyticsCSS() {
  return (
    <style>{`

      .reports-admin-page {
        width: 100%;
        padding-bottom: 35px;
        animation: reportsFade .25s ease;
      }

      @keyframes reportsFade {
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
        letter-spacing: -.5px;
      }

      .admin-page-header p {
        margin: 0;
        color: #64748b;
        font-size: 12px;
      }

      .report-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .report-year-select {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
        padding: 10px 12px;
        border-radius: 9px;
        outline: none;
        font-size: 9px;
        font-weight: 700;
        cursor: pointer;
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

      /* SUCCESS */

      .export-success-message {
        padding: 11px 14px;
        margin-bottom: 17px;
        background: #f0fdf4;
        border: 1px solid #bbf7d0;
        color: #15803d;
        border-radius: 10px;
        font-size: 9px;
        font-weight: 700;
        animation: exportMessage .2s ease;
      }

      @keyframes exportMessage {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* STAT CARDS */

      .report-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 20px;
      }

      .report-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 16px;
        padding: 18px;
        box-shadow:
          0 7px 25px
          rgba(15,23,42,.03);
        border-left: 4px solid #2563eb;
      }

      .report-card.blue {
        border-left-color: #2563eb;
      }

      .report-card.purple {
        border-left-color: #7c3aed;
      }

      .report-card.orange {
        border-left-color: #f59e0b;
      }

      .report-card.green {
        border-left-color: #16a34a;
      }

      .report-card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
      }

      .report-card span {
        display: block;
        color: #94a3b8;
        font-size: 8px;
      }

      .report-card strong {
        display: block;
        color: #0f172a;
        margin: 7px 0 3px;
        font-size: 23px;
        letter-spacing: -.4px;
      }

      .report-card small {
        color: #16a34a;
        font-size: 8px;
        font-weight: 700;
      }

      .report-card-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #eff6ff;
        color: #2563eb;
        font-size: 15px;
        font-weight: 800;
      }

      .report-card.purple .report-card-icon {
        background: #ede9fe;
        color: #7c3aed;
      }

      .report-card.orange .report-card-icon {
        background: #fef3c7;
        color: #a16207;
      }

      .report-card.green .report-card-icon {
        background: #dcfce7;
        color: #15803d;
      }

      /* LAYOUT */

      .report-layout {
        display: grid;
        grid-template-columns: 1.3fr .7fr;
        gap: 20px;
        margin-bottom: 20px;
      }

      .report-bottom-grid {
        display: grid;
        grid-template-columns: 1.2fr .8fr;
        gap: 20px;
      }

      .report-panel {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 22px;
        box-shadow:
          0 7px 25px
          rgba(15,23,42,.03);
      }

      .report-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
      }

      .report-panel h3 {
        margin: 5px 0 4px;
        color: #172033;
        font-size: 17px;
      }

      .report-panel-header p {
        margin: 0;
        color: #94a3b8;
        font-size: 8px;
      }

      .report-chart-badge {
        padding: 7px 10px;
        border-radius: 20px;
        background: #eff6ff;
        color: #2563eb;
        font-size: 8px;
        font-weight: 800;
        white-space: nowrap;
      }

      /* CHART */

      .report-chart {
        height: 290px;
        display: flex;
        gap: 12px;
      }

      .chart-y-axis {
        width: 30px;
        height: 100%;
        padding-bottom: 30px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        color: #94a3b8;
        font-size: 7px;
      }

      .report-chart-main {
        position: relative;
        flex: 1;
        height: 100%;
      }

      .report-grid-lines {
        position: absolute;
        inset: 0 0 28px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .report-grid-lines div {
        height: 1px;
        background: #edf1f5;
      }

      .report-bars {
        height: 100%;
        position: relative;
        z-index: 2;
        display: flex;
        align-items: flex-end;
        justify-content: space-around;
        padding: 0 10px;
      }

      .report-bar-wrapper {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        gap: 7px;
      }

      .report-bar-wrapper strong {
        color: #64748b;
        font-size: 8px;
        font-weight: 700;
      }

      .report-bar {
        width: 38px;
        min-height: 20px;
        max-height: 235px;
        border-radius: 8px 8px 3px 3px;
        background:
          linear-gradient(
            180deg,
            #60a5fa,
            #2563eb
          );
        box-shadow:
          0 10px 20px
          rgba(37,99,235,.14);
      }

      .report-bar-wrapper span {
        color: #94a3b8;
        font-size: 8px;
      }

      /* RECRUITERS */

      .report-company-list {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .report-company {
        width: 100%;
      }

      .report-company-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 7px;
      }

      .report-company-name {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .company-rank {
        width: 22px;
        height: 22px;
        border-radius: 7px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f1f5f9;
        color: #64748b;
        font-size: 8px;
        font-weight: 800;
      }

      .rank-1 {
        background: #fef3c7;
        color: #a16207;
      }

      .rank-2 {
        background: #e2e8f0;
        color: #475569;
      }

      .rank-3 {
        background: #fed7aa;
        color: #c2410c;
      }

      .report-company-name span {
        color: #475569;
        font-size: 9px;
        font-weight: 700;
      }

      .report-company-top > strong {
        color: #2563eb;
        font-size: 10px;
      }

      .report-track {
        height: 8px;
        background: #edf2f7;
        border-radius: 20px;
        overflow: hidden;
      }

      .report-track div {
        height: 100%;
        background:
          linear-gradient(
            90deg,
            #60a5fa,
            #2563eb
          );
        border-radius: inherit;
      }

      /* DISTRIBUTION */

      .overall-placement-rate {
        color: #16a34a;
        font-size: 19px;
      }

      .distribution-list {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .distribution-row {
        width: 100%;
      }

      .distribution-top {
        display: flex;
        justify-content: space-between;
        margin-bottom: 6px;
      }

      .distribution-top span {
        color: #475569;
        font-size: 9px;
      }

      .distribution-top strong {
        color: #2563eb;
        font-size: 8px;
      }

      .distribution-track {
        height: 8px;
        background: #edf2f7;
        border-radius: 20px;
        overflow: hidden;
      }

      .distribution-fill {
        height: 100%;
        border-radius: inherit;
      }

      .distribution-fill.green {
        background: #16a34a;
      }

      .distribution-fill.blue {
        background: #2563eb;
      }

      .distribution-fill.purple {
        background: #7c3aed;
      }

      .distribution-fill.gray {
        background: #94a3b8;
      }

      /* INSIGHTS */

      .insights-panel {
        min-height: 100%;
      }

      .insight-list {
        display: flex;
        flex-direction: column;
        margin-top: 8px;
      }

      .insight-item {
        display: flex;
        gap: 10px;
        padding: 13px 0;
        border-bottom: 1px solid #edf1f5;
      }

      .insight-item:last-child {
        border-bottom: 0;
      }

      .insight-icon {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 900;
        flex-shrink: 0;
      }

      .insight-icon.green {
        background: #dcfce7;
        color: #15803d;
      }

      .insight-icon.blue {
        background: #dbeafe;
        color: #2563eb;
      }

      .insight-icon.purple {
        background: #ede9fe;
        color: #7c3aed;
      }

      .insight-icon.orange {
        background: #fef3c7;
        color: #a16207;
      }

      .insight-item strong {
        display: block;
        color: #172033;
        font-size: 9px;
      }

      .insight-item p {
        margin: 4px 0 0;
        color: #64748b;
        font-size: 8px;
        line-height: 1.5;
      }

      /* RESPONSIVE */

      @media (max-width: 1000px) {

        .report-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .report-layout,
        .report-bottom-grid {
          grid-template-columns: 1fr;
        }

      }

      @media (max-width: 700px) {

        .admin-page-header {
          flex-direction: column;
        }

        .report-header-actions {
          width: 100%;
        }

        .report-year-select,
        .report-header-actions
        .admin-primary-btn {
          flex: 1;
        }

        .report-grid {
          grid-template-columns: 1fr;
        }

      }

      @media (max-width: 500px) {

        .report-panel {
          padding: 17px;
        }

        .report-chart {
          height: 240px;
        }

        .report-bar {
          width: 28px;
        }

        .report-panel-header {
          flex-direction: column;
        }

      }

    `}</style>
  );
}

export default ReportsAnalytics;