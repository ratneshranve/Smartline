import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar card">
      <nav>
        <NavLink to="/admin" className="link">Dashboard</NavLink>
        <NavLink to="/lineman" className="link">Lineman</NavLink>
        <NavLink to="/citizen" className="link">Citizen App</NavLink>
        <NavLink to="/analytics" className="link">Analytics</NavLink>
        <NavLink to="/settings" className="link">Settings</NavLink>
      </nav>
      <div className="sidebar-footer hint">Role: Admin (demo)</div>
    </div>
  );
}
