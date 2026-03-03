// script.js
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;
    let priority = document.getElementById("taskPriority").value;

    if (task === "") { 
        alert("Enter a task"); 
        return; 
    }

    let li = document.createElement("li");

    // Priority color
    if(priority === "High") li.style.backgroundColor = "#ff9999";
    else if(priority === "Medium") li.style.backgroundColor = "#ffcc66";
    else li.style.backgroundColor = "#99ff99";

    // Task text
    let span = document.createElement("span");
    span.textContent = task;
    li.appendChild(span);

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() { li.remove(); };
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}