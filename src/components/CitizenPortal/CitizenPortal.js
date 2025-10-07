import React, { useState } from "react";
import "./CitizenPortal.css";

function CitizenNavbar({ onLogout }) {
  return (
    <div className="navbar">
      <span className="title">SmartLine Citizen Portal</span>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default function CitizenPortal() {
  const [reports, setReports] = useState([]);
  const [nearby] = useState([
    { id: "L6", msg: "Live wire detected near P7", time: "5 minutes ago" },
    { id: "L3", msg: "Voltage warning near P3", time: "1 hour ago" }
  ]);

  const submitReport = (ev) => {
    ev.preventDefault();
    const form = ev.target;
    const photo = form.photo.files[0];
    const location = form.location.value || "Unknown";
    const id = "R-" + Math.floor(Math.random() * 9000 + 1000);
    const newR = { id, photo: photo?.name || "camera.jpg", location, time: new Date().toLocaleString(), status: "submitted" };
    setReports(prev => [newR, ...prev]);
    form.reset();
  };

  const handleLogout = () => {
    // Implement logout logic like clearing tokens or redirecting to homepage
    window.location.href = "/";
  };

  return (
    <div className="citizen-root">
      <CitizenNavbar onLogout={handleLogout} />
      <div className="citizen-grid">
        <div className="col">
          <div className="top card">
            <h3>Report Line Break</h3>
            <form onSubmit={submitReport} className="report-form">
              <input name="location" placeholder="Location (auto GPS simulated)" />
              <input name="photo" type="file" />
              <button className="btn">Submit Report</button>
            </form>
          </div>
          <div className="mid card">
            <h3>Nearby Active Faults</h3>
            <div className="nearby-list">
              {nearby.map(n => <div key={n.id} className="nearby-item">{n.msg} <span className="hint">· {n.time}</span></div>)}
            </div>
          </div>
        </div>
        <div className="col">
          <div className="bot card">
            <h3>Safety Awareness</h3>
            <ul className="tips">
              <li>Avoid touching fallen lines</li>
              <li>Keep distance and call helpline</li>
              <li>Report using the app with photo and location</li>
            </ul>
          </div>
          <div className="reports card">
            <h3>Your Reports</h3>
            {reports.length === 0 ? <div className="hint">No reports yet.</div> : reports.map(r => (
              <div key={r.id} className="report-item">{r.id} • {r.location} • {r.time} • {r.status}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}