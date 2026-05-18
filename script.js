function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    // Check empty input
    if(task === ""){
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button onclick="deleteTask(this)">Delete</button>
    `;

    // Add task to list
    document.getElementById("taskList").appendChild(li);

    // Clear input box
    taskInput.value = "";
}


// Delete Task Function
function deleteTask(button){

    button.parentElement.remove();
}