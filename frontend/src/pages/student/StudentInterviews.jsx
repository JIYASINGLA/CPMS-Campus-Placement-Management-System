import { useEffect, useMemo, useState } from "react";
import { usePlacement } from "../../context/PlacementContext";

/* =========================================================
   PRACTICE QUESTION BANK
========================================================= */

const practiceQuestionBank = {
  Deloitte: {
    "Technical Round": [
      {
        question:
          "What is the difference between INNER JOIN and LEFT JOIN in SQL?",
        options: [
          "INNER JOIN returns matching rows only, LEFT JOIN returns all left-table rows",
          "LEFT JOIN returns matching rows only",
          "Both joins always return the same result",
          "INNER JOIN is only used with numbers",
        ],
        answer: 0,
        topic: "SQL",
        difficulty: "Medium",
        explanation:
          "INNER JOIN returns rows with matching values in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table.",
      },

      {
        question:
          "What is normalization in a relational database?",
        options: [
          "Increasing duplicate data",
          "Organizing data to reduce redundancy",
          "Deleting all relationships",
          "Converting SQL to Python",
        ],
        answer: 1,
        topic: "DBMS",
        difficulty: "Medium",
        explanation:
          "Normalization organizes database tables to reduce redundancy and improve consistency.",
      },

      {
        question:
          "Which SQL clause is used to filter grouped results?",
        options: [
          "WHERE",
          "ORDER BY",
          "HAVING",
          "GROUP",
        ],
        answer: 2,
        topic: "SQL",
        difficulty: "Easy",
        explanation:
          "HAVING is used to filter groups after GROUP BY aggregation.",
      },

      {
        question:
          "Which skill is especially important for a Business Analyst?",
        options: [
          "Data interpretation",
          "Only graphic design",
          "Only hardware repair",
          "Only networking",
        ],
        answer: 0,
        topic: "Business Analytics",
        difficulty: "Easy",
        explanation:
          "Business Analysts need to understand requirements, interpret data and communicate insights.",
      },

      {
        question:
          "What is the purpose of a primary key?",
        options: [
          "To allow duplicate records",
          "To uniquely identify a record",
          "To store images",
          "To create passwords",
        ],
        answer: 1,
        topic: "DBMS",
        difficulty: "Easy",
        explanation:
          "A primary key uniquely identifies every record in a table.",
      },
    ],

    "HR Round": [
      {
        question: "Tell me about yourself.",
        options: [
          "Give a concise introduction covering education, skills, projects and goals",
          "Talk only about hobbies",
          "Give no details",
          "Read your entire resume word by word",
        ],
        answer: 0,
        topic: "HR",
        difficulty: "Easy",
        explanation:
          "A strong introduction should cover education, relevant skills, projects/internships and career goals.",
      },

      {
        question: "Why do you want to join Deloitte?",
        options: [
          "Because the company has no work",
          "Because of learning, technology and career opportunities",
          "Because it has no interviews",
          "Because attendance is optional",
        ],
        answer: 1,
        topic: "HR",
        difficulty: "Easy",
        explanation:
          "Connect Deloitte's opportunities and work with your professional goals.",
      },
    ],
  },

  Microsoft: {
    "Technical Round": [
      {
        question: "What is the time complexity of binary search?",
        options: [
          "O(n)",
          "O(log n)",
          "O(n²)",
          "O(1)",
        ],
        answer: 1,
        topic: "DSA",
        difficulty: "Easy",
        explanation:
          "Binary search repeatedly divides the search space in half, giving O(log n) time complexity.",
      },

      {
        question:
          "Which OOP concept allows one interface to have multiple implementations?",
        options: [
          "Encapsulation",
          "Inheritance",
          "Polymorphism",
          "Abstraction",
        ],
        answer: 2,
        topic: "OOP",
        difficulty: "Medium",
        explanation:
          "Polymorphism allows one interface or method to behave differently for different objects.",
      },

      {
        question:
          "Which Python data type stores key-value pairs?",
        options: [
          "List",
          "Tuple",
          "Dictionary",
          "Set",
        ],
        answer: 2,
        topic: "Python",
        difficulty: "Easy",
        explanation:
          "Python dictionaries store information using key-value pairs.",
      },

      {
        question:
          "What does database normalization primarily reduce?",
        options: [
          "Data redundancy",
          "CPU speed",
          "Network bandwidth",
          "Screen resolution",
        ],
        answer: 0,
        topic: "SQL",
        difficulty: "Easy",
        explanation:
          "Normalization mainly reduces data redundancy and update anomalies.",
      },

      {
        question:
          "What is the average-case complexity of hash table lookup?",
        options: [
          "O(1)",
          "O(n)",
          "O(log n)",
          "O(n²)",
        ],
        answer: 0,
        topic: "DSA",
        difficulty: "Medium",
        explanation:
          "Hash table lookup is O(1) on average with a good hash function and reasonable collision handling.",
      },
    ],

    "HR Round": [
      {
        question:
          "Why do you want to work at Microsoft?",
        options: [
          "Because I do not like technology",
          "Because of technology, innovation and learning opportunities",
          "Because there are no technical interviews",
          "Because the role has no responsibilities",
        ],
        answer: 1,
        topic: "HR",
        difficulty: "Easy",
        explanation:
          "A good answer connects your interest in technology and learning with Microsoft's engineering and innovation environment.",
      },
    ],
  },

  Accenture: {
    "Technical Round": [
      {
        question:
          "Which keyword declares a block-scoped variable in JavaScript?",
        options: [
          "var",
          "let",
          "define",
          "static",
        ],
        answer: 1,
        topic: "JavaScript",
        difficulty: "Easy",
        explanation:
          "The let keyword declares a block-scoped variable.",
      },

      {
        question:
          "Which React Hook is commonly used to manage component state?",
        options: [
          "useState",
          "useRoute",
          "useSQL",
          "useHTML",
        ],
        answer: 0,
        topic: "React",
        difficulty: "Easy",
        explanation:
          "useState is used to create and update local component state in React.",
      },

      {
        question: "What is the virtual DOM?",
        options: [
          "A database",
          "A lightweight representation of the UI",
          "A server",
          "A CSS framework",
        ],
        answer: 1,
        topic: "React",
        difficulty: "Medium",
        explanation:
          "The virtual DOM is an in-memory representation of the UI that helps React efficiently update the real DOM.",
      },

      {
        question:
          "Which method converts JSON text into a JavaScript object?",
        options: [
          "JSON.parse()",
          "JSON.convert()",
          "JSON.object()",
          "JSON.load()",
        ],
        answer: 0,
        topic: "JavaScript",
        difficulty: "Easy",
        explanation:
          "JSON.parse() converts a JSON string into a JavaScript object.",
      },
    ],

    "HR Round": [
      {
        question: "Why should we hire you?",
        options: [
          "I have no skills",
          "I can demonstrate relevant skills, projects and willingness to learn",
          "I do not want responsibility",
          "I have no interest in the company",
        ],
        answer: 1,
        topic: "HR",
        difficulty: "Easy",
        explanation:
          "Focus on your relevant technical skills, projects, internship experience and ability to learn.",
      },

      {
        question: "How do you handle pressure?",
        options: [
          "I stop working",
          "I prioritize tasks and manage time systematically",
          "I ignore deadlines",
          "I avoid communication",
        ],
        answer: 1,
        topic: "HR",
        difficulty: "Easy",
        explanation:
          "A professional answer should explain how you prioritize work, manage time and stay organized.",
      },
    ],
  },
};

/* =========================================================
   HELPER FUNCTIONS
========================================================= */

