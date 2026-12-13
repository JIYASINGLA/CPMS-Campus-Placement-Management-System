import { useState } from "react";
import "./Auth.css";

import StudentDashboard from "./StudentDashboard";
import AdminDashboard from "./AdminDashboard";
import TeacherDashboard from "./TeacherDashboard";

// =====================================================
// CONFIG
// =====================================================

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const MIN_PASSWORD_LENGTH = 8;

// =====================================================
// MASTER DATA
// =====================================================

const CLASS_OPTIONS = [
  "B.Tech CSE",
  "B.Tech ECE",
  "B.Tech IT",
  "B.Tech ME",
  "B.Tech CE",
  "BCA",
  "BBA",
  "MBA",
  "MCA",
];

const BRANCH_OPTIONS = [
  "CSE",
  "IT",
  "ECE",
  "ME",
  "CE",
];

const SEMESTER_OPTIONS = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
];

// Section A to K
const SECTION_OPTIONS = Array.from(
  { length: 11 },
  (_, index) => String.fromCharCode(65 + index)
);

// Groups are 1 and 2, not F1/F2.
// Example:
// Section F + Group 1
// Section F + Group 2
const GROUP_OPTIONS = ["1", "2"];

// =====================================================
// AUTH COMPONENT
// =====================================================

function Auth() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("STUDENT");

  // ===================================================
  // LOGIN
  // ===================================================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ===================================================
  // SIGNUP
  // ===================================================

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [teacherId, setTeacherId] = useState("");

  const [phone, setPhone] = useState("");
  const [className, setClassName] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [section, setSection] = useState("");
  const [group, setGroup] = useState("");
  const [cgpa, setCgpa] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  // ===================================================
  // UI STATE
  // ===================================================

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ===================================================
  // HELPERS
  // ===================================================

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const validatePassword = (value) => {
    if (value.length < MIN_PASSWORD_LENGTH) {
      return `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`;
    }

    return "";
  };

  const resetSignupFields = () => {
    setName("");
    setStudentId("");
    setTeacherId("");
    setPhone("");
    setClassName("");
    setBranch("");
    setSemester("");
    setSection("");
    setGroup("");
    setCgpa("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    clearMessages();
  };

  const openSignup = () => {
    resetSignupFields();

    // Admin accounts should be created by Placement Officer.
    if (role === "ADMIN") {
      setRole("STUDENT");
    }

    setPage("signup");
  };

  const openLogin = () => {
    clearMessages();
    setPage("login");
  };

  // ===================================================
  // SAVE LOGGED-IN USER
  // ===================================================

  const saveAuthenticatedUser = (data, selectedRole) => {
    const userFromServer = data?.user || {};

    const authenticatedUser = {
      ...userFromServer,

      // Always preserve the role returned by server.
      // If backend doesn't return role, fallback to selected role.
      role: String(
        userFromServer.role || selectedRole
      ).toUpperCase(),
    };

    // JWT/token
    if (data?.token) {
      localStorage.setItem(
        "token",
        data.token
      );
    }

    // Some backends use accessToken instead.
    if (data?.accessToken) {
      localStorage.setItem(
        "token",
        data.accessToken
      );
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(authenticatedUser)
    );

    return authenticatedUser;
  };

  // ===================================================
  // LOGIN
  // ===================================================

  const handleLogin = async (e) => {
    e.preventDefault();

    clearMessages();

    const passwordError =
      validatePassword(password);

    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
            role,
          }),
        }
      );

      const data =
        await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Login failed. Please check your email, password and role."
        );
      }

      // Server must return user + token.
      const authenticatedUser =
        saveAuthenticatedUser(data, role);

      console.log(
        "Authenticated user:",
        authenticatedUser
      );

      // Clear password from React state.
      setPassword("");

      const authenticatedRole = String(
        authenticatedUser.role || role
      ).toUpperCase();

      // ---------------------------------------------
      // STUDENT
      // ---------------------------------------------

      if (authenticatedRole === "STUDENT") {
        setPage("studentDashboard");
        return;
      }

      // ---------------------------------------------
      // TEACHER
      // ---------------------------------------------

      if (authenticatedRole === "TEACHER") {
        setPage("teacherDashboard");
        return;
      }

      // ---------------------------------------------
      // ADMIN
      // ---------------------------------------------

      if (authenticatedRole === "ADMIN") {
        setPage("adminDashboard");
        return;
      }

      throw new Error(
        "Invalid role returned by the server."
      );
    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message ||
          "Unable to connect to the CPMS server."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // SIGNUP
  // ===================================================

  const handleSignup = async (e) => {
    e.preventDefault();

    clearMessages();

    // Admin should never be self-registered.
    if (role === "ADMIN") {
      setError(
        "Admin accounts are created by the Placement Officer. Please sign in as Admin."
      );
      return;
    }

    // Password validation
    const passwordError =
      validatePassword(password);

    if (passwordError) {
      setError(passwordError);
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ---------------------------------------------
    // Common validation
    // ---------------------------------------------

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    // ---------------------------------------------
    // STUDENT VALIDATION
    // ---------------------------------------------

    if (role === "STUDENT") {
      if (!studentId.trim()) {
        setError("Student ID is required.");
        return;
      }

      if (!className) {
        setError("Please select your class/course.");
        return;
      }

      if (!branch) {
        setError("Please select your branch.");
        return;
      }

      if (!semester) {
        setError("Please select your semester.");
        return;
      }

      if (!section) {
        setError("Please select your section.");
        return;
      }

      if (!group) {
        setError("Please select your group.");
        return;
      }

      if (
        cgpa === "" ||
        Number(cgpa) < 0 ||
        Number(cgpa) > 10
      ) {
        setError(
          "Please enter a valid CGPA between 0 and 10."
        );
        return;
      }
    }

    // ---------------------------------------------
    // TEACHER VALIDATION
    // ---------------------------------------------

    if (role === "TEACHER") {
      if (!teacherId.trim()) {
        setError("Teacher ID is required.");
        return;
      }

      if (!branch) {
        setError(
          "Please select your department."
        );
        return;
      }

      // Teacher class/section/group assignment
      // is NOT collected here.
      // Admin/Placement Officer controls it.
    }

    setLoading(true);

    try {
      const payload = {
        role,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      };

      // ---------------------------------------------
      // STUDENT PAYLOAD
      // ---------------------------------------------

      if (role === "STUDENT") {
        payload.studentId =
          studentId.trim();

        payload.className =
          className;

        payload.branch =
          branch;

        payload.semester =
          Number(semester);

        payload.section =
          section;

        payload.group =
          group;

        payload.cgpa =
          Number(cgpa);
      }

      // ---------------------------------------------
      // TEACHER PAYLOAD
      // ---------------------------------------------

      if (role === "TEACHER") {
        payload.teacherId =
          teacherId.trim();

        payload.department =
          branch;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data =
        await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Account creation failed."
        );
      }

      setSuccess(
        role === "TEACHER"
          ? "Teacher account created successfully. Please sign in."
          : "Student account created successfully. Please sign in."
      );

      // Clear sensitive fields.
      setPassword("");
      setConfirmPassword("");

      // Return to login after a short delay.
      setTimeout(() => {
        setPage("login");
        setSuccess("");
      }, 900);
    } catch (err) {
      console.error("Signup error:", err);

      setError(
        err.message ||
          "Unable to connect to the CPMS server."
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // DASHBOARD ROUTING
  // ===================================================

  if (page === "studentDashboard") {
    return <StudentDashboard />;
  }

  if (page === "teacherDashboard") {
    return <TeacherDashboard />;
  }

  if (page === "adminDashboard") {
    return <AdminDashboard />;
  }

  // ===================================================
  // AUTH SCREEN
  // ===================================================

  return (
    <div className="auth-page">

      {/* =================================================
          LEFT SECTION
      ================================================= */}

      <div className="auth-left">

        <div className="brand">
          <div className="brand-icon">
            CP
          </div>

          <h2>CPMS</h2>
        </div>

        <div className="welcome-content">

          <span className="welcome-badge">
            Campus Placement Management
          </span>

          <h1>
            Your Career.
            <br />
            <span>Our Platform.</span>
          </h1>

          <p>
            Manage placements, applications, interviews
            and career opportunities — all in one place.
          </p>

        </div>

        <div className="auth-footer">
          © 2026 CPMS · Campus Placement Management System
        </div>

      </div>

      {/* =================================================
          RIGHT SECTION
      ================================================= */}

      <div className="auth-right">

        <div className="login-card">

          {/* =================================================
              ERROR MESSAGE
          ================================================= */}

          {error && (
            <div
              style={{
                marginBottom: "14px",
                padding: "11px 13px",
                borderRadius: "10px",
                background: "#fff2f5",
                border: "1px solid #f2c6d2",
                color: "#a12e4f",
                fontSize: "11px",
                lineHeight: "1.45",
              }}
            >
              {error}
            </div>
          )}

          {/* =================================================
              SUCCESS MESSAGE
          ================================================= */}

          {success && (
            <div
              style={{
                marginBottom: "14px",
                padding: "11px 13px",
                borderRadius: "10px",
                background: "#ecfdf5",
                border: "1px solid #b7ead4",
                color: "#137451",
                fontSize: "11px",
                lineHeight: "1.45",
              }}
            >
              {success}
            </div>
          )}

          {/* =================================================
              LOGIN
          ================================================= */}

          {page === "login" && (
            <>
              <div className="login-header">

                <h1>
                  Welcome Back 👋
                </h1>

                <p>
                  Sign in to continue to CPMS
                </p>

              </div>

              {/* ROLE SELECTION */}

              <div className="role-section">

                <label>
                  Login as
                </label>

                <div className="role-grid">

                  {/* STUDENT */}

                  <button
                    type="button"
                    className={`role-btn ${
                      role === "STUDENT"
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      clearMessages();
                      setRole("STUDENT");
                    }}
                  >
                    <span className="role-icon">
                      🎓
                    </span>

                    <span>
                      Student
                    </span>
                  </button>

                  {/* ADMIN */}

                  <button
                    type="button"
                    className={`role-btn ${
                      role === "ADMIN"
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      clearMessages();
                      setRole("ADMIN");
                    }}
                  >
                    <span className="role-icon">
                      👨‍💼
                    </span>

                    <span>
                      Admin
                    </span>
                  </button>

                  {/* TEACHER */}

                  <button
                    type="button"
                    className={`role-btn ${
                      role === "TEACHER"
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      clearMessages();
                      setRole("TEACHER");
                    }}
                  >
                    <span className="role-icon">
                      👨‍🏫
                    </span>

                    <span>
                      Teacher
                    </span>
                  </button>

                </div>
              </div>

              {/* LOGIN FORM */}

              <form onSubmit={handleLogin}>

                <div className="input-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your college email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    autoComplete="username"
                    required
                  />

                </div>

                <div className="input-group">

                  <div className="password-label">

                    <label>
                      Password
                    </label>

                    <button
                      type="button"
                      className="forgot-btn"
                      onClick={() =>
                        alert(
                          "Forgot password functionality can be connected to the backend later."
                        )
                      }
                    >
                      Forgot Password?
                    </button>

                  </div>

                  <input
                    type="password"
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    minLength={
                      MIN_PASSWORD_LENGTH
                    }
                    autoComplete="current-password"
                    required
                  />

                  <small
                    style={{
                      display: "block",
                      marginTop: "5px",
                      color: "#8d757d",
                      fontSize: "9px",
                    }}
                  >
                    Minimum 8 characters
                  </small>

                </div>

                <button
                  type="submit"
                  className="login-btn"
                  disabled={loading}
                  style={{
                    opacity: loading ? 0.7 : 1,
                    cursor: loading
                      ? "wait"
                      : "pointer",
                  }}
                >
                  <span>
                    {loading
                      ? "Signing In..."
                      : "Sign In"}
                  </span>

                  <span>
                    →
                  </span>
                </button>

              </form>

              {/* SIGNUP LINK */}

              <div className="signup-link">

                <span>
                  Don't have an account?
                </span>

                <button
                  type="button"
                  onClick={openSignup}
                  disabled={loading}
                >
                  Sign Up
                </button>

              </div>

              <div className="login-info">
                <span>🔒</span>
                Secure authentication powered by CPMS
              </div>

            </>
          )}

          {/* =================================================
              SIGNUP
          ================================================= */}

          {page === "signup" && (
            <>
              <div className="login-header">

                <h1>
                  Create Account ✨
                </h1>

                <p>
                  Create your CPMS student or teacher account
                </p>

              </div>

              {/* ROLE SELECTION */}

              <div className="role-section">

                <label>
                  Create account as
                </label>

                <div className="role-grid">

                  {/* STUDENT */}

                  <button
                    type="button"
                    className={`role-btn ${
                      role === "STUDENT"
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      clearMessages();
                      setRole("STUDENT");
                    }}
                  >
                    <span className="role-icon">
                      🎓
                    </span>

                    <span>
                      Student
                    </span>
                  </button>

                  {/* TEACHER */}

                  <button
                    type="button"
                    className={`role-btn ${
                      role === "TEACHER"
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      clearMessages();
                      setRole("TEACHER");
                    }}
                  >
                    <span className="role-icon">
                      👨‍🏫
                    </span>

                    <span>
                      Teacher
                    </span>
                  </button>

                </div>
              </div>

              {/* SIGNUP FORM */}

              <form onSubmit={handleSignup}>

                {/* =================================================
                    STUDENT
                ================================================= */}

                {role === "STUDENT" && (
                  <>

                    <div className="input-group">

                      <label>
                        Full Name
                      </label>

                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value)
                        }
                        autoComplete="name"
                        required
                      />

                    </div>

                    <div className="input-row">

                      <div className="input-group">

                        <label>
                          Student ID
                        </label>

                        <input
                          type="text"
                          placeholder="e.g. 22CSE101"
                          value={studentId}
                          onChange={(e) =>
                            setStudentId(
                              e.target.value
                            )
                          }
                          required
                        />

                      </div>

                      <div className="input-group">

                        <label>
                          Phone
                        </label>

                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={phone}
                          onChange={(e) =>
                            setPhone(
                              e.target.value
                            )
                          }
                          required
                        />

                      </div>

                    </div>

                    <div className="input-group">

                      <label>
                        Email Address
                      </label>

                      <input
                        type="email"
                        placeholder="Enter your college email"
                        value={email}
                        onChange={(e) =>
                          setEmail(
                            e.target.value
                          )
                        }
                        autoComplete="email"
                        required
                      />

                    </div>

                    {/* CLASS + BRANCH */}

                    <div className="input-row">

                      <div className="input-group">

                        <label>
                          Class / Course
                        </label>

                        <select
                          value={className}
                          onChange={(e) =>
                            setClassName(
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select Class
                          </option>

                          {CLASS_OPTIONS.map(
                            (item) => (
                              <option
                                key={item}
                                value={item}
                              >
                                {item}
                              </option>
                            )
                          )}
                        </select>

                      </div>

                      <div className="input-group">

                        <label>
                          Branch
                        </label>

                        <select
                          value={branch}
                          onChange={(e) =>
                            setBranch(
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select Branch
                          </option>

                          {BRANCH_OPTIONS.map(
                            (item) => (
                              <option
                                key={item}
                                value={item}
                              >
                                {item}
                              </option>
                            )
                          )}
                        </select>

                      </div>

                    </div>

                    {/* SEMESTER + CGPA */}

                    <div className="input-row">

                      <div className="input-group">

                        <label>
                          Semester
                        </label>

                        <select
                          value={semester}
                          onChange={(e) =>
                            setSemester(
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select Semester
                          </option>

                          {SEMESTER_OPTIONS.map(
                            (sem) => (
                              <option
                                key={sem}
                                value={sem}
                              >
                                {sem}
                                {sem === "1"
                                  ? "st"
                                  : sem === "2"
                                  ? "nd"
                                  : sem === "3"
                                  ? "rd"
                                  : "th"}
                              </option>
                            )
                          )}
                        </select>

                      </div>

                      <div className="input-group">

                        <label>
                          CGPA
                        </label>

                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="10"
                          placeholder="e.g. 8.5"
                          value={cgpa}
                          onChange={(e) =>
                            setCgpa(
                              e.target.value
                            )
                          }
                          required
                        />

                      </div>

                    </div>

                    {/* SECTION + GROUP */}

                    <div className="input-row">

                      <div className="input-group">

                        <label>
                          Section
                        </label>

                        <select
                          value={section}
                          onChange={(e) =>
                            setSection(
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select Section
                          </option>

                          {SECTION_OPTIONS.map(
                            (item) => (
                              <option
                                key={item}
                                value={item}
                              >
                                Section {item}
                              </option>
                            )
                          )}
                        </select>

                      </div>

                      <div className="input-group">

                        <label>
                          Group
                        </label>

                        <select
                          value={group}
                          onChange={(e) =>
                            setGroup(
                              e.target.value
                            )
                          }
                          required
                        >
                          <option value="">
                            Select Group
                          </option>

                          {GROUP_OPTIONS.map(
                            (item) => (
                              <option
                                key={item}
                                value={item}
                              >
                                Group {item}
                              </option>
                            )
                          )}
                        </select>

                      </div>

                    </div>

                  </>
                )}

                {/* =================================================
                    TEACHER
                ================================================= */}

                {role === "TEACHER" && (
                  <>

                    <div className="input-group">

                      <label>
                        Teacher Name
                      </label>

                      <input
                        type="text"
                        placeholder="Enter teacher name"
                        value={name}
                        onChange={(e) =>
                          setName(
                            e.target.value
                          )
                        }
                        autoComplete="name"
                        required
                      />

                    </div>

                    <div className="input-row">

                      <div className="input-group">

                        <label>
                          Teacher ID
                        </label>

                        <input
                          type="text"
                          placeholder="e.g. TCH001"
                          value={teacherId}
                          onChange={(e) =>
                            setTeacherId(
                              e.target.value
                            )
                          }
                          required
                        />

                      </div>

                      <div className="input-group">

                        <label>
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={phone}
                          onChange={(e) =>
                            setPhone(
                              e.target.value
                            )
                          }
                          required
                        />

                      </div>

                    </div>

                    <div className="input-group">

                      <label>
                        College Email
                      </label>

                      <input
                        type="email"
                        placeholder="Enter teacher college email"
                        value={email}
                        onChange={(e) =>
                          setEmail(
                            e.target.value
                          )
                        }
                        autoComplete="email"
                        required
                      />

                    </div>

                    <div className="input-group">

                      <label>
                        Department
                      </label>

                      <select
                        value={branch}
                        onChange={(e) =>
                          setBranch(
                            e.target.value
                          )
                        }
                        required
                      >
                        <option value="">
                          Select Department
                        </option>

                        {BRANCH_OPTIONS.map(
                          (item) => (
                            <option
                              key={item}
                              value={item}
                            >
                              {item}
                            </option>
                          )
                        )}
                      </select>

                    </div>

                    <div
                      style={{
                        marginTop: "8px",
                        padding: "10px 12px",
                        borderRadius: "9px",
                        background: "#fff7f9",
                        border:
                          "1px solid #f0dce2",
                        color: "#806a72",
                        fontSize: "9px",
                        lineHeight: "1.55",
                      }}
                    >
                      Class, section and group
                      assignments are managed by
                      the Placement Officer/Admin.
                      Teachers do not assign themselves
                      to classes during registration.
                    </div>

                  </>
                )}

                {/* =================================================
                    PASSWORD
                ================================================= */}

                <div className="input-row">

                  <div className="input-group">

                    <label>
                      Password
                    </label>

                    <input
                      type="password"
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={(e) =>
                        setPassword(
                          e.target.value
                        )
                      }
                      minLength={
                        MIN_PASSWORD_LENGTH
                      }
                      autoComplete="new-password"
                      required
                    />

                    <small
                      style={{
                        marginTop: "4px",
                        color: "#8d757d",
                        fontSize: "9px",
                      }}
                    >
                      Minimum 8 characters
                    </small>

                  </div>

                  <div className="input-group">

                    <label>
                      Confirm Password
                    </label>

                    <input
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(
                          e.target.value
                        )
                      }
                      minLength={
                        MIN_PASSWORD_LENGTH
                      }
                      autoComplete="new-password"
                      required
                    />

                  </div>

                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="login-btn"
                  disabled={loading}
                  style={{
                    opacity: loading ? 0.7 : 1,
                    cursor: loading
                      ? "wait"
                      : "pointer",
                  }}
                >
                  <span>
                    {loading
                      ? "Creating Account..."
                      : "Create Account"}
                  </span>

                  <span>
                    →
                  </span>
                </button>

              </form>

              {/* BACK TO LOGIN */}

              <div className="signup-link">

                <span>
                  Already have an account?
                </span>

                <button
                  type="button"
                  onClick={openLogin}
                  disabled={loading}
                >
                  Sign In
                </button>

              </div>

              <div className="login-info">
                <span>🔒</span>
                Your information is securely protected
              </div>

            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Auth;