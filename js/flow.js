// Moves between the steps and builds the final summary.
const screens = [...document.querySelectorAll('[data-step]')];
const nav = document.getElementById('nav');
const back = document.getElementById('back');
const next = document.getElementById('next');
const restart = document.getElementById('restart');
const progress = document.getElementById('progress');
const summary = document.getElementById('summary');
const viewer = document.getElementById('viewer');

const last = screens.length - 1;
let current = 0;

// The values the customer has ticked for one category
function selected(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

// Tells the 3D view what to show
function announce() {
  const picked = [...document.querySelectorAll('main input:checked')].map((input) => input.value);
  document.dispatchEvent(new CustomEvent('stepchange', {
    detail: { selected: picked, isFinal: current === last },
  }));
}

// Bun, crunch and sauce need a choice; toppings are optional
function updateNext() {
  next.disabled = Boolean(screens[current].querySelector('input[type="radio"]'))
    && !screens[current].querySelector('input:checked');
}

function buildSummary() {
  summary.replaceChildren(...['bun', 'crunch', 'sauce', 'toppings'].map((name) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = name[0].toUpperCase() + name.slice(1);
    detail.textContent = selected(name).join(', ') || 'None';
    row.append(term, detail);
    return row;
  }));
}

function show(index) {
  current = index;
  screens.forEach((screen, i) => { screen.hidden = i !== current; });
  nav.hidden = current === 0;
  next.hidden = current === last;
  restart.hidden = current !== last;
  progress.textContent = current > 0 && current < last ? `Step ${current} of ${last - 1}` : '';
  if (current === last) buildSummary();
  viewer.hidden = current === 0;
  summary.hidden = current !== last;
  announce();
  updateNext();
  window.scrollTo(0, 0);
  screens[current].querySelector('h2, legend').focus({ preventScroll: true });
}

document.getElementById('start').addEventListener('click', () => show(1));
back.addEventListener('click', () => show(current - 1));
next.addEventListener('click', () => show(current + 1));
restart.addEventListener('click', () => {
  document.querySelectorAll('input:checked').forEach((input) => { input.checked = false; });
  show(0);
});
document.querySelector('main').addEventListener('change', () => {
  updateNext();
  announce();
});
