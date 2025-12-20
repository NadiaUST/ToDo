const todoForm = document.querySelector(".todo-control");
const input = document.querySelector(".header-input");

const todoList = document.getElementById("todo");
const completedList = document.getElementById("completed");

const LS_KEY = "todoItems";

// Массив задач: [{ id, text, completed }]
let tasks = loadTasks();
renderAll();

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();

  // Пустые не добавляем
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();

  // Очищаем поле после добавления
  input.value = "";
  input.focus();

  renderAll();
});

// Делегирование кликов по двум спискам
document.querySelector(".todo-container").addEventListener("click", (e) => {
  const item = e.target.closest(".todo-item");
  if (!item) return;

  const id = Number(item.dataset.id);
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return;

  // Удаление по кнопке корзины
  if (e.target.closest(".todo-remove")) {
    tasks.splice(taskIndex, 1);
    saveTasks();
    renderAll();
    return;
  }

  // Отметка выполнено/обратно + перенос между списками
  if (e.target.closest(".todo-complete")) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    saveTasks();
    renderAll();
    return;
  }
});

function renderAll() {
  todoList.innerHTML = "";
  completedList.innerHTML = "";

  tasks.forEach((task) => {
    const li = createTaskElement(task);
    if (task.completed) {
      completedList.append(li);
    } else {
      todoList.append(li);
    }
  });
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = task.id;

  const span = document.createElement("span");
  span.className = "text-todo";
  span.textContent = task.text;

  const btnWrap = document.createElement("div");
  btnWrap.className = "todo-buttons";

  const removeBtn = document.createElement("button");
  removeBtn.className = "todo-remove";

  const completeBtn = document.createElement("button");
  completeBtn.className = "todo-complete";

  btnWrap.append(removeBtn, completeBtn);
  li.append(span, btnWrap);

  return li;
}

// Сохраняем массив в localStorage (JSON)
function saveTasks() {
  localStorage.setItem(LS_KEY, JSON.stringify(tasks));
}

// Загружаем при старте
function loadTasks() {
  const data = localStorage.getItem(LS_KEY);
  if (!data) return [];
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}
