// 1. localStorage: Зберігаємо ОС та Браузер
function initStorage() {
    const info = {
        os: navigator.platform,
        browser: navigator.userAgent
    };
    localStorage.setItem('browserData', JSON.stringify(info));
    
    const footer = document.querySelector('footer');
    footer.innerHTML = `<strong>Ваша система:</strong> ${info.os} | <strong>Браузер:</strong> ${info.browser}`;
}

// 2. API: Завантаження коментарів
async function fetchComments() {
    const variant = 22;
    const container = document.getElementById('comments-container');
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${variant}/comments`);
        const comments = await response.json();
        
        container.innerHTML = ''; // Очищуємо текст завантаження
        
        comments.forEach(item => {
            const div = document.createElement('div');
            div.className = 'comment-card';
            div.innerHTML = `
                <h4>${item.name}</h4>
                <p><em>${item.email}</em></p>
                <p>${item.body}</p>
            `;
            container.appendChild(div);
        });
    } catch (err) {
        container.innerHTML = 'Помилка завантаження даних.';
    }
}

// 3. Модальне вікно через 1 хвилину
function initModal() {
    const modal = document.getElementById('myModal');
    const closeBtn = document.querySelector('.close-button');

    setTimeout(() => {
        modal.style.display = 'block';
    }, 60000); // 60 секунд

    closeBtn.onclick = () => modal.style.display = 'none';
}

// 4. Перемикач теми
function initTheme() {
    const btn = document.getElementById('themeToggle');
    const body = document.body;

    // Авто-перемикання за часом (07:00 - 21:00 день)
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 21) {
        body.className = 'light-theme';
    } else {
        body.className = 'dark-theme';
    }

    // Ручне перемикання
    btn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.className = 'dark-theme';
        } else {
            body.className = 'light-theme';
        }
    });
}

// Запуск усього після завантаження сторінки
window.onload = () => {
    initStorage();
    fetchComments();
    initModal();
    initTheme();
};