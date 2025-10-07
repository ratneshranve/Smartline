import React, { useState } from "react";
import "./LinemanDashboard.css";

/* Navbar styled same as admin dashboard */
function LinemanNavbar({ onLogout }) {
  return (
    <div className="navbar">
      <span className="title">SmartLine Lineman Dashboard</span>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

/**
 * Lineman dashboard: lists assigned tasks and allows status updates and proof upload.
 */
export default function LinemanDashboard() {
  const [tasks, setTasks] = useState([
    { id: "T-01", line: "L6", location: "Sector 12", distance: "3.2 km", status: "assigned" },
    { id: "T-02", line: "L3", location: "Near P3", distance: "7.1 km", status: "in-progress" }
  ]);

  const updateStatus = (id, next) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: next } : t));
  };

  const uploadProof = (id, ev) => {
    if (!ev.target.files?.[0]) return;
    const file = ev.target.files[0];
    setTasks(prev => prev.map(t => t.id === id ? { ...t, proof: file.name, status: "completed" } : t));
  };

  const handleLogout = () => {
    // Implement your logout logic here, e.g. clear tokens and redirect:
    window.location.href = "/";
  };

  return (
    <div className="lineman-root">
      <LinemanNavbar onLogout={handleLogout} />
      <div className="head"><strong>Lineman / Field Staff</strong></div>
      <div className="task-list">
        {tasks.map(t => (
          <div key={t.id} className="task card">
            <div className="t-left">
              <div className="tid">{t.id} • {t.line}</div>
              <div className="meta">{t.location} • {t.distance}</div>
              <div className="status">Status: <strong>{t.status}</strong></div>
              {t.proof && <div className="hint">Proof: {t.proof}</div>}
            </div>
            <div className="t-right">
              <button className="btn small" onClick={() => updateStatus(t.id, "in-progress")}>Acknowledge</button>
              <label className="btn small filelabel">
                Upload Proof
                <input type="file" style={{display:'none'}} onChange={(e)=>uploadProof(t.id,e)} />
              </label>
              <button className="btn small" onClick={() => updateStatus(t.id, "completed")}>Resolved</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
