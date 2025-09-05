let todoList = [];

// Validasi input
function validateInput() {
  const todoInput = document.getElementById("todo-input").value.trim();
  const todoDateInput = document.getElementById("todo-date-input").value;

  if (todoInput === "" || todoDateInput === "") {
    alert("Please fill in both the task and due date.");
  } else {
    addTodo(todoInput, todoDateInput);
    document.getElementById("todo-input").value = "";
    document.getElementById("todo-date-input").value = "";
  }
}

// Tambah todo
function addTodo(todo, dueDate) {
  const todoItem = {
    id: Date.now(),
    task: todo,
    dueDate: dueDate,
    completed: false,
  };

  todoList.push(todoItem);
  renderTodoList();
}

// Hapus semua todo
function deleteAllTodo() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    todoList = [];
    renderTodoList();
  }
}

// Hapus todo per item
function deleteTodo(id) {
  todoList = todoList.filter((item) => item.id !== id);
  renderTodoList();
}

// Toggle status
function toggleStatus(id) {
  todoList = todoList.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item
  );
  renderTodoList();
}

// Filter task
function filterTodo() {
  const filterValue = document.getElementById("filter-select").value;
  renderTodoList(filterValue);
}

// Render ke tabel
function renderTodoList(filter = "all") {
  const todoListContainer = document.getElementById("todo-list");
  todoListContainer.innerHTML = "";

  let filteredList = todoList;

  if (filter === "completed") {
    filteredList = todoList.filter((item) => item.completed);
  } else if (filter === "pending") {
    filteredList = todoList.filter((item) => !item.completed);
  }

  if (filteredList.length === 0) {
    todoListContainer.innerHTML = `
      <tr>
        <td colspan="4" class="py-4 text-gray-400">No task found</td>
      </tr>
    `;
    return;
  }

  filteredList.forEach((item) => {
    todoListContainer.innerHTML += `
      <tr class="border-t border-gray-700">
        <td class="py-2">${item.task}</td>
        <td>${item.dueDate}</td>
        <td>
          <span class="px-2 py-1 rounded ${
            item.completed ? "bg-green-600" : "bg-yellow-600"
          }">
            ${item.completed ? "Completed" : "Pending"}
          </span>
        </td>
        <td class="space-x-2">
          <button onclick="toggleStatus(${
            item.id
          })" class="bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded">Toggle</button>
          <button onclick="deleteTodo(${
            item.id
          })" class="bg-red-500 hover:bg-red-600 px-2 py-1 rounded">Delete</button>
        </td>
      </tr>
    `;
  });
}
