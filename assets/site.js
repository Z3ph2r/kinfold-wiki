// Search over every planned entry. Works from a local file: no network needed.
const root = document.body.dataset.root;
const box = document.querySelector('.search input');
const list = document.querySelector('.results');

function search() {
  const q = box.value.trim().toLowerCase();
  list.replaceChildren();
  list.hidden = !q;
  if (!q) return;
  const hits = ENTRIES.filter(e => (e.name + e.kind + e.words).toLowerCase().includes(q))
    .sort((a, b) => !!b.url - !!a.url).slice(0, 8);
  if (!hits.length) {
    const li = document.createElement('li');
    li.innerHTML = '<span>找不到這個條目</span>';
    list.append(li);
  }
  for (const e of hits) {
    const li = document.createElement('li');
    const row = document.createElement(e.url ? 'a' : 'span');
    if (e.url) row.href = root + e.url;
    const kind = document.createElement('small');
    kind.textContent = e.url ? e.kind : '還沒寫';
    row.append(e.name, kind);
    li.append(row);
    list.append(li);
  }
}
box.addEventListener('input', search);
box.addEventListener('focus', search);
document.querySelector('.search').addEventListener('keydown', ev => {
  if (ev.key === 'Escape') { box.value = ''; search(); box.focus(); }
  if (ev.key === 'Enter' && ev.target === box) list.querySelector('a')?.click();
});
document.addEventListener('click', ev => { if (!ev.target.closest('.search')) list.hidden = true; });

// Links such as index.html#tribes open that category
function openTab() {
  const tab = document.getElementById('tab-' + location.hash.slice(1));
  if (tab) { tab.checked = true; scrollTo(0, 0); }
}
addEventListener('hashchange', openTab);
addEventListener('load', openTab);

// Team page: click someone to hear the next line; the bubble closes by itself
for (const me of document.querySelectorAll('.me')) {
  const says = JSON.parse(me.dataset.says), bubble = me.nextElementSibling;
  let i = 0, timer;
  me.addEventListener('click', () => {
    bubble.textContent = says[i++ % says.length];
    bubble.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { bubble.hidden = true; }, 5000);
  });
}
