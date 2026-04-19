
// Students array
let students = ["Ali", "Sara", "Ahmed", "Ayesha", "Usman"];
let rollNumbers = [];

// FUNCTION: Generate Roll Numbers
function generateRollNumbers() {

    for (let i = 0; i < students.length; i++) {
        rollNumbers[i] = "STU-" + (100 + i);
    }

    alert("Roll Numbers Generated Successfully!");
    console.log("Roll Numbers:", rollNumbers);
}

// FUNCTION: Verify Student
function verifyStudent() {

    let name = prompt("Enter student name to search:");

    if (!name) {
        alert("Please enter a name!");
        return;
    }

    let found = false;

    for (let i = 0; i < students.length; i++) {

        // comparison + logical use
        if (students[i].toLowerCase() === name.toLowerCase()) {

            alert(
                "Student Found!\n" +
                "Name: " + students[i] +
                "\nRoll No: " + rollNumbers[i]
            );

            console.log("Found Student:", students[i], rollNumbers[i]);

            found = true;
            break;
        }
    }

    // condition check
    if (found === false) {
        alert("Student Not Found!");
    }
}

// CALL FUNCTIONS
generateRollNumbers();
verifyStudent();