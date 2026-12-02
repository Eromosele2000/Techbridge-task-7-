
// TECHBRIDGE TASK MANAGEMENT - API CONNECTION

const API_URL = "http://localhost:3000/api/tasks";

const taskContainer = document.getElementById("dashboard-task-container");
const taskCount = document.getElementById("dashboard-task-count");
const apiStatus = document.getElementById("api-status");

let tasks = [];
let activeFilter = "All";

// Convert API statuses into readable labels
function formatStatus(status) {
    return status
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// Show backend connection status
function updateApiStatus(connected) {
    apiStatus.textContent = connected ? "Connected" : "Offline";
    apiStatus.style.color = connected ? "#16a34a" : "#dc2626";
}

// Fetch tasks from the backend
async function loadTasks() {
    taskContainer.innerHTML = "<p>Loading tasks...</p>";
    updateApiStatus(false);

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve tasks");
        }

        tasks = await response.json();

        updateApiStatus(true);
        displayTasks();

    } catch (error) {
        console.error("API Error:", error);

        updateApiStatus(false);

        taskContainer.innerHTML = `
            <div class="api-error">
                <h3>Unable to load tasks</h3>
                <p>Please check your connection and make sure the backend server is running.</p>
                <button onclick="loadTasks()">Try Again</button>
            </div>
        `;

        taskCount.textContent = "Tasks could not be loaded.";
    }
}

// Display tasks received from the API
function displayTasks() {
    taskContainer.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        return activeFilter === "All" ||
            formatStatus(task.status) === activeFilter;
    });

    taskCount.textContent =
        `Showing ${filteredTasks.length} of ${tasks.length} tasks`;

    if (filteredTasks.length === 0) {
        taskContainer.innerHTML = "<p>No tasks found in this category.</p>";
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");

        card.className = "dashboard-task-card";

        card.innerHTML = `
            <h3>Task ${task.id} — ${task.title}</h3>
            <p>${task.description}</p>

            <span class="task-status">
                ${formatStatus(task.status)}
            </span>

            <div class="task-card-actions">
                <button class="view-task-btn" data-id="${task.id}">
                    View Task
                </button>

                ${
                    task.status === "completed"
                    ? `<button class="unmark-task-btn" data-id="${task.id}">
                        Mark as In Progress
                    </button>`
                    : `<button class="complete-task-btn" data-id="${task.id}">
                        Mark as Completed
                    </button>`
                }
            </div>
        `;

        taskContainer.appendChild(card);
    });

    updateProgress();
}

// Update dashboard progress statistics
function updateProgress() {
    const completed = tasks.filter(
        task => task.status === "completed"
    ).length;

    const remaining = tasks.length - completed;

    const percentage = tasks.length > 0
        ? (completed / tasks.length) * 100
        : 0;

    document.getElementById("completed-count").textContent = completed;

    document.getElementById("remaining-count").textContent = remaining;

    document.getElementById("progress-percentage").textContent =
        `${percentage.toFixed(1)}%`;

    document.getElementById("progress-bar").style.width =
        `${percentage}%`;

    document.getElementById("progress-text").textContent =
        `${completed} out of ${tasks.length} tasks completed`;
}

// Filter tasks
document.querySelectorAll(".task-filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".task-filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.status;

        displayTasks();
    });
});

// Update task status through the API
async function updateTaskStatus(id, newStatus) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: newStatus
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Task update failed");
        }

        updateApiStatus(true);

        await loadTasks();

        const activeButton = document.querySelector(
            `.task-filter[data-status="${activeFilter}"]`
        );

        if (activeButton) {
            activeButton.classList.add("active");
        }

    } catch (error) {
        console.error("Update Error:", error);
        alert("Unable to update task. Please check your backend connection.");
    }
}

// Handle task card buttons
taskContainer.addEventListener("click", async event => {
    const id = Number(event.target.dataset.id);

    if (!id) return;

    const selectedTask = tasks.find(task => task.id === id);

    if (!selectedTask) return;

    if (event.target.classList.contains("complete-task-btn")) {
        await updateTaskStatus(id, "completed");
    }

    if (event.target.classList.contains("unmark-task-btn")) {
        await updateTaskStatus(id, "in progress");
    }

    // Request individual task details from the API
    if (event.target.classList.contains("view-task-btn")) {
        try {
            const response = await fetch(`${API_URL}/${id}`);

            if (!response.ok) {
                throw new Error("Unable to retrieve task details");
            }

            const task = await response.json();

            document.getElementById("modal-task-title").textContent =
                `Task ${task.id} — ${task.title}`;

            document.getElementById("modal-task-description").textContent =
                task.description;

            document.getElementById("modal-task-status").textContent =
                `Status: ${formatStatus(task.status)}`;

            document.getElementById("task-modal").classList.add("show");

        } catch (error) {
            alert("Unable to load task details. Please try again.");
        }
    }
});

// Close task details modal
const taskModal = document.getElementById("task-modal");

document.getElementById("close-task-modal").addEventListener("click", () => {
    taskModal.classList.remove("show");
});

taskModal.addEventListener("click", event => {
    if (event.target === taskModal) {
        taskModal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        taskModal.classList.remove("show");
    }
});

// Load tasks when the dashboard opens
loadTasks();
