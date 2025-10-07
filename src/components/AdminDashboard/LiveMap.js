import React, { useState } from "react";
import gridData from "../../data/mockGridData";
import "./LiveMap.css";

/**
 * SVG-based simulated grid visualization.
 * Lines change color by status. Clicking a line opens quick actions.
 */
export default function LiveMap() {
  const [lines, setLines] = useState(gridData.lines);
  const [selected, setSelected] = useState(null);

  const colorFor = (status) => {
    if (status === "normal") return "#39d98a"; // green
    if (status === "warning") return "#ffb84d"; // orange
    if (status === "fault") return "#ff4c4c"; // red
    if (status === "isolated") return "#9aa0a6"; // grey
    return "#39d98a";
  };

  const triggerFault = (id) => {
    setLines((prev) => prev.map(l => l.id === id ? { ...l, status: "fault" } : l));
    setSelected(null);
  };

  const autoIsolate = (id) => {
    setLines((prev) => prev.map(l => l.id === id ? { ...l, status: "isolated" } : l));
    setSelected(null);
  };

  const manuallyResolve = (id) => {
    setLines((prev) => prev.map(l => l.id === id ? { ...l, status: "normal" } : l));
    setSelected(null);
  };

  const getPole = (pid) => gridData.poles.find(p => p.id === pid);

  return (
    <div className="livemap card">
      <div className="livemap-header">
        <div><strong>Live Grid Map</strong></div>
        <div className="hint">Click a line for quick actions</div>
      </div>

      <div className="svg-wrap">
        <svg viewBox="0 0 920 420" preserveAspectRatio="xMidYMid meet">
          {/* lines */}
          {lines.map(line => {
            const a = getPole(line.from);
            const b = getPole(line.to);
            return (
              <g key={line.id}>
                <line
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={colorFor(line.status)} strokeWidth={6}
                  strokeLinecap="round"
                  style={{ cursor: "pointer", filter: line.status === "fault" ? "drop-shadow(0 0 6px rgba(255,80,80,0.8))" : undefined }}
                  onClick={() => setSelected(line)}
                />
                {/* small label */}
                <text x={(a.x + b.x) / 2} y={(a.y + b.y)/2 - 10} fontSize="12" fill="#000000ff">{line.id}</text>
              </g>
            );
          })}

          {/* poles */}
          {gridData.poles.map(p => (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r="8" fill="#000000ff" />
              <text x={p.x + 12} y={p.y + 4} fontSize="12" fill="#000000ff">{p.id}</text>
            </g>
          ))}
        </svg>
      </div>

      {selected && (
        <div className="line-actions card">
          <div><strong>{selected.id}</strong> — Status: <span className="hint">{selected.status}</span></div>
          <div className="actions-row">
            <button className="btn" onClick={() => triggerFault(selected.id)}>Simulate Fault</button>
            <button className="btn" onClick={() => autoIsolate(selected.id)}>Auto-Isolate</button>
            <button className="btn" onClick={() => manuallyResolve(selected.id)}>Resolve</button>
          </div>
          <div className="hint">Households affected: {selected.households}</div>
        </div>
      )}
    </div>
  );
}
