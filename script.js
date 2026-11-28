const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categorySelect = document.getElementById("category-select");
const dueDateInput = document.getElementById("due-date");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const filterButtons = document.querySelectorAll(".filter-btn");

// Load saved tasks from browser localStorage or start with an empty array
let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
let currentFilter = "all";

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

// Render tasks on the screen based on active filter
function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div class="task-info">
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${task.id})" />
        <div>
          <div class="task-text">${task.title}</div>
          <div class="meta">
            <span class="badge">${task.category}</span>
            <span class="date">Due: ${task.dueDate}</span>
          </div>
        </div>
      </div>
      <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
    `;

    taskList.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.completed).length;
  taskCounter.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

// Add new task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    title: taskInput.value.trim(),
    category: categorySelect.value,
    dueDate: dueDateInput.value,
    completed: false,
  };

  if (!newTask.title) return;

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
});

// Toggle completed status
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Filter buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Initial render on page load
renderTasks();