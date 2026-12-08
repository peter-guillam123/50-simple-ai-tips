/* deck-cycle.js: a list that shows one item at a time, in turn.
 *
 * A [data-cycle] list shows every item as a plain list until this script
 * runs. Then, while its slide is on screen, it shows one item at a time,
 * moving on every data-cycle seconds (default 6), and starts again from
 * the first each time the slide comes up. Only the item on show can be
 * focused, so Tab and click-to-copy land on what you can see.
 *
 * With reduced motion asked for, or when printing, the plain list stays.
 * Load after deck-stage.js and prompt-copy.js.
 */
(() => {
  'use strict';

  const stage = document.querySelector('deck-stage');
  const lists = Array.from(document.querySelectorAll('[data-cycle]'));
  if (!stage || !lists.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const state = new Map();

  function show(list, i) {
    const items = Array.from(list.children);
    const n = items.length;
    const k = ((i % n) + n) % n;
    items.forEach((li, j) => {
      const on = j === k;
      li.classList.toggle('is-on', on);
      if (li.hasAttribute('tabindex')) li.setAttribute('tabindex', on ? '0' : '-1');
    });
    const count = list.parentElement.querySelector('[data-cycle-count]');
    if (count) count.textContent = (k + 1) + ' / ' + n;
    state.get(list).i = k;
  }

  lists.forEach((list) => {
    list.classList.add('is-cycling');
    state.set(list, { i: 0, timer: null });
    show(list, 0);
  });

  function stopAll() {
    state.forEach((st) => { clearInterval(st.timer); st.timer = null; });
  }

  function start(slide) {
    stopAll();
    if (!slide) return;
    lists.forEach((list) => {
      if (!slide.contains(list)) return;
      const st = state.get(list);
      const secs = parseFloat(list.getAttribute('data-cycle')) || 6;
      show(list, 0);
      st.timer = setInterval(() => show(list, st.i + 1), secs * 1000);
    });
  }

  stage.addEventListener('slidechange', (e) => start(e.detail.slide));
  start(document.querySelector('deck-stage > section[data-deck-active]'));

  window.addEventListener('beforeprint', () => lists.forEach((l) => l.classList.remove('is-cycling')));
  window.addEventListener('afterprint', () => lists.forEach((l) => l.classList.add('is-cycling')));
})();
