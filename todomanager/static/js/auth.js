(function () {
    const form = document.getElementById('auth-form');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
  
    const hint = (name) => document.querySelector(`.hint[data-for="${name}"]`);
    const showError = (el, msg) => {
      const h = hint(el.id);
      if (h) { h.textContent = msg; h.style.visibility = msg ? 'visible' : 'hidden'; }
      el.style.borderColor = msg ? '#ef4444' : 'var(--border)';
    };
  
    function validateEmail(value) {
      // очень простая проверка email
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
  
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // логики отправки нет
      let ok = true;
  
      if (!validateEmail(email.value.trim())) {
        showError(email, 'Введите корректный email');
        ok = false;
      } else {
        showError(email, '');
      }
  
      if ((password.value || '').trim().length < 6) {
        showError(password, 'Минимум 6 символов');
        ok = false;
      } else {
        showError(password, '');
      }
  
      if (!ok) return;
  
      // Здесь могла бы быть логика запроса к API/Django view
      // Пока просто показываем успешное “фиктивное” действие:
      alert('Форма прошла валидацию (без отправки).');
    });
  
    email.addEventListener('input', () => showError(email, ''));
    password.addEventListener('input', () => showError(password, ''));
  })();
  