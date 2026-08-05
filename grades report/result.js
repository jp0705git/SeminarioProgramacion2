let students = {
    chava: 2.5,
    valentina: 10,
    santiago: 8,
    isabella: 8.5,
    samuel: 9,
    camila: 7,
    tomas: 3.4,
    mariana: 6,
    gabriel: 6.5,
    antonia: 2.3
};

let params =
    new URLSearchParams(window.location.search);

let student = params.get("student");

let grade = students[student];

document.getElementById("name").textContent =
    "Student: " + student;

document.getElementById("grade").textContent =
    "Grade: " + grade;

if (grade < 6) {

    document.getElementById("result").textContent =
        "FAILED";
}
else {

    document.getElementById("result").textContent =
        "PASSED";
}