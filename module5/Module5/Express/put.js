const express = require("express");
const app = express();
app.use(express.json());

// Student details
const students = [
  { id: 101, name: "Rahul", course: "Java" },
  { id: 102, name: "Priya", course: "Python" },
  { id: 103, name: "Arun", course: "React" },
];

// GET - Get all students
app.get("/api/v1/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    data: students,
  });
});

// PUT - Update student details
app.put("/api/v1/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  student.name = req.body.name;
  student.course = req.body.course;

  res.status(200).json({
    message: "Student updated successfully",
    data: student,
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
