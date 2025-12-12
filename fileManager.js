const fs = require('fs');

//let testArray = ["a", "b", "c"]

const saveTasks = function(filePath, tasks){
    taskString = JSON.stringify(tasks);
    fs.writeFileSync(filePath,taskString);
}
//Need a callback function for if no data was found

//Attempted to do this asynchronously and got lost in the callback sauce
//I couldn't get it to save as an object or array so I abandoned this and did it synchronously
// const loadTasks = function(filePath){
//     fs.readFile(filePath, "utf-8", (error, data) => {
//         if (error) throw error;
//         const tasks = JSON.parse(data);
//         console.log(tasks);
//     }
//     )
// }

const loadTasks = function(filePath){
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data); // returns array
}

//Testing stuff locally
// const loadTasks = function(filePath){
//    let text =  fs.readFileSync(filePath)
//     console.log(text);
// }

// saveTasks("./tasks_test_folder/test_json.json", testArray);
// loadTasks("./tasks_test_folder/test_json.json");

module.exports = {
    loadTasks,
    saveTasks
}