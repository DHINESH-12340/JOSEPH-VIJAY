let tasks = [];

function addTask(task) {
    tasks.push(task);
    console.log("Task added:", task);
}

function viewTasks() {
    console.log("My To-Do List:");

    tasks.forEach((task, index) => {
        console.log(index + 1 + ". " + task);
    });
}

function deleteTask(index) {
    tasks.splice(index - 1, 1);
    console.log("Task deleted!");
}

// Add tasks
addTask("Learn JavaScript");
addTask("Complete Assignment");
addTask("Practice Coding");

// View tasks
viewTasks();

// Delete task
deleteTask(2);

// View updated tasks
viewTasks();