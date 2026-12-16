const express = require("express");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Student details
const students = [
  { id: 101, name: "Rahul", course: "Java" },
  { id: 102, name: "Priya", course: "Python" },
  { id: 103, name: "Arun", course: "React" },
];

// GET - Retrieve all students
app.get("/api/v1/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    data: students,
  });
});

// POST - Add a new student
app.post("/api/v1/students", (req, res) => {
  const newStudent = req.body;
  // Validate student details
  if (!newStudent.id || !newStudent.name || !newStudent.course) {
    return res.status(400).json({
      message: "Please provide id, name and course",
    });
  }

  // Check duplicate ID
  const existingStudent = students.find(
    (student) => student.id === Number(newStudent.id),
  );

  if (existingStudent) {
    return res.status(409).json({
      message: "Student ID already exists",
    });
  }

  students.push({
    id: Number(newStudent.id),
    name: newStudent.name,
    course: newStudent.course,
  });

  res.status(201).json({
    message: "Student added successfully",
    data: newStudent,
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
