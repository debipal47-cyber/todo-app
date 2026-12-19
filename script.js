const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateSummary() {
  const remaining = tasks.filter(task => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  emptyMsg.style.display = tasks.length === 0 ? "block" : "none";
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
  li.dataset.id = task.id;

  const left = document.createElement("div");
  left.className = "d-flex align-items-center gap-2 flex-grow-1 me-2";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input mt-0";
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const span = document.createElement("span");
  span.className = "task-text" + (task.completed ? " completed" : "");
  span.textContent = task.text;
  span.addEventListener("click", () => toggleTask(task.id));

  const delBtn = document.createElement("button");
  delBtn.className = "btn btn-sm btn-outline-danger";
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => deleteTask(task.id, li));

  left.appendChild(checkbox);
  left.appendChild(span);
  li.appendChild(left);
  li.appendChild(delBtn);

  return li;
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    taskList.appendChild(createTaskElement(task));
  });
  updateSummary();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();

  const li = createTaskElement(newTask);
  $(li).hide().appendTo(taskList).fadeIn(200);

  taskInput.value = "";
  taskInput.focus();
  updateSummary();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id, li) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();

  $(li).fadeOut(200, () => {
    li.remove();
    updateSummary();
  });
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

clearBtn.addEventListener("click", clearCompleted);

renderTasks();
