const express = require("express");
const app = express();

const students = [
  { id: 101, name: "Rahul", course: "Java" },
  { id: 102, name: "Priya", course: "Python" },
  { id: 103, name: "Arun", course: "React" },
];

// Get a specific student by ID
app.get("/api/v1/students/:id", (req, res) => {
  // Get student ID from URL
  const studentId = parseInt(req.params.id);

  // Find student using ID
  const student = students.find((s) => s.id === studentId);

  // Check whether student exists
  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  // Return specific student
  res.status(200).json({
    message: "Student retrieved successfully",
    data: student,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
