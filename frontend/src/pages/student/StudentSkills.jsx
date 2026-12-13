import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { usePlacement } from "../../context/PlacementContext";

/* =========================================================
   DEFAULT SKILLS
   Used when this student does not yet have backend skills.
========================================================= */

const getDefaultSkills = (currentUser) => {
  /*
    You can later replace this with skills fetched from MySQL.
    These are fallback skills for the current student.
  */

  const branch =
    currentUser?.branch?.toLowerCase() || "";

  if (
    branch.includes("computer") ||
    branch.includes("cse")
  ) {
    return [
      {
        id: 1,
        name: "Python",
        level: 88,
        category: "Programming",
      },
      {
        id: 2,
        name: "SQL",
        level: 82,
        category: "Database",
      },
      {
        id: 3,
        name: "React",
        level: 76,
        category: "Frontend",
      },
      {
        id: 4,
        name: "JavaScript",
        level: 80,
        category: "Frontend",
      },
      {
        id: 5,
        name: "MySQL",
        level: 86,
        category: "Database",
      },
      {
        id: 6,
        name: "Communication",
        level: 74,
        category: "Soft Skill",
      },
    ];
  }

  return [
    {
      id: 1,
      name: "Python",
      level: 75,
      category: "Programming",
    },
    {
      id: 2,
      name: "SQL",
      level: 70,
      category: "Database",
    },
    {
      id: 3,
      name: "Communication",
      level: 74,
      category: "Soft Skill",
    },
  ];
};

/* =========================================================
   RECOMMENDED SKILLS
========================================================= */

