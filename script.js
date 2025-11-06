// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDIlcMIklgisAOJP8pEu1vMIAxFMB02wgA",
  authDomain: "to-do-app-3506e.firebaseapp.com",
  projectId: "to-do-app-3506e",
  storageBucket: "to-do-app-3506e.firebasestorage.app",
  messagingSenderId: "91478731797",
  appId: "1:91478731797:web:2cdc51bf9335464ffd321c"
};
firebase.initializeApp(firebaseConfig);
var db = firebase.database();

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

    var task = {
      name: title,
      desc: details || "No details provided",
      priority: priority,
      done: false,
      date: new Date().toLocaleString()
    };

    // Push to Firebase
    db.ref("tasks").push(task);
    clearInputs();
  }

  function clearInputs() {
    titleInput.value = "";
    detailsInput.value = "";
    prioritySelect.value = "Low";
  }

  function editTask(id, task) {
    var newTitle = prompt("Edit task title:", task.name);
    var newDetails = prompt("Edit details:", task.desc);
    var newPriority = prompt("Change priority (Low/Medium/High):", task.priority);

    if (!newTitle || !newDetails || !["Low","Medium","High"].includes(newPriority)) return;

    db.ref("tasks/" + id).update({
      name: newTitle,
      desc: newDetails,
      priority: newPriority
    });
  }

  function markDone(id, currentStatus) {
    db.ref("tasks/" + id).update({ done: !currentStatus });
  }

  function deleteTask(id) {
    db.ref("tasks/" + id).remove();
  }

  // Realtime listener
  db.ref("tasks").on("value", function(snapshot) {
    taskList.innerHTML = "";
    snapshot.forEach(function(childSnapshot) {
      var id = childSnapshot.key;
      var task = childSnapshot.val();

      var li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");

      li.innerHTML = `
        <div class="task-header">
          <span class="task-title">${task.name}</span>
          <span class="priority ${task.priority}">${task.priority}</span>
        </div>
        <div class="task-details">${task.desc}</div>
        <div class="buttons">
          <button class="edit">Edit</button>
          <button class="done">${task.done ? "Mark as Undone" : "Mark as Done"}</button>
          <button class="delete">Delete</button>
        </div>
      `;

      li.querySelector(".edit").addEventListener("click", function() { editTask(id, task); });
      li.querySelector(".done").addEventListener("click", function() { markDone(id, task.done); });
      li.querySelector(".delete").addEventListener("click", function() { deleteTask(id); });

      taskList.appendChild(li);
    });
  });
});
