
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const statusMessage = document.getElementById("statusMessage");

let students = [];

// Display status messages
function showMessage(message) {
    statusMessage.textContent = message;
}

// GET - Load students
async function loadStudents() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        students = await response.json();
        displayStudents();

    } catch (error) {
        showMessage(error.message);
    }
}

// Display students using DOM
function displayStudents() {
    studentList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText) ||
        student.course.toLowerCase().includes(searchText)
    );

    emptyMessage.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        [student.name, student.email, student.course]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            editStudent(student);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editBtn, deleteBtn);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// POST - Add student
studentForm.addEventListener("submit", async event => {
    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    if (!student.name || !student.email || !student.course) {
        showMessage("Please fill all fields.");
        return;
    }

    const id = studentId.value;

    const url = id
        ? `/api/students/${id}`
        : "/api/students";

    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        studentForm.reset();
        resetForm();

        showMessage(
            id ? "Student updated successfully!" :
            "Student added successfully!"
        );

        await loadStudents();

    } catch (error) {
        showMessage(error.message);
    }
});

// Edit student
function editStudent(student) {
    studentId.value = student.id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    nameInput.focus();
}

// Reset form
function resetForm() {
    studentId.value = "";
    formTitle.textContent = "Add Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", () => {
    studentForm.reset();
    resetForm();
    showMessage("");
});

// DELETE - Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage("Student deleted successfully!");
        await loadStudents();

    } catch (error) {
        showMessage(error.message);
    }
}

// Search students
searchInput.addEventListener("input", displayStudents);

// Initial load
loadStudents();
