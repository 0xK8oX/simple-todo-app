const STORAGE_KEY = 'todos';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const footer = document.getElementById('todo-footer');

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

let todos = loadTodos();

function render() {
  list.innerHTML = '';

  if (todos.length === 0) {
    list.innerHTML = '<li class="empty-state">No todos yet. Add one above!</li>';
    footer.textContent = '';
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-toggle';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', 'Toggle complete');
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const button = document.createElement('button');
    button.className = 'todo-delete';
    button.textContent = 'Delete';
    button.addEventListener('click', () => deleteTodo(todo.id));

    li.append(checkbox, span, button);
    list.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.completed).length;
  const total = todos.length;
  footer.textContent = `${remaining} of ${total} remaining`;
}

function addTodo(text) {
  const todo = {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
  };
  todos.push(todo);
  saveTodos(todos);
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos(todos);
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos(todos);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value;
  if (text.trim()) {
    addTodo(text);
    input.value = '';
  }
});

render();