const normalizeInterview = (item) => {
  if (!item) {
    return null;
  }

  return {
    ...item,

    id:
      item.id ??
      item.interviewId ??
      item.interview_id ??
      null,

    studentId:
      item.studentId ??
      item.student_id ??
      null,

    company:
      item.company ??
      item.companyName ??
      "Company",

    role:
      item.role ??
      item.jobRole ??
      "Interview",

    round:
      item.round ??
      item.interviewRound ??
      "Interview Round",

    date:
      item.date ??
      item.interviewDate ??
      "",

    time:
      item.time ??
      item.interviewTime ??
      "",

    mode:
      item.mode ??
      "Online",

    interviewer:
      item.interviewer ??
      "Interview Panel",

    duration:
      item.duration ??
      "60 minutes",

    status:
      item.status ??
      "Scheduled",

    result:
      item.result ??
      item.interviewResult ??
      item.status ??
      "Completed",

    meetingLink:
      item.meetingLink ??
      item.meeting_link ??
      "",

    location:
      item.location ??
      item.interviewLocation ??
      "Online",

    preparation:
      Array.isArray(item.preparation)
        ? item.preparation
        : typeof item.preparation === "string"
        ? item.preparation
            .split(",")
            .map((value) => value.trim())
            .filter(Boolean)
        : ["Resume", "Technical Skills", "Projects"],
  };
};
const defaultPreparationInterview = {
  id: "preparation-default",
  studentId: null,
  company: "Microsoft",
  role: "Software Developer",
  round: "Technical Round",
  date: "",
  time: "",
  mode: "Online",
  interviewer: "Interview Panel",
  duration: "60 minutes",
  status: "Scheduled",
  result: "Scheduled",
  meetingLink: "",
  location: "Online",
  preparation: ["DSA", "OOP", "SQL", "Problem Solving"],
};

const getQuestionSet = (interview) => {
  if (!interview) return [];

  const companyName = Object.keys(practiceQuestionBank).find(
    (company) =>
      company.toLowerCase() ===
      String(interview.company || "").trim().toLowerCase()
  );

  const company = companyName || "Microsoft";

  const roundText = String(interview.round || "").toLowerCase();

  const round = roundText.includes("hr")
    ? "HR Round"
    : "Technical Round";

  return practiceQuestionBank[company]?.[round] || [];
};
/* =========================================================
   MAIN COMPONENT
========================================================= */

