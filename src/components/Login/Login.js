import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const nav = useNavigate();
  const login = (role) => {
    if (role === "admin") nav("/admin");
    else if (role === "lineman") nav("/lineman");
    else nav("/citizen");
  };

  return (
    <div className="login-root">
      <h2 className="login-heading">Welcome to SmartLine Portal</h2>
      <div className="login-panel card">
        <div className="brand">⚡ SmartLine</div>
        <div className="subtitle">Smart LT Grid Safety System</div>

        <div className="btn-row">
          <button className="btn big admin" onClick={() => login("admin")}>
            👨‍💼 Admin / Control Room
          </button>
          <button className="btn big lineman" onClick={() => login("lineman")}>
            👷 Lineman / Field Staff
          </button>
          <button className="btn big citizen" onClick={() => login("citizen")}>
            🧑 Citizen / Public
          </button>
        </div>

        <div className="hint">
          Demo: choose a role to enter the prototype dashboards.
        </div>
      </div>
    </div>
  );
}
