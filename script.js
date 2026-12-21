
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");

const priorityInput = document.getElementById("priority");

const searchInput = document.getElementById("searchInput");

const addBtn = document.getElementById("addBtn");

const searchBtn = document.getElementById("searchBtn");

const resetBtn = document.getElementById("resetBtn");


addBtn.addEventListener("click", function() {

    let title = taskInput.value.trim();

    if (title === "") {
        alert("Enter a task");
        return;
    }

    let task = {

        id: Date.now(),

        title: title,

        priority: priorityInput.value,

        status: "todo"

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

function renderTasks(data = tasks) {

    document.querySelectorAll(".taskList").forEach(list => {

        list.innerHTML = "";

    });

    data.forEach(task => {

        let card = document.createElement("div");

        card.className = "task";

        card.draggable = true;

        card.innerHTML = `

            <h3>${task.title}</h3>

            <p>Priority: ${task.priority}</p>

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>

        `;

        card.addEventListener("dragstart", function(event) {

            event.dataTransfer.setData("text/plain", task.id);

        });

        document.querySelector(

            '[data-status="' + task.status + '"] .taskList'

        ).appendChild(card);

    });

}

function editTask(id) {

    let task = tasks.find(t => t.id === id);

    let newTitle = prompt("Enter new task name", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {

        task.title = newTitle.trim();

        saveTasks();

        renderTasks();

    }

}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

searchBtn.addEventListener("click", function() {

    let search = searchInput.value.toLowerCase().trim();

    let result = tasks.filter(task =>

        task.title.toLowerCase().includes(search)

    );

    renderTasks(result);

});

resetBtn.addEventListener("click", function() {

    searchInput.value = "";

    renderTasks();

});

document.querySelectorAll(".column").forEach(column => {

    column.addEventListener("dragover", function(event) {

        event.preventDefault();

    });

    column.addEventListener("drop", function(event) {

        event.preventDefault();

        let id = Number(
            event.dataTransfer.getData("text/plain")
        );

        let task = tasks.find(t => t.id === id);

        if (task) {

            task.status = column.dataset.status;

            saveTasks();

            renderTasks();

        }

    });

});

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

renderTasks();
