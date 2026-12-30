(() => {
  const enabled = matchMedia('(min-width:810px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  const root = document.documentElement;
  const cursor = document.createElement('div');
  cursor.className = 'site-pointer';
  cursor.setAttribute('aria-hidden', 'true');
  const caption = document.createElement('span');
  cursor.append(caption);
  document.body.append(cursor);

  // A shadow supplies the second row without repeating accessible text.
  function rollLabels() {
    for (const link of document.querySelectorAll('.strip nav a, .enquiry-link, a.btn')) {
      const text = link.textContent.trim();
      if (link.children.length || !text || text.length > 28 || link.closest('[lang="kn"]')) continue;
      const mask = document.createElement('span');
      mask.className = 'roll-mask';
      Array.from(text).forEach((letter, i) => {
        const glyph = document.createElement('span');
        glyph.textContent = letter;
        glyph.style.setProperty('--delay', i * 10 + 'ms');
        mask.append(glyph);
      });
      link.replaceChildren(mask);
    }
  }

  const labels = [
    ['.preview', 'View photo'],
    ['.feat, .tl, .reel a, .vlink, .live, .song', 'Watch video'],
    ['.flip-wrap', 'Bhajana Bharata'],
    ['.poster-link', 'View poster'],
    ['.event-action', 'Event details'],
    ['.pfab', 'Download profile']
  ];
  let x, y, left, top, frame, last, target;
  function hide() {
    root.classList.remove('pointer-active');
    cursor.classList.remove('pressed');
    cancelAnimationFrame(frame);
    frame = target = last = null;
  }

  function follow(time) {
    const amount = 1 - Math.exp(-Math.max(1, time - last) / 30);
    last = time;
    left += (x - left) * amount;
    top += (y - top) * amount;
    cursor.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
    frame = Math.hypot(x - left, y - top) > .1 ? requestAnimationFrame(follow) : null;
  }

  function update(element) {
    // Preserve native editing, resize and drag feedback.
    if (document.querySelector('dialog[open]') || !element || element.closest('input, textarea, select, [contenteditable], .glass, .dragging')) return hide();
    const next = element.closest('a, button, label, summary, [role="button"]') || root;
    if (target === next) return;
    target = next;
    const match = labels.find(([selector]) => target.matches(selector));
    if (match) {
      caption.textContent = match[1] + '  ↗';
      cursor.style.setProperty('--label-width', caption.offsetWidth + 24 + 'px');
    }
    cursor.dataset.mode = match ? 'label' : target === root ? 'dot' : 'link';
    if (!root.classList.contains('pointer-active')) {
      left = x;
      top = y;
      last = performance.now();
      follow(last);
      root.classList.add('pointer-active');
    }
  }

  document.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType === 'touch') return hide();
    x = event.clientX;
    y = event.clientY;
    update(event.target);
    if (target && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(follow);
    }
  }, { passive:true });
  document.addEventListener('scroll', () => {
    if (target) update(document.elementFromPoint(x, y));
  }, true);
  document.addEventListener('pointerdown', () => cursor.classList.add('pressed'));
  document.addEventListener('pointerup', () => cursor.classList.remove('pressed'));
  document.addEventListener('pointerleave', hide);
  document.addEventListener('pointercancel', hide);
  document.addEventListener('keydown', hide);
  window.addEventListener('blur', hide);
  enabled.addEventListener('change', () => {
    hide();
    if (enabled.matches) rollLabels();
  });
  if (enabled.matches) rollLabels();
})();
