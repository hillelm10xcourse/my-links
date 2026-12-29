import { getLinks } from './data/links.js';

const ALL = 'הכול';
const COPY_TEXT = 'העתקת קישור';
const COPIED_MS = 2000;

const searchInput = document.querySelector('#search');
const categoriesBox = document.querySelector('#categories');
const cardsList = document.querySelector('#cards');
const statusText = document.querySelector('#status');
const themeSwitch = document.querySelector('#theme-switch');

let cards = []; // [{ link, element }]
let activeCategory = ALL;

function createElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// --- Theme ---

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function isDark() {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === 'dark' : systemDark.matches;
}

function updateThemeSwitch() {
  themeSwitch.setAttribute('aria-checked', String(isDark()));
}

function toggleTheme() {
  const theme = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  updateThemeSwitch();
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

// --- Copy ---

async function copyText(text) {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // The clipboard API is missing on plain http, for example when the page is
  // opened from a phone through the computer's network address.
  const field = document.createElement('textarea');
  field.value = text;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Copy failed');
}

function createCopyButton(link) {
  const button = createElement('button', 'copy-button', COPY_TEXT);
  button.type = 'button';
  button.setAttribute('aria-live', 'polite');
  let timer;

  button.addEventListener('click', async () => {
    let copied = true;
    try {
      await copyText(link.url);
    } catch {
      copied = false;
    }
    button.textContent = copied ? 'הועתק' : 'ההעתקה נכשלה';
    button.classList.toggle('copied', copied);
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = COPY_TEXT;
      button.classList.remove('copied');
    }, COPIED_MS);
  });

  return button;
}

// --- Cards and filters ---

function createCard(link) {
  const card = createElement('li', 'card');

  const heading = createElement('h2', '');
  const anchor = createElement('a', '', link.title);
  anchor.href = link.url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.dir = 'auto';
  heading.append(anchor);

  const url = createElement('p', 'card-url', link.url);
  url.dir = 'ltr';

  card.append(
    heading,
    createElement('span', 'card-category', link.category),
    createElement('p', 'card-description', link.description),
    url,
    createCopyButton(link),
  );
  return card;
}

// Shows text in element, with every match of query inside a <mark>.
function showHighlighted(element, text, query) {
  if (!query) {
    element.textContent = text;
    return;
  }
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // The capture group makes split() keep the matches, at the odd positions.
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  element.replaceChildren(
    ...parts.map((part, i) => (i % 2 ? createElement('mark', '', part) : part)),
  );
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;

  for (const { link, element } of cards) {
    const inCategory = activeCategory === ALL || link.category === activeCategory;
    const inText =
      link.title.toLowerCase().includes(query) ||
      link.description.toLowerCase().includes(query);
    element.hidden = !(inCategory && inText);
    if (!element.hidden) visible += 1;
    showHighlighted(element.querySelector('h2 a'), link.title, query);
    showHighlighted(element.querySelector('.card-description'), link.description, query);
  }

  statusText.textContent = visible
    ? `מוצגים ${visible} מתוך ${cards.length} קישורים`
    : 'לא נמצאו קישורים. אפשר לנסות חיפוש אחר או קטגוריה אחרת.';
}

function createCategoryButton(category) {
  const button = createElement('button', 'category-button', category);
  button.type = 'button';
  button.setAttribute('aria-pressed', String(category === activeCategory));
  button.addEventListener('click', () => {
    activeCategory = category;
    for (const other of categoriesBox.children) {
      other.setAttribute('aria-pressed', String(other === button));
    }
    applyFilters();
  });
  return button;
}

async function start() {
  updateThemeSwitch();
  themeSwitch.addEventListener('click', toggleTheme);
  systemDark.addEventListener('change', updateThemeSwitch);

  try {
    const links = await getLinks();
    cards = links.map((link) => ({ link, element: createCard(link) }));
    const categories = new Set(links.map((link) => link.category));
    categoriesBox.append(...[ALL, ...categories].map(createCategoryButton));
    cardsList.append(...cards.map((card) => card.element));
    searchInput.addEventListener('input', applyFilters);
    applyFilters();
  } catch (error) {
    console.error(error);
    statusText.textContent = 'לא הצלחנו לטעון את הקישורים. כדאי לרענן את הדף.';
  }
}

start();
