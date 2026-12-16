const express = require("express");
const app = express();
// Middleware to read JSON data
app.use(express.json());

// Student details
const students = [
    { id: 101, name: "Rahul", course: "Java" },
    { id: 102, name: "Priya", course: "Python" },
    { id: 103, name: "Arun", course: "React" }
];

// GET - Retrieve all students
app.get("/api/v1/students", (req, res) => {
    res.status(200).json({
        message: "Students retrieved successfully",
        data: students
    });
});

//DELETE - Delete student by ID
app.delete("/api/v1/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const index = students.findIndex(
        s => s.id === studentId
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });

});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});