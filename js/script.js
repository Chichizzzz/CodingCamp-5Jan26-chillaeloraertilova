document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (todoInput.value.trim() === '' || dateInput.value === '') {
            alert("Please fill in all fields");
            return;
        }

        addTask(todoInput.value, dateInput.value);
        form.reset();
    });

    function addTask(task, date) {
        const li = document.createElement('li');
        li.setAttribute('data-status', 'pending');
        
        li.innerHTML = `
            <div>
                <input type="checkbox" class="toggle-complete">
                <span><strong>${task}</strong> - <small>${date}</small></span>
            </div>
            <button class="delete-btn">Delete</button>
        `;

        li.querySelector('.toggle-complete').addEventListener('change', (e) => {
            li.classList.toggle('completed');
            li.setAttribute('data-status', e.target.checked ? 'completed' : 'pending');
            filterTasks(); // Re-apply filter if active
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
        });

        todoList.appendChild(li);
    }

    filterSelect.addEventListener('change', filterTasks);

    function filterTasks() {
        const filterValue = filterSelect.value;
        const items = todoList.querySelectorAll('li');

        items.forEach(item => {
            const status = item.getAttribute('data-status');
            if (filterValue === 'all' || status === filterValue) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }
});