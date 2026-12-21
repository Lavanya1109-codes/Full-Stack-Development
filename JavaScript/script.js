// =====================================
// 1. OBJECTS AND ARRAYS
// =====================================

const sampleStudents = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },

    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },

    {
        id: 3,
        name: "Priya",
        subject: "Java Programming",
        mark: 76
    },

    {
        id: 4,
        name: "Arun",
        subject: "Data Structures",
        mark: 65
    },

    {
        id: 5,
        name: "Divya",
        subject: "Computer Networks",
        mark: 88
    }
];

let students = sampleStudents.map(student => ({...student}));


// =====================================
// 2. FUNCTIONS
// =====================================

// Calculate grade

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


// Calculate average

function calculateAverage() {

    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    return (total / students.length).toFixed(1);
}


// Find highest mark

function findHighestMark() {

    if (students.length === 0) return 0;

    return Math.max(...students.map(student => student.mark));
}


// =====================================
// 3. DISPLAY STUDENT RECORDS
// =====================================

function displayStudents(records = students) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        records.length === 0 ? "block" : "none";

    records.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            if (value === getGrade(student.mark)) {
                const badge = document.createElement("span");
                badge.className = "grade";
                badge.textContent = value;
                cell.appendChild(badge);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

    updateStatistics();
}


// =====================================
// 4. UPDATE STATISTICS
// =====================================

function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMarks").textContent =
        calculateAverage();

    document.getElementById("highestMark").textContent =
        findHighestMark();
}


// =====================================
// 5. ADD STUDENT
// =====================================

document.getElementById("studentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName")
            .value.trim();

        const subject = document.getElementById("subject")
            .value.trim();

        const mark = Number(
            document.getElementById("mark").value
        );

        if (!name || !subject || !Number.isFinite(mark)
            || mark < 0 || mark > 100) {

            showMessage("Enter valid student details.", true);
            return;
        }

        const newStudent = {

            id: Date.now(),

            name: name,

            subject: subject,

            mark: mark

        };

        students.push(newStudent);

        displayStudents();

        this.reset();

        showMessage("Student added successfully!");

    });


// =====================================
// 6. DELETE STUDENT
// =====================================

function deleteStudent(id) {

    students = students.filter(
        student => student.id !== id
    );

    displayStudents();

    showMessage("Student deleted successfully!");

}


// =====================================
// 7. SEARCH STUDENTS
// =====================================

document.getElementById("searchInput")
    .addEventListener("input", function() {

        const searchText = this.value
            .trim()
            .toLowerCase();

        const filteredStudents = students.filter(student => {

            return student.name.toLowerCase()
                .includes(searchText) ||

                student.subject.toLowerCase()
                .includes(searchText);

        });

        displayStudents(filteredStudents);

    });


// =====================================
// 8. EXPORT JSON FILE
// =====================================

function exportJSON() {

    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("JSON file exported successfully!");

}


// =====================================
// 9. IMPORT JSON FILE
// =====================================

document.getElementById("importFile")
    .addEventListener("change", async function() {

        const file = this.files[0];

        if (!file) return;

        try {

            const text = await file.text();

            const records = JSON.parse(text);

            if (!Array.isArray(records)) {
                throw new Error("Invalid data format");
            }

            const validRecords = records.every(student => {

                return student &&
                    typeof student.name === "string" &&
                    student.name.trim() !== "" &&
                    typeof student.subject === "string" &&
                    student.subject.trim() !== "" &&
                    Number.isFinite(student.mark) &&
                    student.mark >= 0 &&
                    student.mark <= 100;

            });

            if (!validRecords) {
                throw new Error("Invalid student records");
            }

            students = records.map((student, index) => ({

                id: Number.isSafeInteger(student.id)
                    ? student.id
                    : Date.now() + index,

                name: student.name.trim(),

                subject: student.subject.trim(),

                mark: student.mark

            }));

            displayStudents();

            showMessage("JSON file imported successfully!");

        }

        catch (error) {

            showMessage("Invalid JSON file. Please try again.", true);

        }

        finally {

            this.value = "";

        }

    });


// =====================================
// 10. RESET DATA
// =====================================

function resetData() {

    students = sampleStudents.map(student => ({...student}));

    document.getElementById("searchInput").value = "";

    displayStudents();

    showMessage("Sample records restored!");

}


// =====================================
// 11. MESSAGE FUNCTION
// =====================================

function showMessage(message, isError = false) {

    const messageBox = document.getElementById("message");

    messageBox.textContent = message;

    messageBox.style.color = isError ? "#dc2626" : "#16a34a";

}


// =====================================
// INITIAL DISPLAY
// =====================================

displayStudents();
