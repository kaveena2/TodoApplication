let tasks =JSON.parse(LocalStorage.getItem(MyTask)) ||[];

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

