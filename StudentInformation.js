
// Student Information System

// Store student information in an array
let students = [];

// Find HTML elements
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const submitButton = document.getElementById("submitButton");
const message = document.getElementById("message");

// Track which student is being edited
let editingIndex = -1;


// Load saved student records
function loadStudents() {

    const savedStudents = localStorage.getItem("students");

    if (savedStudents !== null) {
        try {
            students = JSON.parse(savedStudents);
        } catch {
            students = [];
        }
    }

    displayStudents();
}


// Display student records
function displayStudents() {

    const searchText = searchInput.value.toLowerCase();

    studentTable.innerHTML = "";

    students.forEach(function(student, index) {

        const studentInformation = (
            student.name + " " +
            student.id + " " +
            student.course + " " +
            student.contact + " " +
            student.email
        ).toLowerCase();

        if (!studentInformation.includes(searchText)) {
            return;
        }

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.id,
            student.course,
            student.contact,
            student.email
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "w3-button w3-orange w3-small";
        editButton.addEventListener("click", function() {
            editStudent(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "w3-button w3-red w3-small";
        deleteButton.addEventListener("click", function() {
            deleteStudent(index);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentTable.appendChild(row);

    });

    if (studentTable.children.length === 0) {
        studentTable.innerHTML =
            '<tr><td colspan="6">No students found.</td></tr>';
    }
}


// Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("studentName").value.trim(),
        id: document.getElementById("studentId").value.trim(),
        course: document.getElementById("course").selectedOptions[0].text,
        contact: document.getElementById("contact").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (editingIndex === -1) {

        students.push(student);
        message.textContent = "Student added successfully!";

    } else {

        students[editingIndex] = student;
        message.textContent = "Student updated successfully!";

    }

    studentForm.reset();

    editingIndex = -1;
    submitButton.textContent = "Register Student";

    saveStudents();
    displayStudents();

});


// Edit student information
function editStudent(index) {

    const student = students[index];

    document.getElementById("studentName").value = student.name;
    document.getElementById("studentId").value = student.id;
    document.getElementById("contact").value = student.contact;
    document.getElementById("email").value = student.email;

    const courseValues = {
        "Web Development": "web",
        "Data Science": "data",
        "Artificial Intelligence": "ai"
    };

    document.getElementById("course").value =
        courseValues[student.course];

    editingIndex = index;

    submitButton.textContent = "Update Student";

    message.textContent = "Edit the information and click Update Student.";
}


// Delete student information
function deleteStudent(index) {

    const confirmDelete = confirm("Do you want to delete this student?");

    if (confirmDelete) {

        students.splice(index, 1);

        if (editingIndex === index) {
            studentForm.reset();
            editingIndex = -1;
            submitButton.textContent = "Register Student";
        } else if (editingIndex > index) {
            editingIndex--;
        }

        saveStudents();
        displayStudents();

        message.textContent = "Student deleted successfully!";
    }
}


// Save records in browser storage
function saveStudents() {

    localStorage.setItem("students", JSON.stringify(students));

}


// Search student records
searchInput.addEventListener("input", function() {
    displayStudents();
});


// Save button
document.getElementById("saveButton").addEventListener("click", function() {

    saveStudents();

    message.textContent = "Student records saved successfully!";

});


// Restore button
document.getElementById("restoreButton").addEventListener("click", function() {

    loadStudents();

    message.textContent = "Student records restored successfully!";

});


// Start the program
loadStudents();
