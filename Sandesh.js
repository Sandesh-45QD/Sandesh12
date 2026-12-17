
 // My Personal Portfolio

// Store my personal information
const myName = "Sandesh";

// Store my skills in an array
const mySkills = ["HTML", "CSS", "JavaScript", "Python"];

// Access array items using index
console.log("First skill:", mySkills[0]);
console.log("Second skill:", mySkills[1]);

// Display array length
console.log("Total skills:", mySkills.length);

// Display all skills using for loop
console.log("My Skills:");

for (let i = 0; i < mySkills.length; i++) {
    console.log("Index:", i, "Skill:", mySkills[i]);
}

// Add a new skill using push()
mySkills.push("Java");
console.log("After push:", [...mySkills]);

// Remove the last skill using pop()
mySkills.pop();
console.log("After pop:", [...mySkills]);

// Display skills using while loop
console.log("Skills using while loop:");

let count = 0;

while (count < mySkills.length) {
    console.log(mySkills[count]);
    count++;
}

// Function 1: Check my name
function checkMyName(name) {

    if (name === "Sandesh") {
        return "Welcome to my personal portfolio!";
    }
    else {
        return "This is not my profile.";
    }
}

// Function 2: Get information about me
function getMyInformation(section) {

    switch (section) {

        case "hobby":
            return "I enjoy playing cricket and watching movies.";

        case "skills":
            return "I am learning HTML, CSS, JavaScript and Python.";

        case "goal":
            return "My goal is to become a successful IT professional.";

        default:
            return "Information not found.";
    }
}

// Function 3: Return my skill count
function getSkillCount() {
    return mySkills.length;
}

// Test my functions
console.log("My Personal Portfolio");
console.log("My Name:", myName);

console.log(checkMyName("Sandesh"));
console.log(checkMyName("Ram"));

console.log(getMyInformation("hobby"));
console.log(getMyInformation("skills"));
console.log(getMyInformation("goal"));
console.log(getMyInformation("education"));

console.log("Number of skills:", getSkillCount());
