import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* =========================================================
   CPMS LANDING PAGE
========================================================= */

function LandingPage() {
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedFeature(null);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const goLogin = () => {
    navigate("/login");
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="cpms-landing">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav
        className={`landing-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="landing-nav-inner">

          {/* BRAND */}

          <div
            className="landing-brand"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="landing-brand-icon">
              CP
            </div>

            <div className="landing-brand-text">
              <strong>CPMS</strong>
              <span>Campus Placement Management</span>
            </div>
          </div>

          {/* NAVIGATION */}

          <div className="landing-nav-links">
            <button onClick={() => scrollToSection("home")}>
              Home
            </button>

            <button onClick={() => scrollToSection("features")}>
              Features
            </button>

            <button onClick={() => scrollToSection("workflow")}>
              How It Works
            </button>

            <button onClick={() => scrollToSection("roles")}>
              For You
            </button>

            <button onClick={() => scrollToSection("about")}>
              About
            </button>
          </div>

          {/* ACTIONS */}

          <div className="landing-nav-actions">
            <button
              className="landing-login-btn"
              onClick={goLogin}
            >
              Login
            </button>

            <button
              className="landing-primary-btn"
              onClick={goLogin}
            >
              Get Started
              <span>↗</span>
            </button>
          </div>

        </div>
      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="landing-hero"
        id="home"
      >
        <div className="hero-grid-bg"></div>

        <div className="hero-orb hero-orb-one"></div>
        <div className="hero-orb hero-orb-two"></div>

        <div className="landing-hero-container">

          {/* HERO LEFT */}

          <div className="landing-hero-content">

            <div className="landing-eyebrow">
              <span className="eyebrow-dot"></span>
              SMART CAMPUS RECRUITMENT PLATFORM
            </div>

            <h1>
              From Campus
              <br />
              to <span>Career.</span>
              <br />
              All in One Place.
            </h1>

            <p className="landing-hero-description">
              CPMS connects students, teachers and placement
              administrators through one intelligent platform
              designed to make campus recruitment simpler,
              faster and more transparent.
            </p>

            <div className="landing-hero-buttons">

              <button
                className="hero-main-btn"
                onClick={goLogin}
              >
                Explore Opportunities
                <span>→</span>
              </button>

              <button
                className="hero-secondary-btn"
                onClick={() => scrollToSection("features")}
              >
                Discover CPMS
              </button>

            </div>

            <div className="landing-trust-row">

              <div className="trust-item">
                <div className="trust-check">✓</div>
                Centralized Placement
              </div>

              <div className="trust-item">
                <div className="trust-check">✓</div>
                Real-time Tracking
              </div>

              <div className="trust-item">
                <div className="trust-check">✓</div>
                Role-based Access
              </div>

            </div>

          </div>


          {/* =================================================
              HERO DASHBOARD
          ================================================= */}

          <div className="landing-hero-visual">

            <div className="dashboard-back-glow"></div>

            <div className="dashboard-ring dashboard-ring-one"></div>
            <div className="dashboard-ring dashboard-ring-two"></div>

            <div className="placement-dashboard-card">

              {/* Browser */}

              <div className="browser-header">

                <div className="browser-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="browser-address">
                  cpms-campus.edu/dashboard
                </div>

                <div className="browser-profile">
                  JS
                </div>

              </div>


              {/* Dashboard Header */}

              <div className="mini-dashboard-header">

                <div>
                  <span>PLACEMENT OVERVIEW</span>

                  <h3>
                    Dashboard
                  </h3>
                </div>

                <div className="dashboard-live">
                  <span></span>
                  Live
                </div>

              </div>


              {/* Dashboard Stats */}

              <div className="mini-stat-row">

                <MiniStat
                  label="Total Drives"
                  value="24"
                  change="+8.4%"
                  icon="◈"
                  type="blue"
                />

                <MiniStat
                  label="Applications"
                  value="1,284"
                  change="+12.6%"
                  icon="↑"
                  type="purple"
                />

              </div>


              {/* Placement Activity */}

              <div className="mini-chart-card">

                <div className="mini-chart-heading">

                  <div>
                    <span>PLACEMENT ACTIVITY</span>

                    <strong>
                      Applications Overview
                    </strong>
                  </div>

                  <span className="chart-period">
                    2026
                  </span>

                </div>

                <div className="fake-chart">

                  <div className="chart-line chart-line-1"></div>
                  <div className="chart-line chart-line-2"></div>
                  <div className="chart-line chart-line-3"></div>
                  <div className="chart-line chart-line-4"></div>

                  <div className="chart-bars">
                    <div style={{ height: "36%" }}></div>
                    <div style={{ height: "49%" }}></div>
                    <div style={{ height: "43%" }}></div>
                    <div style={{ height: "67%" }}></div>
                    <div style={{ height: "56%" }}></div>
                    <div style={{ height: "78%" }}></div>
                    <div style={{ height: "91%" }}></div>
                  </div>

                  <div className="chart-labels">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                  </div>

                </div>

              </div>


              {/* Recent Application */}

              <div className="mini-application-card">

                <div className="mini-company-logo">
                  M
                </div>

                <div className="mini-company-info">

                  <strong>
                    Software Engineer
                  </strong>

                  <span>
                    Microsoft · ₹12 LPA
                  </span>

                </div>

                <div className="mini-status">
                  Shortlisted
                </div>

              </div>

            </div>


            {/* Floating Notification */}

            <div className="floating-card floating-card-one">

              <div className="floating-icon green">
                ✓
              </div>

              <div>
                <strong>
                  Application Submitted
                </strong>

                <span>
                  Just now
                </span>
              </div>

            </div>


            {/* Floating Interview */}

            <div className="floating-card floating-card-two">

              <div className="floating-icon purple">
                ★
              </div>

              <div>
                <strong>
                  Interview Scheduled
                </strong>

                <span>
                  Microsoft · 11:00 AM
                </span>
              </div>

            </div>


            {/* Floating Analytics */}

            <div className="floating-card floating-card-three">

              <div className="floating-icon blue">
                ↑
              </div>

              <div>
                <strong>
                  Placement Rate
                </strong>

                <span>
                  +18.4% growth
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          TRUST / STATS
      ===================================================== */}

      <section className="landing-stats">

        <div className="landing-stats-container">

          <LandingStat
            number="500+"
            label="Students Registered"
          />

          <LandingStat
            number="50+"
            label="Recruiting Companies"
          />

          <LandingStat
            number="100+"
            label="Placement Drives"
          />

          <LandingStat
            number="85%"
            label="Placement Success"
          />

        </div>

      </section>


      
{/* =====================================================
    WHY CPMS
===================================================== */}

<section className="landing-intro">

  <div className="intro-bg-circle intro-circle-one"></div>
  <div className="intro-bg-circle intro-circle-two"></div>

  <div className="intro-container">

    {/* LEFT CONTENT */}
    <div className="intro-content">

      <div className="intro-label">
        <span className="intro-label-dot"></span>
        WHY CPMS?
      </div>

      <h2>
        One connected system for
        <span> the complete placement journey.</span>
      </h2>

      <p>
        Traditional placement processes often rely on scattered
        spreadsheets, emails, forms and disconnected communication.
        CPMS brings students, teachers and administrators together
        in one organized digital ecosystem.
      </p>

      <div className="intro-points">

        <div className="intro-point">
          <div className="intro-point-icon">✓</div>
          <div>
            <strong>Everything in one place</strong>
            <span>Drives, applications and placement data.</span>
          </div>
        </div>

        <div className="intro-point">
          <div className="intro-point-icon">↗</div>
          <div>
            <strong>Real-time visibility</strong>
            <span>Track every stage of the recruitment journey.</span>
          </div>
        </div>

        <div className="intro-point">
          <div className="intro-point-icon">◈</div>
          <div>
            <strong>Built for every role</strong>
            <span>Students, teachers and administrators.</span>
          </div>
        </div>

      </div>

    </div>


    {/* RIGHT VISUAL */}
    <div className="intro-visual">

      <div className="intro-card-main">

        <div className="intro-card-header">

          <div>
            <span>CPMS PLATFORM</span>
            <h3>Placement Journey</h3>
          </div>

          <div className="intro-live">
            <span></span>
            Live
          </div>

        </div>


        <div className="intro-progress">

          <div className="intro-progress-line"></div>

          <div className="intro-step active">
            <div className="intro-step-icon">⌕</div>
            <div>
              <strong>Explore</strong>
              <span>Placement Drives</span>
            </div>
          </div>

          <div className="intro-step active">
            <div className="intro-step-icon">↗</div>
            <div>
              <strong>Apply</strong>
              <span>Submit Application</span>
            </div>
          </div>

          <div className="intro-step active">
            <div className="intro-step-icon">✓</div>
            <div>
              <strong>Shortlist</strong>
              <span>Candidate Review</span>
            </div>
          </div>

          <div className="intro-step">
            <div className="intro-step-icon">★</div>
            <div>
              <strong>Placement</strong>
              <span>Successful Selection</span>
            </div>
          </div>

        </div>

      </div>


      {/* FLOATING CARD */}
      <div className="intro-floating-card intro-floating-one">

        <div className="intro-floating-icon blue">
          ✓
        </div>

        <div>
          <strong>Applications</strong>
          <span>Centralized tracking</span>
        </div>

      </div>


      <div className="intro-floating-card intro-floating-two">

        <div className="intro-floating-icon green">
          ↗
        </div>

        <div>
          <strong>85%</strong>
          <span>Placement Success</span>
        </div>

      </div>

    </div>

  </div>

</section>

      {/* =====================================================
          FEATURES
      ===================================================== */}

      <section
        className="landing-features"
        id="features"
      >

        <div className="section-background-number">
          01
        </div>

        <div className="landing-section-heading">

          <span>
            PLATFORM FEATURES
          </span>

          <h2>
            Everything You Need for
            <br />
            <strong>Smarter Placements</strong>
          </h2>

          <p>
            Powerful tools designed to simplify every stage of
            campus recruitment — from opportunity discovery to
            final selection.
          </p>

        </div>


        <div className="feature-grid">

          <FeatureCard
            icon="◈"
            title="Placement Drives"
            description="Discover and manage active placement opportunities with company details, roles, packages and eligibility criteria."
            type="blue"
            number="01"
            onLearnMore={setSelectedFeature}
            details="CPMS provides a centralized placement-drive workspace where students can discover relevant opportunities while teachers and administrators can monitor and organize placement drives."
            benefits={[
              "Company and role information",
              "Package and eligibility details",
              "Application deadlines",
              "Drive status and updates",
              "Centralized opportunity discovery",
            ]}
            value="Students spend less time searching through scattered information and more time preparing for opportunities that match their profile."
            audience="Students, teachers and placement teams"
          />


          <FeatureCard
            icon="✓"
            title="Application Tracking"
            description="Apply to opportunities and track every stage of your application from submitted to selected."
            type="green"
            number="02"
            onLearnMore={setSelectedFeature}
            details="CPMS gives students a clear view of every application and its current recruitment stage."
            benefits={[
              "Application status visibility",
              "Submitted and shortlisted stages",
              "Selection tracking",
              "Application history",
              "Recruitment progress visibility",
            ]}
            value="Students always know where they stand and can stay focused on the next step of their placement journey."
            audience="Students and placement administrators"
          />


          <FeatureCard
  icon="◆"
  title="Teacher Placement Monitoring"
  description="Monitor assigned students, track placement registrations and stay updated on student progress."
  type="purple"
  number="03"
  onLearnMore={setSelectedFeature}
  details="CPMS gives teachers a dedicated workspace to monitor their assigned students, view placement-drive registrations and identify students who need follow-up."
  benefits={[
    "View assigned students",
    "Track company-wise registrations",
    "Monitor registered and pending students",
    "Check placement-drive activity",
    "Support students throughout the process",
  ]}
  value="Teachers get real-time visibility into their students' placement activity, making it easier to identify pending registrations and provide timely guidance."
  audience="Teachers and placement coordinators"
/>


          <FeatureCard
            icon="◷"
            title="Interview Scheduling"
            description="Schedule interviews, manage upcoming rounds and keep students updated in real time."
            type="orange"
            number="04"
            onLearnMore={setSelectedFeature}
            details="CPMS keeps interview schedules, recruitment rounds and candidate updates organized in one place."
            benefits={[
              "Upcoming interview visibility",
              "Recruitment-round organization",
              "Schedule tracking",
              "Interview status updates",
              "Clear candidate communication",
            ]}
            value="Better scheduling means fewer missed updates and a smoother recruitment experience for students and teachers."
            audience="Students, teachers and coordinators"
          />


          <FeatureCard
            icon="▤"
            title="Placement Analytics"
            description="Monitor applications, placement performance, recruitment activity and success statistics."
            type="cyan"
            number="05"
            onLearnMore={setSelectedFeature}
            details="CPMS transforms placement activity into useful insights that help administrators understand recruitment performance."
            benefits={[
              "Application metrics",
              "Placement performance",
              "Drive-level statistics",
              "Recruitment activity",
              "Success-rate reporting",
            ]}
            value="Data-driven visibility helps placement departments identify trends, evaluate outcomes and make informed decisions."
            audience="Administrators and placement departments"
          />


          <FeatureCard
            icon="♙"
            title="Role-Based Access"
            description="Dedicated dashboards and permissions for students, teachers and administrators."
            type="pink"
            number="06"
            onLearnMore={setSelectedFeature}
            details="Each CPMS user gets an experience designed around their responsibilities and access level."
            benefits={[
              "Student dashboard",
              "Teacher dashboard",
              "Administrator controls",
              "Role-specific features",
              "Focused user experience",
            ]}
            value="Showing each user the tools they actually need makes CPMS easier to navigate and manage."
            audience="Students, teachers and administrators"
          />

        </div>

      </section>


      {/* =====================================================
          BENEFITS
      ===================================================== */}

      <section className="benefits-section">

        <div className="benefits-container">

          <div className="benefits-heading">

            <span>
              THE CPMS ADVANTAGE
            </span>

            <h2>
              Built to make
              <br />
              placement management <strong>better.</strong>
            </h2>

            <p>
              CPMS combines organization, transparency and
              real-time visibility to create a smoother campus
              recruitment experience.
            </p>

          </div>


          <div className="benefits-grid">

            <BenefitCard
              icon="⚡"
              title="Faster Process"
              text="Reduce repetitive manual work and keep important recruitment information organized."
            />

            <BenefitCard
              icon="◉"
              title="Better Visibility"
              text="Track drives, applications, interviews and placements from one centralized system."
            />

            <BenefitCard
              icon="↗"
              title="Data-Driven Decisions"
              text="Use placement insights and analytics to understand performance and improve outcomes."
            />

            <BenefitCard
              icon="⌘"
              title="Connected Experience"
              text="Bring students, teachers and administrators into one shared recruitment ecosystem."
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          WORKFLOW
      ===================================================== */}

      <section
        className="landing-workflow"
        id="workflow"
      >

        <div className="landing-section-heading">

          <span>
            SIMPLE RECRUITMENT WORKFLOW
          </span>

          <h2>
            From Application to
            <br />
            <strong>Placement</strong>
          </h2>

          <p>
            One connected workflow for every stage of campus
            recruitment.
          </p>

        </div>


        <div className="workflow-container">

          <WorkflowStep
            number="01"
            title="Explore Drives"
            description="Discover placement opportunities matching your profile and eligibility."
            icon="⌕"
          />

          <div className="workflow-arrow">
            →
          </div>

          <WorkflowStep
            number="02"
            title="Apply"
            description="Submit applications and keep track of your recruitment journey."
            icon="↗"
          />

          <div className="workflow-arrow">
            →
          </div>

          <WorkflowStep
            number="03"
            title="Shortlist"
            description="Teachers review applications and shortlist suitable candidates."
            icon="✓"
          />

          <div className="workflow-arrow">
            →
          </div>

          <WorkflowStep
            number="04"
            title="Interview"
            description="Attend interviews and recruitment rounds scheduled through CPMS."
            icon="◷"
          />

          <div className="workflow-arrow">
            →
          </div>

          <WorkflowStep
            number="05"
            title="Selection"
            description="Selected candidates successfully complete their placement journey."
            icon="★"
          />

        </div>

      </section>


      {/* =====================================================
          ROLE SECTION
      ===================================================== */}

      <section
        className="landing-roles"
        id="roles"
      >

        <div className="roles-container">

          <div className="roles-content">

            <span className="role-section-label">
              ONE PLATFORM · THREE EXPERIENCES
            </span>

            <h2>
              Built for Everyone
              <br />
              in the Placement Ecosystem.
            </h2>

            <p>
  Whether you are looking for your next opportunity,
  mentoring students or managing the complete placement
  process, CPMS gives you the right tools for your role.
</p>

            <button
              className="roles-button"
              onClick={goLogin}
            >
              Enter CPMS
              <span>→</span>
            </button>

          </div>


          <div className="roles-cards">

            <RoleCard
              number="01"
              title="Students"
              description="Find opportunities, apply to drives, manage your profile and track your recruitment journey."
              features={[
                "Browse Placement Drives",
                "Track Applications",
                "Manage Resume & Skills",
              ]}
            />

            <RoleCard 
  number="02" 
  title="Teachers" 
  description="Monitor assigned students, track placement registrations and help students stay updated throughout the placement process." 
  features={[ 
    "Monitor Students", 
    "Track Registrations", 
    "View Placement Updates", 
  ]} 
/>

            <RoleCard
              number="03"
              title="Administrators"
              description="Monitor the complete placement ecosystem with centralized data, analytics and reports."
              features={[
                "Monitor Placements",
                "Manage Students & Teachers",
                "View Analytics & Reports",
              ]}
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT / PLATFORM HIGHLIGHTS
      ===================================================== */}

      <section
        className="platform-section"
        id="about"
      >

        <div className="platform-container">

          <div className="platform-visual">

            <div className="platform-main-card">

              <div className="platform-card-header">
                <div>
                  <span>CPMS PLATFORM</span>
                  <h3>Placement Control Center</h3>
                </div>

                <div className="platform-secure">
                  ● Secure
                </div>
              </div>

              <div className="platform-progress">

                <div className="progress-heading">
                  <span>Placement Journey</span>
                  <strong>82%</strong>
                </div>

                <div className="progress-track">
                  <div className="progress-value"></div>
                </div>

              </div>

              <div className="platform-mini-grid">

                <div>
                  <span>Applications</span>
                  <strong>1,284</strong>
                </div>

                <div>
                  <span>Shortlisted</span>
                  <strong>326</strong>
                </div>

                <div>
                  <span>Interviews</span>
                  <strong>184</strong>
                </div>

                <div>
                  <span>Selected</span>
                  <strong>96</strong>
                </div>

              </div>

              <div className="platform-activity">

                <div className="activity-title">
                  Recent Activity
                </div>

                <ActivityRow
                  icon="✓"
                  title="Application shortlisted"
                  subtitle="Software Engineer · Microsoft"
                />

                <ActivityRow
                  icon="◷"
                  title="Interview scheduled"
                  subtitle="Data Analyst · Deloitte"
                />

                <ActivityRow
                  icon="★"
                  title="Candidate selected"
                  subtitle="Frontend Developer · Infosys"
                />

              </div>

            </div>

          </div>


          <div className="platform-content">

            <span>
              CENTRALIZED PLACEMENT ECOSYSTEM
            </span>

            <h2>
              Everything connected.
              <br />
              <strong>Nothing scattered.</strong>
            </h2>

            <p>
              CPMS creates a single source of truth for your
              campus recruitment process. From student profiles
              and company drives to applications, interviews and
              final placements, everything stays organized.
            </p>

            <div className="platform-checks">

              <div>
                <span>✓</span>
                Centralized student information
              </div>

              <div>
                <span>✓</span>
                Organized company recruitment
              </div>

              <div>
                <span>✓</span>
                Real-time application visibility
              </div>

              <div>
                <span>✓</span>
                Placement performance insights
              </div>

            </div>

            <button
              className="platform-button"
              onClick={goLogin}
            >
              Explore CPMS
              <span>↗</span>
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURE MODAL
      ===================================================== */}

      {selectedFeature && (

        <div
          className="feature-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feature-modal-title"
          onMouseDown={(event) => {

            if (event.target === event.currentTarget) {
              setSelectedFeature(null);
            }

          }}
        >

          <div className="feature-modal">

            <button
              className="feature-modal-close"
              aria-label="Close feature details"
              onClick={() => setSelectedFeature(null)}
            >
              ×
            </button>


            <div
              className={`feature-modal-icon ${selectedFeature.type}`}
            >
              {selectedFeature.icon}
            </div>


            <div className="feature-modal-kicker">
              FEATURE {selectedFeature.number}
            </div>


            <h2 id="feature-modal-title">
              {selectedFeature.title}
            </h2>


            <p className="feature-modal-description">
              {selectedFeature.details}
            </p>


            <div className="feature-modal-grid">

              <div className="feature-modal-panel">

                <span>
                  KEY CAPABILITIES
                </span>

                <ul>

                  {selectedFeature.benefits.map(
                    (benefit) => (
                      <li key={benefit}>
                        <b>✓</b>
                        {benefit}
                      </li>
                    )
                  )}

                </ul>

              </div>


              <div
                className="
                  feature-modal-panel
                  feature-modal-panel-accent
                "
              >

                <span>
                  WHY IT MATTERS
                </span>

                <p>
                  {selectedFeature.value}
                </p>

                <div className="feature-modal-audience">

                  <small>
                    Designed for
                  </small>

                  <strong>
                    {selectedFeature.audience}
                  </strong>

                </div>

              </div>

            </div>


            <div className="feature-modal-footer">

              <div>

                <strong>
                  Ready to use CPMS?
                </strong>

                <span>
                  Sign in to access the complete platform.
                </span>

              </div>

              <button
                className="feature-modal-action"
                onClick={goLogin}
              >
                Get Started
                <span>→</span>
              </button>

            </div>

          </div>

        </div>
      )}


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="landing-cta">

        <div className="cta-glow"></div>

        <div className="landing-cta-content">

          <div className="cta-badge">
            <span></span>
            READY TO GET STARTED?
          </div>

          <h2>
            Make Campus Recruitment
            <br />
            <strong>Simple, Connected & Efficient.</strong>
          </h2>

          <p>
            Bring students, teachers and administrators
            together with one centralized placement
            management system.
          </p>

          <button
            className="cta-button"
            onClick={goLogin}
          >
            Enter CPMS
            <span>↗</span>
          </button>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="landing-footer">

        <div className="footer-main">

          <div className="footer-brand">

            <div
              className="landing-brand"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
            >

              <div className="landing-brand-icon">
                CP
              </div>

              <div className="landing-brand-text">

                <strong>
                  CPMS
                </strong>

                <span>
                  Campus Placement Management
                </span>

              </div>

            </div>

            <p>
              A centralized platform designed to simplify
              campus recruitment and connect students with
              meaningful career opportunities.
            </p>

          </div>


          <div className="footer-column">

            <h4>
              Platform
            </h4>

            <button onClick={() => scrollToSection("features")}>
              Features
            </button>

            <button onClick={() => scrollToSection("workflow")}>
              How It Works
            </button>

            <button onClick={() => scrollToSection("about")}>
              About CPMS
            </button>

          </div>


          <div className="footer-column">

            <h4>
              Access
            </h4>

            <button onClick={goLogin}>
              Student Login
            </button>

            <button onClick={goLogin}>
              Teacher Login
            </button>

            <button onClick={goLogin}>
              Admin Login
            </button>

          </div>


          <div className="footer-column">

            <h4>
              System
            </h4>

            <span>
              Secure Access
            </span>

            <span>
              Real-time Tracking
            </span>

            <span>
              Centralized Data
            </span>

            <span>
              Placement Analytics
            </span>

          </div>

        </div>


        <div className="footer-bottom">

          <span>
            © 2026 CPMS. All rights reserved.
          </span>

          <span>
            Campus Placement Management System
          </span>

        </div>

      </footer>


      <style>{landingCSS}</style>

    </div>
  );
}


/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({
  label,
  value,
  change,
  icon,
  type,
}) {
  return (
    <div className="mini-stat-card">

      <div className="mini-stat-top">

        <span>
          {label}
        </span>

        <div className={`mini-stat-icon ${type}`}>
          {icon}
        </div>

      </div>

      <strong>
        {value}
      </strong>

      <small>
        <b>{change}</b> this month
      </small>

    </div>
  );
}


/* =========================================================
   LANDING STAT
========================================================= */

function LandingStat({
  number,
  label,
}) {
  return (
    <div className="landing-stat">

      <strong>
        {number}
      </strong>

      <span>
        {label}
      </span>

    </div>
  );
}


/* =========================================================
   FEATURE CARD
========================================================= */

function FeatureCard({
  icon,
  title,
  description,
  type,
  number,
  onLearnMore,
  details,
  benefits,
  value,
  audience,
}) {

  const openFeature = () => {
    onLearnMore({
      icon,
      title,
      description,
      type,
      number,
      details,
      benefits,
      value,
      audience,
    });
  };

  return (
    <article
      className="feature-card"
      tabIndex={0}
      onKeyDown={(event) => {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          openFeature();
        }

      }}
    >

      <div className="feature-card-number">
        {number}
      </div>

      <div className={`feature-icon ${type}`}>
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

      <button
        type="button"
        className="feature-link"
        onClick={openFeature}
      >
        Learn more
        <span>↗</span>
      </button>

    </article>
  );
}


/* =========================================================
   BENEFIT CARD
========================================================= */

function BenefitCard({
  icon,
  title,
  text,
}) {
  return (
    <div className="benefit-card">

      <div className="benefit-icon">
        {icon}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

    </div>
  );
}


/* =========================================================
   WORKFLOW STEP
========================================================= */

function WorkflowStep({
  number,
  title,
  description,
  icon,
}) {
  return (
    <div className="workflow-step">

      <div className="workflow-icon">

        {icon}

        <span>
          {number}
        </span>

      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

    </div>
  );
}


/* =========================================================
   ROLE CARD
========================================================= */

function RoleCard({
  number,
  title,
  description,
  features,
}) {
  return (
    <div className="role-card">

      <div className="role-card-top">

        <span>
          {number}
        </span>

        <div className="role-card-arrow">
          ↗
        </div>

      </div>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

      <div className="role-features">

        {features.map((feature) => (

          <div
            className="role-feature"
            key={feature}
          >

            <span>
              ✓
            </span>

            {feature}

          </div>

        ))}

      </div>

    </div>
  );
}


/* =========================================================
   ACTIVITY ROW
========================================================= */

function ActivityRow({
  icon,
  title,
  subtitle,
}) {
  return (
    <div className="activity-row">

      <div className="activity-icon">
        {icon}
      </div>

      <div className="activity-info">

        <strong>
          {title}
        </strong>

        <span>
          {subtitle}
        </span>

      </div>

      <div className="activity-dot"></div>

    </div>
  );
}


/* =========================================================
   CSS
========================================================= */

const landingCSS = `

/* =========================================================
   GLOBAL
========================================================= */

*{
  box-sizing:border-box;
}

html{
  scroll-behavior:smooth;
}

body{
  margin:0;
}

button,
a{
  -webkit-tap-highlight-color:transparent;
}

.cpms-landing{
  min-height:100vh;
  background:#ffffff;
  color:#172033;

  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  overflow-x:hidden;
}

button{
  font-family:inherit;
}


/* =========================================================
   NAVBAR
========================================================= */

.landing-navbar{
  position:sticky;
  top:0;
  z-index:1000;

  height:76px;

  background:rgba(255,255,255,.82);

  border-bottom:1px solid rgba(226,232,240,.7);

  backdrop-filter:blur(18px);

  transition:.25s ease;
}

.landing-navbar.navbar-scrolled{
  background:rgba(255,255,255,.96);

  box-shadow:
    0 8px 30px rgba(15,23,42,.06);
}

.landing-nav-inner{
  width:min(1180px,calc(100% - 40px));

  height:100%;

  margin:auto;

  display:flex;
  align-items:center;
  justify-content:space-between;

  gap:30px;
}

.landing-brand{
  display:flex;
  align-items:center;
  gap:11px;

  cursor:pointer;
}

.landing-brand-icon{
  width:42px;
  height:42px;

  border-radius:12px;

  display:flex;
  align-items:center;
  justify-content:center;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  color:#fff;

  font-size:13px;
  font-weight:900;

  box-shadow:
    0 8px 20px rgba(37,99,235,.22);
}

.landing-brand-text strong{
  display:block;

  color:#0f172a;

  font-size:16px;
  letter-spacing:.2px;
}

.landing-brand-text span{
  display:block;

  margin-top:2px;

  color:#94a3b8;

  font-size:9px;
}

.landing-nav-links{
  display:flex;
  align-items:center;
  gap:30px;
}

.landing-nav-links button{
  position:relative;

  border:0;
  background:transparent;

  color:#64748b;

  font-size:13px;
  font-weight:600;

  cursor:pointer;

  padding:8px 0;

  transition:.2s ease;
}

.landing-nav-links button:after{
  content:"";

  position:absolute;

  left:0;
  bottom:0;

  width:0;
  height:2px;

  border-radius:20px;

  background:#2563eb;

  transition:.25s ease;
}

.landing-nav-links button:hover{
  color:#2563eb;
}

.landing-nav-links button:hover:after{
  width:100%;
}

.landing-nav-actions{
  display:flex;
  align-items:center;
  gap:9px;
}

.landing-login-btn{
  border:0;
  background:transparent;

  color:#475569;

  padding:10px 14px;

  border-radius:8px;

  font-size:13px;
  font-weight:700;

  cursor:pointer;

  transition:.2s ease;
}

.landing-login-btn:hover{
  background:#f8fafc;
  color:#2563eb;
}

.landing-primary-btn{
  border:0;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  color:#fff;

  padding:11px 16px;

  border-radius:9px;

  font-size:13px;
  font-weight:700;

  cursor:pointer;

  display:flex;
  align-items:center;
  gap:8px;

  box-shadow:
    0 8px 20px rgba(37,99,235,.18);

  transition:.2s ease;
}

.landing-primary-btn:hover{
  transform:translateY(-2px);

  box-shadow:
    0 12px 25px rgba(37,99,235,.25);
}


/* =========================================================
   HERO
========================================================= */

.landing-hero{
  position:relative;

  min-height:650px;

  overflow:hidden;

  background:
    radial-gradient(
      circle at 78% 38%,
      rgba(219,234,254,.95),
      transparent 30%
    ),
    linear-gradient(
      180deg,
      #f8fbff 0%,
      #ffffff 100%
    );
}

.hero-grid-bg{
  position:absolute;
  inset:0;

  background-image:
    linear-gradient(
      rgba(37,99,235,.035) 1px,
      transparent 1px
    ),
    linear-gradient(
      90deg,
      rgba(37,99,235,.035) 1px,
      transparent 1px
    );

  background-size:45px 45px;

  mask-image:
    linear-gradient(
      to bottom,
      black,
      transparent 85%
    );
}

.hero-orb{
  position:absolute;

  border-radius:50%;

  pointer-events:none;
}

.hero-orb-one{
  width:350px;
  height:350px;

  right:-180px;
  top:40px;

  border:1px solid rgba(37,99,235,.1);
}

.hero-orb-two{
  width:220px;
  height:220px;

  left:-130px;
  bottom:-70px;

  background:rgba(219,234,254,.35);

  filter:blur(45px);
}

.landing-hero-container{
  width:min(1180px,calc(100% - 40px));

  min-height:650px;

  margin:auto;

  display:grid;

  grid-template-columns:
    minmax(0,1fr)
    minmax(0,1fr);

  align-items:center;

  gap:65px;

  position:relative;

  z-index:2;

  padding:80px 0;
}

.landing-hero-content{
  max-width:570px;
}

.landing-eyebrow{
  display:inline-flex;

  align-items:center;

  gap:9px;

  padding:8px 13px;

  border:1px solid #dbeafe;

  border-radius:30px;

  background:rgba(239,246,255,.85);

  color:#2563eb;

  font-size:10px;
  font-weight:800;

  letter-spacing:1px;
}

.eyebrow-dot{
  width:7px;
  height:7px;

  border-radius:50%;

  background:#2563eb;

  box-shadow:
    0 0 0 4px rgba(37,99,235,.09);
}

.landing-hero h1{
  margin:24px 0 20px;

  color:#0f172a;

  font-size:58px;

  line-height:1.04;

  letter-spacing:-3px;

  font-weight:850;
}

.landing-hero h1 span{
  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  -webkit-background-clip:text;
  background-clip:text;

  color:transparent;
}

.landing-hero-description{
  max-width:540px;

  margin:0;

  color:#64748b;

  font-size:15px;

  line-height:1.8;
}

.landing-hero-buttons{
  display:flex;

  gap:11px;

  margin-top:32px;
}

.hero-main-btn,
.hero-secondary-btn{
  padding:14px 20px;

  border-radius:10px;

  font-size:13px;
  font-weight:700;

  cursor:pointer;

  transition:.2s ease;
}

.hero-main-btn{
  border:0;

  color:#fff;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  box-shadow:
    0 12px 25px rgba(37,99,235,.22);

  display:flex;
  align-items:center;
  gap:10px;
}

.hero-main-btn:hover{
  transform:translateY(-2px);

  box-shadow:
    0 16px 30px rgba(37,99,235,.28);
}

.hero-secondary-btn{
  border:1px solid #dbe3ef;

  color:#334155;

  background:#fff;
}

.hero-secondary-btn:hover{
  border-color:#bfdbfe;

  color:#2563eb;

  background:#f8fbff;

  transform:translateY(-2px);
}

.landing-trust-row{
  display:flex;

  flex-wrap:wrap;

  gap:20px;

  margin-top:30px;
}

.trust-item{
  display:flex;

  align-items:center;

  gap:7px;

  color:#64748b;

  font-size:11px;

  font-weight:600;
}

.trust-check{
  width:18px;
  height:18px;

  border-radius:50%;

  background:#dcfce7;

  color:#15803d;

  display:flex;
  align-items:center;
  justify-content:center;

  font-size:10px;
  font-weight:900;
}


/* =========================================================
   HERO DASHBOARD
========================================================= */

.landing-hero-visual{
  position:relative;

  min-height:510px;

  display:flex;

  align-items:center;
  justify-content:center;
}

.dashboard-back-glow{
  position:absolute;

  width:430px;
  height:430px;

  background:
    radial-gradient(
      circle,
      rgba(96,165,250,.38),
      transparent 65%
    );

  filter:blur(25px);
}

.dashboard-ring{
  position:absolute;

  border-radius:50%;

  border:1px solid rgba(37,99,235,.1);
}

.dashboard-ring-one{
  width:500px;
  height:500px;
}

.dashboard-ring-two{
  width:370px;
  height:370px;
}

.placement-dashboard-card{
  position:relative;

  z-index:3;

  width:460px;

  padding:0 20px 20px;

  border-radius:20px;

  background:rgba(255,255,255,.94);

  border:1px solid rgba(226,232,240,.95);

  box-shadow:
    0 35px 90px rgba(15,23,42,.13),
    0 8px 30px rgba(15,23,42,.05);

  backdrop-filter:blur(20px);
}

.browser-header{
  height:38px;

  margin:0 -20px 20px;

  padding:0 14px;

  border-bottom:1px solid #edf1f5;

  display:flex;

  align-items:center;
  justify-content:space-between;
}

.browser-dots{
  display:flex;
  gap:5px;
}

.browser-dots span{
  width:6px;
  height:6px;

  border-radius:50%;

  background:#cbd5e1;
}

.browser-address{
  padding:5px 55px;

  border-radius:6px;

  background:#f8fafc;

  color:#94a3b8;

  font-size:8px;
}

.browser-profile{
  width:23px;
  height:23px;

  border-radius:7px;

  display:flex;

  align-items:center;
  justify-content:center;

  background:#eff6ff;

  color:#2563eb;

  font-size:8px;
  font-weight:900;
}

.mini-dashboard-header{
  display:flex;

  justify-content:space-between;

  align-items:flex-start;

  margin-bottom:18px;
}

.mini-dashboard-header span{
  display:block;

  color:#94a3b8;

  font-size:8px;
  font-weight:800;

  letter-spacing:1px;
}

.mini-dashboard-header h3{
  margin:5px 0 0;

  color:#172033;

  font-size:16px;
}

.dashboard-live{
  display:flex;

  align-items:center;

  gap:6px;

  padding:6px 9px;

  background:#f0fdf4;

  color:#15803d;

  border-radius:20px;

  font-size:9px;

  font-weight:700;
}

.dashboard-live span{
  width:6px;
  height:6px;

  border-radius:50%;

  background:#22c55e;

  box-shadow:
    0 0 0 4px rgba(34,197,94,.08);
}


/* =========================================================
   MINI STATS
========================================================= */

.mini-stat-row{
  display:grid;

  grid-template-columns:1fr 1fr;

  gap:10px;

  margin-bottom:10px;
}

.mini-stat-card{
  padding:14px;

  background:
    linear-gradient(
      145deg,
      #ffffff,
      #f8fafc
    );

  border:1px solid #edf1f5;

  border-radius:12px;
}

.mini-stat-top{
  display:flex;

  align-items:center;

  justify-content:space-between;
}

.mini-stat-card span{
  color:#94a3b8;

  font-size:10px;
}

.mini-stat-icon{
  width:25px;
  height:25px;

  display:flex;

  align-items:center;
  justify-content:center;

  border-radius:7px;

  font-size:10px;
  font-weight:900;
}

.mini-stat-icon.blue{
  background:#dbeafe;
  color:#2563eb;
}

.mini-stat-icon.purple{
  background:#ede9fe;
  color:#7c3aed;
}

.mini-stat-card strong{
  display:block;

  color:#172033;

  margin-top:6px;

  font-size:23px;
}

.mini-stat-card small{
  display:block;

  margin-top:4px;

  color:#94a3b8;

  font-size:9px;
}

.mini-stat-card small b{
  color:#16a34a;
}


/* =========================================================
   CHART
========================================================= */

.mini-chart-card{
  padding:15px;

  border:1px solid #edf1f5;

  border-radius:12px;

  background:#fff;
}

.mini-chart-heading{
  display:flex;

  align-items:flex-start;

  justify-content:space-between;
}

.mini-chart-heading span{
  display:block;

  color:#94a3b8;

  font-size:8px;
  font-weight:800;

  letter-spacing:.8px;
}

.mini-chart-heading strong{
  display:block;

  color:#172033;

  font-size:11px;

  margin-top:4px;
}

.chart-period{
  padding:5px 8px;

  border-radius:5px;

  background:#f8fafc;

  color:#64748b!important;

  font-size:9px!important;

  letter-spacing:0!important;
}

.fake-chart{
  height:135px;

  margin-top:11px;

  position:relative;
}

.chart-line{
  position:absolute;

  left:0;
  right:0;

  border-top:1px dashed #e8edf3;
}

.chart-line-1{top:20%;}
.chart-line-2{top:42%;}
.chart-line-3{top:64%;}
.chart-line-4{top:86%;}

.chart-bars{
  position:absolute;

  left:15px;
  right:15px;
  bottom:17px;

  height:100%;

  display:flex;

  align-items:flex-end;

  justify-content:space-around;

  gap:10px;
}

.chart-bars div{
  width:28px;

  min-height:15px;

  border-radius:6px 6px 2px 2px;

  background:
    linear-gradient(
      180deg,
      #60a5fa,
      #2563eb
    );

  opacity:.9;

  transition:.3s ease;
}

.chart-bars div:hover{
  transform:scaleY(1.06);
}

.chart-labels{
  position:absolute;

  bottom:-1px;

  left:15px;
  right:15px;

  display:flex;

  justify-content:space-between;

  color:#cbd5e1;

  font-size:7px;
}


/* =========================================================
   APPLICATION
========================================================= */

.mini-application-card{
  margin-top:10px;

  padding:12px;

  border:1px solid #edf1f5;

  border-radius:11px;

  display:flex;

  align-items:center;

  gap:10px;
}

.mini-company-logo{
  width:36px;
  height:36px;

  border-radius:9px;

  display:flex;

  align-items:center;
  justify-content:center;

  background:#eff6ff;

  color:#2563eb;

  font-weight:900;

  font-size:14px;
}

.mini-company-info{
  flex:1;
}

.mini-company-info strong{
  display:block;

  color:#172033;

  font-size:10px;
}

.mini-company-info span{
  display:block;

  color:#94a3b8;

  margin-top:3px;

  font-size:8px;
}

.mini-status{
  padding:6px 8px;

  border-radius:5px;

  background:#dcfce7;

  color:#15803d;

  font-size:8px;

  font-weight:800;
}


/* =========================================================
   FLOATING CARDS
========================================================= */

.floating-card{
  position:absolute;

  z-index:5;

  display:flex;

  align-items:center;

  gap:9px;

  padding:11px 13px;

  background:rgba(255,255,255,.95);

  border:1px solid #e7ecf3;

  border-radius:11px;

  box-shadow:
    0 15px 35px rgba(15,23,42,.1);

  backdrop-filter:blur(10px);

  animation:
    floatingCard 4s ease-in-out infinite;
}

@keyframes floatingCard{

  0%,
  100%{
    transform:translateY(0);
  }

  50%{
    transform:translateY(-8px);
  }

}

.floating-card strong{
  display:block;

  color:#172033;

  font-size:9px;
}

.floating-card span{
  display:block;

  color:#94a3b8;

  font-size:8px;

  margin-top:3px;
}

.floating-card-one{
  left:-15px;
  top:90px;
}

.floating-card-two{
  right:-15px;
  bottom:95px;

  animation-delay:1s;
}

.floating-card-three{
  left:10px;
  bottom:25px;

  animation-delay:2s;
}

.floating-icon{
  width:29px;
  height:29px;

  border-radius:8px;

  display:flex;

  align-items:center;
  justify-content:center;

  font-size:11px;

  font-weight:900;
}

.floating-icon.green{
  background:#dcfce7;
  color:#15803d;
}

.floating-icon.purple{
  background:#ede9fe;
  color:#7c3aed;
}

.floating-icon.blue{
  background:#dbeafe;
  color:#2563eb;
}


/* =========================================================
   STATS
========================================================= */

.landing-stats{
  border-top:1px solid #edf1f5;
  border-bottom:1px solid #edf1f5;

  background:#fff;
}

.landing-stats-container{
  width:min(1050px,calc(100% - 40px));

  margin:auto;

  display:grid;

  grid-template-columns:repeat(4,1fr);
}

.landing-stat{
  padding:32px 20px;

  text-align:center;

  border-right:1px solid #edf1f5;

  transition:.2s ease;
}

.landing-stat:hover{
  background:#f8fbff;
}

.landing-stat:last-child{
  border-right:0;
}

.landing-stat strong{
  display:block;

  color:#172033;

  font-size:30px;

  letter-spacing:-1px;
}

.landing-stat span{
  display:block;

  color:#94a3b8;

  font-size:11px;

  margin-top:5px;
}


/* =========================================================
   INTRO
========================================================= */

.landing-intro{
  padding:90px 20px 50px;

  background:#fff;
}

.intro-container{
  width:min(1050px,100%);

  margin:auto;

  display:grid;

  grid-template-columns:.5fr 1.5fr;

  gap:60px;

  align-items:start;
}

.intro-label{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.5px;
}

.intro-content h2{
  margin:0;

  color:#0f172a;

  font-size:39px;

  line-height:1.15;

  letter-spacing:-1.5px;
}

.intro-content h2 span{
  color:#2563eb;
}

.intro-content p{
  max-width:720px;

  margin:18px 0 0;

  color:#64748b;

  font-size:14px;

  line-height:1.8;
}


/* =========================================================
   SECTION HEADING
========================================================= */

.landing-section-heading{
  position:relative;

  max-width:650px;

  margin:0 auto 48px;

  text-align:center;
}

.landing-section-heading > span{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.3px;
}

.landing-section-heading h2{
  margin:11px 0 12px;

  color:#0f172a;

  font-size:35px;

  line-height:1.2;

  letter-spacing:-1.4px;
}

.landing-section-heading h2 strong{
  color:#2563eb;
}

.landing-section-heading p{
  margin:0;

  color:#64748b;

  font-size:13px;

  line-height:1.7;
}


/* =========================================================
   FEATURES
========================================================= */

.landing-features{
  position:relative;

  padding:100px 20px;

  background:#fff;

  overflow:hidden;
}

.section-background-number{
  position:absolute;

  top:40px;
  right:6%;

  color:#f8fafc;

  font-size:160px;

  font-weight:900;

  line-height:1;

  pointer-events:none;
}

.feature-grid{
  position:relative;

  z-index:2;

  width:min(1100px,100%);

  margin:auto;

  display:grid;

  grid-template-columns:repeat(3,1fr);

  gap:17px;
}

.feature-card{
  position:relative;

  min-height:270px;

  padding:27px;

  border:1px solid #e8edf4;

  border-radius:16px;

  background:
    linear-gradient(
      145deg,
      #ffffff,
      #fbfdff
    );

  transition:.3s ease;

  overflow:hidden;
}

.feature-card:before{
  content:"";

  position:absolute;

  width:100px;
  height:100px;

  right:-45px;
  bottom:-45px;

  border-radius:50%;

  background:#eff6ff;

  opacity:.5;

  transition:.3s ease;
}

.feature-card:hover{
  transform:translateY(-6px);

  border-color:#cfe0fb;

  box-shadow:
    0 20px 45px rgba(15,23,42,.08);
}

.feature-card:hover:before{
  transform:scale(2);
}

.feature-card-number{
  position:absolute;

  top:20px;
  right:22px;

  color:#cbd5e1;

  font-size:9px;

  font-weight:900;
}

.feature-icon{
  position:relative;

  z-index:2;

  width:44px;
  height:44px;

  border-radius:11px;

  display:flex;

  align-items:center;
  justify-content:center;

  font-size:16px;

  font-weight:900;
}

.feature-icon.blue{
  background:#dbeafe;
  color:#2563eb;
}

.feature-icon.green{
  background:#dcfce7;
  color:#15803d;
}

.feature-icon.purple{
  background:#ede9fe;
  color:#7c3aed;
}

.feature-icon.orange{
  background:#fef3c7;
  color:#a16207;
}

.feature-icon.cyan{
  background:#cffafe;
  color:#0891b2;
}

.feature-icon.pink{
  background:#fce7f3;
  color:#db2777;
}

.feature-card h3{
  position:relative;

  z-index:2;

  margin:18px 0 8px;

  color:#172033;

  font-size:16px;
}

.feature-card p{
  position:relative;

  z-index:2;

  margin:0;

  color:#64748b;

  font-size:12px;

  line-height:1.75;
}

.feature-link{
  position:relative;

  z-index:2;

  margin-top:18px;

  display:flex;

  align-items:center;

  gap:6px;

  border:0;

  background:transparent;

  padding:0;

  color:#2563eb;

  font-family:inherit;

  font-size:11px;

  font-weight:800;

  cursor:pointer;
}

.feature-link:hover{
  color:#1d4ed8;
}

.feature-link span{
  font-size:14px;

  transition:.2s ease;
}

.feature-link:hover span{
  transform:translate(2px,-2px);
}


/* =========================================================
   BENEFITS
========================================================= */

.benefits-section{
  padding:100px 20px;

  background:
    linear-gradient(
      180deg,
      #f8fafc,
      #f8fbff
    );

  border-top:1px solid #edf1f5;
}

.benefits-container{
  width:min(1100px,100%);

  margin:auto;
}

.benefits-heading{
  max-width:550px;

  margin-bottom:45px;
}

.benefits-heading > span{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.4px;
}

.benefits-heading h2{
  margin:11px 0;

  color:#0f172a;

  font-size:36px;

  line-height:1.2;

  letter-spacing:-1.4px;
}

.benefits-heading h2 strong{
  color:#2563eb;
}

.benefits-heading p{
  margin:0;

  color:#64748b;

  font-size:13px;

  line-height:1.8;
}

.benefits-grid{
  display:grid;

  grid-template-columns:repeat(4,1fr);

  gap:14px;
}

.benefit-card{
  padding:25px;

  border:1px solid #e2e8f0;

  border-radius:16px;

  background:#fff;

  transition:.25s ease;
}

.benefit-card:hover{
  transform:translateY(-5px);

  border-color:#bfdbfe;

  box-shadow:
    0 18px 40px rgba(15,23,42,.06);
}

.benefit-icon{
  width:42px;
  height:42px;

  border-radius:11px;

  display:flex;

  align-items:center;
  justify-content:center;

  background:#eff6ff;

  color:#2563eb;

  font-size:17px;

  font-weight:900;
}

.benefit-card h3{
  margin:18px 0 7px;

  color:#172033;

  font-size:15px;
}

.benefit-card p{
  margin:0;

  color:#64748b;

  font-size:11px;

  line-height:1.7;
}


/* =========================================================
   WORKFLOW
========================================================= */

.landing-workflow{
  padding:100px 20px;

  background:
    linear-gradient(
      180deg,
      #ffffff,
      #f4f8ff
    );

  border-top:1px solid #edf1f5;

  border-bottom:1px solid #edf1f5;
}

.workflow-container{
  width:min(1150px,100%);

  margin:auto;

  display:flex;

  align-items:flex-start;

  justify-content:center;

  gap:15px;
}

.workflow-step{
  flex:1;

  max-width:190px;

  text-align:center;
}

.workflow-icon{
  position:relative;

  width:55px;
  height:55px;

  margin:0 auto 16px;

  border-radius:16px;

  background:#fff;

  border:1px solid #dbeafe;

  display:flex;

  align-items:center;
  justify-content:center;

  color:#2563eb;

  font-size:17px;

  font-weight:900;

  box-shadow:
    0 8px 22px rgba(15,23,42,.05);
}

.workflow-icon span{
  position:absolute;

  top:-7px;
  right:-7px;

  width:20px;
  height:20px;

  border-radius:50%;

  display:flex;

  align-items:center;
  justify-content:center;

  background:#2563eb;

  color:#fff;

  font-size:7px;
}

.workflow-step h3{
  margin:0;

  color:#172033;

  font-size:14px;
}

.workflow-step p{
  margin:7px 0 0;

  color:#64748b;

  font-size:11px;

  line-height:1.65;
}

.workflow-arrow{
  padding-top:18px;

  color:#93c5fd;

  font-size:21px;
}


/* =========================================================
   ROLES
========================================================= */

.landing-roles{
  padding:105px 20px;

  background:#fff;
}

.roles-container{
  width:min(1100px,100%);

  margin:auto;

  display:grid;

  grid-template-columns:.8fr 1.2fr;

  gap:65px;

  align-items:center;
}

.role-section-label{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.2px;
}

.roles-content h2{
  margin:13px 0 15px;

  color:#0f172a;

  font-size:35px;

  line-height:1.15;

  letter-spacing:-1.4px;
}

.roles-content p{
  margin:0;

  color:#64748b;

  font-size:13px;

  line-height:1.8;

  max-width:400px;
}

.roles-button{
  margin-top:25px;

  padding:13px 18px;

  border:0;

  border-radius:9px;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  color:#fff;

  font-size:12px;

  font-weight:800;

  cursor:pointer;

  display:flex;

  align-items:center;

  gap:8px;

  box-shadow:
    0 10px 22px rgba(37,99,235,.18);

  transition:.2s ease;
}

.roles-button:hover{
  transform:translateY(-2px);
}

.roles-cards{
  display:flex;

  flex-direction:column;

  gap:12px;
}

.role-card{
  padding:21px;

  border:1px solid #e7ecf3;

  border-radius:14px;

  background:#fff;

  transition:.25s ease;
}

.role-card:hover{
  border-color:#bfdbfe;

  box-shadow:
    0 15px 35px rgba(15,23,42,.06);

  transform:translateX(4px);
}

.role-card-top{
  display:flex;

  justify-content:space-between;

  align-items:center;
}

.role-card-top > span{
  color:#94a3b8;

  font-size:9px;

  font-weight:900;
}

.role-card-arrow{
  width:29px;
  height:29px;

  display:flex;

  align-items:center;
  justify-content:center;

  border-radius:8px;

  background:#eff6ff;

  color:#2563eb;

  font-size:13px;
}

.role-card h3{
  margin:12px 0 6px;

  color:#172033;

  font-size:16px;
}

.role-card > p{
  margin:0;

  color:#64748b;

  font-size:11px;

  line-height:1.65;
}

.role-features{
  display:flex;

  flex-wrap:wrap;

  gap:7px 16px;

  margin-top:14px;
}

.role-feature{
  display:flex;

  align-items:center;

  gap:5px;

  color:#475569;

  font-size:10px;

  font-weight:600;
}

.role-feature span{
  color:#16a34a;

  font-weight:900;
}


/* =========================================================
   PLATFORM
========================================================= */

.platform-section{
  padding:105px 20px;

  background:
    linear-gradient(
      180deg,
      #f8fafc,
      #fff
    );
}

.platform-container{
  width:min(1100px,100%);

  margin:auto;

  display:grid;

  grid-template-columns:1fr 1fr;

  gap:75px;

  align-items:center;
}

.platform-visual{
  position:relative;

  min-height:440px;

  display:flex;

  align-items:center;
  justify-content:center;
}

.platform-visual:before{
  content:"";

  position:absolute;

  width:360px;
  height:360px;

  border-radius:50%;

  background:
    radial-gradient(
      circle,
      rgba(191,219,254,.6),
      transparent 65%
    );

  filter:blur(25px);
}

.platform-main-card{
  position:relative;

  z-index:2;

  width:420px;

  padding:22px;

  border:1px solid #e2e8f0;

  border-radius:20px;

  background:#fff;

  box-shadow:
    0 25px 70px rgba(15,23,42,.1);
}

.platform-card-header{
  display:flex;

  align-items:flex-start;

  justify-content:space-between;

  padding-bottom:17px;

  border-bottom:1px solid #edf1f5;
}

.platform-card-header span{
  color:#94a3b8;

  font-size:8px;

  font-weight:900;

  letter-spacing:1px;
}

.platform-card-header h3{
  margin:5px 0 0;

  color:#172033;

  font-size:15px;
}

.platform-secure{
  padding:5px 8px;

  border-radius:20px;

  background:#f0fdf4;

  color:#15803d;

  font-size:8px;

  font-weight:800;
}

.platform-progress{
  padding:20px 0;
}

.progress-heading{
  display:flex;

  align-items:center;

  justify-content:space-between;

  margin-bottom:9px;
}

.progress-heading span{
  color:#64748b;

  font-size:10px;

  font-weight:600;
}

.progress-heading strong{
  color:#2563eb;

  font-size:11px;
}

.progress-track{
  width:100%;

  height:7px;

  border-radius:20px;

  background:#eaf0f7;

  overflow:hidden;
}

.progress-value{
  width:82%;

  height:100%;

  border-radius:20px;

  background:
    linear-gradient(
      90deg,
      #2563eb,
      #6366f1
    );
}

.platform-mini-grid{
  display:grid;

  grid-template-columns:1fr 1fr;

  gap:9px;
}

.platform-mini-grid div{
  padding:13px;

  border:1px solid #edf1f5;

  border-radius:10px;

  background:#fbfdff;
}

.platform-mini-grid span{
  display:block;

  color:#94a3b8;

  font-size:8px;
}

.platform-mini-grid strong{
  display:block;

  margin-top:4px;

  color:#172033;

  font-size:17px;
}

.platform-activity{
  margin-top:15px;

  padding-top:15px;

  border-top:1px solid #edf1f5;
}

.activity-title{
  margin-bottom:10px;

  color:#64748b;

  font-size:9px;

  font-weight:800;

  text-transform:uppercase;

  letter-spacing:.8px;
}

.activity-row{
  display:flex;

  align-items:center;

  gap:9px;

  padding:9px 0;

  border-bottom:1px solid #f1f5f9;
}

.activity-row:last-child{
  border-bottom:0;
}

.activity-icon{
  width:27px;
  height:27px;

  border-radius:8px;

  display:flex;

  align-items:center;
  justify-content:center;

  background:#eff6ff;

  color:#2563eb;

  font-size:10px;

  font-weight:900;
}

.activity-info{
  flex:1;
}

.activity-info strong{
  display:block;

  color:#334155;

  font-size:9px;
}

.activity-info span{
  display:block;

  margin-top:2px;

  color:#94a3b8;

  font-size:8px;
}

.activity-dot{
  width:5px;
  height:5px;

  border-radius:50%;

  background:#22c55e;
}

.platform-content > span{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.4px;
}

.platform-content h2{
  margin:13px 0 16px;

  color:#0f172a;

  font-size:37px;

  line-height:1.15;

  letter-spacing:-1.5px;
}

.platform-content h2 strong{
  color:#2563eb;
}

.platform-content > p{
  max-width:480px;

  margin:0;

  color:#64748b;

  font-size:13px;

  line-height:1.8;
}

.platform-checks{
  display:flex;

  flex-direction:column;

  gap:11px;

  margin-top:23px;
}

.platform-checks div{
  display:flex;

  align-items:center;

  gap:9px;

  color:#475569;

  font-size:11px;

  font-weight:600;
}

.platform-checks span{
  width:19px;
  height:19px;

  display:flex;

  align-items:center;
  justify-content:center;

  border-radius:50%;

  background:#dcfce7;

  color:#15803d;

  font-size:9px;

  font-weight:900;
}

.platform-button{
  margin-top:25px;

  padding:13px 18px;

  border:0;

  border-radius:9px;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  color:#fff;

  font-size:11px;

  font-weight:800;

  cursor:pointer;

  display:flex;

  align-items:center;

  gap:8px;

  box-shadow:
    0 10px 22px rgba(37,99,235,.18);

  transition:.2s ease;
}

.platform-button:hover{
  transform:translateY(-2px);
}


/* =========================================================
   CTA
========================================================= */

.landing-cta{
  position:relative;

  overflow:hidden;

  margin:0 20px 60px;

  border-radius:22px;

  background:
    radial-gradient(
      circle at 20% 20%,
      rgba(96,165,250,.3),
      transparent 25%
    ),
    linear-gradient(
      120deg,
      #172554,
      #1d4ed8
    );

  box-shadow:
    0 25px 60px rgba(29,78,216,.18);
}

.cta-glow{
  position:absolute;

  width:450px;
  height:450px;

  right:-200px;
  top:-220px;

  border:1px solid rgba(255,255,255,.1);

  border-radius:50%;
}

.cta-glow:after{
  content:"";

  position:absolute;

  width:300px;
  height:300px;

  right:70px;
  top:70px;

  border:1px solid rgba(255,255,255,.08);

  border-radius:50%;
}

.landing-cta-content{
  position:relative;

  z-index:2;

  padding:75px 30px;

  text-align:center;
}

.cta-badge{
  display:inline-flex;

  align-items:center;

  gap:7px;

  color:#bfdbfe;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.5px;
}

.cta-badge span{
  width:6px;
  height:6px;

  border-radius:50%;

  background:#60a5fa;
}

.landing-cta-content h2{
  margin:12px 0;

  color:#fff;

  font-size:35px;

  line-height:1.2;

  letter-spacing:-1px;
}

.landing-cta-content h2 strong{
  color:#bfdbfe;
}

.landing-cta-content p{
  margin:0 auto;

  max-width:550px;

  color:#dbeafe;

  font-size:12px;

  line-height:1.7;
}

.cta-button{
  margin-top:25px;

  padding:14px 21px;

  border:0;

  border-radius:9px;

  background:#fff;

  color:#1d4ed8;

  font-size:12px;

  font-weight:800;

  cursor:pointer;

  display:inline-flex;

  align-items:center;

  gap:9px;

  transition:.2s ease;
}

.cta-button:hover{
  transform:translateY(-2px);

  box-shadow:
    0 10px 25px rgba(0,0,0,.15);
}


/* =========================================================
   FOOTER
========================================================= */

.landing-footer{
  background:#0b1220;

  color:#fff;

  padding:60px 20px 0;
}

.footer-main{
  width:min(1100px,100%);

  margin:auto;

  display:grid;

  grid-template-columns:2fr 1fr 1fr 1fr;

  gap:50px;

  padding-bottom:45px;
}

.footer-brand p{
  max-width:330px;

  margin:16px 0 0;

  color:#94a3b8;

  font-size:11px;

  line-height:1.8;
}

.footer-brand .landing-brand-text strong{
  color:#fff;
}

.footer-brand .landing-brand-text span{
  color:#64748b;
}

.footer-column{
  display:flex;

  flex-direction:column;

  align-items:flex-start;

  gap:10px;
}

.footer-column h4{
  margin:0 0 6px;

  color:#fff;

  font-size:12px;
}

.footer-column button,
.footer-column span{
  border:0;

  background:none;

  padding:0;

  color:#94a3b8;

  font-family:inherit;

  font-size:11px;

  cursor:pointer;

  text-align:left;

  transition:.2s ease;
}

.footer-column button:hover{
  color:#fff;

  transform:translateX(2px);
}

.footer-bottom{
  width:min(1100px,100%);

  margin:auto;

  padding:18px 0;

  border-top:1px solid #1e293b;

  display:flex;

  justify-content:space-between;

  gap:20px;

  color:#64748b;

  font-size:10px;
}


/* =========================================================
   FEATURE MODAL
========================================================= */

.feature-modal-backdrop{
  position:fixed;

  inset:0;

  z-index:2000;

  display:flex;

  align-items:center;
  justify-content:center;

  padding:24px;

  background:rgba(15,23,42,.55);

  backdrop-filter:blur(10px);

  animation:modalFadeIn .2s ease;
}

@keyframes modalFadeIn{

  from{
    opacity:0;
  }

  to{
    opacity:1;
  }

}

.feature-modal{
  position:relative;

  width:min(720px,100%);

  max-height:min(
    760px,
    calc(100vh - 48px)
  );

  overflow:auto;

  padding:34px;

  border:1px solid rgba(226,232,240,.95);

  border-radius:24px;

  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(219,234,254,.7),
      transparent 32%
    ),
    #fff;

  box-shadow:
    0 35px 100px rgba(15,23,42,.25),
    0 8px 30px rgba(15,23,42,.12);

  animation:modalSlideUp .28s ease;
}

@keyframes modalSlideUp{

  from{
    opacity:0;
    transform:translateY(18px) scale(.98);
  }

  to{
    opacity:1;
    transform:translateY(0) scale(1);
  }

}

.feature-modal-close{
  position:absolute;

  top:18px;
  right:18px;

  width:36px;
  height:36px;

  border:1px solid #e2e8f0;

  border-radius:10px;

  background:#fff;

  color:#64748b;

  font-size:22px;

  cursor:pointer;

  transition:.2s ease;
}

.feature-modal-close:hover{
  color:#0f172a;

  background:#f8fafc;

  border-color:#cbd5e1;
}

.feature-modal-icon{
  width:58px;
  height:58px;

  margin-bottom:18px;

  border-radius:16px;

  display:flex;

  align-items:center;
  justify-content:center;

  font-size:21px;

  font-weight:900;
}

.feature-modal-icon.blue{
  background:#dbeafe;
  color:#2563eb;
}

.feature-modal-icon.green{
  background:#dcfce7;
  color:#15803d;
}

.feature-modal-icon.purple{
  background:#ede9fe;
  color:#7c3aed;
}

.feature-modal-icon.orange{
  background:#fef3c7;
  color:#a16207;
}

.feature-modal-icon.cyan{
  background:#cffafe;
  color:#0891b2;
}

.feature-modal-icon.pink{
  background:#fce7f3;
  color:#db2777;
}

.feature-modal-kicker{
  color:#2563eb;

  font-size:10px;

  font-weight:900;

  letter-spacing:1.4px;
}

.feature-modal h2{
  margin:8px 0 12px;

  color:#0f172a;

  font-size:32px;

  line-height:1.15;

  letter-spacing:-1px;
}

.feature-modal-description{
  max-width:620px;

  margin:0;

  color:#64748b;

  font-size:13px;

  line-height:1.8;
}

.feature-modal-grid{
  display:grid;

  grid-template-columns:1.15fr .85fr;

  gap:14px;

  margin-top:25px;
}

.feature-modal-panel{
  padding:20px;

  border:1px solid #e8edf4;

  border-radius:16px;

  background:#fbfdff;
}

.feature-modal-panel > span{
  display:block;

  margin-bottom:13px;

  color:#94a3b8;

  font-size:9px;

  font-weight:900;

  letter-spacing:1.1px;
}

.feature-modal-panel ul{
  display:flex;

  flex-direction:column;

  gap:11px;

  margin:0;

  padding:0;

  list-style:none;
}

.feature-modal-panel li{
  display:flex;

  gap:9px;

  align-items:flex-start;

  color:#334155;

  font-size:11px;

  line-height:1.5;
}

.feature-modal-panel li b{
  color:#16a34a;
}

.feature-modal-panel-accent{
  background:
    linear-gradient(
      145deg,
      #eff6ff,
      #f8faff
    );

  border-color:#dbeafe;
}

.feature-modal-panel-accent > p{
  margin:0;

  color:#475569;

  font-size:11px;

  line-height:1.7;
}

.feature-modal-audience{
  display:flex;

  flex-direction:column;

  gap:4px;

  margin-top:20px;

  padding-top:14px;

  border-top:1px solid #dbeafe;
}

.feature-modal-audience small{
  color:#94a3b8;

  font-size:9px;
}

.feature-modal-audience strong{
  color:#1e3a8a;

  font-size:11px;
}

.feature-modal-footer{
  display:flex;

  align-items:center;

  justify-content:space-between;

  gap:18px;

  margin-top:20px;

  padding-top:20px;

  border-top:1px solid #edf1f5;
}

.feature-modal-footer > div{
  display:flex;

  flex-direction:column;

  gap:4px;
}

.feature-modal-footer strong{
  color:#172033;

  font-size:12px;
}

.feature-modal-footer span{
  color:#94a3b8;

  font-size:10px;
}

.feature-modal-action{
  flex:none;

  padding:12px 16px;

  border:0;

  border-radius:10px;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  color:#fff;

  font-size:11px;

  font-weight:800;

  cursor:pointer;

  box-shadow:
    0 9px 20px rgba(37,99,235,.2);

  transition:.2s ease;
}

.feature-modal-action:hover{
  transform:translateY(-2px);
}


/* =========================================================
   ACCESSIBILITY
========================================================= */

.feature-card:focus-visible,
.feature-link:focus-visible,
button:focus-visible{
  outline:3px solid rgba(37,99,235,.22);

  outline-offset:3px;
}


/* =========================================================
   RESPONSIVE - 1100
========================================================= */

@media(max-width:1100px){

  .landing-nav-links{
    gap:18px;
  }

  .landing-hero-container{
    gap:35px;
  }

  .benefits-grid{
    grid-template-columns:repeat(2,1fr);
  }

}


/* =========================================================
   RESPONSIVE - 1000
========================================================= */

@media(max-width:1000px){

  .landing-nav-links{
    display:none;
  }

  .landing-hero-container{
    grid-template-columns:1fr;

    gap:40px;

    padding:65px 0;
  }

  .landing-hero-content{
    max-width:700px;

    margin:auto;

    text-align:center;
  }

  .landing-hero-buttons,
  .landing-trust-row{
    justify-content:center;
  }

  .landing-hero-description{
    margin:auto;
  }

  .landing-hero-visual{
    min-height:470px;
  }

  .feature-grid{
    grid-template-columns:repeat(2,1fr);
  }

  .roles-container{
    grid-template-columns:1fr;

    gap:45px;
  }

  .roles-content{
    text-align:center;
  }

  .roles-content p{
    margin:auto;
  }

  .roles-button{
    margin-left:auto;

    margin-right:auto;
  }

  .platform-container{
    grid-template-columns:1fr;

    gap:55px;
  }

  .platform-content{
    text-align:center;
  }

  .platform-content > p{
    margin:auto;
  }

  .platform-checks{
    align-items:center;
  }

  .platform-button{
    margin-left:auto;

    margin-right:auto;
  }

}


/* =========================================================
   RESPONSIVE - 750
========================================================= */

@media(max-width:750px){

  .landing-navbar{
    height:66px;
  }

  .landing-nav-inner{
    width:calc(100% - 25px);
  }

  .landing-brand-text span{
    display:none;
  }

  .landing-primary-btn{
    padding:9px 12px;
  }

  .landing-hero h1{
    font-size:43px;

    letter-spacing:-2px;
  }

  .landing-hero-description{
    font-size:13px;
  }

  .placement-dashboard-card{
    width:100%;

    max-width:440px;
  }

  .floating-card-one{
    left:-5px;
  }

  .floating-card-two{
    right:-5px;
  }

  .floating-card-three{
    left:-5px;
  }

  .landing-stats-container{
    grid-template-columns:1fr 1fr;
  }

  .landing-stat{
    border-bottom:1px solid #edf1f5;
  }

  .landing-stat:nth-child(2){
    border-right:0;
  }

  .intro-container{
    grid-template-columns:1fr;

    gap:18px;

    text-align:center;
  }

  .intro-content h2{
    font-size:32px;
  }

  .feature-grid{
    grid-template-columns:1fr;
  }

  .workflow-container{
    flex-direction:column;

    align-items:center;
  }

  .workflow-step{
    max-width:300px;
  }

  .workflow-arrow{
    transform:rotate(90deg);

    padding:0;
  }

  .footer-main{
    grid-template-columns:1fr 1fr;

    gap:35px;
  }

}


/* =========================================================
   RESPONSIVE - 600
========================================================= */

@media(max-width:600px){

  .benefits-grid{
    grid-template-columns:1fr;
  }

  .platform-main-card{
    width:100%;

    max-width:420px;
  }

  .feature-modal-backdrop{
    padding:12px;
  }

  .feature-modal{
    padding:26px 20px 20px;

    border-radius:19px;
  }

  .feature-modal h2{
    font-size:27px;
  }

  .feature-modal-grid{
    grid-template-columns:1fr;
  }

  .feature-modal-footer{
    flex-direction:column;

    align-items:stretch;
  }

  .feature-modal-action{
    width:100%;
  }

}


/* =========================================================
   RESPONSIVE - 500
========================================================= */

@media(max-width:500px){

  .landing-nav-actions .landing-login-btn{
    display:none;
  }

  .landing-primary-btn{
    font-size:10px;
  }

  .landing-hero-container{
    width:calc(100% - 25px);
  }

  .landing-hero h1{
    font-size:36px;
  }

  .landing-hero-buttons{
    flex-direction:column;
  }

  .hero-main-btn,
  .hero-secondary-btn{
    width:100%;

    justify-content:center;
  }

  .landing-trust-row{
    flex-direction:column;

    align-items:center;

    gap:9px;
  }

  .landing-hero-visual{
    min-height:400px;
  }

  .placement-dashboard-card{
    padding:14px;

    transform:scale(.88);
  }

  .browser-address{
    padding:5px 20px;
  }

  .floating-card{
    transform:scale(.78);
  }

  .floating-card-one{
    left:-28px;
  }

  .floating-card-two{
    right:-28px;
  }

  .floating-card-three{
    left:-30px;

    bottom:15px;
  }

  .landing-section-heading h2,
  .roles-content h2,
  .landing-cta-content h2,
  .benefits-heading h2,
  .platform-content h2{
    font-size:28px;
  }

  .landing-features,
  .landing-workflow,
  .landing-roles,
  .platform-section,
  .benefits-section{
    padding:75px 16px;
  }

  .landing-cta{
    margin:0 12px 40px;
  }

  .footer-main{
    grid-template-columns:1fr;
  }

  .footer-bottom{
    flex-direction:column;
  }

  .platform-visual{
    min-height:350px;
  }

  .platform-main-card{
    transform:scale(.88);
  }

}


/* =========================================================
   REDUCED MOTION
========================================================= */

@media(prefers-reduced-motion:reduce){

  *,
  *::before,
  *::after{
    scroll-behavior:auto!important;

    animation-duration:.01ms!important;

    animation-iteration-count:1!important;

    transition-duration:.01ms!important;
  }

}

/* =========================================================
   WHY CPMS / INTRODUCTION
========================================================= */

.landing-intro{
  position:relative;
  padding:105px 20px;
  overflow:hidden;

  background:
    radial-gradient(
      circle at 85% 50%,
      rgba(219,234,254,.7),
      transparent 30%
    ),
    linear-gradient(
      135deg,
      #f8fbff 0%,
      #ffffff 55%,
      #f8fbff 100%
    );

  border-bottom:1px solid #edf1f5;
}


/* BACKGROUND DECORATION */

.intro-bg-circle{
  position:absolute;
  border-radius:50%;
  pointer-events:none;
}

.intro-circle-one{
  width:420px;
  height:420px;

  right:-220px;
  top:-150px;

  border:1px solid rgba(37,99,235,.08);
}

.intro-circle-two{
  width:260px;
  height:260px;

  left:-150px;
  bottom:-170px;

  background:rgba(219,234,254,.35);

  filter:blur(20px);
}


/* MAIN CONTAINER */

.intro-container{
  position:relative;
  z-index:2;

  width:min(1150px,100%);
  margin:auto;

  display:grid;
  grid-template-columns:1fr 1fr;

  gap:80px;
  align-items:center;
}


/* LEFT CONTENT */

.intro-content{
  max-width:570px;
}


.intro-label{
  display:inline-flex;
  align-items:center;
  gap:9px;

  padding:8px 13px;

  border:1px solid #dbeafe;
  border-radius:30px;

  background:rgba(239,246,255,.9);

  color:#2563eb;

  font-size:10px;
  font-weight:900;
  letter-spacing:1.3px;

  box-shadow:
    0 6px 18px rgba(37,99,235,.06);
}


.intro-label-dot{
  width:7px;
  height:7px;

  border-radius:50%;

  background:#2563eb;

  box-shadow:
    0 0 0 4px rgba(37,99,235,.1);
}


/* HEADING */

.intro-content h2{
  margin:22px 0 18px;

  color:#0f172a;

  font-size:44px;
  line-height:1.12;

  letter-spacing:-2px;

  font-weight:850;
}


.intro-content h2 span{
  display:block;

  background:
    linear-gradient(
      135deg,
      #2563eb,
      #4f46e5
    );

  -webkit-background-clip:text;
  background-clip:text;

  color:transparent;
}


/* DESCRIPTION */

.intro-content > p{
  max-width:530px;

  margin:0;

  color:#64748b;

  font-size:14px;
  line-height:1.85;
}


/* POINTS */

.intro-points{
  display:grid;

  gap:15px;

  margin-top:30px;
}


.intro-point{
  display:flex;
  align-items:center;

  gap:12px;
}


.intro-point-icon{
  flex-shrink:0;

  width:34px;
  height:34px;

  border-radius:10px;

  display:flex;
  align-items:center;
  justify-content:center;

  background:#eff6ff;

  border:1px solid #dbeafe;

  color:#2563eb;

  font-size:13px;
  font-weight:900;
}


.intro-point strong{
  display:block;

  color:#172033;

  font-size:12px;

  margin-bottom:3px;
}


.intro-point span{
  display:block;

  color:#94a3b8;

  font-size:10px;

  line-height:1.4;
}


/* =========================================================
   RIGHT VISUAL
========================================================= */

.intro-visual{
  position:relative;

  min-height:390px;

  display:flex;
  align-items:center;
  justify-content:center;
}


/* MAIN CARD */

.intro-card-main{
  position:relative;
  z-index:3;

  width:100%;
  max-width:470px;

  padding:24px;

  border-radius:22px;

  background:
    rgba(255,255,255,.94);

  border:1px solid rgba(226,232,240,.95);

  box-shadow:
    0 30px 70px rgba(15,23,42,.10),
    0 8px 25px rgba(37,99,235,.06);

  backdrop-filter:blur(20px);
}


/* CARD HEADER */

.intro-card-header{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;

  padding-bottom:20px;

  border-bottom:1px solid #edf1f5;
}


.intro-card-header span{
  display:block;

  color:#94a3b8;

  font-size:8px;
  font-weight:900;

  letter-spacing:1.2px;
}


.intro-card-header h3{
  margin:5px 0 0;

  color:#172033;

  font-size:17px;
}


/* LIVE */

.intro-live{
  display:flex;
  align-items:center;

  gap:6px;

  padding:6px 10px;

  border-radius:20px;

  background:#f0fdf4;

  color:#15803d;

  font-size:9px;
  font-weight:800;
}


.intro-live span{
  width:6px;
  height:6px;

  padding:0;

  border-radius:50%;

  background:#22c55e;

  box-shadow:
    0 0 0 4px rgba(34,197,94,.08);
}


/* =========================================================
   PROGRESS
========================================================= */

.intro-progress{
  position:relative;

  padding-top:25px;
}


.intro-progress-line{
  position:absolute;

  top:47px;
  left:24px;
  right:24px;

  height:2px;

  background:
    linear-gradient(
      90deg,
      #2563eb,
      #60a5fa,
      #dbeafe
    );

  z-index:0;
}


.intro-step{
  position:relative;
  z-index:2;

  display:flex;
  align-items:center;

  gap:10px;

  margin-bottom:18px;

  padding:10px;

  border-radius:12px;

  background:#fff;

  border:1px solid #edf1f5;

  transition:.25s ease;
}


.intro-step:hover{
  transform:translateX(5px);

  border-color:#bfdbfe;

  box-shadow:
    0 10px 25px rgba(15,23,42,.06);
}


.intro-step:last-child{
  margin-bottom:0;
}


.intro-step-icon{
  width:34px;
  height:34px;

  flex-shrink:0;

  border-radius:10px;

  display:flex;
  align-items:center;
  justify-content:center;

  background:#f8fafc;

  border:1px solid #e2e8f0;

  color:#94a3b8;

  font-size:13px;
  font-weight:900;
}


.intro-step.active .intro-step-icon{
  background:#eff6ff;

  border-color:#dbeafe;

  color:#2563eb;
}


.intro-step strong{
  display:block;

  color:#172033;

  font-size:11px;
}


.intro-step span{
  display:block;

  margin-top:2px;

  color:#94a3b8;

  font-size:9px;
}


/* =========================================================
   FLOATING CARDS
========================================================= */

.intro-floating-card{
  position:absolute;

  z-index:5;

  display:flex;
  align-items:center;

  gap:9px;

  padding:11px 14px;

  background:rgba(255,255,255,.96);

  border:1px solid #e7ecf3;

  border-radius:12px;

  box-shadow:
    0 15px 35px rgba(15,23,42,.10);

  backdrop-filter:blur(12px);

  animation:
    introFloat 4s ease-in-out infinite;
}


@keyframes introFloat{

  0%,100%{
    transform:translateY(0);
  }

  50%{
    transform:translateY(-8px);
  }

}


.intro-floating-one{
  left:-18px;
  top:65px;
}


.intro-floating-two{
  right:-18px;
  bottom:65px;

  animation-delay:1.2s;
}


.intro-floating-icon{
  width:31px;
  height:31px;

  border-radius:9px;

  display:flex;
  align-items:center;
  justify-content:center;

  font-size:11px;
  font-weight:900;
}


.intro-floating-icon.blue{
  background:#dbeafe;
  color:#2563eb;
}


.intro-floating-icon.green{
  background:#dcfce7;
  color:#15803d;
}


.intro-floating-card strong{
  display:block;

  color:#172033;

  font-size:10px;
}


.intro-floating-card span{
  display:block;

  margin-top:3px;

  color:#94a3b8;

  font-size:8px;
}


/* =========================================================
   RESPONSIVE
========================================================= */

@media(max-width:900px){

  .intro-container{
    grid-template-columns:1fr;

    gap:55px;
  }

  .intro-content{
    max-width:700px;
    margin:auto;
    text-align:center;
  }

  .intro-label{
    margin:auto;
  }

  .intro-content > p{
    margin:auto;
  }

  .intro-points{
    text-align:left;
    max-width:430px;
    margin:30px auto 0;
  }

  .intro-visual{
    min-height:360px;
  }

}


@media(max-width:600px){

  .landing-intro{
    padding:75px 18px;
  }

  .intro-content h2{
    font-size:34px;
    letter-spacing:-1.5px;
  }

  .intro-content > p{
    font-size:13px;
  }

  .intro-card-main{
    padding:18px;
  }

  .intro-floating-one{
    left:-5px;
    top:35px;
  }

  .intro-floating-two{
    right:-5px;
    bottom:35px;
  }

}

`;

export default LandingPage;