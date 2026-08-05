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

showStudents();

function showStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    for (let name in students) {

        let item = document.createElement("li");

        item.textContent =
            name + " - " + students[name];

        list.appendChild(item);
    }
}

function searchStudent() {

    let name =
        document.getElementById("searchName")
        .value.toLowerCase();

    if (students[name] !== undefined) {

        window.location.href =
            "result.html?student=" + name;
    }
    else {

        alert("Student not found");
    }
}

function addStudent() {

    let name =
        document.getElementById("newName")
        .value.toLowerCase();

    let grade =
        parseFloat(document.getElementById("newGrade").value);

    students[name] = grade;

    showStudents();

    alert("Student added");
}

function updateStudent() {

    let name =
        document.getElementById("updateName")
        .value.toLowerCase();

    let grade =
        Math.abs(parseFloat(document.getElementById("updateGrade").value));

    if (students[name] !== undefined) {

        students[name] = grade;

        showStudents();

        alert("Grade updated");
    }
    else {

        alert("Student not found");
    }
}