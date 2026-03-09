// Todo App - Enhanced UI/UX
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const footerActions = document.getElementById("footer-actions");
const tabs = document.querySelectorAll(".tab");

let todos = [];
let currentFilter = "all";

// --- Render ---
function render() {
  const filtered = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.done;
    if (currentFilter === "done") return todo.done;
    return true;
  });

  todoList.innerHTML = "";

  filtered.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");
    li.dataset.id = todo.id;

    li.innerHTML = `
      <div class="todo-checkbox" onclick="toggleDone(${todo.id})">
        ${todo.done ? "✓" : ""}
      </div>
      <span class="todo-text" onclick="toggleDone(${todo.id})">${escapeHtml(todo.text)}</span>
      <button class="btn-delete" onclick="deleteTodo(${todo.id})" title="Xóa">✕</button>
    `;

    todoList.appendChild(li);
  });

  updateStats();

  const isEmpty = filtered.length === 0;
  emptyState.style.display = isEmpty ? "block" : "none";
  footerActions.style.display = todos.length === 0 ? "none" : "flex";
}

// --- Stats ---
function updateStats() {
  const total = todos.length;
  const done = todos.filter((t) => t.done).length;
  const active = total - done;

  document.getElementById("total-count").textContent = total;
  document.getElementById("active-count").textContent = active;
  document.getElementById("done-count").textContent = done;

  const remaining = active;
  document.getElementById("remaining-text").textContent =
    remaining === 0 && total > 0
      ? "🎉 Hoàn thành tất cả!"
      : `${remaining} việc chưa xong`;
}

// --- Add ---
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    input.style.animation = "none";
    input.offsetHeight;
    input.style.animation = "";
    return;
  }
  todos.unshift({ id: Date.now(), text, done: false });
  input.value = "";
  input.focus();
  render();
});

// --- Toggle Done ---
function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) todo.done = !todo.done;
  render();
}

// --- Delete ---
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  render();
}

// --- Clear Done ---
document.getElementById("clear-done").addEventListener("click", function () {
  todos = todos.filter((t) => !t.done);
  render();
});

// --- Filter Tabs ---
tabs.forEach((tab) => {
  tab.addEventListener("click", function () {
    tabs.forEach((t) => t.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    render();
  });
});

// --- Escape HTML (security) ---
function escapeHtml(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// --- Init ---
render();
