
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

function updateStats() {

    const allTasks = document.querySelectorAll(".task");

    const completedTasks = document.querySelectorAll(".task.completed");

    total.textContent = allTasks.length;

    completed.textContent = completedTasks.length;

    pending.textContent = allTasks.length - completedTasks.length;

}

function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task 🌸");

        return;

    }

    const li = document.createElement("li");

    li.className = "task";

    li.innerHTML = `

        <div class="left">

            <input type="checkbox" class="check">

            <span class="flower">🌸</span>

            <span class="text">${taskText}</span>

        </div>

        <div class="icons">

            <i class="fa-solid fa-trash delete"></i>

        </div>

    `;

    taskList.appendChild(li);

    taskInput.value = "";

    updateStats();

    // Checkbox

    const checkbox = li.querySelector(".check");

    checkbox.addEventListener("change", function(){

        li.classList.toggle("completed");

        updateStats();

    });

    // Delete Button

    const deleteBtn = li.querySelector(".delete");

    deleteBtn.addEventListener("click", function(){

        li.remove();

        updateStats();

    });

}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTask();

    }

});