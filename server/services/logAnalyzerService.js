const Error = require("../models/Error");
const { calculateRiskScore, determineSeverity } = require("../utils/riskCalculator");

const analyzeAndSaveError = async (errorData) => {
  const { deviceName, errorType, layer, description } = errorData;

  // 1️⃣ Calculate Risk Score
  const riskScore = calculateRiskScore(layer, errorType);

  // 2️⃣ Determine Severity
  const severity = determineSeverity(riskScore);

  // 3️⃣ Save to DB
  const newError = await Error.create({
    deviceName,
    errorType,
    layer,
    severity,
    description,
    riskScore
  });

  return newError;
};

module.exports = { analyzeAndSaveError };