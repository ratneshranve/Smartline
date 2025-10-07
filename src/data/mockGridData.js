// simple mock grid: lines contain id, from, to, status ('normal','warning','fault','isolated')
const lines = [
  { id: "L1", from: "P1", to: "P2", status: "normal", households: 35 },
  { id: "L2", from: "P2", to: "P3", status: "normal", households: 28 },
  { id: "L3", from: "P3", to: "P4", status: "warning", households: 40 },
  { id: "L4", from: "P4", to: "P5", status: "normal", households: 22 },
  { id: "L5", from: "P2", to: "P6", status: "normal", households: 18 },
  { id: "L6", from: "P6", to: "P7", status: "fault", households: 60 }
];

const poles = [
  { id: "P1", x: 80, y: 90 },
  { id: "P2", x: 240, y: 120 },
  { id: "P3", x: 420, y: 90 },
  { id: "P4", x: 620, y: 130 },
  { id: "P5", x: 820, y: 100 },
  { id: "P6", x: 240, y: 300 },
  { id: "P7", x: 420, y: 300 }
];

export default { lines, poles };
