import React, { useState } from "react";
import "./Settings.css";

// Simple Navbar as per Citizen Portal theme
function SettingsNavbar() {
  return (
    <div className="settings-navbar">
      <span className="settings-navbar-title">SmartLine Citizen Portal</span>
      <button
        className="navbar-logout-btn"
        onClick={() => window.location.href = "/"}
      >
        Logout
      </button>
    </div>
  );
}

/**
 * Settings page for user + system controls.
 */
export default function Settings() {
  const [email, setEmail] = useState("admin@smartline.local");
  const [sms, setSms] = useState(true);
  const [lang, setLang] = useState("en");

  return (
    <>
      <SettingsNavbar />
      <div className="settings container">
        <h2>Settings & System Control</h2>
        <div className="settings-card">
          <div className="row">
            <label>Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="row">
            <label>SMS Alerts</label>
            <input
              type="checkbox"
              checked={sms}
              onChange={e => setSms(e.target.checked)}
            />
          </div>
          <div className="row">
            <label>Default Language</label>
            <select value={lang} onChange={e => setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="ml">Malayalam</option>
            </select>
          </div>
          <div className="row">
            <button className="btn">Save Settings</button>
          </div>
        </div>
      </div>
    </>
  );
}
