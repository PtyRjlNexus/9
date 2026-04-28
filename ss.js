const form = document.getElementById('todo-form');
const taskContainer = document.getElementById('task-container');

// 1. Завантаження даних при старті
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
renderTasks();

// 2. Обробка надсилання форми
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newTask = {
        id: Date.now(),
        name: document.getElementById('task-name').value,
        category: document.getElementById('task-category').value
    };

    tasks.push(newTask);
    saveAndRender();
    form.reset();
});

// 3. Функція збереження та відображення
function saveAndRender() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    renderTasks();
}

// 4. Рендер карток на сторінку
function renderTasks() {
    taskContainer.innerHTML = '';

    tasks.forEach(task => {
        // Створюємо елемент ul як картку (згідно з уточненням)
        const ul = document.createElement('ul');
        ul.className = 'task-card';
        
        ul.innerHTML = `
            <li><h3>${task.name}</h3></li>
            <li><span>Категорія: ${task.category}</span></li>
            <li><button class="delete-btn" onclick="deleteTask(${task.id})">Видалити</button></li>
        `;
        
        taskContainer.appendChild(ul);
    });
}

// 5. Видалення завдання
window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
};