const recommendedSkills = [
  {
    name: "AWS",
    category: "Cloud",
    reason:
      "High demand in cloud and data roles",
  },
  {
    name: "Docker",
    category: "DevOps",
    reason:
      "Useful for deployment and backend roles",
  },
  {
    name: "Power BI",
    category: "Analytics",
    reason:
      "Strong skill for Business Analyst roles",
  },
  {
    name: "Machine Learning",
    category: "AI",
    reason:
      "Improves opportunities in AI and data roles",
  },
  {
    name: "Node.js",
    category: "Backend",
    reason:
      "Complements your React skill set",
  },
  {
    name: "Git",
    category: "Tools",
    reason:
      "Essential collaboration skill",
  },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

function StudentSkills() {
  /* =====================================================
     CURRENT LOGGED-IN STUDENT
  ===================================================== */

  const {
    currentUser,
  } = usePlacement();

  /* =====================================================
     SKILLS
  ===================================================== */

  const [skills, setSkills] =
    useState([]);

  const [skillsLoaded, setSkillsLoaded] =
    useState(false);

  /* =====================================================
     MODAL
  ===================================================== */

  const [modal, setModal] =
    useState(null);

  const [editingSkill, setEditingSkill] =
    useState(null);

  const [skillForm, setSkillForm] =
    useState({
      name: "",
      level: 70,
      category: "Programming",
    });

  /* =====================================================
     INITIALIZE SKILLS FOR LOGGED-IN STUDENT
  ===================================================== */

  useEffect(() => {
    if (!currentUser?.studentId) {
      setSkills([]);
      setSkillsLoaded(true);
      return;
    }

    /*
      At this stage the application is using local React state.
      When the skills API is added, this is where the API call
      should be made using currentUser.studentId.
    */

    const defaultStudentSkills =
      getDefaultSkills(
        currentUser
      );

    setSkills(
      defaultStudentSkills
    );

    setSkillsLoaded(true);
  }, [currentUser]);

  /* =====================================================
     OVERALL SCORE
  ===================================================== */

  const overallScore = useMemo(() => {
    if (skills.length === 0) {
      return 0;
    }

    const total =
      skills.reduce(
        (sum, skill) =>
          sum +
          Number(
            skill.level
          ),
        0
      );

    return Math.round(
      total / skills.length
    );
  }, [skills]);

  /* =====================================================
     STUDENT NAME
  ===================================================== */

  const studentName =
    currentUser?.name ||
    "Student";

  const studentId =
    currentUser?.studentId ||
    currentUser?.id ||
    "";

  /* =====================================================
     CLOSE MODAL
  ===================================================== */

  const closeModal = () => {
    setModal(null);

    setEditingSkill(null);

    setSkillForm({
      name: "",
      level: 70,
      category: "Programming",
    });
  };

  /* =====================================================
     ADD SKILL
  ===================================================== */

  const openAddSkill = () => {
    setEditingSkill(null);

    setSkillForm({
      name: "",
      level: 70,
      category: "Programming",
    });

    setModal("skill");
  };

  /* =====================================================
     EDIT SKILL
  ===================================================== */

  const openEditSkill = (
    skill
  ) => {
    setEditingSkill(skill);

    setSkillForm({
      name: skill.name,
      level: skill.level,
      category:
        skill.category,
    });

    setModal("skill");
  };

  /* =====================================================
     SAVE SKILL
  ===================================================== */

  const saveSkill = (e) => {
    e.preventDefault();

    const trimmedName =
      skillForm.name.trim();

    if (!trimmedName) {
      alert(
        "Please enter a skill name."
      );

      return;
    }

    const score = Number(
      skillForm.level
    );

    if (
      Number.isNaN(score) ||
      score < 0 ||
      score > 100
    ) {
      alert(
        "Skill level must be between 0 and 100."
      );

      return;
    }

    const duplicate =
      skills.some(
        (skill) =>
          skill.name
            .toLowerCase() ===
            trimmedName.toLowerCase() &&
          skill.id !==
            editingSkill?.id
      );

    if (duplicate) {
      alert(
        "This skill already exists."
      );

      return;
    }

    if (editingSkill) {
      setSkills(
        (previous) =>
          previous.map(
            (skill) =>
              skill.id ===
              editingSkill.id
                ? {
                    ...skill,
                    name:
                      trimmedName,
                    level:
                      score,
                    category:
                      skillForm.category,
                  }
                : skill
          )
      );

      alert(
        "Skill updated successfully!"
      );
    } else {
      setSkills(
        (previous) => [
          ...previous,
          {
            id: Date.now(),
            name:
              trimmedName,
            level:
              score,
            category:
              skillForm.category,
          },
        ]
      );

      alert(
        "Skill added successfully!"
      );
    }

    closeModal();
  };

  /* =====================================================
     DELETE SKILL
  ===================================================== */

  const deleteSkill = (
    id
  ) => {
    const skill =
      skills.find(
        (item) =>
          item.id === id
      );

    if (!skill) {
      return;
    }

    const confirmed =
      window.confirm(
        `Delete "${skill.name}" from ${studentName}'s skills?`
      );

    if (!confirmed) {
      return;
    }

    setSkills(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !== id
        )
    );

    alert(
      "Skill deleted successfully!"
    );
  };

  /* =====================================================
     ADD RECOMMENDED SKILL
  ===================================================== */

  const addRecommendedSkill = (
    recommended
  ) => {
    const exists =
      skills.some(
        (skill) =>
          skill.name
            .toLowerCase() ===
          recommended.name
            .toLowerCase()
      );

    if (exists) {
      alert(
        `${recommended.name} is already in your skills.`
      );

      return;
    }

    setSkillForm({
      name:
        recommended.name,
      level: 60,
      category:
        recommended.category,
    });

    setEditingSkill(null);

    setModal("skill");
  };

  /* =====================================================
     TOP SKILLS
  ===================================================== */

  const topSkills = useMemo(() => {
    return [...skills]
      .sort(
        (a, b) =>
          Number(b.level) -
          Number(a.level)
      )
      .slice(0, 3);
  }, [skills]);

  /* =====================================================
     ADVANCED SKILLS
  ===================================================== */

  const advancedSkillsCount =
    useMemo(() => {
      return skills.filter(
        (skill) =>
          Number(skill.level) >= 80
      ).length;
    }, [skills]);

  /* =====================================================
     TOP SCORE
  ===================================================== */

  const topScore = useMemo(() => {
    if (skills.length === 0) {
      return 0;
    }

    return Math.max(
      ...skills.map(
        (skill) =>
          Number(skill.level)
      )
    );
  }, [skills]);

  /* =====================================================
     TARGET PROGRESS
  ===================================================== */

  const targetProgress =
    Math.min(
      overallScore,
      100
    );

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <div className="student-skills-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="skills-page-title">

        <div>

          <span className="skills-kicker">
            PROFILE DEVELOPMENT
          </span>

          <h1>
            My Skills
          </h1>

          <p>
            Track your technical and
            soft skills and improve your
            placement readiness.
          </p>

          {currentUser?.name && (
            <small className="skills-student-label">
              Profile of{" "}
              <strong>
                {studentName}
              </strong>

              {studentId && (
                <>
                  {" · "}
                  {studentId}
                </>
              )}
            </small>
          )}

        </div>

        <button
          type="button"
          className="skills-primary-btn"
          onClick={
            openAddSkill
          }
        >
          + Add Skill
        </button>

      </header>

      {/* =================================================
          OVERVIEW CARDS
      ================================================= */}

      <section className="skills-overview-grid">

        <div className="skills-overview-card blue">

          <div className="overview-icon">
            ◇
          </div>

          <div>

            <span>
              TOTAL SKILLS
            </span>

            <strong>
              {skills.length}
            </strong>

            <p>
              Active profile skills
            </p>

          </div>

        </div>

        <div className="skills-overview-card purple">

          <div className="overview-icon">
            ★
          </div>

          <div>

            <span>
              OVERALL SCORE
            </span>

            <strong>
              {overallScore}%
            </strong>

            <p>
              Across all skills
            </p>

          </div>

        </div>

        <div className="skills-overview-card green">

          <div className="overview-icon">
            ✓
          </div>

          <div>

            <span>
              ADVANCED SKILLS
            </span>

            <strong>
              {advancedSkillsCount}
            </strong>

            <p>
              Strong skill areas
            </p>

          </div>

        </div>

        <div className="skills-overview-card orange">

          <div className="overview-icon">
            ↑
          </div>

          <div>

            <span>
              TOP SCORE
            </span>

            <strong>
              {topScore}%
            </strong>

            <p>
              Best current skill
            </p>

          </div>

        </div>

      </section>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div className="skills-main-grid">

        {/* LEFT */}

        <section className="skills-card">

          <div className="skills-card-header">

            <div>

              <span className="section-kicker">
                SKILL OVERVIEW
              </span>

              <h2>
                Your Current Skills
              </h2>

              <p>
                Review and manage your
                placement skill profile.
              </p>

            </div>

            <div className="overall-score-box">

              <strong>
                {overallScore}%
              </strong>

              <span>
                Overall
              </span>

            </div>

          </div>

          {!skillsLoaded ? (

            <div className="empty-skills">

              <div>
                ◷
              </div>

              <h3>
                Loading skills
              </h3>

              <p>
                Loading your skill profile.
              </p>

            </div>

          ) : skills.length ===
            0 ? (

            <div className="empty-skills">

              <div>
                ◇
              </div>

              <h3>
                No skills added yet
              </h3>

              <p>
                Add your first technical
                or soft skill to build
                your placement profile.
              </p>

              <button
                type="button"
                onClick={
                  openAddSkill
                }
              >
                + Add Your First Skill
              </button>

            </div>

          ) : (

            <div className="full-skills-list">

              {skills.map(
                (skill) => (

                  <div
                    className="full-skill-card"
                    key={skill.id}
                  >

                    <div className="full-skill-header">

                      <div className="skill-name-area">

                        <div className="skill-avatar">
                          {skill.name
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>

                          <strong>
                            {skill.name}
                          </strong>

                          <span>
                            {
                              skill.category
                            }
                          </span>

                        </div>

                      </div>

                      <div className="skill-right">

                        <strong>
                          {skill.level}%
                        </strong>

                        <div className="skill-actions">

                          <button
                            type="button"
                            onClick={() =>
                              openEditSkill(
                                skill
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="danger"
                            onClick={() =>
                              deleteSkill(
                                skill.id
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </div>

                    </div>

                    <div className="skill-level-row">

                      <div className="skill-level-labels">

                        <span>
                          Skill Strength
                        </span>

                        <span>
                          {getSkillLevelText(
                            skill.level
                          )}
                        </span>

                      </div>

                      <div className="full-skill-bar">

                        <div
                          style={{
                            width: `${skill.level}%`,
                          }}
                        />

                      </div>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </section>

        {/* RIGHT */}

        <aside className="skills-side-column">

          {/* TOP SKILLS */}

          <section className="skills-card">

            <div className="side-card-header">

              <div>

                <span className="section-kicker">
                  STRONGEST AREAS
                </span>

                <h2>
                  Top Skills
                </h2>

              </div>

              <span className="side-card-symbol">
                ★
              </span>

            </div>

            {topSkills.length ===
            0 ? (

              <div className="side-empty">
                Add skills to see your strongest areas.
              </div>

            ) : (

              <div className="top-skills-list">

                {topSkills.map(
                  (
                    skill,
                    index
                  ) => (

                    <div
                      className="top-skill-row"
                      key={
                        skill.id
                      }
                    >

                      <div className="rank">
                        {String(
                          index + 1
                        ).padStart(
                          2,
                          "0"
                        )}
                      </div>

                      <div className="top-skill-info">

                        <strong>
                          {skill.name}
                        </strong>

                        <span>
                          {
                            skill.category
                          }
                        </span>

                      </div>

                      <b>
                        {skill.level}%
                      </b>

                    </div>

                  )
                )}

              </div>

            )}

          </section>

          {/* SKILL GAPS */}

          <section className="skill-gap-card">

            <div className="gap-card-header">

              <div>

                <span>
                  SKILL GAP ANALYSIS
                </span>

                <h2>
                  Recommended Skills
                </h2>

                <p>
                  Skills that can improve
                  your placement opportunities.
                </p>

              </div>

              <div className="gap-icon">
                ✦
              </div>

            </div>

            <div className="recommended-skills">

              {recommendedSkills.map(
                (skill) => (

                  <div
                    className="recommended-skill"
                    key={
                      skill.name
                    }
                  >

                    <div className="recommended-left">

                      <div className="recommended-icon">
                        +
                      </div>

                      <div>

                        <strong>
                          {skill.name}
                        </strong>

                        <span>
                          {
                            skill.category
                          }
                        </span>

                        <small className="recommended-reason">
                          {skill.reason}
                        </small>

                      </div>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addRecommendedSkill(
                          skill
                        )
                      }
                    >
                      Add
                    </button>

                  </div>

                )
              )}

            </div>

          </section>

        </aside>

      </div>

      {/* =================================================
          READINESS SUMMARY
      ================================================= */}

      <section className="readiness-summary">

        <div className="readiness-summary-left">

          <div className="readiness-circle">
            {overallScore}%
          </div>

          <div>

            <span className="section-kicker">
              PLACEMENT READINESS
            </span>

            <h2>
              Your skill profile is{" "}
              {getReadinessText(
                overallScore
              )}
            </h2>

            <p>
              Continue improving your
              weaker skills to increase
              your placement readiness
              score.
            </p>

          </div>

        </div>

        <div className="readiness-summary-right">

          <div>

            <span>
              TARGET
            </span>

            <strong>
              85%
            </strong>

          </div>

          <div className="target-progress">

            <div
              style={{
                width: `${targetProgress}%`,
              }}
            />

          </div>

          <small>
            {overallScore >= 85
              ? "Target achieved"
              : `${85 - overallScore}% more to reach target`}
          </small>

        </div>

      </section>

      {/* =================================================
          ADD / EDIT SKILL MODAL
      ================================================= */}

      {modal === "skill" && (

        <div
          className="skill-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }

          }}
        >

          <div className="skill-modal">

            <div className="skill-modal-header">

              <div>

                <span>
                  SKILL MANAGEMENT
                </span>

                <h2>
                  {editingSkill
                    ? "Edit Skill"
                    : "Add Skill"}
                </h2>

                <p>
                  {editingSkill
                    ? "Update your skill information."
                    : `Add a new skill to ${studentName}'s placement profile.`}
                </p>

              </div>

              <button
                type="button"
                className="skill-modal-close"
                onClick={
                  closeModal
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={
                saveSkill
              }
            >

              <div className="skill-modal-grid">

                <div className="skill-input-group">

                  <label>
                    Skill Name
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Python"
                    value={
                      skillForm.name
                    }
                    onChange={(e) =>
                      setSkillForm({
                        ...skillForm,
                        name:
                          e.target.value,
                      })
                    }
                    required
                  />

                </div>

                <div className="skill-input-group">

                  <label>
                    Category
                  </label>

                  <select
                    value={
                      skillForm.category
                    }
                    onChange={(e) =>
                      setSkillForm({
                        ...skillForm,
                        category:
                          e.target.value,
                      })
                    }
                  >

                    <option value="Programming">
                      Programming
                    </option>

                    <option value="Database">
                      Database
                    </option>

                    <option value="Frontend">
                      Frontend
                    </option>

                    <option value="Backend">
                      Backend
                    </option>

                    <option value="Cloud">
                      Cloud
                    </option>

                    <option value="DevOps">
                      DevOps
                    </option>

                    <option value="Analytics">
                      Analytics
                    </option>

                    <option value="AI">
                      AI / ML
                    </option>

                    <option value="Soft Skill">
                      Soft Skill
                    </option>

                    <option value="Tools">
                      Tools
                    </option>

                  </select>

                </div>

              </div>

              <div className="skill-input-group">

                <div className="skill-range-header">

                  <label>
                    Skill Level
                  </label>

                  <strong>
                    {skillForm.level}%
                  </strong>

                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={
                    skillForm.level
                  }
                  onChange={(e) =>
                    setSkillForm({
                      ...skillForm,
                      level:
                        Number(
                          e.target.value
                        ),
                    })
                  }
                />

                <div className="range-labels">

                  <span>
                    Beginner
                  </span>

                  <span>
                    Intermediate
                  </span>

                  <span>
                    Advanced
                  </span>

                </div>

              </div>

              <div className="skill-preview">

                <div className="preview-avatar">

                  {skillForm.name
                    ? skillForm.name
                        .charAt(0)
                        .toUpperCase()
                    : "S"}

                </div>

                <div>

                  <strong>
                    {skillForm.name ||
                      "Skill Preview"}
                  </strong>

                  <span>
                    {skillForm.category}
                    {" · "}
                    {getSkillLevelText(
                      Number(
                        skillForm.level
                      )
                    )}
                  </span>

                </div>

                <b>
                  {skillForm.level}%
                </b>

              </div>

              <div className="skill-modal-actions">

                <button
                  type="button"
                  className="skill-cancel-btn"
                  onClick={
                    closeModal
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="skill-save-btn"
                >
                  {editingSkill
                    ? "Save Changes"
                    : "Add Skill"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* =================================================
          CSS
      ================================================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .student-skills-page {
          width: 100%;
          padding-bottom: 40px;
          animation: skillsFade .25s ease;
        }

        @keyframes skillsFade {
          from {
            opacity: 0;
            transform: translateY(7px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* HEADER */

        .skills-page-title {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .skills-kicker,
        .section-kicker {
          display: block;
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .skills-page-title h1 {
          margin: 5px 0 0;
          color: #0f172a;
          font-size: 30px;
          letter-spacing: -.8px;
        }

        .skills-page-title p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .skills-student-label {
          display: inline-block;
          margin-top: 8px;
          color: #94a3b8;
          font-size: 8px;
        }

        .skills-student-label strong {
          color: #2563eb;
        }

        .skills-primary-btn {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 11px 16px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 7px 18px rgba(37,99,235,.18);
        }

        .skills-primary-btn:hover {
          background: #1d4ed8;
        }

        /* OVERVIEW */

        .skills-overview-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .skills-overview-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .overview-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .skills-overview-card.blue .overview-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .skills-overview-card.purple .overview-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .skills-overview-card.green .overview-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .skills-overview-card.orange .overview-icon {
          background: #fef3c7;
          color: #a16207;
        }

        .skills-overview-card span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: .8px;
        }

        .skills-overview-card strong {
          display: block;
          margin-top: 4px;
          color: #172033;
          font-size: 18px;
        }

        .skills-overview-card p {
          margin: 2px 0 0;
          color: #94a3b8;
          font-size: 8px;
        }

        /* MAIN GRID */

        .skills-main-grid {
          display: grid;
          grid-template-columns: 1.4fr .7fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        .skills-side-column {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .skills-card,
        .skill-gap-card,
        .readiness-summary {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          box-shadow: 0 7px 25px rgba(15,23,42,.03);
        }

        .skills-card {
          padding: 22px;
        }

        .skills-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 22px;
        }

        .skills-card-header h2,
        .side-card-header h2,
        .gap-card-header h2 {
          margin: 5px 0 0;
          color: #172033;
          font-size: 17px;
        }

        .skills-card-header p {
          margin: 4px 0 0;
          color: #94a3b8;
          font-size: 9px;
        }

        .overall-score-box {
          min-width: 72px;
          padding: 10px;
          text-align: center;
          border-radius: 11px;
          background: #eff6ff;
          border: 1px solid #dbeafe;
        }

        .overall-score-box strong {
          display: block;
          color: #2563eb;
          font-size: 20px;
        }

        .overall-score-box span {
          color: #64748b;
          font-size: 7px;
        }

        /* SKILLS LIST */

        .full-skills-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .full-skill-card {
          padding: 14px;
          border: 1px solid #e8edf4;
          background: #fbfcfe;
          border-radius: 12px;
          transition: .2s ease;
        }

        .full-skill-card:hover {
          border-color: #cbdcf8;
          transform: translateY(-1px);
        }

        .full-skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .skill-name-area {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .skill-avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .skill-name-area strong {
          display: block;
          color: #172033;
          font-size: 11px;
        }

        .skill-name-area span {
          display: block;
          color: #94a3b8;
          margin-top: 3px;
          font-size: 8px;
        }

        .skill-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .skill-right > strong {
          color: #2563eb;
          font-size: 12px;
        }

        .skill-actions {
          display: flex;
          gap: 5px;
        }

        .skill-actions button {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 5px 7px;
          border-radius: 6px;
          font-size: 7px;
          font-weight: 700;
          cursor: pointer;
        }

        .skill-actions button.danger {
          color: #dc2626;
        }

        .skill-level-row {
          margin-top: 11px;
        }

        .skill-level-labels {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .skill-level-labels span {
          color: #94a3b8;
          font-size: 7px;
        }

        .skill-level-labels span:last-child {
          color: #2563eb;
          font-weight: 700;
        }

        .full-skill-bar {
          height: 7px;
          background: #edf2f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .full-skill-bar div {
          height: 100%;
          background: linear-gradient(
            90deg,
            #2563eb,
            #60a5fa
          );
          border-radius: inherit;
        }

        /* SIDE */

        .side-card-header,
        .gap-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 17px;
        }

        .side-card-symbol {
          color: #f59e0b;
          font-size: 18px;
        }

        .top-skills-list {
          display: flex;
          flex-direction: column;
        }

        .top-skill-row {
          display: grid;
          grid-template-columns: 30px 1fr auto;
          align-items: center;
          gap: 9px;
          padding: 12px 0;
          border-bottom: 1px solid #edf1f5;
        }

        .top-skill-row:last-child {
          border-bottom: 0;
        }

        .rank {
          color: #94a3b8;
          font-size: 8px;
          font-weight: 800;
        }

        .top-skill-info strong {
          display: block;
          font-size: 10px;
        }

        .top-skill-info span {
          display: block;
          color: #94a3b8;
          margin-top: 3px;
          font-size: 7px;
        }

        .top-skill-row b {
          color: #2563eb;
          font-size: 9px;
        }

        .side-empty {
          padding: 25px 10px;
          text-align: center;
          color: #94a3b8;
          font-size: 9px;
        }

        /* GAPS */

        .skill-gap-card {
          padding: 22px;
          background: linear-gradient(
            145deg,
            #f8fbff,
            #ffffff
          );
        }

        .gap-card-header > div:first-child p {
          margin: 5px 0 0;
          color: #64748b;
          font-size: 8px;
          line-height: 1.5;
        }

        .gap-card-header > div:first-child > span {
          color: #2563eb;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.1px;
        }

        .gap-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #ede9fe;
          color: #7c3aed;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 15px;
          flex-shrink: 0;
        }

        .recommended-skills {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .recommended-skill {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 9px;
          background: white;
          border: 1px solid #e8edf4;
          border-radius: 9px;
        }

        .recommended-left {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }

        .recommended-icon {
          width: 27px;
          height: 27px;
          border-radius: 8px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 800;
        }

        .recommended-left > div:last-child {
          min-width: 0;
        }

        .recommended-left strong {
          display: block;
          font-size: 9px;
        }

        .recommended-left span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          margin-top: 2px;
        }

        .recommended-reason {
          display: block;
          margin-top: 3px;
          color: #94a3b8;
          font-size: 6px;
          line-height: 1.3;
        }

        .recommended-skill button {
          border: 0;
          background: #eff6ff;
          color: #2563eb;
          border-radius: 7px;
          padding: 6px 8px;
          font-size: 7px;
          font-weight: 800;
          cursor: pointer;
          flex-shrink: 0;
        }

        .recommended-skill button:hover {
          background: #dbeafe;
        }

        /* READINESS */

        .readiness-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          padding: 21px 23px;
          background: linear-gradient(
            90deg,
            #eff6ff,
            #ffffff
          );
        }

        .readiness-summary-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .readiness-circle {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #dbeafe;
          border: 5px solid #93c5fd;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1d4ed8;
          font-weight: 800;
          font-size: 14px;
          flex-shrink: 0;
        }

        .readiness-summary h2 {
          margin: 4px 0 4px;
          color: #172033;
          font-size: 15px;
        }

        .readiness-summary p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.5;
        }

        .readiness-summary-right {
          min-width: 220px;
        }

        .readiness-summary-right > div:first-child {
          display: flex;
          justify-content: space-between;
        }

        .readiness-summary-right span {
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
        }

        .readiness-summary-right strong {
          color: #2563eb;
          font-size: 10px;
        }

        .target-progress {
          height: 7px;
          margin-top: 7px;
          background: #e5edf8;
          border-radius: 20px;
          overflow: hidden;
        }

        .target-progress div {
          height: 100%;
          background: linear-gradient(
            90deg,
            #2563eb,
            #60a5fa
          );
          border-radius: inherit;
        }

        .readiness-summary-right small {
          display: block;
          margin-top: 5px;
          text-align: right;
          color: #64748b;
          font-size: 7px;
        }

        /* EMPTY */

        .empty-skills {
          text-align: center;
          padding: 45px 20px;
          border: 1px dashed #dbe3ef;
          border-radius: 12px;
          background: #fafcff;
        }

        .empty-skills > div {
          font-size: 30px;
          color: #2563eb;
        }

        .empty-skills h3 {
          margin: 8px 0 4px;
          font-size: 14px;
        }

        .empty-skills p {
          margin: 0 auto 14px;
          max-width: 400px;
          color: #94a3b8;
          font-size: 9px;
        }

        .empty-skills button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 9px 13px;
          border-radius: 8px;
          font-size: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        /* MODAL */

        .skill-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(15,23,42,.64);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .skill-modal {
          width: min(560px,100%);
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 30px 90px rgba(15,23,42,.3);
          animation: skillModalIn .2s ease;
        }

        @keyframes skillModalIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .skill-modal-header {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 23px;
        }

        .skill-modal-header span {
          color: #2563eb;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .skill-modal-header h2 {
          margin: 5px 0 4px;
          font-size: 21px;
          color: #0f172a;
        }

        .skill-modal-header p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
        }

        .skill-modal-close {
          width: 34px;
          height: 34px;
          border: 0;
          background: #f1f5f9;
          border-radius: 9px;
          color: #475569;
          font-size: 19px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .skill-modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .skill-input-group {
          margin-bottom: 15px;
        }

        .skill-input-group label {
          display: block;
          color: #334155;
          font-size: 9px;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .skill-input-group input,
        .skill-input-group select {
          width: 100%;
          padding: 11px;
          border: 1px solid #dbe3ef;
          border-radius: 9px;
          background: #fbfcfe;
          outline: none;
          font-family: inherit;
          font-size: 10px;
        }

        .skill-input-group input:focus,
        .skill-input-group select:focus {
          border-color: #2563eb;
          background: white;
          box-shadow: 0 0 0 3px rgba(37,99,235,.08);
        }

        .skill-range-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .skill-range-header strong {
          color: #2563eb;
          font-size: 11px;
        }

        .skill-input-group input[type="range"] {
          padding: 0;
          border: 0;
          accent-color: #2563eb;
          box-shadow: none;
          margin-top: 8px;
        }

        .range-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 4px;
        }

        .range-labels span {
          color: #94a3b8;
          font-size: 7px;
        }

        .skill-preview {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 11px;
          border: 1px solid #dbeafe;
          background: #f8fbff;
          margin-top: 5px;
        }

        .preview-avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 800;
        }

        .skill-preview > div:nth-child(2) {
          flex: 1;
        }

        .skill-preview strong {
          display: block;
          font-size: 10px;
        }

        .skill-preview span {
          display: block;
          margin-top: 3px;
          color: #64748b;
          font-size: 8px;
        }

        .skill-preview > b {
          color: #2563eb;
          font-size: 12px;
        }

        .skill-modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #edf1f5;
        }

        .skill-cancel-btn,
        .skill-save-btn {
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .skill-cancel-btn {
          background: white;
          border: 1px solid #dbe3ef;
          color: #475569;
        }

        .skill-save-btn {
          background: #2563eb;
          border: 0;
          color: white;
        }

        .skill-save-btn:hover {
          background: #1d4ed8;
        }

        /* RESPONSIVE */

        @media (max-width: 1100px) {

          .skills-overview-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .skills-main-grid {
            grid-template-columns: 1fr;
          }

          .skills-side-column {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

        }

        @media (max-width: 750px) {

          .skills-page-title {
            flex-direction: column;
          }

          .skills-primary-btn {
            width: 100%;
          }

          .skills-overview-grid {
            grid-template-columns: 1fr;
          }

          .skills-side-column {
            grid-template-columns: 1fr;
          }

          .readiness-summary {
            flex-direction: column;
            align-items: flex-start;
          }

          .readiness-summary-right {
            width: 100%;
          }

        }

        @media (max-width: 600px) {

          .skill-modal-grid {
            grid-template-columns: 1fr;
          }

          .full-skill-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .skill-right {
            width: 100%;
            justify-content: space-between;
          }

          .skill-actions {
            margin-left: auto;
          }

          .skill-modal-actions {
            flex-direction: column;
          }

          .skill-cancel-btn,
          .skill-save-btn {
            width: 100%;
          }

        }

      `}</style>

    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function getSkillLevelText(
  value
) {
  const numericValue =
    Number(value);

  if (numericValue >= 85) {
    return "Advanced";
  }

  if (numericValue >= 70) {
    return "Intermediate";
  }

  return "Beginner";
}

function getReadinessText(
  score
) {
  const numericScore =
    Number(score);

  if (numericScore >= 85) {
    return "excellent";
  }

  if (numericScore >= 75) {
    return "strong";
  }

  if (numericScore >= 60) {
    return "developing";
  }

  return "in progress";
}

export default StudentSkills;