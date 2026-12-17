// Mirrors backend/app/core/risk_thresholds.py (display only; the backend decides risk).
export const GAUGE_REFERENCE = {
  station: "Dikhow at Sivasagar (CWC flood-forecast site)",
  warning: 91.4,
  danger: 92.4,
  highestFlood: 94.35,
  scaleMin: 88,
  scaleMax: 95,
};

// Manually collected from the river department. Fill in what the department confirms;
// anything left null is shown as "Not provided". Do not guess.
export const OBSERVED_GAUGE = {
  river: "Jhaji (as written by the department)",
  levelM: 95.83,
  warningNote: "-1 (as supplied; meaning not confirmed)",
  readingDate: null,
  stationName: null,
  receivedFrom: "River department",
};
