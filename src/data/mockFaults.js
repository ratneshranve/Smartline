// src/data/mockFaults.js
const mockFaults = [
  {
    id: 1,
    line: "32C",
    message: "Line 32C detected abnormal voltage — auto-isolation activated.",
    time: "16:42",
    severity: "High",
  },
  {
    id: 2,
    line: "27A",
    message: "Warning: voltage imbalance detected on Line 27A.",
    time: "17:10",
    severity: "Medium",
  },
  {
    id: 3,
    line: "18B",
    message: "Line 18B isolated successfully — field team notified.",
    time: "17:25",
    severity: "Low",
  },
];

export default mockFaults;
