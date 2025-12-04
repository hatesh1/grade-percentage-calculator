
// alert('Welcome to JS Grade Calculator');

// let percentage = prompt("enter your percenatge")

// if (percentage > 100) {
//     alert("Invalid percentage")

// } else if (percentage < 0) {
//     alert("Invalid percentage")

// } else if (percentage >= 80) {
//     alert("A+ Grade")

// } else if (percentage >= 70) {
//     alert("A Grade")

// } else if (percentage >= 60) {
//     alert("B Grade")

// } else if (percentage >= 50) {
//     alert("C Grade")

// } else if (percentage >= 40) {
//     alert("D Grade")

// } else if (percentage >= 33) {
//     alert("E Grade")

// } else {
//     alert("Failed")

// }




// let totalMarks = prompt("Enter total marks: ")
// let obtMarks = prompt("Enter obtained marks: ")

// let result = (obt_marks / total_marks) * 100

// alert("percentage " + result + "%")





function calculateGrade() {
    // let totalMarks = parseFloat(prompt("Enter total marks:"));
    // let obtMarks = parseFloat(prompt("Enter obtained marks:"));

    let totalMarks = Number(document.getElementById("total").value);
    let obtMarks = Number(document.getElementById("obtained").value);

     // Grade variable
    let grade = "";

    // Validation
    if (isNaN(totalMarks) || isNaN(obtMarks) || totalMarks <= 0 || obtMarks < 0 || obtMarks > totalMarks) {
        // alert("Invalid input! Please enter correct marks.");
        document.getElementById("output").innerText = "❌ Invalid input! Please enter correct marks.";
        return;
    }

   

    // Calculate percentage
    let percentage = (obtMarks / totalMarks) * 100;

    if (percentage >= 80) {
        grade = "A+ Grade 🏆";
    }
    else if (percentage >= 70) {
        grade = "A Grade ⭐";
    }
    else if (percentage >= 60) {
        grade = "B Grade 👍";
    }
    else if (percentage >= 50) {
        grade = "C Grade 🙂";
    }
    else if (percentage >= 40) {
        grade = "D Grade 😕";
    }
    else if (percentage >= 33) {
        grade = "E Grade 😟";
    }
    else {
        grade = "Failed 😢";
    }

    // Output
    // alert(`Your Percentage: ${percentage.toFixed(2)}%\nYour Grade: ${grade}`);
    document.getElementById("output").innerText =
        `Your Percentage: ${percentage.toFixed(2)}%\nYour Grade: ${grade}`;
}


