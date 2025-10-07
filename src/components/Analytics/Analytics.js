import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import "./Analytics.css";

const trendData = [
  { day: "Mon", faults: 5 },
  { day: "Tue", faults: 4 },
  { day: "Wed", faults: 7 },
  { day: "Thu", faults: 3 },
  { day: "Fri", faults: 6 },
  { day: "Sat", faults: 2 },
  { day: "Sun", faults: 1 }
];

const pieData = [
  { name: "Auto-Isolated", value: 64 },
  { name: "Manual", value: 36 }
];

const COLORS = ["#39d98a", "#ffb84d"];

export default function Analytics() {
  return (
    <div className="analytics-page container">
      <h2>Analytics & Reports</h2>

      <div className="cards-grid">
        <div className="chart-card card">
          <h4>Faults (weekly)</h4>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="faults" stroke="#ff6b6b" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <h4>Auto vs Manual Isolation</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={70} fill="#8884d8">
                {pieData.map((entry, idx) => <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="report-actions card">
        <button className="btn">Download PDF</button>
        <button className="btn">Export CSV</button>
      </div>
    </div>
  );
}
