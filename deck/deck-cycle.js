/* deck-cycle.js: prompts that type themselves, one after another.
 *
 * A [data-askit] card types the prompts listed in its [data-askit-src]
 * list, one at a time, while its slide is on screen: each types out,
 * holds so the room can read it, clears, and the next begins. It starts
 * again from the first each time the slide comes up. Clicking the card,
 * or Enter on it, copies the prompt on screen.
 *
 * The full list stays in the page for screen readers. With reduced
 * motion, or without this script, the card shows the first prompt whole.
 * Load after deck-stage.js.
 */
(() => {
  'use strict';

  const stage = document.querySelector('deck-stage');
  const cards = Array.from(document.querySelectorAll('[data-askit]'));
  if (!stage || !cards.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TYPE_MS = 24, ERASE_MS = 6, HOLD_MS = 3200, GAP_MS = 450, LEAD_MS = 700;

  cards.forEach((card) => {
    const src = card.parentElement.querySelector('[data-askit-src]');
    const prompts = src ? Array.from(src.children).map((li) => li.textContent.replace(/\s+/g, ' ').trim()) : [];
    const out = card.querySelector('[data-askit-out]');
    const count = card.querySelector('[data-cycle-count]');
    const st = { prompts, out, count, i: 0, run: 0 };
    card._askit = st;

    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Copy the prompt on screen to the clipboard');
    const copy = async () => {
      const value = prompts[st.i] || out.textContent;
      let ok = false;
      try { await navigator.clipboard.writeText(value); ok = true; } catch (_) {
        const t = document.createElement('textarea');
        t.value = value; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:-1000px;opacity:0;';
        document.body.appendChild(t); t.select();
        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
        document.body.removeChild(t);
      }
      const badge = card.querySelector('.copy-badge');
      if (badge) badge.textContent = ok ? 'Copied' : 'Press ⌘C';
      card.setAttribute('data-copied', '');
      clearTimeout(card._copyTimer);
      card._copyTimer = setTimeout(() => card.removeAttribute('data-copied'), 1400);
    };
    card.addEventListener('click', (e) => { e.stopPropagation(); copy(); });
    card.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); e.stopPropagation(); copy();
    });
  });

  if (reduced) return;

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function loop(card, run) {
    const st = card._askit;
    const n = st.prompts.length;
    if (!n) return;
    st.i = 0;
    st.out.textContent = '';
    await wait(LEAD_MS);
    while (st.run === run) {
      const text = st.prompts[st.i];
      if (st.count) st.count.textContent = (st.i + 1) + ' / ' + n;
      for (let k = 1; k <= text.length; k++) {
        if (st.run !== run) return;
        st.out.textContent = text.slice(0, k);
        await wait(TYPE_MS);
      }
      await wait(HOLD_MS);
      for (let k = text.length; k >= 0; k -= 3) {
        if (st.run !== run) return;
        st.out.textContent = text.slice(0, Math.max(0, k));
        await wait(ERASE_MS);
      }
      st.out.textContent = '';
      await wait(GAP_MS);
      st.i = (st.i + 1) % n;
    }
  }

  function start(slide) {
    cards.forEach((card) => {
      const st = card._askit;
      st.run += 1;
      if (slide && slide.contains(card)) loop(card, st.run);
      else { st.out.textContent = st.prompts[0] || ''; st.i = 0; }
    });
  }

  stage.addEventListener('slidechange', (e) => start(e.detail.slide));
  start(document.querySelector('deck-stage > section[data-deck-active]'));
  window.addEventListener('beforeprint', () => cards.forEach((c) => { c._askit.run += 1; c._askit.out.textContent = c._askit.prompts[0]; }));
})();
