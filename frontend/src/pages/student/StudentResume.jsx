
import { useMemo, useRef, useState, useEffect } from "react";
import { usePlacement } from "../../context/PlacementContext";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/* =====================================================
   RESUME ANALYZER
===================================================== */

function analyzeResumeText(text, pageCount = 1) {
  const content = text.toLowerCase();

  const hasEmail =
    /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text);

  const hasPhone =
    /(?:\+?\d[\d\s().-]{8,}\d)/.test(text);

  const hasEducation =
    /\b(education|b\.?tech|bachelor|degree|university|college|cgpa|gpa)\b/i.test(text);

  const hasSummary =
    /\b(summary|objective|profile|career objective|about me|professional summary)\b/i.test(text);

  const profileScore = Math.round(
    ([hasEmail, hasPhone, hasEducation, hasSummary].filter(Boolean).length / 4) * 100
  );

  const skillKeywords = [
    "html", "css", "javascript", "react", "python",
    "java", "c++", "sql", "mysql", "mongodb",
    "node.js", "express", "git", "github", "tailwind",
    "typescript", "php", "aws", "machine learning",
    "data structures", "algorithms", "communication",
    "problem solving", "figma", "ui/ux", "next.js",
    "c#", "angular", "vue", "django", "flask",
    "spring boot", "rest api", "data analysis"
  ];

  const matchedSkills = skillKeywords.filter((skill) => {
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9+#])${escaped}($|[^a-z0-9+#])`, "i").test(text);
  });

  const skillsScore = Math.min(
    100,
    Math.round((matchedSkills.length / 8) * 100)
  );

  const hasProjectHeading =
    /\b(projects|academic projects|personal projects|key projects)\b/i.test(text);

  const projectMentions =
    (content.match(/\b(project|developed|built|created|implemented)\b/g) || []).length;

  const projectsScore = Math.min(
    100,
    (hasProjectHeading ? 40 : 0) + Math.min(projectMentions * 15, 60)
  );

  const hasCertificationHeading =
    /\b(certifications|certificates|courses|achievements)\b/i.test(text);

  const certificationMentions =
    (content.match(/\b(certification|certificate|certified|course|internship)\b/g) || []).length;

  const certificationsScore = Math.min(
    100,
    (hasCertificationHeading ? 40 : 0) + Math.min(certificationMentions * 20, 60)
  );

  const headingMatches = [
    /\beducation\b/i,
    /\bskills\b/i,
    /\bprojects\b/i,
    /\bexperience\b/i,
    /\bcertifications\b/i
  ].filter((regex) => regex.test(text)).length;

  const hasBulletPoints = /[•●▪◦]|(?:^|\n)\s*[-*]\s+/m.test(text);

  const hasActionWords =
    /\b(developed|designed|managed|created|implemented|improved|built|achieved|led|optimized|analyzed)\b/i.test(text);

  const formattingScore = Math.min(
    100,
    Math.round(
      (headingMatches / 5) * 40 +
      (hasBulletPoints ? 25 : 0) +
      (hasActionWords ? 20 : 0) +
      (pageCount <= 2 ? 15 : 0)
    )
  );

  const breakdown = [
    { label: "Profile Information", value: profileScore },
    { label: "Technical Skills", value: skillsScore },
    { label: "Projects", value: projectsScore },
    { label: "Certifications", value: certificationsScore },
    { label: "ATS Formatting", value: formattingScore }
  ];

  const overallScore = Math.round(
    breakdown.reduce((total, item) => total + item.value, 0) / breakdown.length
  );

  const checklist = [
    {
      title: "Professional Summary",
      description: "Career objective or professional summary",
      completed: hasSummary
    },
    {
      title: "Technical Skills",
      description: "At least five recognized technical skills",
      completed: matchedSkills.length >= 5
    },
    {
      title: "Projects",
      description: "Projects demonstrate practical experience",
      completed: hasProjectHeading && projectMentions >= 2
    },
    {
      title: "Certifications",
      description: "Certifications, courses or internships",
      completed: hasCertificationHeading && certificationMentions >= 1
    },
    {
      title: "ATS Optimization",
      description: "Standard headings, bullet points and action words",
      completed: headingMatches >= 3 && hasBulletPoints && hasActionWords
    }
  ];

  const suggestions = [];

  if (!hasSummary) {
    suggestions.push("Add a professional summary or career objective.");
  }

  if (matchedSkills.length < 5) {
    suggestions.push("Include more relevant technical skills.");
  }

  if (!hasProjectHeading || projectMentions < 2) {
    suggestions.push("Add a Projects section with clear project descriptions.");
  }

  if (!hasCertificationHeading || certificationMentions === 0) {
    suggestions.push("Add your certifications, courses or internships.");
  }

  if (headingMatches < 3 || !hasBulletPoints || !hasActionWords) {
    suggestions.push("Improve ATS formatting with standard headings, bullet points and action words.");
  }

  return {
    score: overallScore,
    breakdown,
    checklist,
    matchedSkills,
    suggestions,
    pageCount
  };
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

