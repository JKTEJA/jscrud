
let students = [];
let editIndex = -1;

// CREATE - Add Student
function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let department = document.getElementById("department").value;

    if (name === "" || roll === "" || department === "") {
        alert("Please enter all student details");
        return;
    }

    if (editIndex === -1) {
        students.push({
            name: name,
            roll: roll,
            department: department
        });
    } else {
        students[editIndex] = {
            name: name,
            roll: roll,
            department: department
        };

        editIndex = -1;
        document.querySelector("button").innerHTML = "Add Student";
    }

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("department").value = "";
}

// READ - Display Students
function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.department}</td>
                <td>
                    <button class="edit" onclick="editStudent(${index})">Edit</button>
                    <button class="delete" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// UPDATE - Edit Student
function editStudent(index) {

    document.getElementById("name").value = students[index].name;
    document.getElementById("roll").value = students[index].roll;
    document.getElementById("department").value = students[index].department;

    editIndex = index;

    document.querySelector("button").innerHTML = "Update Student";
}

// DELETE - Delete Student
function deleteStudent(index) {

    students.splice(index, 1);

    displayStudents();
}
