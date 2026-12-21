# JavaScript Experiment Lab – Learning Journal

## Project Title
**Student Record Explorer – JavaScript Experiment Lab**

## 1. Introduction

JavaScript is a programming language used to make websites interactive and dynamic. This experiment focuses on learning and implementing JavaScript concepts through a real-world application called Student Record Explorer.

The application allows users to manage student academic records, search for students, calculate statistics and handle data using JSON files.

## 2. Objectives

- Understand and implement JavaScript functions.
- Store and manipulate student records using arrays.
- Perform text operations using string methods.
- Represent student information using objects.
- Understand JSON data format.
- Import and export student records using browser File APIs.
- Develop and deploy a web application using GitHub Pages.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the website structure |
| CSS3 | Designing and styling the interface |
| JavaScript | Implementing application functionality |
| JSON | Storing and exchanging student data |
| Browser File API | Importing and exporting files |
| GitHub | Version control and project hosting |
| GitHub Pages | Deploying the website |

## 4. Project Structure

```text
javascript-experiment-lab/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── JAVASCRIPT_EXPERIMENT_LAB.md
```

## 5. Project Description

Student Record Explorer is a browser-based application designed to manage student academic information.

The application provides the following features:

- Add new student records.
- Search students by name or subject.
- Delete student records.
- Calculate the total number of students.
- Calculate average marks.
- Find the highest mark.
- Automatically calculate student grades.
- Export student records into JSON files.
- Import previously saved JSON files.
- Reset the application to its sample data.

## 6. JavaScript Concepts and Implementation

### 6.1 Functions

A function is a reusable block of code designed to perform a particular task.

Functions implemented in this project:

- `getGrade()` – Calculates the grade based on marks.
- `calculateAverage()` – Calculates the average marks.
- `findHighestMark()` – Finds the highest mark.
- `displayStudents()` – Displays student records.
- `updateStatistics()` – Updates dashboard statistics.
- `deleteStudent()` – Deletes a student record.

Example:

```javascript
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}
```

### 6.2 Arrays

An array is a collection of elements stored in a single variable.

In this project, arrays are used to store multiple student records.

Example:

```javascript
const students = [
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
    }
];
```

Array methods implemented:

- `push()` – Adds a new student.
- `forEach()` – Iterates through student records.
- `filter()` – Searches and deletes records.
- `map()` – Transforms student data.
- `reduce()` – Calculates the total marks.

### 6.3 Strings

A string is a sequence of characters used to represent text.

String methods implemented:

- `trim()` – Removes unnecessary spaces.
- `toLowerCase()` – Converts text into lowercase.
- `includes()` – Checks whether the search text is present.

Example:

```javascript
const searchText = query.trim().toLowerCase();

const found = name.toLowerCase().includes(searchText);
```

These methods help users search for students by name or subject.

### 6.4 Objects

An object stores related information in key-value pairs.

In this project, each student is represented as a JavaScript object.

Example:

```javascript
const student = {
    id: 1,
    name: "Asha",
    subject: "Computer Science",
    mark: 92
};

console.log(student.name);
```

The object stores the student's ID, name, subject and marks.

### 6.5 File Handling and JSON

JSON stands for JavaScript Object Notation. It is a lightweight format used to store and exchange structured data.

**JSON Export**

Exporting means converting application data into a downloadable JSON file.

Example:

```javascript
const jsonText = JSON.stringify(students, null, 2);

const blob = new Blob(
    [jsonText],
    { type: "application/json" }
);
```

`JSON.stringify()` converts JavaScript data into JSON text.

A Blob is used to create file-like content that can be downloaded through the browser.

**JSON Import**

Importing means reading a previously saved JSON file and loading its data into the application.

Example:

```javascript
const text = await file.text();

const records = JSON.parse(text);
```

`file.text()` reads the selected file.

`JSON.parse()` converts JSON text into JavaScript data.

The imported records are validated before being displayed in the application.

## 7. Application Workflow

1. Open the Student Record Explorer website.
2. View the sample student records.
3. Enter a student's name, subject and marks.
4. Add the student record.
5. Search for a student using the search bar.
6. Delete unwanted records.
7. View the updated dashboard statistics.
8. Export records as a JSON file.
9. Import the previously exported JSON file.
10. Reset the sample records when required.

## Project Deployment

The Student Record Explorer was successfully
deployed using GitHub Pages.

**Live Website:**
https://lavanya1109-codes.github.io/Full-Stack-Development/JavaScript/

**GitHub Repository:**
https://github.com/Lavanya1109-codes/Full-Stack-Development

## 8. Testing

The following test cases are used to verify the application.

| Test Case | Expected Result |
|---|---|
| Add student | New record appears in the table |
| Search student | Matching records are displayed |
| Delete student | Selected record is removed |
| Calculate average | Correct average is displayed |
| Find highest mark | Highest mark is displayed |
| Export JSON | JSON file is downloaded |
| Import JSON | Saved records are restored |
| Invalid JSON | Validation error is displayed |
| Reset data | Original sample records are restored |

## 9. Learning Outcomes

Through this experiment, I learned:

- How to create and use reusable JavaScript functions.
- How to store and manipulate data using arrays.
- How to process text using string methods.
- How to represent real-world information using objects.
- How to convert JavaScript data into JSON format.
- How to read and validate files using browser File APIs.
- How to develop an interactive web application using HTML, CSS and JavaScript.
- How to organize and publish a project using GitHub.

## 10. Future Enhancements

- Edit existing student records.
- Sort students based on marks.
- Calculate subject-wise averages.
- Add CSV export functionality.
- Use browser localStorage to retain records between page reloads.

## 11. Conclusion

The JavaScript Experiment Lab provided practical experience in implementing important JavaScript concepts through a Student Record Explorer application.

The project demonstrates the use of functions, arrays, strings, objects and file handling in a real-world scenario. JSON import and export functionality makes it possible to save and restore student records using downloadable files.

This experiment improved my understanding of JavaScript programming and helped me develop an interactive browser-based application.

