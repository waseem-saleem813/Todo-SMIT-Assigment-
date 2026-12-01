let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let tasks = [];
let saved = localStorage.getItem("tasks");
if (saved) {
  tasks = JSON.parse(saved);
}

function showTasks() {
  let html = "";

  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    let className = "";

    if (task.done == true) {
      className = "done";
    }

    html = html + "<li class='" + className + "'>";
    html = html + "<span onclick='toggleTask(" + i + ")'>" + task.text + "</span>";
    html = html + "<button class='deleteBtn' onclick='deleteTask(" + i + ")'>Delete</button>";
    html = html + "</li>";
  }

  taskList.innerHTML = html;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let text = taskInput.value;

  if (text == "") {
    return;
  }

  let newTask = { text: text, done: false };
  tasks.push(newTask);

  taskInput.value = "";
  saveTasks();
  showTasks();
}

function toggleTask(i) {
  if (tasks[i].done == true) {
    tasks[i].done = false;
  } else {
    tasks[i].done = true;
  }

  saveTasks();
  showTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  saveTasks();
  showTasks();
}

addBtn.onclick = addTask;

showTasks();