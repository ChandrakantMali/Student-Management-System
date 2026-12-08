
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const dataFile = path.join(__dirname, "data", "students.json");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Read students
function getStudents() {
    const data = fs.readFileSync(dataFile, "utf8");
    return JSON.parse(data);
}

// Save students
function saveStudents(students) {
    fs.writeFileSync(
        dataFile,
        JSON.stringify(students, null, 2)
    );
}

// Validate student details
function validateStudent(name, email, course) {
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof course !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !course.trim()
    ) {
        return "All fields are required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
        return "Please enter a valid email";
    }

    return null;
}

// GET - Get all students
app.get("/api/students", (req, res) => {
    try {
        res.json(getStudents());
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to retrieve students"
        });
    }
});

// POST - Add student
app.post("/api/students", (req, res) => {
    try {
        const { name, email, course } = req.body;

        const error = validateStudent(name, email, course);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const students = getStudents();

        const newStudent = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim(),
            course: course.trim()
        };

        students.push(newStudent);
        saveStudents(students);

        res.status(201).json(newStudent);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to add student"
        });
    }
});

// PUT - Update student
app.put("/api/students/:id", (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const students = getStudents();
        const index = students.findIndex(
            student => student.id === id
        );

        if (index === -1) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const { name, email, course } = req.body;
        const error = validateStudent(name, email, course);

        if (error) {
            return res.status(400).json({ message: error });
        }

        students[index] = {
            id,
            name: name.trim(),
            email: email.trim(),
            course: course.trim()
        };

        saveStudents(students);
        res.json(students[index]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to update student"
        });
    }
});

// DELETE - Delete student
app.delete("/api/students/:id", (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const students = getStudents();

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

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to delete student"
        });
    }
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
    console.error(err);

    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
