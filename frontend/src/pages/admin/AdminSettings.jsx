import { useState } from "react";

function AdminSettings({
  activeMenu,
  setActiveMenu,
}) {
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    autoApprove: false,
    maintenance: false,
  });

  const [profile, setProfile] = useState({
    name: "Placement Officer",
    email: "admin@cpms.com",
    role: "Placement Administrator",
  });

  const [editingProfile, setEditingProfile] =
    useState(false);

  const [saved, setSaved] = useState(false);

  /* =====================================================
     TOGGLE SETTINGS
  ===================================================== */

  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

    setSaved(false);
  };

  /* =====================================================
     SAVE PROFILE
  ===================================================== */

  const saveProfile = (e) => {
    e.preventDefault();

    setEditingProfile(false);
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <>
      <div className="settings-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="admin-page-header">

          <div>

            <span className="page-kicker">
              SYSTEM CONFIGURATION
            </span>

            <h2>
              Settings
            </h2>

            <p>
              Configure your CPMS administrator preferences.
            </p>

          </div>

        </div>

        {/* =================================================
            SUCCESS MESSAGE
        ================================================= */}

        {saved && (
          <div className="settings-success">
            ✓ Settings updated successfully.
          </div>
        )}

        {/* =================================================
            SETTINGS GRID
        ================================================= */}

        <div className="settings-grid">

          {/* ===============================================
              GENERAL SETTINGS
          =============================================== */}

          <div className="settings-card">

            <div className="settings-title">

              <div className="settings-icon">
                ⚙
              </div>

              <div>

                <h3>
                  General Settings
                </h3>

                <p>
                  Manage portal behaviour.
                </p>

              </div>

            </div>

            <SettingRow
              title="System Notifications"
              description="Receive notifications for important events."
              enabled={
                settings.notifications
              }
              onChange={() =>
                toggle("notifications")
              }
            />

            <SettingRow
              title="Email Alerts"
              description="Send placement alerts through email."
              enabled={
                settings.emailAlerts
              }
              onChange={() =>
                toggle("emailAlerts")
              }
            />

            <SettingRow
              title="Auto Approve Recruiters"
              description="Automatically approve verified recruiters."
              enabled={
                settings.autoApprove
              }
              onChange={() =>
                toggle("autoApprove")
              }
            />

            <SettingRow
              title="Maintenance Mode"
              description="Temporarily disable student access."
              enabled={
                settings.maintenance
              }
              onChange={() =>
                toggle("maintenance")
              }
            />

            <div className="settings-summary">

              <span>
                Current Configuration
              </span>

              <strong>
                {
                  Object.values(settings).filter(
                    Boolean
                  ).length
                } / 4 features enabled
              </strong>

            </div>

          </div>

          {/* ===============================================
              ADMIN PROFILE
          =============================================== */}

          <div className="settings-card">

            <div className="settings-title">

              <div className="settings-icon purple">
                👤
              </div>

              <div>

                <h3>
                  Administrator Profile
                </h3>

                <p>
                  Your administrator account details.
                </p>

              </div>

            </div>

            {!editingProfile ? (

              <>
                <SettingsField
                  label="Name"
                  value={
                    profile.name
                  }
                />

                <SettingsField
                  label="Email"
                  value={
                    profile.email
                  }
                />

                <SettingsField
                  label="Role"
                  value={
                    profile.role
                  }
                />

                <button
                  type="button"
                  className="admin-primary-btn"
                  onClick={() =>
                    setEditingProfile(true)
                  }
                >
                  Edit Profile
                </button>
              </>

            ) : (

              <form
                className="profile-edit-form"
                onSubmit={saveProfile}
              >

                <EditableField
                  label="Name"
                  value={
                    profile.name
                  }
                  onChange={(value) =>
                    setProfile(
                      (prev) => ({
                        ...prev,
                        name: value,
                      })
                    )
                  }
                />

                <EditableField
                  label="Email"
                  type="email"
                  value={
                    profile.email
                  }
                  onChange={(value) =>
                    setProfile(
                      (prev) => ({
                        ...prev,
                        email: value,
                      })
                    )
                  }
                />

                <EditableField
                  label="Role"
                  value={
                    profile.role
                  }
                  onChange={(value) =>
                    setProfile(
                      (prev) => ({
                        ...prev,
                        role: value,
                      })
                    )
                  }
                />

                <div className="profile-form-actions">

                  <button
                    type="button"
                    className="settings-cancel-btn"
                    onClick={() =>
                      setEditingProfile(
                        false
                      )
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="admin-primary-btn"
                  >
                    Save Profile
                  </button>

                </div>

              </form>

            )}

          </div>

          {/* ===============================================
              SECURITY
          =============================================== */}

          <div className="settings-card">

            <div className="settings-title">

              <div className="settings-icon green">
                🔐
              </div>

              <div>

                <h3>
                  Security
                </h3>

                <p>
                  Manage administrator security preferences.
                </p>

              </div>

            </div>

            <SecurityRow
              title="Two-Factor Authentication"
              description="Add an extra layer of protection to your account."
              action="Enable"
            />

            <SecurityRow
              title="Password"
              description="Last changed 30 days ago."
              action="Change"
            />

            <SecurityRow
              title="Active Sessions"
              description="Manage devices currently signed in."
              action="Manage"
            />

          </div>

          {/* ===============================================
              PORTAL INFORMATION
          =============================================== */}

          <div className="settings-card">

            <div className="settings-title">

              <div className="settings-icon orange">
                ℹ
              </div>

              <div>

                <h3>
                  Portal Information
                </h3>

                <p>
                  CPMS system information.
                </p>

              </div>

            </div>

            <SettingsField
              label="Application"
              value="Campus Placement Management System"
            />

            <SettingsField
              label="Version"
              value="v1.0.0"
            />

            <SettingsField
              label="Academic Session"
              value="2026–27"
            />

            <SettingsField
              label="Portal Status"
              value="Operational"
              success
            />

          </div>

        </div>

      </div>

      <AdminSettingsCSS />
    </>
  );
}

