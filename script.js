let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let edit = -1;
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function show() {
    let html = "";
    tasks.forEach((t, i) => {
        html += `
        <tr>
            <td>${i+1}</td>
            <td>${t}</td>
            <td>
                <button onclick="editTask(${i})">Edit</button>
                <button onclick="del(${i})">Delete</button>
            </td>
        </tr>`;
    });
    document.getElementById("list").innerHTML = html;
}
function addTask() {
    let input = document.getElementById("taskInput");
    if (!input.value.trim()) return;
    edit == -1 ? tasks.push(input.value) : tasks[edit] = input.value;
    edit = -1;
    input.value = "";
    save();
    show();
}
function editTask(i) {
    document.getElementById("taskInput").value = tasks[i];
    edit = i;
}
function del(i) {
    tasks.splice(i, 1);
    save();
    show();
}
show();