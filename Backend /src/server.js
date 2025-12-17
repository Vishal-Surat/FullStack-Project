const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("../config/db.config");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Controllers
const loginController = require("../controllers/login.controller");
const registerController = require("../controllers/register.controller");
const verifyEmailController = require("../controllers/verifyEmail.controller");
const clientFeedbackRoutes = require("../routes/clientFeedback.routes");
const leaderRoutes = require("../routes/leader.routes");


// Routes
app.post("/api/login", loginController);
app.post("/api/register", registerController);
app.get("/api/verify-email/:token", verifyEmailController); 
app.use("/api", clientFeedbackRoutes);
app.use("/api", leaderRoutes);

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

