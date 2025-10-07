// src/components/AdminDashboard/FaultPanel.js
import React, { useState, useEffect } from "react";
import "./FaultPanel.css";

function FaultPanel() {
  const [faults, setFaults] = useState([]);

  // Mock data for demo
  useEffect(() => {
    const mockFaults = [
      { id: 1, line: "32C", status: "Detected", location: "Post 23", time: "16:42", households: 58 },
      { id: 2, line: "27A", status: "Auto-Isolated", location: "Post 19", time: "17:03", households: 41 },
      { id: 3, line: "18B", status: "Warning", location: "Post 12", time: "17:15", households: 29 },
    ];
    setFaults(mockFaults);
  }, []);

  return (
    <div className="fault-panel">
      <h2>⚡ AI Fault Detection</h2>

      {Array.isArray(faults) && faults.length > 0 ? (
        <ul className="fault-list">
          {faults.map((fault) => (
            <li key={fault.id} className={`fault-item ${fault.status.toLowerCase().replace(" ", "-")}`}>
              <div className="fault-header">
                <span className="line-id">Line {fault.line}</span>
                <span className="status">{fault.status}</span>
              </div>
              <p>📍 {fault.location}</p>
              <p>⏰ {fault.time}</p>
              <p>🏠 {fault.households} households affected</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-faults">✅ No current faults detected.</p>
      )}
    </div>
  );
}

export default FaultPanel;
