const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const add = document.getElementById("add");
  
// declare  local storage object
let tasks = JSON.parse(localStorage.getItem("tasks"));
if (!tasks) {
  tasks = [];
}

//svae the task
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

//create a single item and add it 
function createTaskElement(task, index) {
  const li = document.createElement('li');

  if (task.completed) {
    li.classList.add('completed');
  }

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.onchange = function () {
    tasks[index].completed = checkbox.checked;
    saveTasks();
    updateTaskList(); // re-draw the list
  };

  const taskText = document.createElement('span');
  taskText.className = 'task-text';//to add css style
  taskText.textContent = task.text;

   const editButton = document.createElement('button');
  editButton.textContent = 'edit';
  editButton.onclick = function () {
    const newText = prompt('Edit your task:', task.text);
    if (newText !== null && newText.trim() !== '') {
      tasks[index].text = newText.trim();
      saveTasks();
      updateTaskList();
    }
  };


const deleteButton = document.createElement('button');
  deleteButton.textContent = 'remove';
//deleteButton.className='action';
  deleteButton.onclick = function () {
    tasks.splice(index, 1);
    saveTasks();
    updateTaskList();
  };

  const actions = document.createElement('div');
  actions.className = 'actions';
  actions.appendChild(editButton);
  actions.appendChild(deleteButton);

  li.appendChild(checkbox);
  li.appendChild(taskText);
  li.appendChild(actions);
  taskList.appendChild(li);
}

//update task 
function updateTaskList() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => createTaskElement(task, index));
}

//add new task
function addTask() {
  const text = taskInput.value.trim();

  if (text !== '') {
    tasks.push({ text: text, completed: false });
    saveTasks();
   // console.log(tasks);
    updateTaskList();
    taskInput.value = ''; // Clear input box
  }
}