const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function createTaskItem(text) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.textContent = text;

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Concluído';
    doneBtn.className = 'btn-done';

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remover';
    removeBtn.className = 'btn-remove';

    doneBtn.addEventListener('click', () => {
        span.style.textDecoration = span.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        span.style.opacity = span.style.opacity === '0.6' ? '1' : '0.6';
    });

    removeBtn.addEventListener('click', () => li.remove());

    li.append(span, doneBtn, removeBtn);
    return li;
}

addTaskBtn.addEventListener('click', () => {
    const value = taskInput.value.trim();
    if (!value) return;

    taskList.appendChild(createTaskItem(value));
    taskInput.value = '';
    taskInput.focus();
});

taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') addTaskBtn.click();
});


