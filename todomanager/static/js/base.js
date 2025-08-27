(function () {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');
    const clearBtn = document.getElementById('clear-all');
  
    // Простейшее локальное хранилище (localStorage)
    const STORAGE_KEY = 'todomanager.tasks';
  
    function load() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch (_) {
        return [];
      }
    }
    function save(items) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  
    let items = load();
  
    function render() {
      list.innerHTML = '';
      items.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
  
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.done;
        checkbox.addEventListener('change', () => {
          items[idx].done = checkbox.checked;
          save(items);
          render();
        });
  
        const title = document.createElement('p');
        title.className = 'todo-title' + (item.done ? ' done' : '');
        title.textContent = item.title;
  
        const actions = document.createElement('div');
        actions.className = 'todo-actions';
  
        const editBtn = document.createElement('button');
        editBtn.className = 'icon-btn';
        editBtn.textContent = 'Редакт.';
        editBtn.addEventListener('click', () => {
          const next = prompt('Изменить задачу:', items[idx].title);
          if (next !== null) {
            items[idx].title = next.trim();
            save(items);
            render();
          }
        });
  
        const delBtn = document.createElement('button');
        delBtn.className = 'icon-btn danger';
        delBtn.textContent = 'Удалить';
        delBtn.addEventListener('click', () => {
          items.splice(idx, 1);
          save(items);
          render();
        });
  
        actions.appendChild(editBtn);
        actions.appendChild(delBtn);
  
        li.appendChild(checkbox);
        li.appendChild(title);
        li.appendChild(actions);
        list.appendChild(li);
      });
    }
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = (input.value || '').trim();
      if (!title) return;
      items.unshift({ title, done: false });
      save(items);
      input.value = '';
      render();
    });
  
    clearBtn.addEventListener('click', () => {
      if (items.length === 0) return;
      if (confirm('Точно очистить все задачи?')) {
        items = [];
        save(items);
        render();
      }
    });
  
    // Первый рендер
    render();
  })();
  