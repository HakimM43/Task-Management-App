const tasks = [];

const taskName = document.getElementById("taskName");
const category = document.getElementById("category");
const deadline = document.getElementById("deadline");
const status = document.getElementById("status");

const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const filterStatus = document.getElementById("filterStatus");


addTaskButton.addEventListener("click", function () {


    if (
        taskName.value.trim() === "" ||
        category.value.trim() === "" ||
        deadline.value === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    const task = {
        name: taskName.value,
        category: category.value,
        deadline: deadline.value,
        status: status.value
    };

    tasks.push(task);

    checkOverdueTasks();
    displayTasks();

    taskName.value = "";
    category.value = "";
    deadline.value = "";
    status.value = "In Progress";
});

function displayTasks() {

    taskList.innerHTML = "";

    const selectedStatus = filterStatus.value;

    for (let index = 0; index < tasks.length; index++) {

        const task = tasks[index];

        if (selectedStatus !== "All" && task.status !== selectedStatus) {
            continue;
        }

        taskList.innerHTML += `
            <div class="task-item">
                <h3>${task.name}</h3>

                <p><strong>Category:</strong> ${task.category}</p>

                <p><strong>Deadline:</strong> ${task.deadline}</p>

                <p><strong>Status:</strong> ${task.status}</p>

                <select onchange="updateStatus(${index}, this.value)">
                    <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>
                        In Progress
                    </option>

                    <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>
                        Completed
                    </option>

                    <option value="Overdue" ${task.status === "Overdue" ? "selected" : ""}>
                        Overdue
                    </option>
                </select>
            </div>
        `;
    }
}

function checkOverdueTasks() {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let task of tasks) {

        const taskDeadline = new Date(task.deadline + "T00:00:00");

        if (taskDeadline < today && task.status !== "Completed") {
            task.status = "Overdue";
        }
    }
}

function updateStatus(index, newStatus) {

    tasks[index].status = newStatus;

    displayTasks();
}

filterStatus.addEventListener("change", function () {

    displayTasks();

});