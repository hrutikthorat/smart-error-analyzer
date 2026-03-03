const calculateRiskScore = (layer, errorType) => {
  let score = 0;

  if (layer === "Physical Layer") score += 2;
  if (layer === "Data Link Layer") score += 4;
  if (layer === "Network Layer") score += 6;

  if (errorType === "Packet Loss") score += 4;
  if (errorType === "Cable Fault") score += 3;
  if (errorType === "IP Conflict") score += 5;

  return score;
};

const determineSeverity = (score) => {
  if (score >= 8) return "High";
  if (score >= 5) return "Medium";
  return "Low";
};

module.exports = { calculateRiskScore, determineSeverity };