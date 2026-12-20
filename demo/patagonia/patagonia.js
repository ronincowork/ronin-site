// What's on in the Alps: draws the page from happenings.json and posts.json. A round changes only those two files.
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parts = (s) => s.split('-').map(Number);
const day = (s) => { const [, m, d] = parts(s); return `${d} ${MONTHS[m - 1]}`; };
const fullDay = (s) => `${day(s)} ${parts(s)[0]}`;
const KINDS = { race: 'Race', festival: 'Festival', torchlit: 'Torchlit descent', fondue: 'Fondue night', tasting: 'Tasting', hut: 'Open hut', show: 'Show', music: 'Music', night_event: 'Night event', apres_ski: 'Après-ski', resort_opening: 'Resort opening', resort_closing: 'Resort closing' };
const link = (text, url) => { const a = el('a', null, text); if (/^https:\/\//.test(url)) { a.href = url; a.rel = 'noopener'; } return a; };
const get = (f) => fetch(`/demo/patagonia/${f}`, { cache: 'no-cache' }).then((r) => r.json());
const root = document.getElementById('pt-root');

function happenings(h) {
  const n = h.happenings.length, regions = h.regions.filter((r) => h.happenings.some((x) => x.region === r.id));
  document.getElementById('pt-meta').textContent = `${h.season} · ${n} ${n === 1 ? 'happening' : 'happenings'} in ${regions.length} ${regions.length === 1 ? 'region' : 'regions'} · updated ${fullDay(h.updated)}`;
  for (const r of regions) {
    const sec = el('section', 'pt-region'); sec.append(el('h2', null, r.name), el('p', null, r.countries.join(' · ')));
    const ul = el('ul', 'pt-list');
    for (const x of h.happenings.filter((x) => x.region === r.id).sort((a, b) => a.from.localeCompare(b.from))) {
      const li = el('li', 'pt-item'), date = el('div', 'pt-date', day(x.from));
      if (x.to !== x.from) date.append(el('small', null, `to ${day(x.to)}`));
      const src = el('p', 'pt-src', `${x.place}, ${x.country} · `);
      src.append(link(x.source.name, x.source.url), ` · checked ${day(x.checked)}`);
      li.append(date, el('p', 'pt-kind', KINDS[x.kind] || x.kind), el('h3', null, x.title), el('p', null, x.summary), src);
      ul.append(li);
    }
    sec.append(ul); root.append(sec);
  }
}

function posts(h, p) {
  const byId = Object.fromEntries(h.happenings.map((x) => [x.id, x]));
  document.getElementById('pt-meta').textContent = `${p.posts.length} ${p.posts.length === 1 ? 'post' : 'posts'} · updated ${fullDay(p.updated)}`;
  const grid = el('div', 'pt-posts');
  for (const x of [...p.posts].sort((a, b) => a.posted.localeCompare(b.posted))) {
    const fb = x.platform === 'facebook', art = el('article', `pt-post ${fb ? 'pt-fb' : 'pt-ig'}`);
    const head = el('header'), name = el('b', null, "What's on in the Alps");
    if (fb) name.append(el('small', null, day(x.posted)));
    head.append(el('i', 'pt-av', 'WA'), name, el('span', null, fb ? 'Facebook' : 'Instagram'));
    const card = el('div', 'pt-card'); card.append(el('i', null, x.card.date), el('b', null, x.card.big), el('span', null, x.card.line));
    const text = el('p'); if (!fb) text.append(el('b', null, "What's on in the Alps "));
    text.append(x.text, ' ', el('span', 'pt-tags', x.hashtags.map((t) => `#${t}`).join(' ')));
    const from = byId[x.happening], foot = el('footer', null, `Would go out ${day(x.posted)}`);
    if (from) foot.append(` · from ${from.title}`);
    art.append(head, ...(fb ? [text, card] : [card, text]), foot); grid.append(art);
  }
  root.append(grid);
}

const page = document.body.dataset.page;
(page === 'posts' ? Promise.all([get('happenings.json'), get('posts.json')]).then(([h, p]) => posts(h, p)) : get('happenings.json').then(happenings))
  .catch(() => root.append(el('p', 'pt-lede', 'The page could not be loaded. Try again in a moment.')));
