const taskManage = require('./taskManager.js');
const fileManage = require('./fileManager.js');
const path = require('path');

//load the tasks from task.json
let test = fileManage.loadTasks('./tasks_test_folder/tasks.json');
//add a new task to the list
let newTasks = "Recycle the orange";
taskManage.addTask(test, newTasks);
taskManage.listTasks(test);
//Saving the updated tasks
fileManage.saveTasks('./tasks_test_folder/tasks.json', test);

