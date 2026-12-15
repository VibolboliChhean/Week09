// Store each task as an object in this array.
let tasks = [];

function addItem() {
  const descriptionInput = document.getElementById("description");
  const prioritySelect = document.getElementById("priority");
  const description = descriptionInput.value.trim();

  if (description === "") {
    alert("Please enter a task description.");
    descriptionInput.focus();
    return;
  }

  // 1- Create a new task object.
  const task = {};

  // 2- Set the description from the text field.
  task.description = description;

  // 3- Set the priority from the select field.
  task.priority = prioritySelect.value;

  // 4- Add the new object to the array.
  tasks.push(task);

  // Display the task on the page as well.
  const taskElement = document.createElement("div");
  taskElement.className = "item";
  taskElement.textContent = `${task.description} - ${task.priority}`;
  taskElement.style.backgroundColor = task.priority === "High" ? "#d9534f" : "#5cb85c";
  taskElement.style.color = "white";
  taskElement.style.padding = "10px";
  taskElement.style.height = "auto";
  taskElement.style.minHeight = "40px";
  taskElement.style.marginTop = "10px";
  document.querySelector(".container").appendChild(taskElement);

  descriptionInput.value = "";
  descriptionInput.focus();
  console.log(tasks);
}

const addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
