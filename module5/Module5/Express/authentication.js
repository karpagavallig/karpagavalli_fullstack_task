const express = require("express");
const app = express();

// Authentication Middleware
function authenticationMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  // Check whether token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access Denied! Token is required",
    });
  }

  // Check whether token is valid
  if (token !== "secret123") {
    return res.status(403).json({
      success: false,
      message: "Invalid Authentication Token",
    });
  }

  console.log("Authentication Successful");
  next();
}

// Public API (No authentication required)
app.get("/home", (req, res) => {
  res.send("Welcome to Home Page");
});

// Protected API (Authentication required)
app.get("/api/profile", authenticationMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Welcome! You are authorized to access your profile",
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
