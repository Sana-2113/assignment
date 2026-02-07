let students = [];

// Main Menu
function startSystem() {
  let choice;

  do {
    choice = prompt(
      "===== Student Management System =====\n" +
      "1. Add Student\n" +
      "2. View Students\n" +
      "3. Delete Student\n" +
      "4. Exit\n\n" +
      "Enter your choice (1-4):"
    );

    if (choice === "1") {
      addStudent();
    }
    else if (choice === "2") {
      viewStudents();
    }
    else if (choice === "3") {
      deleteStudent();
    }
    else if (choice === "4") {
      console.log("System Closed. Goodbye ");
    }
    else {
      console.log("Invalid choice Try again");
    }

  } while (choice !== "4");
}

// Add Student
function addStudent() {
  let name = prompt("Enter student name:");
  let age = prompt("Enter student age:");

  let student = {
    name: name,
    age: age
  };

  students.push(student);
  console.log("Student Added Successfully ");
}

// View Students
function viewStudents() {
  console.log("===== Student List =====");

  if (students.length === 0) {
    console.log("No students found ");
  } else {
    for (let i = 0; i < students.length; i++) {
      console.log(
        (i + 1) + ". Name: " + students[i].name +
        ", Age: " + students[i].age
      );
    }
  }
}

// Delete Student
function deleteStudent() {
  viewStudents();

  if (students.length === 0) {
    return;
  }

  let index = prompt("Enter student number to delete:");

  if (index > 0 && index <= students.length) {
    students.splice(index - 1, 1);
    console.log("Student Deleted Successfully ");
  } else {
    console.log("Invalid number ");
  }
}

