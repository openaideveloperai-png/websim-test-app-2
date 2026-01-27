/*
  Entry point. Keeps logic modular and simple.
  Exposes a small interactive counter with theme toggle and randomize.
*/

import { clamp } from './utils.js';

const el = {
  count: document.getElementById('count'),
  inc: document.getElementById('increment'),
  dec: document.getElementById('decrement'),
  toggleTheme: document.getElementById('toggleTheme'),
  randomize: document.getElementById('randomize'),
  app: document.getElementById('app'),
};

let state = {
  value: 0,
  min: -99,
  max: 99,
  dark: false,
};

function render() {
  el.count.textContent = String(state.value);
  document.documentElement.dataset.theme = state.dark ? 'dark' : 'light';
}

function setValue(v) {
  state.value = clamp(v, state.min, state.max);
  render();
}

// Event handlers
el.inc.addEventListener('click', () => setValue(state.value + 1));
el.dec.addEventListener('click', () => setValue(state.value - 1));
el.toggleTheme.addEventListener('click', () => {
  state.dark = !state.dark;
  render();
});
el.randomize.addEventListener('click', () => {
  const rand = Math.floor(Math.random() * (state.max - state.min + 1)) + state.min;
  setValue(rand);
});

// Keyboard accessibility (arrow keys)
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') setValue(state.value + 1);
  if (e.key === 'ArrowDown') setValue(state.value - 1);
});

// Initialize
render();