/* =========================================================
   SETTING ROW
========================================================= */

function SettingRow({
  title,
  description,
  enabled,
  onChange,
}) {
  return (
    <div className="setting-row">

      <div className="setting-content">

        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>

      </div>

      <button
        type="button"
        aria-label={
          enabled
            ? `Disable ${title}`
            : `Enable ${title}`
        }
        className={`switch ${
          enabled ? "active" : ""
        }`}
        onClick={onChange}
      >

        <span className="switch-circle" />

      </button>

    </div>
  );
}

/* =========================================================
   SETTINGS DISPLAY FIELD
========================================================= */

function SettingsField({
  label,
  value,
  success = false,
}) {
  return (
    <div className="settings-field">

      <label>
        {label}
      </label>

      <div
        className={
          success
            ? "settings-value success-value"
            : "settings-value"
        }
      >
        {success && "✓ "}
        {value}
      </div>

    </div>
  );
}

/* =========================================================
   EDITABLE FIELD
========================================================= */

function EditableField({
  label,
  value,
  onChange,
  type = "text",
}) {
  return (
    <div className="editable-field">

      <label>
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
      />

    </div>
  );
}

/* =========================================================
   SECURITY ROW
========================================================= */

function SecurityRow({
  title,
  description,
  action,
}) {
  return (
    <div className="security-row">

      <div>

        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>

      </div>

      <button
        type="button"
        className="security-action"
        onClick={() =>
          alert(
            `${action} option selected for ${title}.`
          )
        }
      >
        {action}
      </button>

    </div>
  );
}

/* =========================================================
   CSS
========================================================= */

