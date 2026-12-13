import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { usePlacement } from "../../context/PlacementContext";

function StudentProfile() {
  const { currentUser } = usePlacement();

  const [modal, setModal] = useState(null);

  /* =====================================================
     PROFILE
  ===================================================== */

  const [profile, setProfile] = useState({
    name: "",
    studentId: "",
    email: "",
    phone: "",
    gender: "",
    location: "",
    degree: "B.Tech",
    branch: "",
    semester: "",
    cgpa: "",
    tenth: "",
    twelfth: "",
    backlogs: "0",
    graduationYear: "2027",
  });

  /* =====================================================
     SKILLS
  ===================================================== */

  const [skills, setSkills] = useState([
    {
      name: "Python",
      level: "Advanced",
      score: 88,
    },
    {
      name: "SQL",
      level: "Advanced",
      score: 84,
    },
    {
      name: "React.js",
      level: "Intermediate",
      score: 76,
    },
    {
      name: "JavaScript",
      level: "Intermediate",
      score: 80,
    },
    {
      name: "C++",
      level: "Intermediate",
      score: 72,
    },
    {
      name: "MySQL",
      level: "Advanced",
      score: 86,
    },
  ]);

  /* =====================================================
     PROJECTS
  ===================================================== */

  const [projects, setProjects] = useState([
    {
      id: 1,
      icon: "CP",
      title:
        "Campus Placement Management System",
      description:
        "Full-stack placement platform for students, teachers and administrators.",
      skills: [
        "React",
        "Node.js",
        "MySQL",
      ],
      purple: false,
    },
    {
      id: 2,
      icon: "AI",
      title: "PrepLine AI",
      description:
        "AI-based mock interview platform for interview preparation.",
      skills: [
        "Next.js",
        "Vapi",
        "Gemini",
      ],
      purple: true,
    },
  ]);

  /* =====================================================
     CERTIFICATIONS
  ===================================================== */

  const [certifications, setCertifications] =
    useState([
      {
        id: 1,
        title:
          "Data Engineering Internship",
        organization:
          "Celebal Technologies",
        year: "2026",
      },
      {
        id: 2,
        title:
          "UI/UX Design Internship",
        organization:
          "ThinkNEXT Technology",
        year: "2026",
      },
      {
        id: 3,
        title:
          "Delta Lake & Medallion Architecture",
        organization:
          "PySpark & SQL",
        year: "2026",
      },
    ]);

  /* =====================================================
     NEW SKILL
  ===================================================== */

  const [newSkill, setNewSkill] =
    useState({
      name: "",
      level: "Intermediate",
      score: 70,
    });

  /* =====================================================
     PROJECT FORM
  ===================================================== */

  const [editingProject, setEditingProject] =
    useState(null);

  const [projectForm, setProjectForm] =
    useState({
      title: "",
      description: "",
      skills: "",
    });

  /* =====================================================
     CERTIFICATION FORM
  ===================================================== */

  const [
    editingCertification,
    setEditingCertification,
  ] = useState(null);

  const [
    certificationForm,
    setCertificationForm,
  ] = useState({
    title: "",
    organization: "",
    year: "",
  });

  /* =====================================================
     READINESS
  ===================================================== */

  const readiness = [
    {
      name: "Technical Skills",
      value: 82,
    },
    {
      name: "Aptitude",
      value: 74,
    },
    {
      name: "Communication",
      value: 70,
    },
    {
      name: "Resume",
      value: 91,
    },
  ];

  /* =====================================================
     LOAD LOGGED-IN USER
  ===================================================== */

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    const semesterNumber = Number(
      currentUser.semester
    );

    let semesterText =
      currentUser.semester || "";

    if (!Number.isNaN(semesterNumber)) {
      const suffix =
        semesterNumber === 1
          ? "st"
          : semesterNumber === 2
          ? "nd"
          : semesterNumber === 3
          ? "rd"
          : "th";

      semesterText = `${semesterNumber}${suffix} Semester`;
    }

    setProfile((previous) => ({
      ...previous,

      name:
        currentUser.name ||
        previous.name,

      studentId:
        currentUser.studentCode ||
        currentUser.studentId ||
        currentUser.id ||
        previous.studentId,

      email:
        currentUser.email ||
        previous.email,

      phone:
        currentUser.phone ||
        previous.phone,

      degree:
        currentUser.degree ||
        "B.Tech",

      branch:
        currentUser.branch ||
        previous.branch,

      semester:
        semesterText ||
        previous.semester,

      cgpa:
        currentUser.cgpa !==
          undefined &&
        currentUser.cgpa !== null
          ? String(currentUser.cgpa)
          : previous.cgpa,
    }));
  }, [currentUser]);

  /* =====================================================
     PROFILE INITIALS
  ===================================================== */

  const profileInitials = useMemo(() => {
    const name =
      profile.name?.trim();

    if (!name) {
      return "ST";
    }

    const parts =
      name.split(/\s+/);

    if (parts.length === 1) {
      return parts[0]
        .substring(0, 2)
        .toUpperCase();
    }

    return (
      parts[0][0] +
      parts[parts.length - 1][0]
    ).toUpperCase();
  }, [profile.name]);

  /* =====================================================
     DISPLAY VALUES
  ===================================================== */

  const displayBranch =
    profile.branch ||
    "Computer Science & Engineering";

  const displayDegree =
    profile.degree ||
    "B.Tech";

  const displaySemester =
    profile.semester ||
    "--";

  const displayCgpa =
    profile.cgpa || "--";

  /* =====================================================
     PROFILE COMPLETION
  ===================================================== */

  const completionItems =
    useMemo(() => {
      return [
        {
          title:
            "Personal Information",
          completed:
            Boolean(profile.name) &&
            Boolean(profile.email),
        },
        {
          title:
            "Academic Information",
          completed:
            Boolean(profile.branch) &&
            Boolean(profile.semester) &&
            Boolean(profile.cgpa),
        },
        {
          title:
            "Technical Skills",
          completed:
            skills.length > 0,
        },
        {
          title: "Resume",
          completed: true,
        },
        {
          title: "Projects",
          completed:
            projects.length > 0,
        },
        {
          title:
            "Certifications",
          completed:
            certifications.length > 0,
        },
      ];
    }, [
      profile.name,
      profile.email,
      profile.branch,
      profile.semester,
      profile.cgpa,
      skills.length,
      projects.length,
      certifications.length,
    ]);

  const completionPercentage =
    Math.round(
      (completionItems.filter(
        (item) => item.completed
      ).length /
        completionItems.length) *
        100
    );

  /* =====================================================
     CLOSE MODAL
  ===================================================== */

  const closeModal = () => {
    setModal(null);

    setEditingProject(null);

    setEditingCertification(null);

    setProjectForm({
      title: "",
      description: "",
      skills: "",
    });

    setCertificationForm({
      title: "",
      organization: "",
      year: "",
    });
  };

  /* =====================================================
     PROFILE
  ===================================================== */

  const saveProfile = (e) => {
    e.preventDefault();

    /*
      This currently updates the profile
      in local React state.

      Backend persistence can be connected later
      using a PUT/PATCH student profile API.
    */

    alert(
      "Profile updated successfully!"
    );

    closeModal();
  };

  /* =====================================================
     SKILLS
  ===================================================== */

  const addSkill = (e) => {
    e.preventDefault();

    if (!newSkill.name.trim()) {
      alert(
        "Please enter a skill name."
      );

      return;
    }

    const alreadyExists =
      skills.some(
        (skill) =>
          skill.name
            .toLowerCase() ===
          newSkill.name
            .trim()
            .toLowerCase()
      );

    if (alreadyExists) {
      alert(
        "This skill already exists."
      );

      return;
    }

    setSkills((previous) => [
      ...previous,
      {
        name:
          newSkill.name.trim(),
        level:
          newSkill.level,
        score:
          Number(
            newSkill.score
          ),
      },
    ]);

    setNewSkill({
      name: "",
      level:
        "Intermediate",
      score: 70,
    });

    alert(
      "Skill added successfully!"
    );
  };

  /* =====================================================
     PROJECTS
  ===================================================== */

  const openAddProject = () => {
    setEditingProject(null);

    setProjectForm({
      title: "",
      description: "",
      skills: "",
    });

    setModal("project");
  };

  const openEditProject = (
    project
  ) => {
    setEditingProject(
      project
    );

    setProjectForm({
      title: project.title,
      description:
        project.description,
      skills:
        project.skills.join(
          ", "
        ),
    });

    setModal("project");
  };

  const saveProject = (e) => {
    e.preventDefault();

    if (!projectForm.title.trim()) {
      alert(
        "Please enter project name."
      );

      return;
    }

    const technologyList =
      projectForm.skills
        .split(",")
        .map(
          (item) =>
            item.trim()
        )
        .filter(Boolean);

    if (editingProject) {
      setProjects(
        (previous) =>
          previous.map(
            (project) =>
              project.id ===
              editingProject.id
                ? {
                    ...project,
                    title:
                      projectForm.title.trim(),
                    description:
                      projectForm.description.trim() ||
                      "Project description not added yet.",
                    skills:
                      technologyList,
                  }
                : project
          )
      );

      alert(
        "Project updated successfully!"
      );
    } else {
      setProjects(
        (previous) => [
          ...previous,
          {
            id: Date.now(),
            icon: "P",
            title:
              projectForm.title.trim(),
            description:
              projectForm.description.trim() ||
              "Project description not added yet.",
            skills:
              technologyList,
            purple: false,
          },
        ]
      );

      alert(
        "Project added successfully!"
      );
    }

    closeModal();
  };

  const deleteProject = (
    id
  ) => {
    const project =
      projects.find(
        (item) =>
          item.id === id
      );

    if (!project) {
      return;
    }

    const confirmed =
      window.confirm(
        `Are you sure you want to delete "${project.title}"?`
      );

    if (!confirmed) {
      return;
    }

    setProjects(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !== id
        )
    );

    alert(
      "Project deleted successfully!"
    );
  };

  /* =====================================================
     CERTIFICATIONS
  ===================================================== */

  const openAddCertification =
    () => {
      setEditingCertification(
        null
      );

      setCertificationForm({
        title: "",
        organization: "",
        year: "",
      });

      setModal(
        "certification"
      );
    };

  const openEditCertification =
    (certificate) => {
      setEditingCertification(
        certificate
      );

      setCertificationForm({
        title:
          certificate.title,
        organization:
          certificate.organization,
        year:
          certificate.year,
      });

      setModal(
        "certification"
      );
    };

  const saveCertification =
    (e) => {
      e.preventDefault();

      if (
        !certificationForm.title.trim()
      ) {
        alert(
          "Please enter certification name."
        );

        return;
      }

      if (
        editingCertification
      ) {
        setCertifications(
          (previous) =>
            previous.map(
              (
                certificate
              ) =>
                certificate.id ===
                editingCertification.id
                  ? {
                      ...certificate,
                      title:
                        certificationForm.title.trim(),
                      organization:
                        certificationForm.organization.trim() ||
                        "Organization",
                      year:
                        certificationForm.year ||
                        "2026",
                    }
                  : certificate
            )
        );

        alert(
          "Certification updated successfully!"
        );
      } else {
        setCertifications(
          (previous) => [
            ...previous,
            {
              id: Date.now(),
              title:
                certificationForm.title.trim(),
              organization:
                certificationForm.organization.trim() ||
                "Organization",
              year:
                certificationForm.year ||
                "2026",
            },
          ]
        );

        alert(
          "Certification added successfully!"
        );
      }

      closeModal();
    };

  const deleteCertification =
    (id) => {
      const certificate =
        certifications.find(
          (item) =>
            item.id === id
        );

      if (!certificate) {
        return;
      }

      const confirmed =
        window.confirm(
          `Are you sure you want to delete "${certificate.title}"?`
        );

      if (!confirmed) {
        return;
      }

      setCertifications(
        (previous) =>
          previous.filter(
            (item) =>
              item.id !== id
          )
      );

      alert(
        "Certification deleted successfully!"
      );
    };

  /* =====================================================
     RESUME
  ===================================================== */

  const downloadResume = () => {
    const studentName =
      profile.name ||
      "Student";

    const resumeText = `
${studentName.toUpperCase()}

${displayDegree} ${displayBranch}

Student ID: ${
      profile.studentId || "--"
    }
Email: ${
      profile.email || "--"
    }
Phone: ${
      profile.phone || "--"
    }

ACADEMIC INFORMATION
Degree: ${
      profile.degree || "--"
    }
Branch: ${
      profile.branch || "--"
    }
Semester: ${
      profile.semester || "--"
    }
CGPA: ${
      profile.cgpa || "--"
    }
10th: ${
      profile.tenth || "--"
    }
12th: ${
      profile.twelfth || "--"
    }
Backlogs: ${
      profile.backlogs || "--"
    }
Graduation Year: ${
      profile.graduationYear ||
      "--"
    }

SKILLS
${skills
  .map(
    (skill) =>
      `${skill.name} - ${skill.level} (${skill.score}%)`
  )
  .join("\n")}

PROJECTS
${projects
  .map(
    (project) =>
      `${project.title}
${project.description}
Technologies: ${project.skills.join(
        ", "
      )}`
  )
  .join("\n\n")}

CERTIFICATIONS
${certifications
  .map(
    (certificate) =>
      `${certificate.title} - ${certificate.organization} (${certificate.year})`
  )
  .join("\n")}
`.trim();

    const blob =
      new Blob(
        [resumeText],
        {
          type: "text/plain",
        }
      );

    const url =
      URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download = `${studentName.replace(
      /\s+/g,
      "_"
    )}_Resume.txt`;

    document.body.appendChild(
      link
    );

    link.click();

    document.body.removeChild(
      link
    );

    URL.revokeObjectURL(
      url
    );
  };

  /* =====================================================
     RETURN
  ===================================================== */

  return (
    <div className="professional-profile">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="profile-page-header">

        <div>

          <span className="profile-kicker">
            STUDENT PROFILE
          </span>

          <h1>
            My Profile
          </h1>

          <p>
            Manage your personal
            information, academics,
            skills and placement
            readiness.
          </p>

        </div>

        <button
          type="button"
          className="profile-edit-main"
          onClick={() =>
            setModal(
              "editProfile"
            )
          }
        >
          ✎ Edit Profile
        </button>

      </div>

      {/* =====================================================
          PROFILE HERO
      ===================================================== */}

      <section className="profile-main-card">

        <div className="profile-identity">

          <div className="profile-avatar-large">

            {profileInitials}

            <span className="avatar-check">
              ✓
            </span>

          </div>

          <div className="profile-identity-content">

            <div className="profile-name-line">

              <h2>
                {profile.name ||
                  "Student"}
              </h2>

              <span className="verified-pill">
                ✓ Verified
              </span>

            </div>

            <p className="profile-course">
              {displayDegree}
              {" · "}
              {displayBranch}
            </p>

            <div className="profile-meta-row">

              <span>
                ID ·{" "}
                {profile.studentId ||
                  "--"}
              </span>

              <span>
                {displaySemester}
              </span>

              <span>
                MM(DU)
              </span>

            </div>

            <div className="profile-contact">

              ✉{" "}
              {profile.email ||
                "Email not available"}

            </div>

          </div>

        </div>

        <div className="profile-readiness-box">

          <div className="readiness-box-header">

            <div>

              <span>
                PLACEMENT READINESS
              </span>

              <strong>
                78%
              </strong>

            </div>

            <div className="ready-pill">
              ● Placement Ready
            </div>

          </div>

          <div className="hero-progress">

            <div
              style={{
                width: "78%",
              }}
            />

          </div>

          <p>
            Your profile is strong.
            Improve aptitude and
            communication to increase
            your score.
          </p>

        </div>

      </section>

      {/* =====================================================
          PERSONAL + ACADEMIC
      ===================================================== */}

      <div className="profile-two-grid">

        <ProfileCard
          icon="👤"
          title="Personal Information"
          subtitle="Your basic information"
          action="Edit"
          onAction={() =>
            setModal(
              "editProfile"
            )
          }
        >

          <div className="info-grid">

            <InfoItem
              label="Full Name"
              value={
                profile.name ||
                "--"
              }
            />

            <InfoItem
              label="Student ID"
              value={
                profile.studentId ||
                "--"
              }
            />

            <InfoItem
              label="Email Address"
              value={
                profile.email ||
                "--"
              }
            />

            <InfoItem
              label="Phone Number"
              value={
                profile.phone ||
                "--"
              }
            />

            <InfoItem
              label="Gender"
              value={
                profile.gender ||
                "--"
              }
            />

            <InfoItem
              label="Location"
              value={
                profile.location ||
                "--"
              }
            />

          </div>

        </ProfileCard>

        <ProfileCard
          icon="🎓"
          title="Academic Information"
          subtitle="Your academic performance"
          action="Edit"
          onAction={() =>
            setModal(
              "editProfile"
            )
          }
        >

          <div className="info-grid">

            <InfoItem
              label="Degree"
              value={
                displayDegree
              }
            />

            <InfoItem
              label="Branch"
              value={
                displayBranch
              }
            />

            <InfoItem
              label="Semester"
              value={
                displaySemester
              }
            />

            <InfoItem
              label="CGPA"
              value={`${displayCgpa} / 10`}
              highlight
            />

            <InfoItem
              label="10th Percentage"
              value={
                profile.tenth ||
                "--"
              }
            />

            <InfoItem
              label="12th Percentage"
              value={
                profile.twelfth ||
                "--"
              }
            />

            <InfoItem
              label="Backlogs"
              value={
                profile.backlogs ||
                "0"
              }
              highlight
            />

            <InfoItem
              label="Graduation Year"
              value={
                profile.graduationYear ||
                "2027"
              }
            />

          </div>

        </ProfileCard>

      </div>

      {/* =====================================================
          SKILLS + READINESS
      ===================================================== */}

      <div className="profile-two-grid">

        <ProfileCard
          icon="◇"
          title="Technical Skills"
          subtitle="Your current skill set"
          action="Manage"
          onAction={() =>
            setModal("skills")
          }
        >

          <div className="skills-list">

            {skills.map(
              (skill, index) => (

                <div
                  className="skill-card-item"
                  key={`${skill.name}-${index}`}
                >

                  <div className="skill-item-header">

                    <div>

                      <strong>
                        {skill.name}
                      </strong>

                      <span>
                        {skill.level}
                      </span>

                    </div>

                    <b>
                      {skill.score}%
                    </b>

                  </div>

                  <div className="skill-progress-bg">

                    <div
                      style={{
                        width: `${skill.score}%`,
                      }}
                    />

                  </div>

                </div>

              )
            )}

          </div>

        </ProfileCard>

        <ProfileCard
          icon="🎯"
          title="Placement Readiness"
          subtitle="Your preparation level"
        >

          <div className="readiness-list">

            {readiness.map(
              (item) => (

                <div
                  className="readiness-item"
                  key={item.name}
                >

                  <div className="readiness-item-header">

                    <span>
                      {item.name}
                    </span>

                    <strong>
                      {item.value}%
                    </strong>

                  </div>

                  <div className="readiness-track">

                    <div
                      style={{
                        width: `${item.value}%`,
                      }}
                    />

                  </div>

                </div>

              )
            )}

          </div>

          <div className="overall-score">

            <div>

              <span>
                Overall Score
              </span>

              <small>
                Needs Improvement
              </small>

            </div>

            <strong>
              78%
            </strong>

          </div>

        </ProfileCard>

      </div>

      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <ProfileCard
        icon="💻"
        title="Projects"
        subtitle="Academic and personal projects"
        action="+ Add Project"
        onAction={openAddProject}
        full
      >

        <div className="projects-grid">

          {projects.map(
            (project) => (

              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() =>
                  openEditProject(
                    project
                  )
                }
                onDelete={() =>
                  deleteProject(
                    project.id
                  )
                }
              />

            )
          )}

        </div>

      </ProfileCard>

      {/* =====================================================
          CERTIFICATIONS + RESUME
      ===================================================== */}

      <div className="profile-two-grid">

        <ProfileCard
          icon="🏆"
          title="Certifications & Achievements"
          subtitle="Your professional achievements"
          action="+ Add"
          onAction={
            openAddCertification
          }
        >

          <div className="achievement-list">

            {certifications.length ===
            0 ? (

              <div className="empty-small">
                No certifications
                added yet.
              </div>

            ) : (

              certifications.map(
                (certificate) => (

                  <Achievement
                    key={
                      certificate.id
                    }
                    certificate={
                      certificate
                    }
                    onEdit={() =>
                      openEditCertification(
                        certificate
                      )
                    }
                    onDelete={() =>
                      deleteCertification(
                        certificate.id
                      )
                    }
                  />

                )
              )

            )}

          </div>

        </ProfileCard>

        <ProfileCard
          icon="📄"
          title="Resume"
          subtitle="Your latest uploaded resume"
          action="View"
          onAction={() =>
            setModal("resume")
          }
        >

          <div className="resume-box">

            <div className="resume-file-icon">
              PDF
            </div>

            <div className="resume-file-info">

              <strong>
                {(
                  profile.name ||
                  "Student"
                ).replace(
                  /\s+/g,
                  "_"
                )}
                _Resume.pdf
              </strong>

              <span>
                1.2 MB · Updated 20
                Aug 2026
              </span>

              <small>
                ✓ Resume Verified
              </small>

            </div>

            <button
              type="button"
              className="resume-download"
              onClick={
                downloadResume
              }
            >
              ↓
            </button>

          </div>

        </ProfileCard>

      </div>

      {/* =====================================================
          PROFILE COMPLETION
      ===================================================== */}

      <div className="profile-completion-card">

        <div className="completion-info">

          <div className="completion-circle">
            {completionPercentage}%
          </div>

          <div>

            <span>
              PROFILE COMPLETION
            </span>

            <h3>
              Your profile is almost complete
            </h3>

            <p>
              Add certifications and
              project details to make
              your profile stronger.
            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={() =>
            setModal(
              "completeProfile"
            )
          }
        >
          Complete Profile →
        </button>

      </div>

      {/* =====================================================
          EDIT PROFILE MODAL
      ===================================================== */}

      {modal === "editProfile" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="PROFILE SETTINGS"
              title="Edit Profile"
              subtitle="Update your personal and academic information."
              onClose={closeModal}
            />

            <form
              onSubmit={saveProfile}
            >

              <div className="modal-section-title">
                Personal Information
              </div>

              <div className="modal-grid">

                <ModalInput
                  label="Full Name"
                  value={
                    profile.name
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      name: value,
                    })
                  }
                />

                <ModalInput
                  label="Student ID"
                  value={
                    profile.studentId
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      studentId:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Email Address"
                  type="email"
                  value={
                    profile.email
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      email:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Phone Number"
                  value={
                    profile.phone
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      phone:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Gender"
                  value={
                    profile.gender
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      gender:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Location"
                  value={
                    profile.location
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      location:
                        value,
                    })
                  }
                />

              </div>

              <div className="modal-section-title">
                Academic Information
              </div>

              <div className="modal-grid">

                <ModalInput
                  label="Degree"
                  value={
                    profile.degree
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      degree:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Branch"
                  value={
                    profile.branch
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      branch:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="Semester"
                  value={
                    profile.semester
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      semester:
                        value,
                    })
                  }
                />

                <ModalInput
                  label="CGPA"
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  value={
                    profile.cgpa
                  }
                  onChange={(value) =>
                    setProfile({
                      ...profile,
                      cgpa:
                        value,
                    })
                  }
                />

              </div>

              <ModalActions
                onCancel={
                  closeModal
                }
                submitText="Save Changes"
              />

            </form>

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          SKILL MODAL
      ===================================================== */}

      {modal === "skills" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="SKILLS"
              title="Manage Skills"
              subtitle="Add technical skills to your profile."
              onClose={closeModal}
            />

            <form
              onSubmit={addSkill}
            >

              <div className="modal-grid">

                <ModalInput
                  label="Skill Name"
                  value={
                    newSkill.name
                  }
                  placeholder="e.g. Python"
                  onChange={(value) =>
                    setNewSkill({
                      ...newSkill,
                      name:
                        value,
                    })
                  }
                />

                <div className="modal-input">

                  <label>
                    Skill Level
                  </label>

                  <select
                    value={
                      newSkill.level
                    }
                    onChange={(e) =>
                      setNewSkill({
                        ...newSkill,
                        level:
                          e.target.value,
                      })
                    }
                  >

                    <option>
                      Beginner
                    </option>

                    <option>
                      Intermediate
                    </option>

                    <option>
                      Advanced
                    </option>

                  </select>

                </div>

                <ModalInput
                  label="Skill Score"
                  type="number"
                  min="0"
                  max="100"
                  value={
                    newSkill.score
                  }
                  onChange={(value) =>
                    setNewSkill({
                      ...newSkill,
                      score:
                        value,
                    })
                  }
                />

              </div>

              <div className="current-skills">

                <p>
                  Current Skills
                </p>

                {skills.map(
                  (skill) => (

                    <div
                      className="current-skill-row"
                      key={
                        skill.name
                      }
                    >

                      <span>
                        {skill.name}
                      </span>

                      <strong>
                        {skill.score}%
                      </strong>

                    </div>

                  )
                )}

              </div>

              <ModalActions
                onCancel={
                  closeModal
                }
                submitText="Add Skill"
              />

            </form>

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          PROJECT MODAL
      ===================================================== */}

      {modal === "project" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="PROJECTS"
              title={
                editingProject
                  ? "Edit Project"
                  : "Add Project"
              }
              subtitle={
                editingProject
                  ? "Update your project details."
                  : "Add a new project to your profile."
              }
              onClose={closeModal}
            />

            <form
              onSubmit={saveProject}
            >

              <ModalInput
                label="Project Name"
                value={
                  projectForm.title
                }
                placeholder="Enter project name"
                onChange={(value) =>
                  setProjectForm({
                    ...projectForm,
                    title:
                      value,
                  })
                }
              />

              <div className="modal-input">

                <label>
                  Description
                </label>

                <textarea
                  rows="4"
                  placeholder="Describe your project..."
                  value={
                    projectForm.description
                  }
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      description:
                        e.target.value,
                    })
                  }
                />

              </div>

              <ModalInput
                label="Technologies"
                value={
                  projectForm.skills
                }
                placeholder="React, Node.js, MySQL"
                onChange={(value) =>
                  setProjectForm({
                    ...projectForm,
                    skills:
                      value,
                  })
                }
              />

              <ModalActions
                onCancel={
                  closeModal
                }
                submitText={
                  editingProject
                    ? "Save Changes"
                    : "Add Project"
                }
              />

            </form>

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          CERTIFICATION MODAL
      ===================================================== */}

      {modal ===
        "certification" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="ACHIEVEMENTS"
              title={
                editingCertification
                  ? "Edit Certification"
                  : "Add Certification"
              }
              subtitle={
                editingCertification
                  ? "Update certification details."
                  : "Add your certification or achievement."
              }
              onClose={closeModal}
            />

            <form
              onSubmit={
                saveCertification
              }
            >

              <ModalInput
                label="Certification Name"
                value={
                  certificationForm.title
                }
                placeholder="e.g. AWS Cloud Practitioner"
                onChange={(value) =>
                  setCertificationForm({
                    ...certificationForm,
                    title:
                      value,
                  })
                }
              />

              <ModalInput
                label="Issuing Organization"
                value={
                  certificationForm.organization
                }
                placeholder="Organization name"
                onChange={(value) =>
                  setCertificationForm({
                    ...certificationForm,
                    organization:
                      value,
                  })
                }
              />

              <ModalInput
                label="Year"
                type="number"
                value={
                  certificationForm.year
                }
                placeholder="2026"
                onChange={(value) =>
                  setCertificationForm({
                    ...certificationForm,
                    year:
                      value,
                  })
                }
              />

              <ModalActions
                onCancel={
                  closeModal
                }
                submitText={
                  editingCertification
                    ? "Save Changes"
                    : "Add Certification"
                }
              />

            </form>

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          RESUME MODAL
      ===================================================== */}

      {modal === "resume" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="RESUME"
              title={`${
                profile.name ||
                "Student"
              }_Resume.pdf`}
              subtitle="Latest uploaded and verified resume."
              onClose={closeModal}
            />

            <div className="resume-preview">

              <div className="resume-preview-page">

                <div className="resume-preview-top">

                  <div className="resume-preview-avatar">
                    {profileInitials}
                  </div>

                  <div>

                    <h2>
                      {profile.name ||
                        "Student"}
                    </h2>

                    <p>
                      {
                        displayDegree
                      }{" "}
                      {
                        displayBranch
                      }
                    </p>

                  </div>

                </div>

                <div className="resume-preview-line" />

                <div className="resume-preview-columns">

                  <div>

                    <strong>
                      CONTACT
                    </strong>

                    <p>
                      {
                        profile.email ||
                        "--"
                      }
                    </p>

                    <p>
                      {
                        profile.phone ||
                        "--"
                      }
                    </p>

                  </div>

                  <div>

                    <strong>
                      EDUCATION
                    </strong>

                    <p>
                      {
                        displayDegree
                      }
                    </p>

                    <p>
                      CGPA{" "}
                      {
                        displayCgpa
                      }
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <ModalActions
              onCancel={
                closeModal
              }
              submitText="↓ Download Resume"
              onSubmit={
                downloadResume
              }
            />

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          COMPLETE PROFILE
      ===================================================== */}

      {modal ===
        "completeProfile" && (

        <ModalOverlay
          onClose={closeModal}
        >

          <div className="modal-card">

            <ModalHeader
              kicker="PROFILE COMPLETION"
              title="Complete Your Profile"
              subtitle="Finish these items to improve your profile."
              onClose={closeModal}
            />

            <div className="completion-checklist">

              {completionItems.map(
                (item) => (
                  <ChecklistItem
                    key={
                      item.title
                    }
                    title={
                      item.title
                    }
                    completed={
                      item.completed
                    }
                  />
                )
              )}

            </div>

            <ModalActions
              onCancel={
                closeModal
              }
              submitText="Finish Later"
            />

          </div>

        </ModalOverlay>

      )}

      {/* =====================================================
          CSS
      ===================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .professional-profile {
          width: 100%;
          animation: profileEnter 0.25s ease;
          padding-bottom: 35px;
        }

        @keyframes profileEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* HEADER */

        .profile-page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 25px;
          gap: 20px;
        }

        .profile-kicker {
          display: block;
          color: #64748b;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
          margin-bottom: 6px;
        }

        .profile-page-header h1 {
          margin: 0;
          font-size: 30px;
          letter-spacing: -0.9px;
          color: #0f172a;
        }

        .profile-page-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .profile-edit-main {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 11px 17px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 11px;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(37, 99, 235, 0.18);
        }

        .profile-edit-main:hover {
          background: #1d4ed8;
        }

        /* HERO */

        .profile-main-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 20px;
          padding: 26px;
          margin-bottom: 20px;
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.04);
        }

        .profile-identity {
          display: flex;
          align-items: center;
          gap: 18px;
          min-width: 0;
        }

        .profile-avatar-large {
          width: 88px;
          height: 88px;
          border-radius: 24px;
          background: linear-gradient(135deg, #dbeafe, #e0e7ff);
          color: #1d4ed8;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          font-weight: 800;
          position: relative;
          flex-shrink: 0;
        }

        .avatar-check {
          position: absolute;
          right: -3px;
          bottom: -3px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #2563eb;
          color: white;
          border: 3px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
        }

        .profile-name-line {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .profile-name-line h2 {
          margin: 0;
          color: #0f172a;
          font-size: 24px;
        }

        .verified-pill {
          padding: 5px 9px;
          border-radius: 20px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 8px;
          font-weight: 800;
        }

        .profile-course {
          margin: 5px 0 11px;
          color: #64748b;
          font-size: 12px;
        }

        .profile-meta-row {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
        }

        .profile-meta-row span {
          background: #f8fafc;
          border: 1px solid #e8edf4;
          color: #475569;
          padding: 5px 9px;
          border-radius: 7px;
          font-size: 9px;
          font-weight: 600;
        }

        .profile-contact {
          margin-top: 10px;
          color: #64748b;
          font-size: 10px;
        }

        .profile-readiness-box {
          width: 310px;
          padding: 18px;
          border-radius: 16px;
          background: #f8fbff;
          border: 1px solid #dbeafe;
          flex-shrink: 0;
        }

        .readiness-box-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }

        .readiness-box-header > div:first-child span {
          display: block;
          color: #64748b;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .readiness-box-header > div:first-child strong {
          display: block;
          color: #2563eb;
          font-size: 26px;
          margin-top: 3px;
        }

        .ready-pill {
          background: #dcfce7;
          color: #15803d;
          padding: 6px 8px;
          border-radius: 20px;
          font-size: 8px;
          font-weight: 800;
          white-space: nowrap;
        }

        .hero-progress {
          height: 8px;
          margin-top: 15px;
          background: #e5edf8;
          border-radius: 20px;
          overflow: hidden;
        }

        .hero-progress div {
          height: 100%;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          border-radius: inherit;
        }

        .profile-readiness-box p {
          margin: 10px 0 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.55;
        }

        /* GRID */

        .profile-two-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }

        /* CARD */

        .profile-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 7px 25px rgba(15, 23, 42, 0.03);
        }

        .profile-card.full {
          margin-bottom: 20px;
        }

        .profile-card-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 20px;
        }

        .profile-card-heading-left {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .profile-card-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
        }

        .profile-card-heading h3 {
          margin: 0;
          font-size: 14px;
          color: #172033;
        }

        .profile-card-heading p {
          margin: 3px 0 0;
          color: #94a3b8;
          font-size: 9px;
        }

        .profile-card-action {
          border: 0;
          background: transparent;
          color: #2563eb;
          padding: 5px;
          font-size: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        .profile-card-action:hover {
          color: #1d4ed8;
        }

        /* INFO */

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px 24px;
        }

        .info-item span {
          display: block;
          color: #94a3b8;
          font-size: 9px;
          margin-bottom: 5px;
        }

        .info-item strong {
          display: block;
          color: #172033;
          font-size: 11px;
          font-weight: 700;
        }

        .info-item strong.highlight {
          color: #2563eb;
        }

        /* SKILLS */

        .skills-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 13px;
        }

        .skill-card-item {
          padding: 11px;
          background: #fafcff;
          border: 1px solid #edf1f6;
          border-radius: 11px;
        }

        .skill-item-header {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }

        .skill-item-header strong {
          display: block;
          font-size: 10px;
        }

        .skill-item-header span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-top: 2px;
        }

        .skill-item-header b {
          color: #2563eb;
          font-size: 9px;
        }

        .skill-progress-bg {
          height: 6px;
          background: #eaf0f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .skill-progress-bg div {
          height: 100%;
          background: linear-gradient(90deg, #2563eb, #60a5fa);
          border-radius: inherit;
        }

        /* READINESS */

        .readiness-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .readiness-item-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .readiness-item-header span {
          color: #475569;
          font-size: 10px;
        }

        .readiness-item-header strong {
          color: #2563eb;
          font-size: 9px;
        }

        .readiness-track {
          height: 7px;
          background: #edf2f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .readiness-track div {
          height: 100%;
          background: #2563eb;
          border-radius: inherit;
        }

        .overall-score {
          border-top: 1px solid #edf1f5;
          margin-top: 18px;
          padding-top: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .overall-score span {
          display: block;
          font-weight: 700;
          font-size: 10px;
        }

        .overall-score small {
          color: #94a3b8;
          display: block;
          margin-top: 3px;
          font-size: 8px;
        }

        .overall-score strong {
          color: #2563eb;
          font-size: 20px;
        }

        /* PROJECTS */

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .project-card {
          padding: 16px;
          border: 1px solid #e8edf4;
          background: #fbfcfe;
          border-radius: 14px;
          position: relative;
        }

        .project-card-icon-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }

        .project-card-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 9px;
          font-weight: 800;
          margin-bottom: 13px;
        }

        .project-card-icon.purple {
          background: #ede9fe;
          color: #7c3aed;
        }

        .project-card-title {
          margin: 0;
          font-size: 13px;
          line-height: 1.35;
          color: #172033;
          padding-right: 85px;
        }

        .project-card-description {
          margin: 7px 0 12px;
          color: #64748b;
          font-size: 10px;
          line-height: 1.55;
        }

        .project-tech {
          display: flex;
          gap: 5px;
          flex-wrap: wrap;
        }

        .project-tech span {
          background: #f1f5f9;
          color: #475569;
          padding: 5px 7px;
          border-radius: 6px;
          font-size: 7px;
          font-weight: 700;
        }

        .project-card .item-actions {
          display: flex;
          gap: 5px;
          align-items: center;
        }

        .item-action-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 5px 7px;
          border-radius: 6px;
          font-size: 7px;
          font-weight: 700;
          cursor: pointer;
        }

        .item-action-btn.delete {
          color: #dc2626;
        }

        .item-action-btn:hover {
          background: #f8fafc;
        }

        /* ACHIEVEMENTS */

        .achievement-list {
          display: flex;
          flex-direction: column;
        }

        .achievement-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 15px 0;
          border-bottom: 1px solid #edf1f5;
          min-height: 75px;
        }

        .achievement-row:first-child {
          padding-top: 4px;
        }

        .achievement-row:last-child {
          border-bottom: 0;
          padding-bottom: 4px;
        }

        .achievement-check {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #dcfce7;
          color: #16a34a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          flex-shrink: 0;
        }

        .achievement-content {
          flex: 1;
          min-width: 0;
        }

        .achievement-content strong {
          display: block;
          font-size: 12px;
          line-height: 1.35;
          color: #172033;
        }

        .achievement-content span {
          display: block;
          color: #64748b;
          margin-top: 5px;
          font-size: 9px;
          line-height: 1.4;
        }

        .achievement-row .item-actions {
          display: flex;
          gap: 5px;
          align-items: center;
          flex-shrink: 0;
        }

        .achievement-row .item-action-btn {
          min-width: 40px;
          padding: 6px 7px;
          font-size: 7px;
        }

        /* RESUME */

        .resume-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #fafcff;
          border: 1px solid #edf1f6;
          border-radius: 13px;
        }

        .resume-file-icon {
          width: 45px;
          height: 50px;
          background: #fee2e2;
          color: #dc2626;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 9px;
          flex-shrink: 0;
        }

        .resume-file-info {
          flex: 1;
          min-width: 0;
        }

        .resume-file-info strong {
          display: block;
          font-size: 10px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .resume-file-info span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
          margin-top: 4px;
        }

        .resume-file-info small {
          display: block;
          color: #16a34a;
          font-size: 8px;
          font-weight: 700;
          margin-top: 7px;
        }

        .resume-download {
          width: 32px;
          height: 32px;
          border: 0;
          background: #eff6ff;
          color: #2563eb;
          border-radius: 9px;
          cursor: pointer;
          font-size: 16px;
          flex-shrink: 0;
        }

        /* COMPLETION */

        .profile-completion-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 19px 22px;
          background: linear-gradient(
            90deg,
            #eff6ff,
            #ffffff
          );
          border: 1px solid #dbeafe;
          border-radius: 16px;
        }

        .completion-info {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .completion-circle {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #dbeafe;
          border: 5px solid #93c5fd;
          color: #1d4ed8;
          font-size: 13px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .completion-info > div:last-child > span {
          color: #64748b;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .completion-info h3 {
          margin: 3px 0 4px;
          font-size: 13px;
        }

        .completion-info p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
        }

        .profile-completion-card > button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        /* EMPTY */

        .empty-small {
          padding: 25px;
          color: #94a3b8;
          font-size: 10px;
          text-align: center;
        }

        /* MODAL */

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(15, 23, 42, 0.62);
          backdrop-filter: blur(5px);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .modal-card {
          width: min(650px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 26px;
          box-shadow: 0 30px 90px rgba(15, 23, 42, 0.25);
          animation: modalIn 0.2s ease;
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 24px;
        }

        .modal-kicker {
          color: #2563eb;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .modal-header h2 {
          margin: 5px 0 4px;
          font-size: 21px;
          color: #0f172a;
        }

        .modal-header p {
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

        .modal-section-title {
          margin: 20px 0 14px;
          padding-bottom: 8px;
          border-bottom: 1px solid #edf1f5;
          color: #172033;
          font-size: 11px;
          font-weight: 800;
        }

        .modal-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .modal-input {
          margin-bottom: 14px;
        }

        .modal-input label {
          display: block;
          margin-bottom: 6px;
          color: #334155;
          font-size: 9px;
          font-weight: 700;
        }

        .modal-input input,
        .modal-input textarea,
        .modal-input select {
          width: 100%;
          padding: 11px 12px;
          border: 1px solid #dbe3ef;
          border-radius: 9px;
          background: #fbfcfe;
          outline: none;
          font-size: 10px;
          font-family: inherit;
          color: #172033;
        }

        .modal-input textarea {
          resize: vertical;
        }

        .modal-input input:focus,
        .modal-input textarea:focus,
        .modal-input select:focus {
          border-color: #2563eb;
          background: white;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.08);
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
          padding-top: 18px;
          margin-top: 16px;
          border-top: 1px solid #edf1f5;
        }

        .modal-cancel {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .modal-save {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 10px 15px;
          border-radius: 9px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .modal-save:hover {
          background: #1d4ed8;
        }

        /* CURRENT SKILLS */

        .current-skills {
          margin-top: 18px;
        }

        .current-skills > p {
          margin: 0 0 9px;
          color: #64748b;
          font-size: 9px;
          font-weight: 700;
        }

        .current-skill-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 12px;
          margin-bottom: 6px;
          border: 1px solid #edf1f6;
          border-radius: 8px;
          background: #fafcff;
        }

        .current-skill-row span {
          font-size: 9px;
          font-weight: 700;
        }

        .current-skill-row strong {
          color: #2563eb;
          font-size: 9px;
        }

        /* RESUME PREVIEW */

        .resume-preview {
          padding: 15px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #f8fafc;
        }

        .resume-preview-page {
          background: white;
          min-height: 300px;
          padding: 28px;
          border-radius: 6px;
          box-shadow: 0 5px 20px rgba(15, 23, 42, 0.06);
        }

        .resume-preview-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .resume-preview-avatar {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }

        .resume-preview-top h2 {
          margin: 0;
          font-size: 18px;
        }

        .resume-preview-top p {
          margin: 4px 0 0;
          color: #64748b;
          font-size: 9px;
        }

        .resume-preview-line {
          height: 2px;
          background: #2563eb;
          margin: 20px 0;
        }

        .resume-preview-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .resume-preview-columns strong {
          display: block;
          font-size: 8px;
          color: #2563eb;
          margin-bottom: 7px;
        }

        .resume-preview-columns p {
          margin: 4px 0;
          color: #475569;
          font-size: 9px;
        }

        /* CHECKLIST */

        .completion-checklist {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .checklist-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 13px 14px;
          border: 1px solid #e8edf4;
          border-radius: 10px;
          background: #fafcff;
        }

        .checklist-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .checklist-icon {
          width: 27px;
          height: 27px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #dcfce7;
          color: #15803d;
          font-size: 10px;
          font-weight: 800;
        }

        .checklist-icon.pending {
          background: #fef3c7;
          color: #a16207;
        }

        .checklist-left strong {
          font-size: 10px;
        }

        .checklist-status {
          font-size: 8px;
          color: #64748b;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {

          .profile-main-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .profile-readiness-box {
            width: 100%;
          }

          .profile-two-grid {
            grid-template-columns: 1fr;
          }

        }

        @media (max-width: 700px) {

          .profile-page-header {
            flex-direction: column;
          }

          .profile-avatar-large {
            width: 72px;
            height: 72px;
          }

          .info-grid,
          .skills-list,
          .projects-grid,
          .modal-grid {
            grid-template-columns: 1fr;
          }

          .profile-identity {
            flex-direction: column;
            align-items: flex-start;
          }

          .profile-completion-card {
            flex-direction: column;
            align-items: flex-start;
          }

          .profile-completion-card > button {
            width: 100%;
          }

          .resume-preview-columns {
            grid-template-columns: 1fr;
          }

          .achievement-row {
            padding-right: 0;
            padding-bottom: 55px;
          }

          .achievement-row .item-actions {
            position: absolute;
            bottom: 10px;
            left: 45px;
            right: auto;
          }

          .project-card-title {
            padding-right: 0;
          }

          .project-card-icon-row {
            flex-direction: column;
          }

        }

      `}</style>

    </div>
  );
}

/* =========================================================
   PROFILE CARD
========================================================= */

function ProfileCard({
  icon,
  title,
  subtitle,
  action,
  onAction,
  full = false,
  children,
}) {
  return (
    <section
      className={`profile-card ${
        full ? "full" : ""
      }`}
    >

      <div className="profile-card-heading">

        <div className="profile-card-heading-left">

          <div className="profile-card-icon">
            {icon}
          </div>

          <div>

            <h3>
              {title}
            </h3>

            <p>
              {subtitle}
            </p>

          </div>

        </div>

        {action && (
          <button
            type="button"
            className="profile-card-action"
            onClick={
              onAction
            }
          >
            {action}
          </button>
        )}

      </div>

      {children}

    </section>
  );
}

/* =========================================================
   INFO ITEM
========================================================= */

function InfoItem({
  label,
  value,
  highlight = false,
}) {
  return (
    <div className="info-item">

      <span>
        {label}
      </span>

      <strong
        className={
          highlight
            ? "highlight"
            : ""
        }
      >
        {value}
      </strong>

    </div>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({
  project,
  onEdit,
  onDelete,
}) {
  return (
    <div className="project-card">

      <div className="project-card-icon-row">

        <div
          className={`project-card-icon ${
            project.purple
              ? "purple"
              : ""
          }`}
        >
          {project.icon}
        </div>

        <div className="item-actions">

          <button
            type="button"
            className="item-action-btn"
            onClick={
              onEdit
            }
          >
            Edit
          </button>

          <button
            type="button"
            className="item-action-btn delete"
            onClick={
              onDelete
            }
          >
            Delete
          </button>

        </div>

      </div>

      <h4 className="project-card-title">
        {project.title}
      </h4>

      <p className="project-card-description">
        {project.description}
      </p>

      <div className="project-tech">

        {project.skills.map(
          (skill) => (
            <span
              key={skill}
            >
              {skill}
            </span>
          )
        )}

      </div>

    </div>
  );
}

/* =========================================================
   ACHIEVEMENT
========================================================= */

function Achievement({
  certificate,
  onEdit,
  onDelete,
}) {
  return (
    <div className="achievement-row">

      <div className="achievement-check">
        ✓
      </div>

      <div className="achievement-content">

        <strong>
          {certificate.title}
        </strong>

        <span>
          {certificate.organization}
          {" · "}
          {certificate.year}
        </span>

      </div>

      <div className="item-actions">

        <button
          type="button"
          className="item-action-btn"
          onClick={
            onEdit
          }
        >
          Edit
        </button>

        <button
          type="button"
          className="item-action-btn delete"
          onClick={
            onDelete
          }
        >
          Delete
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   MODAL OVERLAY
========================================================= */

function ModalOverlay({
  children,
  onClose,
}) {
  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   MODAL HEADER
========================================================= */

function ModalHeader({
  kicker,
  title,
  subtitle,
  onClose,
}) {
  return (
    <div className="modal-header">

      <div>

        <span className="modal-kicker">
          {kicker}
        </span>

        <h2>
          {title}
        </h2>

        <p>
          {subtitle}
        </p>

      </div>

      <button
        type="button"
        className="modal-close"
        onClick={
          onClose
        }
      >
        ×
      </button>

    </div>
  );
}

/* =========================================================
   MODAL INPUT
========================================================= */

function ModalInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  min,
  max,
  step,
}) {
  return (
    <div className="modal-input">

      <label>
        {label}
      </label>

      <input
        type={type}
        value={value}
        placeholder={
          placeholder
        }
        min={min}
        max={max}
        step={step}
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
   MODAL ACTIONS
========================================================= */

function ModalActions({
  onCancel,
  submitText,
  onSubmit,
}) {
  return (
    <div className="modal-actions">

      <button
        type="button"
        className="modal-cancel"
        onClick={
          onCancel
        }
      >
        Cancel
      </button>

      <button
        type={
          onSubmit
            ? "button"
            : "submit"
        }
        className="modal-save"
        onClick={
          onSubmit
        }
      >
        {submitText}
      </button>

    </div>
  );
}

/* =========================================================
   CHECKLIST
========================================================= */

function ChecklistItem({
  title,
  completed = false,
}) {
  return (
    <div className="checklist-item">

      <div className="checklist-left">

        <div
          className={`checklist-icon ${
            completed
              ? ""
              : "pending"
          }`}
        >
          {completed
            ? "✓"
            : "!"}
        </div>

        <strong>
          {title}
        </strong>

      </div>

      <span className="checklist-status">
        {completed
          ? "Completed"
          : "Pending"}
      </span>

    </div>
  );
}

export default StudentProfile;