function StudentResume() {
  const { currentUser } = usePlacement();

  const [modal, setModal] = useState(null);

  const [resume, setResume] = useState({
    name: "",
    size: "0 MB",
    uploaded: "--",
    verified: false,
    completion: 0
  });

  const [resumeAnalysis, setResumeAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(null);

  const fileInputRef = useRef(null);

  /* =====================================================
     STUDENT PROFILE
  ===================================================== */

  const studentName = currentUser?.name || "Student";
  const studentId =
    currentUser?.studentCode ||
    currentUser?.studentId ||
    currentUser?.id ||
    "--";

  const studentEmail = currentUser?.email || "--";
  const studentPhone = currentUser?.phone || "--";

  const studentBranch =
    currentUser?.branch || "Computer Science & Engineering";

  const studentDegree = currentUser?.degree || "B.Tech";

  const studentCgpa =
    currentUser?.cgpa !== undefined && currentUser?.cgpa !== null
      ? String(currentUser.cgpa)
      : "--";

  const studentSemester = useMemo(() => {
    if (
      currentUser?.semester === undefined ||
      currentUser?.semester === null ||
      currentUser?.semester === ""
    ) {
      return "--";
    }

    const number = Number(currentUser.semester);

    if (Number.isNaN(number)) return String(currentUser.semester);

    const suffix =
      number === 1 ? "st" :
      number === 2 ? "nd" :
      number === 3 ? "rd" : "th";

    return `${number}${suffix} Semester`;
  }, [currentUser?.semester]);

  const studentInitials = useMemo(() => {
    const parts = studentName.trim().split(/\s+/);

    if (!parts[0]) return "ST";

    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [studentName]);

  /* =====================================================
     CLEANUP PDF URL
  ===================================================== */

  useEffect(() => {
    return () => {
      if (resumeUrl) {
        URL.revokeObjectURL(resumeUrl);
      }
    };
  }, [resumeUrl]);

  /* =====================================================
     MODAL
  ===================================================== */

  const closeModal = () => setModal(null);

  const handleUploadClick = () => {
    if (!isAnalyzing) fileInputRef.current?.click();
  };

  /* =====================================================
     PDF UPLOAD AND ANALYSIS
  ===================================================== */

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (extension !== "pdf" && file.type !== "application/pdf") {
      alert("Please upload a PDF resume.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Resume file size should not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    try {
      setIsAnalyzing(true);

      const arrayBuffer = await file.arrayBuffer();

      const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(arrayBuffer)
      }).promise;

      let extractedText = "";

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const textContent = await page.getTextContent();

        extractedText +=
          textContent.items.map((item) => item.str || "").join(" ") + "\n";
      }

      if (!extractedText.trim()) {
        throw new Error(
          "No readable text found. This may be a scanned PDF. Please upload a text-based PDF."
        );
      }

      const analysis = analyzeResumeText(extractedText, pdf.numPages);

      const sizeInMB = file.size / (1024 * 1024);

      const formattedSize =
        sizeInMB < 0.1
          ? "< 0.1 MB"
          : `${sizeInMB.toFixed(1)} MB`;

      const newUrl = URL.createObjectURL(file);

      setResumeUrl((previousUrl) => {
        if (previousUrl) URL.revokeObjectURL(previousUrl);
        return newUrl;
      });

      setResume({
        name: file.name,
        size: formattedSize,
        uploaded: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        }),
        verified: false,
        completion: analysis.score
      });

      setResumeAnalysis(analysis);

      alert(`Resume analyzed successfully! Your score is ${analysis.score}/100.`);
    } catch (error) {
      console.error("Resume analysis error:", error);
      alert(error.message || "Unable to analyze this PDF.");
    } finally {
      setIsAnalyzing(false);
      event.target.value = "";
    }
  };

  /* =====================================================
     DOWNLOAD ACTUAL UPLOADED PDF
  ===================================================== */

  const downloadResume = () => {
    if (!resumeUrl || !resume.name) {
      alert("Please upload a resume first.");
      return;
    }

    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = resume.name;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* =====================================================
     DYNAMIC DATA
  ===================================================== */

  const checklistItems = resumeAnalysis?.checklist || [];

  const completedChecklistCount = checklistItems.filter(
    (item) => item.completed
  ).length;

  const scoreDescription = isAnalyzing
    ? "Reading and analyzing your resume..."
    : resumeAnalysis
    ? `Your resume scored ${resumeAnalysis.score}/100 based on its extracted content.`
    : "Upload your PDF resume to calculate your score automatically.";

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="resume-page">

      {/* HEADER */}

      <div className="resume-page-header">
        <div>
          <span className="resume-kicker">DOCUMENT CENTER</span>
          <h1>My Resume</h1>
          <p>Upload, manage and monitor your resume for placement opportunities.</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="secondary-resume-btn"
            onClick={() => setModal("tips")}
          >
            ✦ Resume Tips
          </button>

          <button
            type="button"
            className="primary-resume-btn"
            onClick={handleUploadClick}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? "Analyzing..." : "↑ Upload Resume"}
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      {/* STATISTICS */}

      <section className="resume-stats-grid">
        <StatCard icon="📄" color="blue" label="Current Resume" value={resume.name ? "Uploaded" : "Not Uploaded"} />
        <StatCard icon="✓" color="green" label="Verification" value={resume.verified ? "Verified" : "Pending"} />
        <StatCard icon="%" color="purple" label="Completion" value={`${resume.completion}%`} />
        <StatCard icon="↑" color="orange" label="Last Updated" value={resume.uploaded} />
      </section>

      {/* MAIN GRID */}

      <section className="resume-main-grid">

        <div className="resume-file-card">
          <div className="resume-file-header">
            <div>
              <span className="section-kicker">ACTIVE DOCUMENT</span>
              <h2>Your Current Resume</h2>
            </div>

            <span className="resume-live-status">
              {resume.name ? "● Active" : "● No Document"}
            </span>
          </div>

          <div className="resume-document">
            <div className="resume-pdf-icon">PDF</div>

            <div className="resume-document-info">
              <h3>{resume.name || "No resume uploaded"}</h3>

              <p>
                {resume.size} · Uploaded {resume.uploaded}
              </p>

              <div className="document-tags">
                {resume.verified ? (
                  <span className="verified-tag">✓ Verified</span>
                ) : (
                  <span className="pending-tag">◷ Verification Pending</span>
                )}

                <span className="pdf-tag">PDF</span>
                <span className="private-tag">🔒 Private</span>
              </div>
            </div>
          </div>

          <div className="resume-actions-row">
            <button
              type="button"
              className="resume-action primary"
              disabled={!resumeUrl}
              onClick={() => setModal("preview")}
            >
              👁 View Resume
            </button>

            <button
              type="button"
              className="resume-action"
              disabled={!resumeUrl}
              onClick={downloadResume}
            >
              ↓ Download
            </button>

            <button
              type="button"
              className="resume-action"
              onClick={handleUploadClick}
              disabled={isAnalyzing}
            >
              ↻ Replace
            </button>
          </div>
        </div>

        {/* SCORE */}

        <div className="resume-score-card">
          <div className="score-header">
            <div>
              <span className="section-kicker">RESUME SCORE</span>
              <h2>Placement Ready</h2>
            </div>

            <div className="score-circle">
              <strong>{isAnalyzing ? "..." : `${resume.completion}%`}</strong>
              <span>Score</span>
            </div>
          </div>

          <p className="score-description">{scoreDescription}</p>

          <div className="score-progress">
            <div
              style={{
                width: `${resume.completion}%`,
                transition: "width .5s ease"
              }}
            />
          </div>

          <div className="score-breakdown">
            {resumeAnalysis ? (
              resumeAnalysis.breakdown.map((item) => (
                <ScoreRow
                  key={item.label}
                  label={item.label}
                  value={item.value}
                />
              ))
            ) : (
              <p className="empty-message">
                Upload a PDF to see your score breakdown.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* UPLOAD ZONE */}

      <section className="upload-section">
        <div className="upload-card">
          <div className="upload-icon">↑</div>
          <h2>Upload a New Resume</h2>
          <p>
            Upload your latest PDF resume to calculate your score and receive
            improvement suggestions.
          </p>

          <button
            type="button"
            className="upload-zone-button"
            onClick={handleUploadClick}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? "Analyzing PDF..." : "Choose PDF File"}
          </button>

          <span className="upload-note">
            PDF only · Maximum size: 5 MB
          </span>
        </div>
      </section>

      {/* CHECKLIST AND INSIGHTS */}

      <section className="resume-bottom-grid">

        <div className="resume-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">CHECKLIST</span>
              <h2>Resume Checklist</h2>
            </div>

            <span className="checklist-score">
              {resumeAnalysis
                ? `${completedChecklistCount} / ${checklistItems.length} Complete`
                : "Not Analyzed"}
            </span>
          </div>

          {!resumeAnalysis ? (
            <p className="empty-message">
              Upload your resume to check which sections are complete.
            </p>
          ) : (
            checklistItems.map((item) => (
              <ChecklistRow
                key={item.title}
                title={item.title}
                description={item.description}
                completed={item.completed}
              />
            ))
          )}
        </div>

        <div className="resume-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">SMART INSIGHTS</span>
              <h2>CPMS Resume Insights</h2>
            </div>

            <span className="insight-badge">✦ Resume Analysis</span>
          </div>

          {!resumeAnalysis ? (
            <Insight
              icon="↑"
              title="Upload your resume"
              text="Your improvement suggestions will appear after PDF analysis."
              type="info"
            />
          ) : resumeAnalysis.suggestions.length > 0 ? (
            resumeAnalysis.suggestions.map((suggestion, index) => (
              <Insight
                key={index}
                icon="!"
                title={`Improvement ${index + 1}`}
                text={suggestion}
                type="warning"
              />
            ))
          ) : (
            <Insight
              icon="✓"
              title="Great work!"
              text="All the basic resume checks have been completed."
              type="success"
            />
          )}

          {resumeAnalysis?.matchedSkills?.length > 0 && (
            <div className="matched-skills">
              <strong>Detected Skills</strong>
              <div className="skill-tags">
                {resumeAnalysis.matchedSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ACTUAL PDF PREVIEW */}

      {modal === "preview" && resumeUrl && (
        <ModalOverlay onClose={closeModal}>
          <div className="resume-modal pdf-preview-modal">
            <ModalHeader
              title="Resume Preview"
              subtitle={resume.name}
              onClose={closeModal}
            />

            <iframe
              src={resumeUrl}
              title="Uploaded Resume Preview"
              className="pdf-frame"
            />

            <div className="modal-actions">
              <button
                type="button"
                className="modal-cancel"
                onClick={closeModal}
              >
                Close
              </button>

              <button
                type="button"
                className="modal-save"
                onClick={downloadResume}
              >
                ↓ Download Resume
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* TIPS MODAL */}

      {modal === "tips" && (
        <ModalOverlay onClose={closeModal}>
          <div className="resume-modal">
            <ModalHeader
              title="Resume Improvement Tips"
              subtitle="Make your resume stronger for placement drives."
              onClose={closeModal}
            />

            <div className="tip-list">
              <Tip number="01" title="Keep it concise" text="Keep your resume focused and easy for recruiters to scan." />
              <Tip number="02" title="Use measurable achievements" text="Mention numbers, results and outcomes wherever possible." />
              <Tip number="03" title="Match job requirements" text="Highlight skills relevant to specific placement drives." />
              <Tip number="04" title="Keep formatting clean" text="Use consistent headings, spacing and readable typography." />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-save"
                onClick={closeModal}
              >
                Got It
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* STYLES */}

      <style>{`
        * { box-sizing: border-box; }

        .resume-page {
          width: 100%;
          padding-bottom: 40px;
          animation: resumeFade .25s ease;
        }

        @keyframes resumeFade {
          from { opacity: 0; transform: translateY(7px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .resume-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .resume-kicker {
          color: #64748b;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .resume-page-header h1 {
          margin: 6px 0 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .resume-page-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .header-actions {
          display: flex;
          gap: 9px;
          align-items: center;
        }

        .primary-resume-btn,
        .secondary-resume-btn {
          border-radius: 10px;
          padding: 11px 15px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .primary-resume-btn {
          border: 0;
          background: #2563eb;
          color: white;
          box-shadow: 0 8px 18px rgba(37,99,235,.18);
        }

        .primary-resume-btn:hover { background: #1d4ed8; }

        .secondary-resume-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
        }

        button:disabled {
          opacity: .55;
          cursor: not-allowed;
        }

        .resume-stats-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .resume-stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          padding: 17px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
          min-width: 0;
        }

        .resume-stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          flex-shrink: 0;
        }

        .resume-stat-icon.blue { background:#dbeafe;color:#2563eb; }
        .resume-stat-icon.green { background:#dcfce7;color:#15803d; }
        .resume-stat-icon.purple { background:#ede9fe;color:#7c3aed; }
        .resume-stat-icon.orange { background:#fef3c7;color:#a16207; }

        .resume-stat-card span {
          display:block;
          color:#94a3b8;
          font-size:8px;
          margin-bottom:4px;
        }

        .resume-stat-card strong {
          color:#172033;
          font-size:12px;
          overflow-wrap:anywhere;
        }

        .resume-main-grid {
          display:grid;
          grid-template-columns:1.35fr .9fr;
          gap:20px;
          margin-bottom:20px;
        }

        .resume-file-card,
        .resume-score-card,
        .resume-panel {
          background:white;
          border:1px solid #e7ecf3;
          border-radius:18px;
          padding:22px;
          box-shadow:0 7px 25px rgba(15,23,42,.03);
          min-width:0;
        }

        .resume-file-header,
        .score-header,
        .panel-heading {
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:15px;
          margin-bottom:20px;
        }

        .section-kicker {
          color:#94a3b8;
          font-size:8px;
          font-weight:800;
          letter-spacing:1.2px;
        }

        .resume-file-header h2,
        .score-header h2,
        .panel-heading h2 {
          margin:5px 0 0;
          color:#172033;
          font-size:17px;
        }

        .resume-live-status {
          color:#15803d;
          background:#dcfce7;
          padding:6px 8px;
          border-radius:20px;
          font-size:8px;
          font-weight:800;
        }

        .resume-document {
          display:flex;
          align-items:center;
          gap:15px;
          padding:18px;
          border:1px solid #e8edf4;
          background:#fafcff;
          border-radius:14px;
        }

        .resume-pdf-icon {
          width:58px;
          height:68px;
          border-radius:12px;
          background:#fee2e2;
          color:#dc2626;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:12px;
          font-weight:900;
          flex-shrink:0;
        }

        .resume-document-info { flex:1;min-width:0; }

        .resume-document-info h3 {
          margin:0;
          color:#172033;
          font-size:14px;
          word-break:break-word;
        }

        .resume-document-info p {
          margin:5px 0 10px;
          color:#94a3b8;
          font-size:9px;
        }

        .document-tags {
          display:flex;
          gap:6px;
          flex-wrap:wrap;
        }

        .document-tags span {
          padding:5px 7px;
          border-radius:6px;
          font-size:7px;
          font-weight:800;
        }

        .verified-tag { background:#dcfce7;color:#15803d; }
        .pending-tag { background:#fef3c7;color:#a16207; }
        .pdf-tag { background:#fee2e2;color:#dc2626; }
        .private-tag { background:#f1f5f9;color:#475569; }

        .resume-actions-row {
          display:flex;
          gap:8px;
          margin-top:15px;
          flex-wrap:wrap;
        }

        .resume-action {
          border:1px solid #dbe3ef;
          background:white;
          color:#475569;
          padding:9px 11px;
          border-radius:8px;
          font-size:9px;
          font-weight:700;
          cursor:pointer;
        }

        .resume-action.primary {
          background:#eff6ff;
          border-color:#dbeafe;
          color:#2563eb;
        }

        .resume-action:hover { background:#f8fafc; }

        .score-circle {
          width:67px;
          height:67px;
          border-radius:50%;
          background:#eff6ff;
          border:5px solid #93c5fd;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          flex-shrink:0;
        }

        .score-circle strong { color:#2563eb;font-size:17px; }
        .score-circle span { color:#64748b;font-size:7px; }

        .score-description {
          margin:0 0 13px;
          color:#64748b;
          font-size:10px;
          line-height:1.6;
        }

        .score-progress {
          height:8px;
          background:#edf2f7;
          border-radius:20px;
          overflow:hidden;
          margin-bottom:18px;
        }

        .score-progress div {
          height:100%;
          background:linear-gradient(90deg,#2563eb,#60a5fa);
          border-radius:inherit;
        }

        .score-breakdown {
          display:flex;
          flex-direction:column;
          gap:12px;
        }

        .score-row-top {
          display:flex;
          justify-content:space-between;
          margin-bottom:5px;
        }

        .score-row-top span { color:#475569;font-size:9px; }
        .score-row-top strong { color:#2563eb;font-size:9px; }

        .score-row-track {
          height:6px;
          background:#edf2f7;
          border-radius:20px;
          overflow:hidden;
        }

        .score-row-track div {
          height:100%;
          background:#2563eb;
          border-radius:inherit;
          transition:width .4s ease;
        }

        .empty-message {
          color:#94a3b8;
          font-size:11px;
          line-height:1.6;
        }

        .upload-section { margin-bottom:20px; }

        .upload-card {
          border:2px dashed #cbd5e1;
          border-radius:18px;
          padding:35px 25px;
          text-align:center;
          background:linear-gradient(180deg,#fbfdff,#f8fafc);
        }

        .upload-icon {
          width:54px;
          height:54px;
          margin:auto;
          border-radius:15px;
          background:#dbeafe;
          color:#2563eb;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:24px;
          font-weight:800;
        }

        .upload-card h2 {
          margin:14px 0 5px;
          font-size:17px;
          color:#172033;
        }

        .upload-card p {
          margin:0 auto 16px;
          max-width:450px;
          color:#64748b;
          font-size:10px;
          line-height:1.6;
        }

        .upload-zone-button {
          border:0;
          background:#2563eb;
          color:white;
          padding:10px 16px;
          border-radius:9px;
          font-size:10px;
          font-weight:700;
          cursor:pointer;
        }

        .upload-note {
          display:block;
          margin-top:10px;
          color:#94a3b8;
          font-size:8px;
        }

        .resume-bottom-grid {
          display:grid;
          grid-template-columns:1.15fr .85fr;
          gap:20px;
        }

        .checklist-score {
          color:#2563eb;
          background:#eff6ff;
          padding:6px 8px;
          border-radius:20px;
          font-size:8px;
          font-weight:800;
        }

        .checklist-row {
          display:flex;
          align-items:center;
          gap:11px;
          padding:13px 0;
          border-bottom:1px solid #edf1f5;
        }

        .checklist-row:last-child { border-bottom:0; }

        .check-icon {
          width:30px;
          height:30px;
          border-radius:9px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:#dcfce7;
          color:#15803d;
          font-size:10px;
          font-weight:800;
          flex-shrink:0;
        }

        .check-icon.pending { background:#fef3c7;color:#a16207; }
        .checklist-text { flex:1;min-width:0; }

        .checklist-text strong {
          display:block;
          font-size:10px;
          color:#172033;
        }

        .checklist-text span {
          display:block;
          color:#94a3b8;
          font-size:8px;
          margin-top:3px;
        }

        .check-status {
          color:#64748b;
          font-size:8px;
          font-weight:700;
        }

        .insight-badge {
          background:#ede9fe;
          color:#7c3aed;
          padding:6px 8px;
          border-radius:20px;
          font-size:8px;
          font-weight:800;
        }

        .insight-row {
          display:flex;
          align-items:flex-start;
          gap:10px;
          padding:13px 0;
          border-bottom:1px solid #edf1f5;
        }

        .insight-row:last-child { border-bottom:0; }

        .insight-icon {
          width:29px;
          height:29px;
          border-radius:9px;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:10px;
          font-weight:800;
          flex-shrink:0;
        }

        .insight-icon.success { background:#dcfce7;color:#15803d; }
        .insight-icon.warning { background:#fef3c7;color:#a16207; }
        .insight-icon.info { background:#dbeafe;color:#2563eb; }

        .insight-content strong {
          display:block;
          font-size:10px;
          color:#172033;
        }

        .insight-content p {
          margin:4px 0 0;
          color:#64748b;
          font-size:8px;
          line-height:1.5;
        }

        .matched-skills {
          border-top:1px solid #edf1f5;
          margin-top:12px;
          padding-top:13px;
        }

        .matched-skills > strong {
          font-size:10px;
          color:#475569;
        }

        .skill-tags {
          display:flex;
          flex-wrap:wrap;
          gap:6px;
          margin-top:9px;
        }

        .skill-tags span {
          background:#eff6ff;
          color:#2563eb;
          padding:5px 8px;
          border-radius:6px;
          font-size:8px;
          font-weight:700;
        }

        /* MODALS */

        .modal-overlay {
          position:fixed;
          inset:0;
          z-index:99999;
          background:rgba(15,23,42,.62);
          backdrop-filter:blur(5px);
          display:flex;
          justify-content:center;
          align-items:center;
          padding:20px;
        }

        .resume-modal {
          width:min(760px,100%);
          max-height:90vh;
          overflow-y:auto;
          background:white;
          border-radius:20px;
          padding:25px;
          box-shadow:0 30px 90px rgba(15,23,42,.28);
          animation:modalIn .2s ease;
        }

        @keyframes modalIn {
          from { opacity:0;transform:translateY(10px) scale(.98); }
          to { opacity:1;transform:translateY(0) scale(1); }
        }

        .modal-header {
          display:flex;
          justify-content:space-between;
          gap:15px;
          margin-bottom:20px;
        }

        .modal-header h2 {
          margin:4px 0;
          font-size:20px;
          color:#0f172a;
        }

        .modal-header p {
          margin:0;
          color:#64748b;
          font-size:9px;
          word-break:break-word;
        }

        .modal-close {
          width:34px;
          height:34px;
          border:0;
          background:#f1f5f9;
          border-radius:9px;
          font-size:20px;
          cursor:pointer;
          flex-shrink:0;
        }

        .modal-actions {
          display:flex;
          justify-content:flex-end;
          gap:8px;
          margin-top:20px;
          padding-top:16px;
          border-top:1px solid #edf1f5;
        }

        .modal-cancel,
        .modal-save {
          border-radius:9px;
          padding:10px 14px;
          font-size:9px;
          font-weight:700;
          cursor:pointer;
        }

        .modal-cancel {
          border:1px solid #dbe3ef;
          background:white;
          color:#475569;
        }

        .modal-save {
          border:0;
          background:#2563eb;
          color:white;
        }

        .pdf-preview-modal { width:min(900px,100%); }

        .pdf-frame {
          width:100%;
          height:65vh;
          border:1px solid #e2e8f0;
          border-radius:10px;
          background:#f8fafc;
        }

        .tip-list {
          display:flex;
          flex-direction:column;
          gap:10px;
        }

        .tip-row {
          display:flex;
          gap:12px;
          padding:14px;
          background:#fafcff;
          border:1px solid #e8edf4;
          border-radius:11px;
        }

        .tip-number {
          width:30px;
          height:30px;
          border-radius:9px;
          background:#dbeafe;
          color:#2563eb;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:9px;
          font-weight:800;
          flex-shrink:0;
        }

        .tip-content strong {
          display:block;
          font-size:10px;
          color:#172033;
        }

        .tip-content p {
          margin:4px 0 0;
          color:#64748b;
          font-size:8px;
          line-height:1.5;
        }

        @media(max-width:1050px) {
          .resume-stats-grid { grid-template-columns:repeat(2,1fr); }
          .resume-main-grid,
          .resume-bottom-grid { grid-template-columns:1fr; }
        }

        @media(max-width:700px) {
          .resume-page-header { flex-direction:column; }
          .header-actions { width:100%;flex-direction:column; }
          .primary-resume-btn,
          .secondary-resume-btn { width:100%; }
          .resume-stats-grid { grid-template-columns:1fr; }
          .resume-actions-row { flex-direction:column; }
          .resume-action { width:100%; }
          .resume-document { align-items:flex-start; }
          .modal-actions { flex-direction:column; }
          .modal-cancel,
          .modal-save { width:100%; }
          .resume-modal { padding:18px; }
          .pdf-frame { height:60vh; }
          .checklist-score { white-space:nowrap; }
        }
      `}</style>
    </div>
  );
}

/* =====================================================
   SMALL COMPONENTS
===================================================== */

function StatCard({ icon, color, label, value }) {
  return (
    <div className="resume-stat-card">
      <div className={`resume-stat-icon ${color}`}>{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function ScoreRow({ label, value }) {
  return (
    <div>
      <div className="score-row-top">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="score-row-track">
        <div style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ChecklistRow({ title, description, completed = false }) {
  return (
    <div className="checklist-row">
      <div className={`check-icon ${completed ? "" : "pending"}`}>
        {completed ? "✓" : "!"}
      </div>

      <div className="checklist-text">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <span className="check-status">
        {completed ? "Complete" : "Pending"}
      </span>
    </div>
  );
}

function Insight({ icon, title, text, type }) {
  return (
    <div className="insight-row">
      <div className={`insight-icon ${type}`}>{icon}</div>
      <div className="insight-content">
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

function ModalOverlay({ children, onClose }) {
  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </div>
  );
}

function ModalHeader({ title, subtitle, onClose }) {
  return (
    <div className="modal-header">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <button
        type="button"
        className="modal-close"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

function Tip({ number, title, text }) {
  return (
    <div className="tip-row">
      <div className="tip-number">{number}</div>
      <div className="tip-content">
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default StudentResume;
