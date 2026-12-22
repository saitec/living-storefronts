/* The loader. One black page, very small type, typed out beside a dot. Any key, tap or scroll skips it. */
window.Splash = (() => {
  const el = document.getElementById('splash'), out = el.firstElementChild, quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stop = false, wake = () => {};
  const nap = ms => stop ? Promise.resolve() : Promise.race([new Promise(r => setTimeout(r, ms)), new Promise(r => wake = r)]);
  const quit = () => { stop = true; wake(); };
  const arm = on => ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(e => (on ? addEventListener : removeEventListener)(e, quit, { passive: true }));
  async function type(lines, ready, pace, rest) {
    stop = false; el.getAnimations().forEach(a => a.cancel()); el.hidden = false; document.documentElement.classList.add('locked'); arm(true);
    el.setAttribute('aria-label', lines.join(' ')); out.textContent = '';
    for (const line of lines) {
      const p = out.appendChild(document.createElement('p'));
      if (quiet) { p.textContent = line; continue; }
      for (const ch of line) { if (stop) break; p.textContent += ch; if (ch !== ' ') await nap(/[.,]/.test(ch) ? pace * 7 : pace); }
      if (stop) break; await nap(pace * 9);
    }
    await nap(quiet ? 2600 : rest); await ready; arm(false); document.documentElement.classList.remove('locked');
    await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: quiet ? 1 : 420, easing: 'ease-out', fill: 'forwards' }).finished; el.hidden = true;
  }
  return {
    intro: ready => type(['KTLG', 'Every store from here is generated.', 'Welcome to the future of recursive self-improvement for store visuals and commerce.', 'Your store should work harder than you do.'], ready, 17, 900),
    next: (ready, no, layout) => type([`Store no. ${no}`, `${layout}.`], ready, 22, 350),
  };
})();
