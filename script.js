const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const task = input.value.trim();
  if (task !== '') {
    addTask(task);
    input.value = '';
    input.focus();
  }
});

function addTask(task) {
  const li = document.createElement('li');
  
  li.textContent = task;
  
  // Toggle complete on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });
  
  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.className = 'remove-btn';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent toggle
    todoList.removeChild(li);
  });
  
  li.appendChild(removeBtn);
  todoList.appendChild(li);
}
