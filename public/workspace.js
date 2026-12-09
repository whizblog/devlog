import { read, save, download } from './device.js';
const links = [...document.querySelectorAll('[data-log-link]')],
  panels = [...document.querySelectorAll('[data-log-panel]')];
let selected = panels[0]?.dataset.logPanel,
  mode = 'rendered';
function update() {
  for (const p of panels) {
    p.hidden = p.dataset.logPanel !== selected;
    p.querySelector('[data-source]').hidden = mode !== 'source';
    p.querySelector('[data-rendered]').hidden = mode === 'source';
  }
  for (const a of links)
    a.setAttribute(
      'aria-current',
      a.dataset.logLink === selected ? 'page' : 'false',
    );
}
for (const a of links)
  a.addEventListener('click', (e) => {
    e.preventDefault();
    selected = a.dataset.logLink;
    update();
  });
for (const b of document.querySelectorAll('[data-render]'))
  b.addEventListener('click', () => {
    mode = b.dataset.render;
    for (const o of document.querySelectorAll('[data-render]'))
      o.setAttribute('aria-pressed', String(o === b));
    update();
  });
document.getElementById('log-search').addEventListener('input', (e) => {
  let n = 0;
  for (const a of links) {
    const p = panels.find((p) => p.dataset.logPanel === a.dataset.logLink);
    a.hidden = !p.textContent
      .toLowerCase()
      .includes(e.target.value.toLowerCase());
    if (!a.hidden) n++;
  }
  document.getElementById('log-empty').hidden = n > 0;
});
document.getElementById('copy-log').addEventListener('click', async () => {
  const p = panels.find((p) => !p.hidden);
  try {
    await navigator.clipboard.writeText(
      p.querySelector('[data-source]').textContent,
    );
    document.getElementById('log-copy-status').textContent = 'Copied Markdown';
  } catch {
    document.getElementById('log-copy-status').textContent =
      'Select source text to copy';
  }
});
update();
