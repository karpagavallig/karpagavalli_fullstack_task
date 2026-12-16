const express = require("express");
const app = express();

// Custom middleware
function customMiddleware(req, res, next) {
  const collegeName = req.headers["x-college-name"];

  if (!collegeName) {
    return res.status(400).json({
      success: false,
      message: "College name header is required",
    });
  }
  console.log("College:", collegeName);

  // Attach custom information to request
  req.college = collegeName;

  next();
}

// Apply middleware to all routes registered after this line
app.use(customMiddleware);

// Route handler
app.get("/api/students", (req, res) => {
  res.json({
    message: "Students retrieved successfully",
    college: req.college,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
