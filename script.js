document.addEventListener("DOMContentLoaded", function () {
  var titleInput = document.getElementById("taskTitle");
  var detailsInput = document.getElementById("taskDetails");
  var prioritySelect = document.getElementById("taskPriority");
  var addBtn = document.getElementById("addBtn");
  var taskList = document.getElementById("taskList");

  addBtn.addEventListener("click", addTask);

  function addTask() {
    var title = titleInput.value.trim();
    var details = detailsInput.value.trim();
    var priority = prioritySelect.value;

    if (!title) {
      alert("Please enter a task title!");
      return;
    }

    var li = document.createElement("li");
    li.innerHTML = `
      <div class="task-header">
        <span class="task-title">${title}</span>
        <span class="priority ${priority}">${priority}</span>
      </div>
      <div class="task-details">${details || "No details provided"}</div>
      <div class="buttons">
        <button class="edit">Edit</button>
        <button class="done">Mark as Done</button>
        <button class="delete">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
    clearInputs();

    li.querySelector(".edit").addEventListener("click", function () {
      editTask(li);
    });
    li.querySelector(".done").addEventListener("click", function () {
      markDone(li);
    });
    li.querySelector(".delete").addEventListener("click", function () {
      deleteTask(li);
    });
  }

  function clearInputs() {
    titleInput.value = "";
    detailsInput.value = "";
    prioritySelect.value = "Low";
  }

  function editTask(li) {
    var title = li.querySelector(".task-title").textContent;
    var details = li.querySelector(".task-details").textContent;
    var priority = li.querySelector(".priority").textContent;

    var newTitle = prompt("Edit task title:", title);
    var newDetails = prompt("Edit details:", details);
    var newPriority = prompt("Change priority (Low/Medium/High):", priority);

    if (newTitle && newTitle.trim() !== "") {
      li.querySelector(".task-title").textContent = newTitle;
    }
    if (newDetails && newDetails.trim() !== "") {
      li.querySelector(".task-details").textContent = newDetails;
    }
    if (["Low", "Medium", "High"].includes(newPriority)) {
      var prio = li.querySelector(".priority");
      prio.textContent = newPriority;
      prio.className = "priority " + newPriority;
    }
  }

  function markDone(li) {
    li.classList.toggle("done");
    var btn = li.querySelector(".done");
    btn.textContent = li.classList.contains("done")
      ? "Mark as Undone"
      : "Mark as Done";
  }

  function deleteTask(li) {
    li.style.transform = "translateX(-100%)";
    li.style.opacity = "0";
    setTimeout(function () {
      li.remove();
    }, 300);
  }
});
