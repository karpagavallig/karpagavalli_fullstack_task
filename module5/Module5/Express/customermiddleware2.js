const express = require("express");
const app = express();

//localhost:3000/api/students// Logging middleware
http: function loggingMiddleware(req, res, next) {
  const startTime = Date.now();
  console.log("Request Started");
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("Request Time:", new Date().toISOString());
  // Runs when the response has been sent
  res.on("finish", () => {
    const duration = Date.now() - startTime;
    console.log("Response Status:", res.statusCode);
    console.log("Response Time:", duration + " ms");
  });
  next();
}

// Register logging middleware
app.use(loggingMiddleware);

// Sample routes
app.get("/api/students", (req, res) => {
  res.status(200).json({
    message: "Student list retrieved successfully",
  });
});

/*app.get("/api/error", (req, res) => {
    res.status(500).json({
        message: "Something went wrong"
    });
});*/

// Start the server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
