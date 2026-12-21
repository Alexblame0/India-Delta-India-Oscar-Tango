// ===== Настройки клуба и меню =====
const CLUB_NAME = 'Клуб настольного тенниса';
const PAGES = [
  { file: 'index.html',     title: 'Главная'    },
  { file: 'schedule.html',  title: 'Расписание' },
  { file: 'rules.html',     title: 'Правила'    },
  { file: 'coaches.html',   title: 'Тренеры'    },
];

// ===== Тема =====
const THEME_KEY = 'club-theme';

function applyTheme(theme) {
  document.body.classList.toggle('newyear', theme === 'newyear');
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);
}

function toggleTheme() {
  const isNewYear = document.body.classList.contains('newyear');
  const next = isNewYear ? 'dark' : 'newyear';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
  updateThemeButton();
}

function updateThemeButton() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const isNewYear = document.body.classList.contains('newyear');
  btn.textContent = isNewYear ? '🎄 Обычная тема' : '🏮 Новогодняя тема';
  btn.setAttribute('aria-pressed', String(isNewYear));
}

// ===== Определяем текущую страницу =====
function currentPage() {
  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf('/') + 1);
  return file || 'index.html';
}

// ===== Рисуем шапку =====
function renderHeader() {
  const header = document.getElementById('shapka');
  if (!header) return;

  const current = currentPage();

  // Логотип
  const img = document.createElement('img');
  img.src = 'img/racket.svg';
  img.alt = '';
  img.className = 'logo';
  header.appendChild(img);

  // Название
  const h1 = document.createElement('h1');
  h1.textContent = CLUB_NAME;
  header.appendChild(h1);

  // Кнопка темы
  const themeBtn = document.createElement('button');
  themeBtn.id = 'theme-toggle';
  themeBtn.type = 'button';
  themeBtn.className = 'theme-toggle';
  themeBtn.addEventListener('click', toggleTheme);
  header.appendChild(themeBtn);

  // Меню
  const nav = document.createElement('nav');
  nav.className = 'tabs';
  nav.setAttribute('role', 'tablist');

  PAGES.forEach(page => {
    const a = document.createElement('a');
    a.href = page.file;
    a.textContent = page.title;
    a.className = 'tab';
    if (page.file === current) {
      a.classList.add('is-active');
      a.setAttribute('aria-selected', 'true');
    } else {
      a.setAttribute('aria-selected', 'false');
    }
    nav.appendChild(a);
  });

  header.appendChild(nav);

  initTheme();
  updateThemeButton();
}

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', renderHeader);