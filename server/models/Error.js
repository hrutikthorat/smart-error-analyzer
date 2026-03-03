const mongoose = require("mongoose");

const errorSchema = new mongoose.Schema({
  deviceName: {
    type: String,
    required: true,
  },
  errorType: {
    type: String,
    required: true,
  },
  layer: {
    type: String,
    required: true,
  },
  severity: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"]
    
  },
  description: {
    type: String,
  },
  riskScore: {
  type: Number
},
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Error", errorSchema);