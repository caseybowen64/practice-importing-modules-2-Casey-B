// let taskList = ["x","y","z"];
// console.log(taskList);

const addTask = function(tasks, task) {
    tasks.push(task);
    for (task in tasks) {
        console.log(typeof(task));
        console.log(task);
    }
}

const listTasks= function(tasks) {
    console.log(tasks);
}

//console.log(addTask(taskList, "a"));

// addTask(taskList, "a");
// console.log(taskList);
//listTasks(taskList);

module.exports = {
    addTask,
    listTasks
}