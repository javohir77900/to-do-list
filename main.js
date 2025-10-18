let input = document.getElementById("todoInput");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveData() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function showTodos() {
  todoList.innerHTML = "";
  todos.forEach((item, index) => {
    let div = document.createElement("div");
    div.className = "todo-item";
    div.innerHTML = `
      <div>
        <div class="todo-text">${item.text}</div>
        <div class="todo-time">
          ⏰ ${item.time}
        </div>
      </div>
      <div class="actions">
        <button class="action-btn" onclick="editTodo(${index})"><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn" onclick="deleteTodo(${index})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    todoList.appendChild(div);
  });
}

addBtn.onclick = function () {
  let text = input.value.trim();
  if (text === "") return;
  let now = new Date();
  let time =
    now.toLocaleDateString() +
    " " +
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  todos.push({ text, time });
  input.value = "";
  saveData();
  showTodos();
};

function deleteTodo(i) {
  todos.splice(i, 1);
  saveData();
  showTodos();
}

function editTodo(i) {
  let newText = prompt("Edit task:", todos[i].text);
  if (newText && newText.trim() !== "") {
    todos[i].text = newText.trim();
    let now = new Date();
    todos[i].time =
      now.toLocaleDateString() +
      " " +
      now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    saveData();
    showTodos();
  }
}

showTodos();
