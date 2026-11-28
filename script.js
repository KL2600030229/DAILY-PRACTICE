
// Student examination marks
const students = [
    { roll: 101, name: "Arun", marks: [78, 85, 67, 90, 88] },
    { roll: 102, name: "Bhavana", marks: [65, 28, 72, 80, 75] },
    { roll: 103, name: "Charan", marks: [30, 45, 60, 25, 70] },
    { roll: 104, name: "Divya", marks: [88, 92, 95, 89, 91] },
    { roll: 105, name: "Eswar", marks: [55, 62, 32, 48, 70] },
    { roll: 106, name: "Farah", marks: [25, 30, 40, 28, 50] },
    { roll: 107, name: "Gokul", marks: [72, 68, 80, 75, 85] },
    { roll: 108, name: "Harini", marks: [90, 33, 85, 92, 88] }
];

const tableBody = document.getElementById("tableBody");

students.forEach(student => {

    let total = 0;
    let failed = false;

    let row = `<tr>
        <td>${student.roll}</td>
        <td>${student.name}</td>`;

    // Display subject marks
    student.marks.forEach(mark => {

        total += mark;

        if (mark < 35) {
            row += `<td class="fail-mark">${mark}</td>`;
            failed = true;
        } else {
            row += `<td>${mark}</td>`;
        }

    });

    let percentage = (total / 500) * 100;

    let result = failed
        ? `<td class="fail-status">FAIL</td>`
        : `<td class="pass-status">PASS</td>`;

    row += `
        <td>${total}</td>
        <td>${percentage.toFixed(2)}%</td>
        ${result}
    </tr>`;

    tableBody.innerHTML += row;

});
