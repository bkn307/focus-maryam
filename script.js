// ===== AUDIO =====
const breakMusic = document.getElementById("breakMusic");

function stopMusic() {
  breakMusic.pause();
  breakMusic.currentTime = 0;
}

// ===== TIMER =====
let time = 25 * 60;
let interval = null;
let isRunning = false;

const timerEl = document.getElementById("timer");
const messageEl = document.getElementById("message");

function updateTimer() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  timerEl.textContent =
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function startTimer() {
  stopMusic();

  if (isRunning) return;

  isRunning = true;
  messageEl.textContent = "let's go maryam ";

  interval = setInterval(() => {
    time--;

    if (time === 12 * 60) {
      messageEl.textContent = "you can do this ";
    }

    if (time <= 0) {
      clearInterval(interval);

      messageEl.textContent = "i'm proud of you ";

      breakMusic.play();

      setTimeout(() => {
        startBreak();
      }, 1000);

      return;
    }

    updateTimer();
  }, 1000);
}

function startBreak() {
  clearInterval(interval);

  stopMusic();
  breakMusic.play();

  time = 10 * 60;
  messageEl.textContent = "break time ";

  interval = setInterval(() => {
    time--;

    if (time <= 0) {
      clearInterval(interval);
      stopMusic();
      resetTimer();
      return;
    }

    updateTimer();
  }, 1000);
}

function resetTimer() {
  clearInterval(interval);

  stopMusic();

  time = 25 * 60;
  isRunning = false;

  messageEl.textContent = "Are you ready ?";
  updateTimer();
}

updateTimer();

// ===== TODO LIST =====
let todos = [];

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text === "") return;

  todos.push({ text, done: false });
  input.value = "";

  renderTodos();
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  todos.sort((a, b) => a.done - b.done);
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <input type="checkbox"
        ${todo.done ? "checked" : ""}
        onchange="toggleTodo(${index})">

      <span class="todo-text ${todo.done ? "done" : ""}">
        ${todo.text}
      </span>

      <button onclick="deleteTodo(${index})">🗑️</button>
    `;

    list.appendChild(li);
  });
}