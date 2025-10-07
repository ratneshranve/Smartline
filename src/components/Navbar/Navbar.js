import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const nav = useNavigate();
  return (
    <div className="topbar">
      <div className="left">
        <div className="logo">⚡ SmartLine</div>
        <div className="tag">Smart LT Grid Safety System</div>
      </div>
      <div className="right">
        <button className="topbtn" onClick={() => nav("/analytics")}>Analytics</button>
        <button className="topbtn" onClick={() => nav("/settings")}>Settings</button>
        <button className="topbtn" onClick={() => nav("/")}>Logout</button>
      </div>
    </div>
  );
}
