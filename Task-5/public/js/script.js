const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskId = document.getElementById("taskId");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const tasksContainer = document.getElementById("tasksContainer");
const message = document.getElementById("message");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const refreshBtn = document.getElementById("refreshBtn");

// Display message
function showMessage(text, type) {
    message.textContent = text;
    message.className = type + "-message";
}

// Reset form
function resetForm() {
    taskForm.reset();
    taskId.value = "";
    formTitle.textContent = "Add New Task";
    submitBtn.textContent = "Add Task";
    cancelBtn.hidden = true;
}

// Fetch and display tasks
async function fetchTasks() {
    tasksContainer.innerHTML = "<p>Loading tasks...</p>";

    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to fetch tasks");
        }

        displayTasks(result.data);

    } catch (error) {
        tasksContainer.innerHTML =
            "<p class='empty-message'>Unable to load tasks.</p>";

        showMessage(error.message, "error");
    }
}

// Display task cards
function displayTasks(tasks) {
    tasksContainer.innerHTML = "";

    if (!tasks || tasks.length === 0) {
        tasksContainer.innerHTML =
            "<p class='empty-message'>No tasks available. Add your first task!</p>";
        return;
    }

    tasks.forEach(task => {
        const card = document.createElement("div");

        card.className = task.completed
            ? "task-card completed"
            : "task-card";

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description provided.";

        const status = document.createElement("p");
        status.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed
            ? "Mark Pending"
            : "Mark Completed";

        completeBtn.addEventListener("click", () => {
            updateTask(task.id, {
                completed: !task.completed
            });
        });

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            editTask(task);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(
            completeBtn,
            editBtn,
            deleteBtn
        );

        card.append(
            heading,
            description,
            status,
            actions
        );

        tasksContainer.appendChild(card);
    });
}

// Add or update task
taskForm.addEventListener("submit", async event => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) {
        showMessage("Task title is required.", "error");
        return;
    }

    const isEditing = taskId.value !== "";

    const url = isEditing
        ? `${API_URL}/${taskId.value}`
        : API_URL;

    const method = isEditing ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        showMessage(result.message, "success");

        resetForm();
        await fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

// Edit task
function editTask(task) {
    taskId.value = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description;

    formTitle.textContent = "Edit Task";
    submitBtn.textContent = "Update Task";
    cancelBtn.hidden = false;

    taskForm.scrollIntoView({
        behavior: "smooth"
    });
}

// Update task
async function updateTask(id, data) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Update failed");
        }

        showMessage(result.message, "success");
        await fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Delete task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        showMessage(result.message, "success");
        await fetchTasks();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// Refresh tasks
refreshBtn.addEventListener("click", fetchTasks);

// Initial data loading
fetchTasks();
