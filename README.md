
# Student Management System

A simple Student Management System built using HTML, CSS, JavaScript, Node.js, and Express.js.

[**Live Demo:** https://your-link.vercel.app](https://student-management-system-weld-seven.vercel.app/)

[Student Management System](screenshot.png)

## Features

- Add new students
- View all students
- Update student details
- Delete student records
- Store student data in a JSON file
- REST API using Express.js
- Simple and user-friendly interface

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- JSON

## Project Structure

```text
Student-Management-System/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── data/
│   └── students.json
├── server.js
├── package.json
└── .gitignore
```

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/ChandrakantMali/Student-Management-System.git

2. Open the project folder:

   cd Student-Management-System

3. Install dependencies:

   npm install

4. Start the server:

   node server.js

5. Open your browser and visit:

   http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Author

Chandrakant Mali
