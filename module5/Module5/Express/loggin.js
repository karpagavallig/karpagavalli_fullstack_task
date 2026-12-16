const express = require("express");
const app = express();

// Logging Middleware
function loggingMiddleware(req, res, next) {
    console.log("HTTP Method:", req.method);
    console.log("Request URL:", req.url);
    console.log("Request Time:", new Date());
    next();
}

// Register Middleware
app.use(loggingMiddleware);

// GET API
app.get("/students", (req, res) => {
    res.send("Student List");
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});