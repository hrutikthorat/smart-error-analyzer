require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorRoutes = require("./routes/errorRoutes");

const app = express();

// Connect DB
connectDB();
app.use(express.json());

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/errors", errorRoutes);

app.get("/", (req, res) => {
  res.send("Smart Network Error Analyzer Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Routes loaded");
  console.log(`Server running on port ${PORT}`);
});