const storageKey = "study-checklist.tasks";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const progress = document.querySelector("#progress");
const storageNote = document.querySelector("#storage-note");

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const tasks = loadTasks();

function updateProgress() {
  const completed = tasks.filter((task) => task.done).length;
  progress.textContent = tasks.length
    ? `${completed} of ${tasks.length} complete`
    : "No tasks yet.";
}

function saveTasks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    storageNote.hidden = true;
  } catch {
    storageNote.hidden = false;
  }
  updateProgress();
}

function addTaskRow(task) {
  const row = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  const title = document.createElement("span");
  const remove = document.createElement("button");

  label.className = "task-label";
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  title.textContent = task.title;
  label.append(checkbox, title);

  remove.type = "button";
  remove.className = "remove-button";
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", `Remove ${task.title}`);

  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    saveTasks();
  });

  remove.addEventListener("click", () => {
    tasks.splice(tasks.indexOf(task), 1);
    row.remove();
    saveTasks();
    input.focus();
  });

  row.append(label, remove);
  list.append(row);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    input.value = "";
    input.reportValidity();
    return;
  }

  const task = { title, done: false };
  tasks.push(task);
  addTaskRow(task);
  saveTasks();
  form.reset();
  input.focus();
});

tasks.forEach(addTaskRow);
updateProgress();
