
const API_URL = "https://task-management-app-lake-five.vercel.app/api/tasks";
const token = sessionStorage.getItem("token");
const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (!token || !user) {
    window.location.href = "index.html";
}

document.getElementById("userName").textContent =
    `Welcome, ${user ? user.name : ""}`;

const taskForm = document.getElementById("taskForm");
const tasksContainer = document.getElementById("tasksContainer");

let tasks = [];
let editingTaskId = null;

// API request helper
async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            ...options.headers
        }
    });

    const data = await response.json();

    if (response.status === 401) {
        sessionStorage.clear();
        window.location.href = "index.html";
        throw new Error("Please login again.");
    }

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}

// Show messages
function showTaskMessage(message, success = false) {
    const element = document.getElementById("taskMessage");
    element.textContent = message;
    element.style.color = success ? "green" : "red";
}

// Load tasks
async function loadTasks() {
    try {
        const data = await apiRequest(API_URL);
        tasks = data.tasks;
        updateStatistics();
        displayTasks();

    } catch (error) {
        showTaskMessage(error.message);
    }
}

// Update statistics
function updateStatistics() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
}

// Display task cards safely
function displayTasks() {
    tasksContainer.replaceChildren();

    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const selectedStatus =
        document.getElementById("statusFilter").value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(search);

        const matchesStatus =
            selectedStatus === "All" ||
            task.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    if (filteredTasks.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No tasks found. Add a new task!";
        tasksContainer.appendChild(message);
        return;
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description";

        const status = document.createElement("p");
        status.className = "task-status";
        status.textContent = `Status: ${task.status}`;

        const priority = document.createElement("p");
        priority.textContent = `Priority: ${task.priority}`;

        const dueDate = document.createElement("p");
        dueDate.textContent = task.due_date
            ? `Due date: ${String(task.due_date).slice(0, 10)}`
            : "No due date";

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener(
            "click",
            () => deleteTask(task.id)
        );

        actions.append(editButton, deleteButton);
        card.append(title, description, status, priority, dueDate, actions);

        tasksContainer.appendChild(card);
    });
}

// Add or update a task
taskForm.addEventListener("submit", async event => {
    event.preventDefault();

    const taskData = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        status: document.getElementById("status").value,
        priority: document.getElementById("priority").value,
        due_date: document.getElementById("dueDate").value || null
    };

    const button = document.getElementById("submitBtn");
    button.disabled = true;

    try {
        if (editingTaskId) {
            await apiRequest(`${API_URL}/${editingTaskId}`, {
                method: "PUT",
                body: JSON.stringify(taskData)
            });

            showTaskMessage("Task updated successfully!", true);

        } else {
            await apiRequest(API_URL, {
                method: "POST",
                body: JSON.stringify(taskData)
            });

            showTaskMessage("Task added successfully!", true);
        }

        resetForm();
        await loadTasks();

    } catch (error) {
        showTaskMessage(error.message);

    } finally {
        button.disabled = false;
    }
});

// Edit a task
function editTask(task) {
    editingTaskId = task.id;

    document.getElementById("title").value = task.title;
    document.getElementById("description").value =
        task.description || "";
    document.getElementById("status").value = task.status;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value =
        task.due_date ? String(task.due_date).slice(0, 10) : "";

    document.getElementById("formTitle").textContent = "Edit Task";
    document.getElementById("submitBtn").textContent = "Update Task";
    document.getElementById("cancelEditBtn").hidden = false;

    document.getElementById("taskForm").scrollIntoView({
        behavior: "smooth"
    });
}

// Reset form
function resetForm() {
    taskForm.reset();
    editingTaskId = null;

    document.getElementById("formTitle").textContent = "Add New Task";
    document.getElementById("submitBtn").textContent = "Add Task";
    document.getElementById("cancelEditBtn").hidden = true;
}

// Cancel editing
document.getElementById("cancelEditBtn").addEventListener("click", () => {
    resetForm();
    showTaskMessage("");
});

// Delete a task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showTaskMessage("Task deleted successfully!", true);
        await loadTasks();

    } catch (error) {
        showTaskMessage(error.message);
    }
}

// Search and filter
document.getElementById("searchInput").addEventListener(
    "input",
    displayTasks
);

document.getElementById("statusFilter").addEventListener(
    "change",
    displayTasks
);

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "index.html";
});

// Load tasks when dashboard opens
loadTasks();
