//http://localhost:3000/api/v1/students

const express = require("express");
const app = express();
const students = [
  { id: 101, name: "Rahul", course: "Java" },
  { id: 102, name: "Priya", course: "Python" },
  { id: 103, name: "Arun", course: "React" },
];

// Get all students
app.get("/api/v1/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    data: students,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
