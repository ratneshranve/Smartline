// src/components/AdminDashboard/AlertsFeed.js
import React from "react";
import "./AlertsFeed.css";
import mockFaults from "../../data/mockFaults";

function AlertsFeed() {
  const alerts = Array.isArray(mockFaults) ? mockFaults : [];

  return (
    <div className="alerts-feed">
      <h2>🔔 Alerts & Notifications</h2>
      {alerts.length > 0 ? (
        <ul>
          {alerts.map((alert) => (
            <li key={alert.id} className={`alert-item ${alert.severity.toLowerCase()}`}>
              <div className="alert-header">
                <span className="alert-line">Line {alert.line}</span>
                <span className="alert-time">{alert.time}</span>
              </div>
              <p>{alert.message}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No alerts right now 🚀</p>
      )}
    </div>
  );
}

export default AlertsFeed;
