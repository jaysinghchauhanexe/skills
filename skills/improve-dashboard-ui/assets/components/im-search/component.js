// im-search: a real combobox over the options already in the markup —
// typing filters, arrows move, Enter chooses, Escape clears and closes.
// No glow, no ambient anything: focus is the standard ring.
export default function initSearch(root = document) {
  root.querySelectorAll('.im-search').forEach((box) => {
    const input = box.querySelector('input');
    const clear = box.querySelector('.im-search__clear');
    const list = box.querySelector('.im-search__list');
    if (!input || !list) return;
    const options = [...list.querySelectorAll('.im-search__option')];
    let active = -1;

    const visible = () => options.filter((o) => !o.hidden);
    const paint = () => {
      options.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
      input.setAttribute('aria-activedescendant', active >= 0 && visible()[active] ? visible()[active].id : '');
    };
    const open = () => { list.hidden = false; input.setAttribute('aria-expanded', 'true'); };
    const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; paint(); };

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      options.forEach((o) => { o.hidden = q !== '' && !o.textContent.toLowerCase().includes(q); });
      clear.hidden = input.value === '';
      active = visible().length ? 0 : -1;
      paint();
      if (q === '') close(); else open();
    });
    input.addEventListener('keydown', (e) => {
      const vis = visible();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); open();
        active = e.key === 'ArrowDown'
          ? Math.min(active + 1, vis.length - 1)
          : Math.max(active - 1, 0);
        paint();
      } else if (e.key === 'Enter' && active >= 0 && vis[active]) {
        input.value = vis[active].textContent.replace(/\s+/g, ' ').trim();
        clear.hidden = false;
        close();
        input.dispatchEvent(new Event('change', { bubbles: true }));
      } else if (e.key === 'Escape') {
        input.value = ''; clear.hidden = true; close();
      }
    });
    clear?.addEventListener('click', () => { input.value = ''; clear.hidden = true; close(); input.focus(); });
    document.addEventListener('click', (e) => { if (!box.contains(e.target)) close(); });
  });
}
