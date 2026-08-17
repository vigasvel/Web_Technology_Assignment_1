// U21CS501 - Assignment I - Q4
// Student Grade Calculation Program
// Demonstrates: Variables, Data Types, Literals, Operators, Selection & Iteration Statements, Functions

// Function to determine grade based on average marks
function getGrade(average) {
  // Selection statement (if-else ladder)
  if (average >= 90) {
    return "O (Outstanding)";
  } else if (average >= 80) {
    return "A+";
  } else if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "B+";
  } else if (average >= 50) {
    return "B";
  } else if (average >= 40) {
    return "C (Pass)";
  } else {
    return "F (Fail)";
  }
}

// Function to calculate total and average using iteration
function calculateTotal(marksArray) {
  let total = 0; // variable, numeric literal 0
  // Iteration statement - for loop
  for (let i = 0; i < marksArray.length; i++) {
    total += marksArray[i]; // arithmetic operator +=
  }
  return total;
}

// Main function triggered by the Calculate button
function calculateGrade() {
  // Reading input values (Data Type: string from input, converted to number)
  const subject1 = Number(document.getElementById("s1").value);
  const subject2 = Number(document.getElementById("s2").value);
  const subject3 = Number(document.getElementById("s3").value);
  const subject4 = Number(document.getElementById("s4").value);
  const subject5 = Number(document.getElementById("s5").value);

  const marks = [subject1, subject2, subject3, subject4, subject5]; // array literal

  // Basic validation using logical/relational operators
  const isValid = marks.every(function (m) {
    return m >= 0 && m <= 100;
  });

  const resultDiv = document.getElementById("result");

  if (!isValid) {
    resultDiv.innerHTML = "<span class='fail'>Please enter valid marks (0-100) for all subjects.</span>";
    return;
  }

  const total = calculateTotal(marks);      // user-defined function call
  const average = total / marks.length;     // arithmetic operator /
  const grade = getGrade(average);          // user-defined function call
  const status = average >= 40 ? "Pass" : "Fail"; // ternary (conditional) operator

  const statusClass = status === "Pass" ? "pass" : "fail";

  resultDiv.innerHTML = `
    <p>Total Marks: <strong>${total} / 500</strong></p>
    <p>Average: <strong>${average.toFixed(2)}%</strong></p>
    <p>Grade: <strong>${grade}</strong></p>
    <p>Status: <span class="${statusClass}">${status}</span></p>
  `;
}
