// ===============================
// SELECT ELEMENTS
// ===============================

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");

const taskContainer = document.getElementById("taskContainer");
const searchTask = document.getElementById("searchTask");
const sort = document.getElementById("sort");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");
const pendingTask = document.getElementById("pendingTask");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const emptyTask = document.getElementById("emptyTask");

const themeBtn = document.getElementById("themeBtn");

// ===============================
// TASK ARRAY (LOCAL STORAGE)
// ===============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===============================
// SAVE TO LOCAL STORAGE
// ===============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// ADD TASK
// ===============================

addBtn.addEventListener("click", () => {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        name: taskInput.value,
        category: category.value,
        priority: priority.value,
        date: dueDate.value,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    saveTasks();
    renderTasks();
});

// ===============================
// RENDER TASKS
// ===============================

function renderTasks(filter = "all", search = "") {

    taskContainer.innerHTML = "";

    let filteredTasks = tasks;

    // SEARCH
    if (search) {
        filteredTasks = filteredTasks.filter(t =>
            t.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    // FILTER
    if (filter === "completed") {
        filteredTasks = filteredTasks.filter(t => t.completed);
    }

    if (filter === "pending") {
        filteredTasks = filteredTasks.filter(t => !t.completed);
    }

    // SORT
    if (sort.value === "latest") {
        filteredTasks.sort((a, b) => b.id - a.id);
    }

    if (sort.value === "oldest") {
        filteredTasks.sort((a, b) => a.id - b.id);
    }

    if (sort.value === "alphabet") {
        filteredTasks.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort.value === "priority") {
        const order = { High: 1, Medium: 2, Low: 3 };
        filteredTasks.sort((a, b) => order[a.priority] - order[b.priority]);
    }

    // EMPTY MESSAGE
    if (filteredTasks.length === 0) {
        emptyTask.style.display = "block";
    } else {
        emptyTask.style.display = "none";
    }

    // TASK UI
    filteredTasks.forEach(task => {

        const div = document.createElement("div");
        div.classList.add("task");

        if (task.completed) {
            div.style.opacity = "0.6";
        }

        div.innerHTML = `
            <div class="task-left">
                <h3>${task.name}</h3>
                <p>📂 ${task.category} | 📅 ${task.date || "No Date"}</p>
                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>
            </div>

            <div class="task-right">

                <button class="complete" onclick="toggleTask(${task.id})">
                    ✔
                </button>

                <button class="edit" onclick="editTask(${task.id})">
                    ✏
                </button>

                <button class="delete" onclick="deleteTask(${task.id})">
                    🗑
                </button>

            </div>
        `;

        taskContainer.appendChild(div);
    });

    updateStats();
}

// ===============================
// TOGGLE COMPLETE
// ===============================

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

// ===============================
// DELETE TASK
// ===============================

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// ===============================
// EDIT TASK
// ===============================

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const newName = prompt("Edit Task:", task.name);

    if (newName) {
        task.name = newName;
    }

    saveTasks();
    renderTasks();
}

// ===============================
// UPDATE STATS
// ===============================

function updateStats() {

    totalTask.textContent = tasks.length;

    const completed = tasks.filter(t => t.completed).length;

    completedTask.textContent = completed;

    pendingTask.textContent = tasks.length - completed;

    const percent = tasks.length === 0 ? 0 : (completed / tasks.length) * 100;

    progressFill.style.width = percent + "%";

    progressText.textContent = Math.round(percent) + "%";
}

// ===============================
// SEARCH
// ===============================

searchTask.addEventListener("input", () => {
    renderTasks("all", searchTask.value);
});

// ===============================
// SORT CHANGE
// ===============================

sort.addEventListener("change", () => {
    renderTasks();
});

// ===============================
// FILTER BUTTONS
// ===============================

document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        renderTasks(btn.dataset.filter, searchTask.value);
    });
});

// ===============================
// DARK MODE
// ===============================

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀";
    } else {
        themeBtn.innerHTML = "🌙";
    }
});

// ===============================
// INITIAL LOAD
// ===============================

renderTasks();