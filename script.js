// 1. Live Clock Logic
        function updateTime() {
            const now = new Date();
            const hours = now.getHours();
            const minutes = String(now.getMinutes()).padStart(2, '0');
            
            document.getElementById('time').textContent = `${hours}:${minutes}`;
            
            const greetings = ["Good Night", "Good Morning", "Good Afternoon", "Good Evening"];
            document.getElementById('greeting').textContent = greetings[Math.floor(hours / 6)] + ",";
            
            const options = { weekday: 'long', month: 'long', day: 'numeric' };
            document.getElementById('date').textContent = now.toLocaleDateString(undefined, options);
        }
        setInterval(updateTime, 1000);
        updateTime();

        // 2. Todo List with LocalStorage
        const todoInput = document.getElementById('todo-input');
        const todoList = document.getElementById('todo-list');
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

        function renderTasks() {
            todoList.innerHTML = '';
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.className = 'todo-item';
                li.innerHTML = `
                    <span>${task}</span>
                    <button onclick="deleteTask(${index})">✕</button>
                `;
                todoList.appendChild(li);
            });
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && todoInput.value.trim() !== '') {
                tasks.push(todoInput.value);
                todoInput.value = '';
                renderTasks();
            }
        });

        function deleteTask(index) {
            tasks.splice(index, 1);
            renderTasks();
        }
        renderTasks();

        // 3. API Fetching for Quotes
        async function fetchQuote() {
            try {
                const response = await fetch('https://api.quotable.io/random');
                const data = await response.json();
                document.getElementById('quote-text').textContent = `"${data.content}"`;
                document.getElementById('quote-author').textContent = `- ${data.author}`;
            } catch (error) {
                document.getElementById('quote-text').textContent = "Stay hungry, stay foolish.";
            }
        }
        fetchQuote();