function AdminSettingsCSS() {
  return (
    <style>{`

      .settings-page {
        width: 100%;
        animation: settingsFade .25s ease;
        padding-bottom: 35px;
      }

      @keyframes settingsFade {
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

      /* SUCCESS */

      .settings-success {
        margin-bottom: 18px;
        padding: 11px 14px;
        border-radius: 10px;
        background: #dcfce7;
        border: 1px solid #bbf7d0;
        color: #15803d;
        font-size: 9px;
        font-weight: 700;
      }

      /* GRID */

      .settings-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }

      /* CARD */

      .settings-card {
        background: white;
        border: 1px solid #e7ecf3;
        border-radius: 18px;
        padding: 22px;
        box-shadow:
          0 7px 25px
          rgba(15,23,42,.03);
      }

      /* TITLE */

      .settings-title {
        display: flex;
        align-items: center;
        gap: 11px;
        margin-bottom: 20px;
      }

      .settings-icon {
        width: 42px;
        height: 42px;
        border-radius: 11px;
        background: #eff6ff;
        color: #2563eb;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 16px;
        flex-shrink: 0;
      }

      .settings-icon.purple {
        background: #ede9fe;
        color: #7c3aed;
      }

      .settings-icon.green {
        background: #dcfce7;
        color: #15803d;
      }

      .settings-icon.orange {
        background: #fef3c7;
        color: #a16207;
      }

      .settings-title h3 {
        margin: 0;
        color: #172033;
        font-size: 14px;
      }

      .settings-title p {
        margin: 3px 0 0;
        color: #94a3b8;
        font-size: 8px;
      }

      /* SETTING ROW */

      .setting-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 15px 0;
        border-bottom: 1px solid #edf1f5;
      }

      .setting-content {
        min-width: 0;
      }

      .setting-row strong {
        display: block;
        color: #172033;
        font-size: 10px;
      }

      .setting-row p {
        margin: 4px 0 0;
        color: #94a3b8;
        font-size: 8px;
        line-height: 1.5;
      }

      /* SWITCH */

      .switch {
        width: 40px;
        height: 22px;
        border: 0;
        border-radius: 20px;
        background: #cbd5e1;
        padding: 2px;
        cursor: pointer;
        display: flex;
        align-items: center;
        flex-shrink: 0;
        transition: .2s ease;
      }

      .switch.active {
        background: #2563eb;
      }

      .switch-circle {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: white;
        transition: .2s ease;
        box-shadow:
          0 2px 5px rgba(15,23,42,.15);
      }

      .switch.active .switch-circle {
        transform: translateX(18px);
      }

      /* SUMMARY */

      .settings-summary {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        margin-top: 17px;
        padding: 12px;
        border-radius: 10px;
        background: #f8fafc;
      }

      .settings-summary span {
        color: #64748b;
        font-size: 8px;
      }

      .settings-summary strong {
        color: #2563eb;
        font-size: 9px;
      }

      /* DISPLAY FIELDS */

      .settings-field {
        margin-bottom: 14px;
      }

      .settings-field label,
      .editable-field label {
        display: block;
        color: #94a3b8;
        font-size: 8px;
        font-weight: 700;
        margin-bottom: 5px;
      }

      .settings-value {
        padding: 10px 12px;
        border: 1px solid #e2e8f0;
        border-radius: 9px;
        background: #f8fafc;
        color: #334155;
        font-size: 10px;
        word-break: break-word;
      }

      .success-value {
        color: #15803d;
        font-weight: 700;
      }

      /* PROFILE EDIT */

      .profile-edit-form {
        animation: editFormIn .2s ease;
      }

      @keyframes editFormIn {
        from {
          opacity: 0;
          transform: translateY(4px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .editable-field {
        margin-bottom: 14px;
      }

      .editable-field input {
        width: 100%;
        padding: 10px 12px;
        border: 1px solid #dbe3ef;
        border-radius: 9px;
        background: #fbfcfe;
        color: #172033;
        outline: none;
        font-family: inherit;
        font-size: 10px;
      }

      .editable-field input:focus {
        background: white;
        border-color: #2563eb;
        box-shadow:
          0 0 0 3px
          rgba(37,99,235,.08);
      }

      .profile-form-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 18px;
        padding-top: 17px;
        border-top: 1px solid #edf1f5;
      }

      /* BUTTONS */

      .admin-primary-btn {
        border: 0;
        background: #2563eb;
        color: white;
        padding: 10px 14px;
        border-radius: 9px;
        cursor: pointer;
        font-size: 9px;
        font-weight: 800;
        transition: .2s ease;
      }

      .admin-primary-btn:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
      }

      .settings-cancel-btn {
        border: 1px solid #dbe3ef;
        background: white;
        color: #475569;
        padding: 10px 14px;
        border-radius: 9px;
        cursor: pointer;
        font-size: 9px;
        font-weight: 700;
      }

      .settings-cancel-btn:hover {
        background: #f8fafc;
      }

      /* SECURITY */

      .security-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 14px 0;
        border-bottom: 1px solid #edf1f5;
      }

      .security-row:last-child {
        border-bottom: 0;
      }

      .security-row strong {
        display: block;
        font-size: 10px;
        color: #172033;
      }

      .security-row p {
        margin: 4px 0 0;
        color: #94a3b8;
        font-size: 8px;
        line-height: 1.5;
      }

      .security-action {
        border: 1px solid #dbe3ef;
        background: white;
        color: #2563eb;
        padding: 7px 10px;
        border-radius: 8px;
        font-size: 8px;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
      }

      .security-action:hover {
        background: #eff6ff;
      }

      /* RESPONSIVE */

      @media (max-width: 900px) {

        .settings-grid {
          grid-template-columns: 1fr;
        }

      }

      @media (max-width: 600px) {

        .profile-form-actions {
          flex-direction: column;
        }

        .profile-form-actions button {
          width: 100%;
        }

        .security-row {
          align-items: flex-start;
        }

        .settings-summary {
          flex-direction: column;
          align-items: flex-start;
        }

      }

    `}</style>
  );
}

export default AdminSettings;