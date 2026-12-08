const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const dataFile = path.join(__dirname, "data", "students.json");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Read students
function getStudents() {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

// Save students
function saveStudents(students) {
    fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
}

// GET - Get all students
app.get("/api/students", (req, res) => {
    const students = getStudents();
    res.json(students);
});

// POST - Add student
app.post("/api/students", (req, res) => {
    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const students = getStudents();

    const newStudent = {
        id: Date.now(),
        name,
        email,
        course
    };

    students.push(newStudent);
    saveStudents(students);

    res.status(201).json(newStudent);
});

// PUT - Update student
app.put("/api/students/:id", (req, res) => {
    const students = getStudents();
    const id = Number(req.params.id);

    const index = students.findIndex(student => student.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    students[index] = {
        id,
        name,
        email,
        course
    };

    saveStudents(students);

    res.json(students[index]);
});

// DELETE - Delete student
app.delete("/api/students/:id", (req, res) => {
    const students = getStudents();
    const id = Number(req.params.id);

    const updatedStudents = students.filter(
        student => student.id !== id
    );

    if (updatedStudents.length === students.length) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    saveStudents(updatedStudents);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