function StudentInterviews() {
  /* =====================================================
     REAL DATA FROM PLACEMENT CONTEXT
  ===================================================== */

  const {
    interviews: contextInterviews = [],
    currentUser,
    interviewsLoading = false,
  } = usePlacement();

  const [interviews, setInterviews] = useState([]);

  const [selectedInterview, setSelectedInterview] =
    useState(null);

  const [activeTab, setActiveTab] =
    useState("Upcoming");

  const [showCalendar, setShowCalendar] =
    useState(false);

  /* ================= PRACTICE ================= */

  const [practiceInterview, setPracticeInterview] =
    useState(null);

  const [practiceIndex, setPracticeIndex] =
    useState(0);

  const [selectedAnswer, setSelectedAnswer] =
    useState(null);

  const [practiceScore, setPracticeScore] =
    useState(0);

  const [practiceFinished, setPracticeFinished] =
    useState(false);

  /* ================= MOCK INTERVIEW ================= */

  const [mockInterview, setMockInterview] =
    useState(null);

  const [mockStarted, setMockStarted] =
    useState(false);

  const [mockIndex, setMockIndex] =
    useState(0);

  /* =====================================================
     LOAD CURRENT STUDENT'S INTERVIEWS
  ===================================================== */

  useEffect(() => {
    if (!currentUser?.studentId) {
      setInterviews([]);
      return;
    }

    const studentInterviews = contextInterviews
      .filter(
        (interview) =>
          Number(interview.studentId) ===
          Number(currentUser.studentId)
      )
      .map(normalizeInterview)
      .filter(Boolean);

    setInterviews(studentInterviews);
  }, [contextInterviews, currentUser]);

  /* =====================================================
     UPCOMING INTERVIEWS
  ===================================================== */

  const upcomingInterviews = useMemo(() => {
    return interviews
      .filter(
        (item) =>
          String(item.status).toLowerCase() ===
          "scheduled"
      )
      .sort((a, b) => {
        const dateA = new Date(
          `${a.date || ""} ${a.time || ""}`
        );

        const dateB = new Date(
          `${b.date || ""} ${b.time || ""}`
        );

        return dateA - dateB;
      });
  }, [interviews]);

  /* =====================================================
     COMPLETED INTERVIEWS
  ===================================================== */

  const completedInterviews = useMemo(() => {
    const completedStatuses = [
      "completed",
      "selected",
      "rejected",
      "passed",
      "failed",
    ];

    return interviews.filter((item) =>
      completedStatuses.includes(
        String(item.status).toLowerCase()
      )
    );
  }, [interviews]);

  /* =====================================================
     STATS
  ===================================================== */

  const upcomingCount =
    upcomingInterviews.length;

  const onlineCount =
    interviews.filter(
      (item) =>
        String(item.mode).toLowerCase() ===
        "online"
    ).length;

  const nextInterview =
  upcomingInterviews[0] || null;

const preparationInterview =
  nextInterview || defaultPreparationInterview;

  /* =====================================================
     INTERVIEW CALENDAR DAYS
  ===================================================== */

  const interviewDates = useMemo(() => {
    return new Set(
      interviews
        .map((item) => {
          if (!item.date) {
            return null;
          }

          const parsedDate = new Date(item.date);

          if (
            Number.isNaN(parsedDate.getTime())
          ) {
            return null;
          }

          return parsedDate.getDate().toString();
        })
        .filter(Boolean)
    );
  }, [interviews]);

  /* =====================================================
     PRACTICE QUESTIONS
  ===================================================== */

  const openPracticeQuestions = (
  interview = preparationInterview
) => {
  const selected = normalizeInterview(
    interview || defaultPreparationInterview
  );

  setPracticeInterview(selected);
  setPracticeIndex(0);
  setSelectedAnswer(null);
  setPracticeScore(0);
  setPracticeFinished(false);
  setSelectedInterview(null);
  setMockInterview(null);
};

  const closePracticeQuestions = () => {
    setPracticeInterview(null);
    setPracticeIndex(0);
    setSelectedAnswer(null);
    setPracticeScore(0);
    setPracticeFinished(false);
  };

  const currentPracticeQuestions = practiceInterview
  ? getQuestionSet(practiceInterview)
  : [];

  const currentQuestion =
    currentPracticeQuestions[
      practiceIndex
    ];

  const handlePracticeAnswer = (
    answerIndex
  ) => {
    if (
      selectedAnswer !== null ||
      !currentQuestion
    ) {
      return;
    }

    setSelectedAnswer(answerIndex);

    if (
      answerIndex ===
      currentQuestion.answer
    ) {
      setPracticeScore(
        (previous) => previous + 1
      );
    }
  };

  const handleNextPracticeQuestion =
    () => {
      if (
        practiceIndex <
        currentPracticeQuestions.length - 1
      ) {
        setPracticeIndex(
          (previous) =>
            previous + 1
        );

        setSelectedAnswer(null);
      } else {
        setPracticeFinished(true);
      }
    };

  const restartPractice = () => {
    setPracticeIndex(0);
    setSelectedAnswer(null);
    setPracticeScore(0);
    setPracticeFinished(false);
  };

  /* =====================================================
     MOCK INTERVIEW
  ===================================================== */

  const openMockInterview = (
  interview = preparationInterview
) => {
  const selected = normalizeInterview(
    interview || defaultPreparationInterview
  );

  setMockInterview(selected);
  setMockStarted(false);
  setMockIndex(0);
  setPracticeInterview(null);
};

  const closeMockInterview = () => {
    setMockInterview(null);
    setMockStarted(false);
    setMockIndex(0);
  };

  const startMockInterview = () => {
    setMockStarted(true);
    setMockIndex(0);
  };

  const mockQuestionSet = mockInterview
  ? getQuestionSet(mockInterview)
  : [];

  const currentMockQuestion =
    mockQuestionSet[mockIndex];

  const nextMockQuestion = () => {
    if (
      mockIndex <
      mockQuestionSet.length - 1
    ) {
      setMockIndex(
        (previous) =>
          previous + 1
      );
    } else {
      alert(
        "Mock interview completed successfully!"
      );

      closeMockInterview();
    }
  };

  /* =====================================================
     JOIN INTERVIEW
  ===================================================== */

  const handleJoinInterview = (
    interview
  ) => {
    if (!interview?.meetingLink) {
      alert(
        "Meeting link is not available for this interview."
      );
      return;
    }

    window.open(
      interview.meetingLink,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =====================================================
     RESCHEDULE
  ===================================================== */

  const handleReschedule = (
    interview
  ) => {
    if (!interview) {
      return;
    }

    alert(
      `Reschedule request started for ${interview.company}.`
    );
  };

  /* =====================================================
     MARK COMPLETED
  ===================================================== */

  const handleMarkCompleted = (
    id
  ) => {
    if (!id) {
      return;
    }

    setInterviews((previous) =>
      previous.map((item) =>
        Number(item.id) === Number(id)
          ? {
              ...item,
              status: "Completed",
              result:
                item.result || "Completed",
            }
          : item
      )
    );

    setSelectedInterview(null);

    alert(
      "Interview marked as completed."
    );
  };

  /* =====================================================
     JSX
  ===================================================== */

  return (
    <div className="interviews-page">

      {/* ================= HEADER ================= */}

      <header className="interviews-header">

        <div>
          <span className="interview-kicker">
            INTERVIEW CENTER
          </span>

          <h1>
            My Interviews
          </h1>

          <p>
            Manage your upcoming interviews,
            meeting details and preparation.
          </p>
        </div>

        <button
          type="button"
          className="calendar-main-btn"
          onClick={() =>
            setShowCalendar(
              (previous) =>
                !previous
            )
          }
        >
          ◷ Interview Calendar
        </button>

      </header>

      {/* ================= STATS ================= */}

      <section className="interview-stats">

        <InterviewStat
          label="Upcoming Interviews"
          value={upcomingCount}
          icon="◷"
          type="blue"
        />

        <InterviewStat
          label="Online Interviews"
          value={onlineCount}
          icon="⌁"
          type="purple"
        />

        <InterviewStat
          label="Completed"
          value={
            completedInterviews.length
          }
          icon="✓"
          type="green"
        />

        <InterviewStat
          label="Next Interview"
          value={
            nextInterview
              ? nextInterview.date.replace(
                  " 2026",
                  ""
                )
              : "--"
          }
          icon="★"
          type="orange"
        />

      </section>

      {/* ================= CALENDAR ================= */}

      {showCalendar && (
        <section className="mini-calendar-section">

          <div className="calendar-header">

            <div>
              <span className="panel-kicker">
                SCHEDULE
              </span>

              <h2>
                August 2026
              </h2>
            </div>

            <button
              type="button"
              className="close-calendar-btn"
              onClick={() =>
                setShowCalendar(false)
              }
            >
              ×
            </button>

          </div>

          <div className="calendar-weekdays">
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>
          </div>

          <div className="calendar-days">

            {[
              "",
              "",
              "",
              "",
              "",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10",
              "11",
              "12",
              "13",
              "14",
              "15",
              "16",
              "17",
              "18",
              "19",
              "20",
              "21",
              "22",
              "23",
              "24",
              "25",
              "26",
              "27",
              "28",
              "29",
              "30",
              "31",
            ].map(
              (day, index) => {

                const interviewDay =
                  day &&
                  interviewDates.has(day);

                return (
                  <div
                    className={`calendar-day ${
                      interviewDay
                        ? "has-interview"
                        : ""
                    }`}
                    key={index}
                  >

                    {day}

                    {interviewDay && (
                      <span className="calendar-dot" />
                    )}

                  </div>
                );
              }
            )}

          </div>

        </section>
      )}

      {/* ================= TABS ================= */}

      <div className="interview-tabs">

        <button
          type="button"
          className={
            activeTab ===
            "Upcoming"
              ? "interview-tab active"
              : "interview-tab"
          }
          onClick={() =>
            setActiveTab("Upcoming")
          }
        >
          Upcoming
          <span>
            {upcomingCount}
          </span>
        </button>

        <button
          type="button"
          className={
            activeTab ===
            "Completed"
              ? "interview-tab active"
              : "interview-tab"
          }
          onClick={() =>
            setActiveTab("Completed")
          }
        >
          Completed
          <span>
            {
              completedInterviews.length
            }
          </span>
        </button>

      </div>

      {/* ================= UPCOMING ================= */}

      {activeTab ===
        "Upcoming" && (
        <section className="interviews-list-card">

          <div className="list-heading">

            <div>
              <span className="panel-kicker">
                UPCOMING
              </span>

              <h2>
                Scheduled Interviews
              </h2>
            </div>

            <span className="live-badge">
              ● Live
            </span>

          </div>

          <div className="interview-list">

            {interviewsLoading ? (
              <div className="empty-interviews">

                <div className="empty-interviews-icon">
                  ◷
                </div>

                <h3>
                  Loading interviews
                </h3>

                <p>
                  Fetching your scheduled interviews.
                </p>

              </div>
            ) : upcomingInterviews.length ===
              0 ? (
              <EmptyInterviewState />
            ) : (
              upcomingInterviews.map(
                (interview) => (
                  <InterviewCard
                    key={
                      interview.id
                    }
                    interview={
                      interview
                    }
                    onView={() =>
                      setSelectedInterview(
                        interview
                      )
                    }
                    onJoin={() =>
                      handleJoinInterview(
                        interview
                      )
                    }
                    onReschedule={() =>
                      handleReschedule(
                        interview
                      )
                    }
                    onPractice={() =>
                      openPracticeQuestions(
                        interview
                      )
                    }
                    onMock={() =>
                      openMockInterview(
                        interview
                      )
                    }
                  />
                )
              )
            )}

          </div>

        </section>
      )}

      {/* ================= COMPLETED ================= */}

      {activeTab ===
        "Completed" && (
        <section className="interviews-list-card">

          <div className="list-heading">

            <div>
              <span className="panel-kicker">
                HISTORY
              </span>

              <h2>
                Completed Interviews
              </h2>
            </div>

            <span className="history-count">
              {
                completedInterviews.length
              }{" "}
              Interviews
            </span>

          </div>

          <div className="completed-list">

            {interviewsLoading ? (
              <div className="empty-interviews">

                <div className="empty-interviews-icon">
                  ◷
                </div>

                <h3>
                  Loading interview history
                </h3>

                <p>
                  Fetching your completed interviews.
                </p>

              </div>
            ) : completedInterviews.length ===
              0 ? (
              <div className="empty-interviews">

                <div className="empty-interviews-icon">
                  ✓
                </div>

                <h3>
                  No completed interviews
                </h3>

                <p>
                  Completed interviews will appear here.
                </p>

              </div>
            ) : (
              completedInterviews.map(
                (interview) => (
                  <CompletedInterview
                    key={
                      interview.id
                    }
                    interview={
                      interview
                    }
                  />
                )
              )
            )}

          </div>

        </section>
      )}

      {/* ================= PREPARATION ================= */}

      <section className="preparation-grid">

        <div className="preparation-card">

          <div className="preparation-header">

            <div>
              <span className="panel-kicker">
                PREPARATION
              </span>

              <h2>
                Get Ready for Your Next Interview
              </h2>
            </div>

            <div className="prep-icon">
              🎯
            </div>

          </div>

          <p>
            Prepare specifically for your
            upcoming company and interview
            round.
          </p>

          {nextInterview && (
            <div className="next-interview-highlight">

              <div>
                <span>
                  NEXT INTERVIEW
                </span>

                <strong>
                  {nextInterview.company}
                </strong>

                <small>
                  {nextInterview.role}
                  {" · "}
                  {nextInterview.round}
                </small>
              </div>

              <span className="next-date">
                {nextInterview.date}
              </span>

            </div>
          )}

          <div className="preparation-progress">

            <div className="prep-progress-top">
              <span>
                Preparation Progress
              </span>

              <strong>
                76%
              </strong>
            </div>

            <div className="prep-track">

              <div
                style={{
                  width: "76%",
                }}
              />

            </div>

          </div>

          
<div className="prep-actions">

  <button
    type="button"
    onClick={() =>
      openPracticeQuestions(preparationInterview)
    }
  >
    Practice Questions →
  </button>

  <button
    type="button"
    className="secondary-prep-btn"
    onClick={() =>
      openMockInterview(preparationInterview)
    }
  >
    Mock Interview
  </button>

</div>
</div>

        <div className="tips-card">

          <div className="tips-header">

            <div>

              <span className="panel-kicker">
                INTERVIEW TIPS
              </span>

              <h2>
                Quick Reminders
              </h2>

            </div>

            <span>
              ✦
            </span>

          </div>

          <TipRow
            icon="✓"
            text="Keep your camera and microphone ready."
          />

          <TipRow
            icon="✓"
            text="Review the company's job description."
          />

          <TipRow
            icon="✓"
            text="Prepare your project explanations."
          />

          <TipRow
            icon="✓"
            text="Join the meeting 5 minutes early."
          />

        </div>

      </section>

      {/* ================= DETAILS MODAL ================= */}

      {selectedInterview && (
        <div
          className="interview-modal-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedInterview(
                null
              );
            }

          }}
        >

          <div className="interview-modal">

            <div className="modal-top">

              <div className="modal-company-icon">
                {selectedInterview.company.charAt(
                  0
                )}
              </div>

              <div>

                <span className="panel-kicker">
                  INTERVIEW DETAILS
                </span>

                <h2>
                  {
                    selectedInterview.company
                  }
                </h2>

                <p>
                  {
                    selectedInterview.role
                  }
                </p>

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() =>
                  setSelectedInterview(
                    null
                  )
                }
              >
                ×
              </button>

            </div>

            <div className="modal-status-box">

              <div>
                <span>ROUND</span>

                <strong>
                  {
                    selectedInterview.round
                  }
                </strong>
              </div>

              <div>
                <span>DATE</span>

                <strong>
                  {
                    selectedInterview.date
                  }
                </strong>
              </div>

              <div>
                <span>TIME</span>

                <strong>
                  {
                    selectedInterview.time
                  }
                </strong>
              </div>

              <div>
                <span>MODE</span>

                <strong>
                  {
                    selectedInterview.mode
                  }
                </strong>
              </div>

            </div>

            <div className="modal-details">

              <InterviewDetail
                label="Interviewer"
                value={
                  selectedInterview.interviewer
                }
              />

              <InterviewDetail
                label="Duration"
                value={
                  selectedInterview.duration
                }
              />

              <InterviewDetail
                label="Location"
                value={
                  selectedInterview.location
                }
              />

              <InterviewDetail
                label="Status"
                value={
                  selectedInterview.status
                }
              />

            </div>

            <section className="modal-preparation">

              <h3>
                Recommended Preparation
              </h3>

              <div className="modal-prep-tags">

                {(
                  selectedInterview.preparation ||
                  []
                ).map(
                  (item) => (
                    <span
                      key={item}
                    >
                      {item}
                    </span>
                  )
                )}

              </div>

            </section>

            <div className="interview-modal-footer">

              <button
                type="button"
                className="modal-secondary-button"
                onClick={() =>
                  openPracticeQuestions(
                    selectedInterview
                  )
                }
              >
                Practice Questions
              </button>

              <button
                type="button"
                className="modal-secondary-button"
                onClick={() =>
                  openMockInterview(
                    selectedInterview
                  )
                }
              >
                Mock Interview
              </button>

              <button
                type="button"
                className="modal-secondary-button"
                onClick={() =>
                  handleReschedule(
                    selectedInterview
                  )
                }
              >
                Reschedule
              </button>

              <button
                type="button"
                className="modal-primary-button"
                onClick={() =>
                  handleJoinInterview(
                    selectedInterview
                  )
                }
              >
                Join Interview →
              </button>

            </div>

            <button
              type="button"
              className="complete-interview-button"
              onClick={() =>
                handleMarkCompleted(
                  selectedInterview.id
                )
              }
            >
              Mark Interview as Completed
            </button>

          </div>

        </div>
      )}

      {/* =====================================================
          PRACTICE QUESTIONS MODAL
      ===================================================== */}

      {practiceInterview && (
        <div
          className="practice-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closePracticeQuestions();
            }

          }}
        >

          <div className="practice-modal">

            {!practiceFinished ? (
              <>

                <div className="practice-header">

                  <div>

                    <span className="practice-kicker">
                      COMPANY-SPECIFIC PREPARATION
                    </span>

                    <h2>
                      {
                        practiceInterview.company
                      }
                    </h2>

                    <p>
                      {
                        practiceInterview.role
                      }
                      {" · "}
                      {
                        practiceInterview.round
                      }
                    </p>

                  </div>

                  <button
                    type="button"
                    className="practice-close"
                    onClick={
                      closePracticeQuestions
                    }
                  >
                    ×
                  </button>

                </div>

                {currentPracticeQuestions.length >
                  0 &&
                  currentQuestion && (
                    <>

                      <div className="practice-progress-area">

                        <div>

                          <span>
                            Question{" "}
                            {practiceIndex + 1}
                            {" "}
                            of{" "}
                            {
                              currentPracticeQuestions.length
                            }
                          </span>

                          <strong>
                            {Math.round(
                              ((practiceIndex +
                                1) /
                                currentPracticeQuestions.length) *
                                100
                            )}
                            %
                          </strong>

                        </div>

                        <div className="practice-progress-track">

                          <div
                            style={{
                              width: `${
                                ((practiceIndex +
                                  1) /
                                  currentPracticeQuestions.length) *
                                100
                              }%`,
                            }}
                          />

                        </div>

                      </div>

                      <div className="question-meta">

                        <span>
                          {
                            currentQuestion.topic
                          }
                        </span>

                        <span>
                          {
                            currentQuestion.difficulty
                          }
                        </span>

                      </div>

                      <div className="question-box">

                        <span className="question-number">
                          QUESTION{" "}
                          {practiceIndex + 1}
                        </span>

                        <h3>
                          {
                            currentQuestion.question
                          }
                        </h3>

                      </div>

                      <div className="answer-options">

                        {currentQuestion.options.map(
                          (
                            option,
                            index
                          ) => {

                            const isCorrect =
                              index ===
                              currentQuestion.answer;

                            const isSelected =
                              index ===
                              selectedAnswer;

                            let optionClass =
                              "answer-option";

                            if (
                              selectedAnswer !==
                              null
                            ) {

                              if (
                                isCorrect
                              ) {
                                optionClass +=
                                  " correct";
                              } else if (
                                isSelected
                              ) {
                                optionClass +=
                                  " incorrect";
                              }

                            }

                            return (
                              <button
                                key={
                                  option
                                }
                                type="button"
                                className={
                                  optionClass
                                }
                                onClick={() =>
                                  handlePracticeAnswer(
                                    index
                                  )
                                }
                              >

                                <span className="option-letter">
                                  {String.fromCharCode(
                                    65 +
                                      index
                                  )}
                                </span>

                                <span className="option-text">
                                  {
                                    option
                                  }
                                </span>

                                {selectedAnswer !==
                                  null &&
                                  isCorrect && (
                                    <span className="option-check">
                                      ✓
                                    </span>
                                  )}

                                {selectedAnswer !==
                                  null &&
                                  isSelected &&
                                  !isCorrect && (
                                    <span className="option-cross">
                                      ×
                                    </span>
                                  )}

                              </button>
                            );
                          }
                        )}

                      </div>

                      {selectedAnswer !==
                        null && (
                        <div className="answer-explanation">

                          <strong>
                            {selectedAnswer ===
                            currentQuestion.answer
                              ? "✓ Correct Answer"
                              : "Explanation"}
                          </strong>

                          <p>
                            {
                              currentQuestion.explanation
                            }
                          </p>

                        </div>
                      )}

                      <div className="practice-footer">

                        <div className="practice-score">

                          Score:

                          <strong>
                            {practiceScore}
                          </strong>

                        </div>

                        <button
                          type="button"
                          className="practice-next-btn"
                          disabled={
                            selectedAnswer ===
                            null
                          }
                          onClick={
                            handleNextPracticeQuestion
                          }
                        >
                          {practiceIndex ===
                          currentPracticeQuestions.length -
                            1
                            ? "Finish Practice"
                            : "Next Question →"}
                        </button>

                      </div>

                    </>
                  )}

                {currentPracticeQuestions.length ===
                  0 && (
                  <div className="no-practice-questions">

                    <div>
                      📚
                    </div>

                    <h3>
                      Questions not available
                    </h3>

                    <p>
                      No questions have been
                      configured for this
                      company and round yet.
                    </p>

                  </div>
                )}

              </>
            ) : (

              <div className="practice-result">

                <div className="result-icon">
                  🎉
                </div>

                <span className="practice-kicker">
                  PRACTICE COMPLETE
                </span>

                <h2>
                  Great Job!
                </h2>

                <p>
                  You completed the
                  {" "}
                  {
                    practiceInterview.company
                  }
                  {" "}
                  {
                    practiceInterview.round
                  }
                  {" "}
                  preparation.
                </p>

                <div className="result-score">

                  <strong>
                    {practiceScore}
                  </strong>

                  <span>
                    /
                    {
                      currentPracticeQuestions.length
                    }
                  </span>

                </div>

                <div className="result-percentage">

                  {
                    currentPracticeQuestions.length
                      ? Math.round(
                          (practiceScore /
                            currentPracticeQuestions.length) *
                            100
                        )
                      : 0
                  }
                  %

                </div>

                <div className="result-message">

                  {practiceScore >=
                  currentPracticeQuestions.length *
                    0.8
                    ? "Excellent preparation! You are looking strong."
                    : practiceScore >=
                      currentPracticeQuestions.length *
                        0.5
                    ? "Good effort! Review the incorrect answers and practice again."
                    : "Keep practicing and review the recommended topics before your interview."}

                </div>

                <div className="result-actions">

                  <button
                    type="button"
                    className="result-secondary-btn"
                    onClick={
                      restartPractice
                    }
                  >
                    Practice Again
                  </button>

                  <button
                    type="button"
                    className="result-primary-btn"
                    onClick={
                      closePracticeQuestions
                    }
                  >
                    Back to Interviews
                  </button>

                </div>

              </div>

            )}

          </div>

        </div>
      )}

      {/* =====================================================
          MOCK INTERVIEW MODAL
      ===================================================== */}

      {mockInterview && (
        <div
          className="mock-overlay"
          onMouseDown={(event) => {

            if (
              event.target ===
              event.currentTarget
            ) {
              closeMockInterview();
            }

          }}
        >

          <div className="mock-modal">

            {!mockStarted ? (
              <>

                <div className="mock-header">

                  <div>

                    <span className="mock-kicker">
                      MOCK INTERVIEW
                    </span>

                    <h2>
                      {
                        mockInterview.company
                      }
                    </h2>

                    <p>
                      {
                        mockInterview.role
                      }
                      {" · "}
                      {
                        mockInterview.round
                      }
                    </p>

                  </div>

                  <button
                    type="button"
                    className="mock-close"
                    onClick={
                      closeMockInterview
                    }
                  >
                    ×
                  </button>

                </div>

                <div className="mock-intro">

                  <div className="mock-intro-icon">
                    🎤
                  </div>

                  <h3>
                    Ready for a real interview
                    simulation?
                  </h3>

                  <p>
                    This mock interview will
                    simulate questions related to
                    the selected company,
                    role and round.
                  </p>

                </div>

                <div className="mock-info-grid">

                  <div>
                    <span>
                      COMPANY
                    </span>

                    <strong>
                      {
                        mockInterview.company
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      ROLE
                    </span>

                    <strong>
                      {
                        mockInterview.role
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      ROUND
                    </span>

                    <strong>
                      {
                        mockInterview.round
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      FORMAT
                    </span>

                    <strong>
                      Interactive
                    </strong>
                  </div>

                </div>

                <div className="mock-topic-box">

                  <strong>
                    Topics
                  </strong>

                  <div>

                    {(
                      mockInterview.preparation ||
                      []
                    ).map(
                      (topic) => (
                        <span
                          key={
                            topic
                          }
                        >
                          {topic}
                        </span>
                      )
                    )}

                  </div>

                </div>

                <button
                  type="button"
                  className="start-mock-btn"
                  onClick={
                    startMockInterview
                  }
                >
                  Start Mock Interview →
                </button>

              </>
            ) : (

              <>

                <div className="mock-active-header">

                  <div>

                    <span className="mock-kicker">
                      LIVE MOCK SESSION
                    </span>

                    <h2>
                      {
                        mockInterview.company
                      }
                    </h2>

                  </div>

                  <span className="mock-question-count">
                    Question{" "}
                    {mockIndex + 1}
                    {" / "}
                    {
                      mockQuestionSet.length
                    }
                  </span>

                </div>

                {currentMockQuestion ? (
                  <>

                    <div className="mock-question-card">

                      <span>
                        {
                          currentMockQuestion.topic
                        }
                      </span>

                      <h3>
                        {
                          currentMockQuestion.question
                        }
                      </h3>

                    </div>

                    <div className="mock-answer-area">

                      <label>
                        Your Answer
                      </label>

                      <textarea
                        rows="6"
                        placeholder="Type your answer here as if you were speaking to the interviewer..."
                      />

                    </div>

                    <div className="mock-bottom">

                      <span>
                        Take your time and
                        explain your answer
                        clearly.
                      </span>

                      <button
                        type="button"
                        className="mock-next-btn"
                        onClick={
                          nextMockQuestion
                        }
                      >
                        {mockIndex ===
                        mockQuestionSet.length -
                          1
                          ? "Finish Mock Interview"
                          : "Next Question →"}
                      </button>

                    </div>

                  </>
                ) : (

                  <div className="no-practice-questions">

                    <div>
                      🎤
                    </div>

                    <h3>
                      Mock questions unavailable
                    </h3>

                    <p>
                      There are no questions
                      configured for this
                      company and round.
                    </p>

                  </div>

                )}

              </>

            )}

          </div>

        </div>
      )}

      {/* ================= CSS ================= */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .interviews-page {
          width: 100%;
          padding-bottom: 40px;
          animation: interviewFade .25s ease;
          color: #172033;
        }

        @keyframes interviewFade {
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

        .interviews-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .interview-kicker {
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .interviews-header h1 {
          margin: 5px 0 0;
          font-size: 30px;
          color: #0f172a;
          letter-spacing: -.8px;
        }

        .interviews-header p {
          margin: 7px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .calendar-main-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 11px 15px;
          border-radius: 10px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .calendar-main-btn:hover {
          background: #eff6ff;
        }

        /* STATS */

        .interview-stats {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 15px;
          margin-bottom: 20px;
        }

        .interview-stat {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 17px;
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 15px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .interview-stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 15px;
        }

        .interview-stat.blue
        .interview-stat-icon {
          background: #dbeafe;
          color: #2563eb;
        }

        .interview-stat.purple
        .interview-stat-icon {
          background: #ede9fe;
          color: #7c3aed;
        }

        .interview-stat.green
        .interview-stat-icon {
          background: #dcfce7;
          color: #15803d;
        }

        .interview-stat.orange
        .interview-stat-icon {
          background: #fef3c7;
          color: #a16207;
        }

        .interview-stat span {
          display: block;
          color: #94a3b8;
          font-size: 8px;
        }

        .interview-stat strong {
          display: block;
          color: #172033;
          margin-top: 4px;
          font-size: 15px;
        }

        /* CALENDAR */

        .mini-calendar-section {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 18px;
        }

        .calendar-header h2 {
          margin: 5px 0 0;
          font-size: 17px;
        }

        .close-calendar-btn {
          width: 32px;
          height: 32px;
          border: 0;
          background: #f1f5f9;
          border-radius: 8px;
          cursor: pointer;
          font-size: 18px;
        }

        .calendar-weekdays,
        .calendar-days {
          display: grid;
          grid-template-columns: repeat(7,1fr);
          gap: 7px;
        }

        .calendar-weekdays {
          margin-bottom: 8px;
        }

        .calendar-weekdays span {
          text-align: center;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
        }

        .calendar-day {
          min-height: 42px;
          border: 1px solid #edf1f5;
          border-radius: 8px;
          padding: 8px;
          text-align: right;
          color: #475569;
          font-size: 9px;
          position: relative;
        }

        .calendar-day.has-interview {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #2563eb;
          font-weight: 800;
        }

        .calendar-dot {
          position: absolute;
          left: 7px;
          bottom: 7px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #2563eb;
        }

        /* TABS */

        .interview-tabs {
          display: flex;
          gap: 5px;
          padding: 5px;
          background: #f1f5f9;
          width: fit-content;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .interview-tab {
          border: 0;
          background: transparent;
          color: #64748b;
          padding: 8px 11px;
          border-radius: 7px;
          font-size: 8px;
          font-weight: 700;
          cursor: pointer;
        }

        .interview-tab.active {
          background: white;
          color: #2563eb;
          box-shadow: 0 2px 8px rgba(15,23,42,.06);
        }

        .interview-tab span {
          margin-left: 4px;
        }

        /* LIST */

        .interviews-list-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          margin-bottom: 20px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .list-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .list-heading h2 {
          margin: 5px 0 0;
          font-size: 17px;
        }

        .live-badge {
          color: #15803d;
          background: #dcfce7;
          padding: 6px 8px;
          border-radius: 20px;
          font-size: 7px;
          font-weight: 800;
        }

        .history-count {
          color: #64748b;
          font-size: 8px;
        }

        .interview-list {
          display: flex;
          flex-direction: column;
        }

        .interview-card {
          display: grid;
          grid-template-columns: 52px 1.5fr 1fr auto;
          align-items: center;
          gap: 15px;
          padding: 17px 0;
          border-top: 1px solid #edf1f5;
        }

        .interview-card:first-child {
          border-top: 0;
        }

        .interview-company-icon {
          width: 48px;
          height: 48px;
          border-radius: 13px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg,#dbeafe,#ede9fe);
          color: #2563eb;
          font-size: 17px;
          font-weight: 900;
        }

        .interview-company h3 {
          margin: 0;
          font-size: 12px;
        }

        .interview-company p {
          margin: 4px 0 8px;
          color: #64748b;
          font-size: 9px;
        }

        .interview-tags {
          display: flex;
          gap: 5px;
          flex-wrap: wrap;
        }

        .interview-tags span {
          padding: 5px 7px;
          border-radius: 6px;
          background: #f1f5f9;
          color: #475569;
          font-size: 7px;
          font-weight: 700;
        }

        .interview-date-box {
          display: grid;
          grid-template-columns: auto auto;
          gap: 12px;
        }

        .date-item span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .date-item strong {
          display: block;
          color: #475569;
          font-size: 9px;
        }

        .interview-actions {
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-end;
        }

        .join-btn,
        .view-interview-btn,
        .practice-small-btn,
        .mock-small-btn {
          cursor: pointer;
          border-radius: 8px;
          font-size: 7px;
          font-weight: 800;
        }

        .join-btn {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 9px 12px;
        }

        .join-btn:hover {
          background: #1d4ed8;
        }

        .view-interview-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #2563eb;
          padding: 7px 10px;
        }

        .practice-small-btn {
          border: 1px solid #dbeafe;
          background: #eff6ff;
          color: #2563eb;
          padding: 7px 10px;
        }

        .mock-small-btn {
          border: 1px solid #ede9fe;
          background: #f5f3ff;
          color: #7c3aed;
          padding: 7px 10px;
        }

        .reschedule-small-btn {
          border: 0;
          background: transparent;
          color: #64748b;
          font-size: 7px;
          font-weight: 700;
          cursor: pointer;
        }

        /* COMPLETED */

        .completed-list {
          display: flex;
          flex-direction: column;
        }

        .completed-row {
          display: grid;
          grid-template-columns: 45px 1.4fr 1fr auto;
          align-items: center;
          gap: 14px;
          padding: 15px 0;
          border-top: 1px solid #edf1f5;
        }

        .completed-row:first-child {
          border-top: 0;
        }

        .completed-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: #dcfce7;
          color: #15803d;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 800;
        }

        .completed-info h3 {
          margin: 0;
          font-size: 11px;
        }

        .completed-info p {
          margin: 4px 0 0;
          color: #64748b;
          font-size: 8px;
        }

        .completed-date span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          margin-bottom: 4px;
        }

        .completed-date strong {
          font-size: 9px;
          color: #475569;
        }

        .passed-badge {
          padding: 6px 8px;
          border-radius: 20px;
          background: #dcfce7;
          color: #15803d;
          font-size: 7px;
          font-weight: 800;
        }

        /* PREPARATION */

        .preparation-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 20px;
        }

        .preparation-card,
        .tips-card {
          background: white;
          border: 1px solid #e7ecf3;
          border-radius: 18px;
          padding: 22px;
          box-shadow: 0 6px 22px rgba(15,23,42,.03);
        }

        .preparation-header,
        .tips-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .preparation-header h2,
        .tips-header h2 {
          margin: 5px 0 0;
          font-size: 17px;
        }

        .prep-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
        }

        .preparation-card > p {
          margin: 12px 0 15px;
          color: #64748b;
          font-size: 9px;
          line-height: 1.6;
        }

        .next-interview-highlight {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          padding: 13px;
          margin-bottom: 18px;
          border: 1px solid #dbeafe;
          background: #f8fbff;
          border-radius: 11px;
        }

        .next-interview-highlight span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: .8px;
        }

        .next-interview-highlight strong {
          display: block;
          color: #172033;
          font-size: 12px;
          margin-top: 3px;
        }

        .next-interview-highlight small {
          display: block;
          color: #64748b;
          font-size: 8px;
          margin-top: 3px;
        }

        .next-interview-highlight .next-date {
          color: #2563eb;
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .prep-progress-top {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .prep-progress-top span {
          color: #475569;
          font-size: 8px;
        }

        .prep-progress-top strong {
          color: #2563eb;
          font-size: 8px;
        }

        .prep-track {
          height: 8px;
          background: #edf2f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .prep-track div {
          height: 100%;
          background: linear-gradient(90deg,#2563eb,#60a5fa);
          border-radius: inherit;
        }

        .prep-actions {
  display: flex;
  gap: 10px;
  margin-top: 18px;
  flex-wrap: wrap;
}

.prep-actions button {
  border: 0;
  background: #2563eb;
  color: white;
  padding: 11px 16px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  pointer-events: auto;
  transition: all .2s ease;
}

.prep-actions button:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}

.prep-actions .secondary-prep-btn {
  background: #eff6ff;
  color: #2563eb;
  border: 1px solid #dbeafe;
}

.prep-actions .secondary-prep-btn:hover {
  background: #dbeafe;
}

        /* TIPS */

        .tips-header > span {
          color: #7c3aed;
          font-size: 20px;
        }

        .tip-row {
          display: flex;
          gap: 9px;
          align-items: center;
          padding: 11px 0;
          border-bottom: 1px solid #edf1f5;
        }

        .tip-row:last-child {
          border-bottom: 0;
        }

        .tip-icon {
          width: 27px;
          height: 27px;
          border-radius: 8px;
          background: #dcfce7;
          color: #15803d;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 9px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .tip-row span:last-child {
          color: #475569;
          font-size: 8px;
          line-height: 1.4;
        }

        /* DETAILS MODAL */

        .interview-modal-overlay,
        .practice-overlay,
        .mock-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: rgba(15,23,42,.64);
          backdrop-filter: blur(6px);
        }

        .interview-modal {
          width: min(720px,100%);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 20px;
          padding: 25px;
          box-shadow: 0 30px 90px rgba(15,23,42,.3);
        }

        .modal-top {
          display: grid;
          grid-template-columns: 53px 1fr auto;
          gap: 13px;
          align-items: center;
        }

        .modal-company-icon {
          width: 53px;
          height: 53px;
          border-radius: 13px;
          background: linear-gradient(135deg,#dbeafe,#ede9fe);
          color: #2563eb;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 18px;
          font-weight: 900;
        }

        .modal-top h2 {
          margin: 4px 0;
          font-size: 20px;
        }

        .modal-top p {
          margin: 0;
          color: #64748b;
          font-size: 9px;
        }

        .modal-close {
          width: 34px;
          height: 34px;
          border: 0;
          border-radius: 9px;
          background: #f1f5f9;
          color: #475569;
          cursor: pointer;
          font-size: 19px;
        }

        .modal-status-box {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 9px;
          margin: 22px 0;
          padding: 13px;
          background: #fafcff;
          border: 1px solid #edf1f5;
          border-radius: 11px;
        }

        .modal-status-box span,
        .interview-detail span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          margin-bottom: 5px;
          font-weight: 800;
        }

        .modal-status-box strong,
        .interview-detail strong {
          color: #475569;
          font-size: 9px;
        }

        .modal-details {
          display: grid;
          grid-template-columns: repeat(2,1fr);
          gap: 10px;
        }

        .interview-detail {
          padding: 12px;
          border: 1px solid #e8edf4;
          background: white;
          border-radius: 10px;
        }

        .modal-preparation {
          margin-top: 20px;
        }

        .modal-preparation h3 {
          margin: 0 0 8px;
          font-size: 11px;
        }

        .modal-prep-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .modal-prep-tags span {
          padding: 6px 8px;
          border-radius: 7px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 8px;
          font-weight: 700;
        }

        .interview-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          margin-top: 21px;
          padding-top: 17px;
          border-top: 1px solid #edf1f5;
          flex-wrap: wrap;
        }

        .modal-secondary-button,
        .modal-primary-button {
          padding: 10px 13px;
          border-radius: 8px;
          font-size: 8px;
          font-weight: 800;
          cursor: pointer;
        }

        .modal-secondary-button {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
        }

        .modal-primary-button {
          border: 0;
          background: #2563eb;
          color: white;
        }

        .complete-interview-button {
          display: block;
          margin: 12px auto 0;
          border: 0;
          background: transparent;
          color: #94a3b8;
          font-size: 7px;
          cursor: pointer;
        }

        /* PRACTICE */

        .practice-modal {
          width: min(780px,100%);
          max-height: 92vh;
          overflow-y: auto;
          background: white;
          border-radius: 22px;
          padding: 28px;
          box-shadow: 0 35px 100px rgba(15,23,42,.35);
        }

        .practice-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
        }

        .practice-kicker,
        .mock-kicker {
          color: #2563eb;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .practice-header h2,
        .mock-header h2,
        .mock-active-header h2 {
          margin: 5px 0 4px;
          font-size: 23px;
          color: #0f172a;
        }

        .practice-header p,
        .mock-header p {
          margin: 0;
          color: #64748b;
          font-size: 10px;
        }

        .practice-close,
        .mock-close {
          width: 36px;
          height: 36px;
          border: 0;
          border-radius: 10px;
          background: #f1f5f9;
          color: #475569;
          font-size: 20px;
          cursor: pointer;
        }

        .practice-progress-area {
          margin-top: 25px;
        }

        .practice-progress-area > div:first-child {
          display: flex;
          justify-content: space-between;
          margin-bottom: 7px;
        }

        .practice-progress-area span {
          color: #64748b;
          font-size: 9px;
        }

        .practice-progress-area strong {
          color: #2563eb;
          font-size: 9px;
        }

        .practice-progress-track {
          height: 8px;
          border-radius: 20px;
          background: #eaf0f7;
          overflow: hidden;
        }

        .practice-progress-track div {
          height: 100%;
          background: linear-gradient(90deg,#2563eb,#60a5fa);
          border-radius: inherit;
        }

        .question-meta {
          display: flex;
          gap: 7px;
          margin-top: 22px;
        }

        .question-meta span {
          padding: 6px 9px;
          border-radius: 20px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 7px;
          font-weight: 800;
        }

        .question-meta span:last-child {
          background: #f1f5f9;
          color: #64748b;
        }

        .question-box {
          margin-top: 13px;
          padding: 21px;
          background: linear-gradient(135deg,#f8fbff,#ffffff);
          border: 1px solid #dbeafe;
          border-radius: 15px;
        }

        .question-number {
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .question-box h3 {
          margin: 9px 0 0;
          color: #172033;
          font-size: 17px;
          line-height: 1.45;
        }

        .answer-options {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-top: 16px;
        }

        .answer-option {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          text-align: left;
          border: 1px solid #dfe6ef;
          background: white;
          border-radius: 11px;
          padding: 13px;
          cursor: pointer;
        }

        .answer-option:hover {
          border-color: #93c5fd;
          background: #f8fbff;
        }

        .answer-option.correct {
          border-color: #86efac;
          background: #f0fdf4;
        }

        .answer-option.incorrect {
          border-color: #fca5a5;
          background: #fef2f2;
        }

        .option-letter {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: #f1f5f9;
          color: #475569;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 9px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .option-text {
          flex: 1;
          color: #334155;
          font-size: 10px;
          line-height: 1.45;
        }

        .option-check {
          color: #16a34a;
          font-size: 14px;
          font-weight: 900;
        }

        .option-cross {
          color: #dc2626;
          font-size: 14px;
          font-weight: 900;
        }

        .answer-explanation {
          margin-top: 14px;
          padding: 13px;
          border-radius: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
        }

        .answer-explanation strong {
          display: block;
          font-size: 9px;
        }

        .answer-explanation p {
          margin: 5px 0 0;
          color: #64748b;
          font-size: 9px;
          line-height: 1.55;
        }

        .practice-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #edf1f5;
        }

        .practice-score {
          color: #64748b;
          font-size: 9px;
        }

        .practice-score strong {
          color: #2563eb;
          margin-left: 4px;
          font-size: 15px;
        }

        .practice-next-btn {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 10px 15px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .practice-next-btn:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .practice-result {
          text-align: center;
          padding: 20px 10px 10px;
        }

        .result-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 15px;
          border-radius: 20px;
          background: #eff6ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
        }

        .practice-result h2 {
          margin: 7px 0;
          color: #0f172a;
          font-size: 27px;
        }

        .practice-result > p {
          margin: 0 auto;
          max-width: 500px;
          color: #64748b;
          font-size: 10px;
          line-height: 1.6;
        }

        .result-score {
          display: flex;
          justify-content: center;
          align-items: baseline;
          margin-top: 23px;
        }

        .result-score strong {
          color: #2563eb;
          font-size: 50px;
        }

        .result-score span {
          color: #94a3b8;
          font-size: 18px;
        }

        .result-percentage {
          margin-top: 7px;
          color: #15803d;
          font-size: 18px;
          font-weight: 800;
        }

        .result-message {
          max-width: 500px;
          margin: 15px auto 0;
          padding: 12px;
          border-radius: 10px;
          background: #f8fafc;
          color: #475569;
          font-size: 9px;
          line-height: 1.5;
        }

        .result-actions {
          display: flex;
          justify-content: center;
          gap: 9px;
          margin-top: 20px;
        }

        .result-secondary-btn,
        .result-primary-btn {
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .result-secondary-btn {
          border: 1px solid #dbe3ef;
          background: white;
          color: #475569;
        }

        .result-primary-btn {
          border: 0;
          background: #2563eb;
          color: white;
        }

        /* MOCK */

        .mock-modal {
          width: min(760px,100%);
          max-height: 92vh;
          overflow-y: auto;
          background: white;
          border-radius: 22px;
          padding: 28px;
          box-shadow: 0 35px 100px rgba(15,23,42,.35);
        }

        .mock-header,
        .mock-active-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
        }

        .mock-intro {
          text-align: center;
          padding: 25px 15px;
        }

        .mock-intro-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 15px;
          border-radius: 20px;
          background: #f5f3ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
        }

        .mock-intro h3 {
          margin: 0;
          font-size: 20px;
        }

        .mock-intro p {
          max-width: 500px;
          margin: 8px auto 0;
          color: #64748b;
          font-size: 10px;
          line-height: 1.6;
        }

        .mock-info-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 10px;
          margin-top: 15px;
        }

        .mock-info-grid div {
          padding: 12px;
          background: #fafcff;
          border: 1px solid #edf1f5;
          border-radius: 10px;
        }

        .mock-info-grid span {
          display: block;
          color: #94a3b8;
          font-size: 7px;
          font-weight: 800;
        }

        .mock-info-grid strong {
          display: block;
          margin-top: 5px;
          color: #334155;
          font-size: 9px;
        }

        .mock-topic-box {
          margin-top: 15px;
          padding: 14px;
          border-radius: 11px;
          background: #f8fbff;
          border: 1px solid #dbeafe;
        }

        .mock-topic-box > strong {
          display: block;
          font-size: 9px;
          margin-bottom: 8px;
        }

        .mock-topic-box div {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .mock-topic-box span {
          background: white;
          border: 1px solid #dbeafe;
          color: #2563eb;
          border-radius: 20px;
          padding: 6px 8px;
          font-size: 8px;
          font-weight: 700;
        }

        .start-mock-btn {
          width: 100%;
          margin-top: 20px;
          border: 0;
          background: #7c3aed;
          color: white;
          padding: 12px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .start-mock-btn:hover {
          background: #6d28d9;
        }

        .mock-question-count {
          padding: 7px 9px;
          border-radius: 20px;
          background: #f5f3ff;
          color: #7c3aed;
          font-size: 8px;
          font-weight: 800;
        }

        .mock-question-card {
          margin-top: 24px;
          padding: 20px;
          background: #faf9ff;
          border: 1px solid #ddd6fe;
          border-radius: 15px;
        }

        .mock-question-card > span {
          padding: 5px 8px;
          border-radius: 20px;
          background: #ede9fe;
          color: #7c3aed;
          font-size: 7px;
          font-weight: 800;
        }

        .mock-question-card h3 {
          margin: 12px 0 0;
          font-size: 17px;
          line-height: 1.5;
        }

        .mock-answer-area {
          margin-top: 18px;
        }

        .mock-answer-area label {
          display: block;
          margin-bottom: 7px;
          font-size: 9px;
          font-weight: 800;
          color: #334155;
        }

        .mock-answer-area textarea {
          width: 100%;
          border: 1px solid #dbe3ef;
          border-radius: 11px;
          resize: vertical;
          padding: 12px;
          font-family: inherit;
          outline: none;
          font-size: 10px;
        }

        .mock-answer-area textarea:focus {
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px rgba(124,58,237,.08);
        }

        .mock-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-top: 18px;
          padding-top: 15px;
          border-top: 1px solid #edf1f5;
        }

        .mock-bottom > span {
          color: #94a3b8;
          font-size: 8px;
        }

        .mock-next-btn {
          border: 0;
          background: #7c3aed;
          color: white;
          padding: 10px 14px;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
          cursor: pointer;
        }

        .no-practice-questions {
          text-align: center;
          padding: 50px 20px;
        }

        .no-practice-questions > div {
          font-size: 35px;
        }

        .no-practice-questions h3 {
          margin: 10px 0 5px;
          font-size: 16px;
        }

        .no-practice-questions p {
          margin: 0;
          color: #94a3b8;
          font-size: 9px;
        }

        /* EMPTY */

        .empty-interviews {
          text-align: center;
          padding: 45px 20px;
        }

        .empty-interviews-icon {
          font-size: 30px;
        }

        .empty-interviews h3 {
          margin: 10px 0 5px;
          font-size: 15px;
        }

        .empty-interviews p {
          margin: 0;
          color: #94a3b8;
          font-size: 9px;
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {

          .interview-stats {
            grid-template-columns: repeat(2,1fr);
          }

          .interview-card {
            grid-template-columns: 52px 1fr;
          }

          .interview-date-box,
          .interview-actions {
            grid-column: 2;
          }

          .interview-actions {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
          }

          .preparation-grid {
            grid-template-columns: 1fr;
          }

          .mock-info-grid {
            grid-template-columns: repeat(2,1fr);
          }

        }

        @media (max-width: 700px) {

          .interviews-header {
            flex-direction: column;
          }

          .calendar-main-btn {
            width: 100%;
          }

          .interview-stats {
            grid-template-columns: 1fr;
          }

          .modal-status-box,
          .modal-details {
            grid-template-columns: repeat(2,1fr);
          }

          .interview-date-box {
            grid-template-columns: 1fr;
          }

          .practice-modal,
          .mock-modal {
            padding: 20px;
          }

          .practice-footer,
          .mock-bottom {
            flex-direction: column;
            align-items: stretch;
          }

          .practice-next-btn,
          .mock-next-btn {
            width: 100%;
          }

          .result-actions {
            flex-direction: column;
          }

          .result-secondary-btn,
          .result-primary-btn {
            width: 100%;
          }

        }

        @media (max-width: 500px) {

          .modal-status-box,
          .modal-details,
          .mock-info-grid {
            grid-template-columns: 1fr;
          }

          .interview-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .join-btn,
          .view-interview-btn,
          .practice-small-btn,
          .mock-small-btn {
            width: 100%;
          }

          .interview-modal-footer {
            flex-direction: column;
          }

          .modal-secondary-button,
          .modal-primary-button {
            width: 100%;
          }

          .next-interview-highlight {
            flex-direction: column;
            align-items: flex-start;
          }

        }

      `}</style>

    </div>
  );
}

/* =========================================================
   INTERVIEW STAT
========================================================= */

function InterviewStat({
  label,
  value,
  icon,
  type,
}) {
  return (
    <div
      className={`interview-stat ${type}`}
    >

      <div className="interview-stat-icon">
        {icon}
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

    </div>
  );
}

/* =========================================================
   INTERVIEW CARD
========================================================= */

function InterviewCard({
  interview,
  onView,
  onJoin,
  onReschedule,
  onPractice,
  onMock,
}) {
  return (
    <div className="interview-card">

      <div className="interview-company-icon">
        {interview.company?.charAt(0) || "I"}
      </div>

      <div className="interview-company">

        <h3>
          {interview.company}
        </h3>

        <p>
          {interview.role}
        </p>

        <div className="interview-tags">

          <span>
            {interview.round}
          </span>

          <span>
            {interview.mode}
          </span>

        </div>

      </div>

      <div className="interview-date-box">

        <div className="date-item">

          <span>
            DATE
          </span>

          <strong>
            {interview.date || "--"}
          </strong>

        </div>

        <div className="date-item">

          <span>
            TIME
          </span>

          <strong>
            {interview.time || "--"}
          </strong>

        </div>

      </div>

      <div className="interview-actions">

        <button
          type="button"
          className="join-btn"
          onClick={onJoin}
        >
          Join Interview
        </button>

        <button
          type="button"
          className="view-interview-btn"
          onClick={onView}
        >
          View Details
        </button>

        <button
          type="button"
          className="practice-small-btn"
          onClick={onPractice}
        >
          Practice
        </button>

        <button
          type="button"
          className="mock-small-btn"
          onClick={onMock}
        >
          Mock
        </button>

        <button
          type="button"
          className="reschedule-small-btn"
          onClick={onReschedule}
        >
          Reschedule
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   COMPLETED
========================================================= */

function CompletedInterview({
  interview,
}) {
  return (
    <div className="completed-row">

      <div className="completed-icon">
        ✓
      </div>

      <div className="completed-info">

        <h3>
          {interview.company}
        </h3>

        <p>
          {interview.role}
          {" · "}
          {interview.round}
        </p>

      </div>

      <div className="completed-date">

        <span>
          COMPLETED
        </span>

        <strong>
          {interview.date || "--"}
        </strong>

      </div>

      <div>

        <span className="passed-badge">
          {interview.result || "Completed"}
        </span>

      </div>

    </div>
  );
}

/* =========================================================
   INTERVIEW DETAIL
========================================================= */

function InterviewDetail({
  label,
  value,
}) {
  return (
    <div className="interview-detail">

      <span>
        {label}
      </span>

      <strong>
        {value || "--"}
      </strong>

    </div>
  );
}

/* =========================================================
   TIP
========================================================= */

function TipRow({
  icon,
  text,
}) {
  return (
    <div className="tip-row">

      <div className="tip-icon">
        {icon}
      </div>

      <span>
        {text}
      </span>

    </div>
  );
}

/* =========================================================
   EMPTY
========================================================= */

function EmptyInterviewState() {
  return (
    <div className="empty-interviews">

      <div className="empty-interviews-icon">
        🎤
      </div>

      <h3>
        No upcoming interviews
      </h3>

      <p>
        Your scheduled interviews will appear here.
      </p>

    </div>
  );
}

export default StudentInterviews;