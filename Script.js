let tasks =JSON.parse(LocalStorage.getItem(MyTask)) ||[];

<-- add new task -->
function addTask(){
    let input = document.getElementById("taskInput");
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }
     let task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    input.value = "";
}

<--display task -->
function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach(function(task) {
        let li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) {
            li.classList.add("completed");
        }
        let check = document.createElement("div");
        check.className = "task-check";
        check.onclick = function() {
            toggleTask(task.id);
        };
        let span = document.createElement("span");
        span.textContent = task.name;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(task.id);
        };
        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
    updateStatistics();
}

<-- task reason -->
function toggleTask(id) {
    tasks = tasks.map(function(task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });
    saveTasks();
}

<--Delete task -->
function deleteTask(id) {
    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });
    saveTasks();
}

<--update task-->

function updateStatistics() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progress").textContent =
        completed + " of " + total + " done";
}

<--save task -->
function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

    displayTasks();
}

// Press Enter to add task
document.getElementById("taskInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


displayTasks();