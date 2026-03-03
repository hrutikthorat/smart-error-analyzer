const { analyzeAndSaveError } = require("../services/logAnalyzerService");
const Error = require("../models/Error");

// CREATE ERROR (now smart)
exports.createError = async (req, res) => {
  try {
    const savedError = await analyzeAndSaveError(req.body);

    res.status(201).json({
      success: true,
      message: "Error analyzed and logged successfully ✅",
      data: savedError
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL ERRORS
exports.getAllErrors = async (req, res) => {
  try {
    const errors = await Error.find();

    res.status(200).json({
      success: true,
      count: errors.length,
      data: errors
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};