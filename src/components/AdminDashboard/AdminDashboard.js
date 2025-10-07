import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import LiveMap from "./LiveMap";
import FaultPanel from "./FaultPanel";
import AlertsFeed from "./AlertsFeed";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  // central state can be passed down if needed
  const [simState, setSimState] = useState({
    lastAlertId: 1000
  });

  return (
    <div className="admin-root">
      <Navbar />
      <div className="admin-body">
        <Sidebar />
        <div className="admin-main">
          <div className="left-col">
            <LiveMap />
          </div>
          <div className="right-col">
            <div className="fault-section">
              <FaultPanel />
            </div>
            <div className="alerts-section">
              <AlertsFeed />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
