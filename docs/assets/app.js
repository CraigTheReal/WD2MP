'use strict';

/* WD2MP website. Static page; the WD2MP Discord bot publishes data/site.json. No trackers, no cookies. */

const HU = {
  'nav.log': 'Fejlesztési napló',
  'nav.status': 'Állapot',
  'nav.roadmap': 'Ütemterv',
  'nav.community': 'Közösség',
  'hero.eyebrow': 'Független közösségi projekt',
  'hero.lead': 'Szeretném, ha a Watch Dogs 2 San Franciscójában egy baráti társaság saját szervert indíthatna, és maga dönthetné el, hogyan játszik. Az egyik szerveren elég lehet közösen bejárni a várost. Egy másikon a közösség saját szabályokat, feladatokat és szerepjátékos rendszereket építhetne.',
  'hero.notice': 'A projekt korai fejlesztési szakaszban van. A szerver hálózati alapjait szimulált kliensekkel teszteltem. Két valódi Watch Dogs 2 klienssel még nem sikerült igazolni a közös játékot. Jelenleg nincs letölthető, játszható kiadás.',
  'hero.join': 'Csatlakozz a közösséghez',
  'hero.read': 'Fejlesztési napló',
  'facts.phase': 'Szakasz',
  'facts.phaseDefault': 'Korai fejlesztés',
  'facts.release': 'Játszható kiadás',
  'facts.releaseValue': 'Még nincs',
  'facts.members': 'Discord-tagok',
  'log.title': 'Fejlesztési napló',
  'log.all': 'Összes',
  'log.devupdate': 'Frissítések',
  'log.changelog': 'Változásnaplók',
  'log.release': 'Kiadások',
  'log.announcement': 'Hírek',
  'log.hint': 'A bejegyzések automatikusan kerülnek ide a WD2MP Discord-szerveréről, azon a nyelven, amelyen írták őket.',
  'log.more': 'Továbbiak',
  'log.empty': 'Még nincs közzétett bejegyzés. A Discordon kiadott fejlesztési hírek automatikusan itt jelennek meg.',
  'log.emptyFilter': 'Ebben a kategóriában még nincs bejegyzés.',
  'log.download': 'Letöltés',
  'kind.devupdate': 'Frissítés',
  'kind.changelog': 'Változásnapló',
  'kind.release': 'Kiadás',
  'kind.announcement': 'Hír',
  'status.title': 'Projektállapot',
  'status.updated': 'Frissítve',
  'status.never': 'Az állapotot még nem tették közzé.',
  'status.na': 'Nincs bejelentve',
  'field.phase': 'Fejlesztési szakasz',
  'field.client_version': 'Kliens verzió',
  'field.server_version': 'Szerver verzió',
  'field.launcher_version': 'Indító verzió',
  'field.sync_status': 'Multiplayer szinkron',
  'field.launcher_status': 'Indító',
  'field.testing_status': 'Tesztelés',
  'field.next_milestone': 'Következő mérföldkő',
  'field.notes': 'Megjegyzés',
  'issues.title': 'Ismert hibák',
  'issues.empty': 'Jelenleg nincs listázott ismert hiba.',
  'community.title': 'Discord-közösség',
  'community.text': 'A fejlesztési hírek, a tesztelés és a beszélgetések a WD2MP Discord-szerverén zajlanak.',
  'community.howTitle': 'Hogyan működik a belépés',
  'community.step1': 'Belépés után csak az üdvözlő és a szabályzat csatornákat látod.',
  'community.step2': 'Nyomd meg a Verify gombot és fogadd el a szabályokat. Egy reputációs ellenőrzés megnézi a fiókodat (kor, profilkép, a Discord spam-jelölése, korábbi moderálás ezen a szerveren).',
  'community.step3': 'A régebbi fiókok azonnal bejutnak. Az új vagy megjelölt fiókokat egy moderátor hagyja jóvá, általában néhány órán belül.',
  'community.join': 'Csatlakozás a Discord-szerverhez',
  'community.noInvite': 'A meghívó link hamarosan itt lesz.',
  'areas.title': 'Hol tart a fejlesztés?',
  'areas.server': 'Dedikált szerver',
  'areas.serverText': 'Önállóan elindul. Beállítható a neve, a portja és a játékoskerete. Konzolról lekérhető a játékoslista.',
  'areas.network': 'Hálózat',
  'areas.networkText': 'Tesztkliensekkel működik a csatlakozás, az egyedi azonosítók kiosztása, a pozíció és a forgás továbbítása, valamint a kapcsolat megszakadásának észlelése.',
  'areas.client': 'Játékkliens és indító',
  'areas.clientText': 'Elkészült az első prototípus. A játékbeli pozíció és nézési irány pontos követését még ellenőrizni kell.',
  'areas.shared': 'Közös játéktér',
  'areas.sharedText': 'A másik játékos karakterének megjelenítése és mozgatása még megoldásra vár.',
  'areas.note': 'Ezt az áttekintést kézzel írjuk. Százalékos készültséget nem mutatunk, mert az csak becslés lenne.',
  'milestone.title': 'Az első mérföldkő',
  'milestone.p1': 'Az első próbán két játékos ugyanahhoz a szerverhez csatlakozik, és találkozik a városban. Amikor az egyikük átsétál az utca túloldalára, megáll és visszafordul, a másiknak ugyanezt kell látnia. Ha valaki kilép, a karaktere eltűnik. Visszacsatlakozáskor csak egy példányban jelenik meg.',
  'milestone.p2': 'Akkor tekintem sikeresnek a próbát, ha a mozgás és a fordulás mindkét irányban követhető, a ki- és visszalépés működik, és a két valódi kliens legalább 15 percig stabilan együtt tud játszani.',
  'next.title': 'Merre megyünk tovább?',
  'next.smoothT': 'Folyamatos mozgás.',
  'next.smooth': 'A szerverről érkező két frissítés között is természetesnek kell látszania a mozgásnak, változó hálózati késés mellett is.',
  'next.vehiclesT': 'Közös járművek.',
  'next.vehicles': 'A beszállástól az utasok helyzetéig minden résztvevő ugyanazt lássa.',
  'next.modesT': 'Saját játékmódok.',
  'next.modes': 'A szerverek készítői Lua-szkriptekkel adhassanak hozzá például munkákat, küldetéseket vagy szerepjátékos funkciókat.',
  'next.playersT': 'Több játékos.',
  'next.players': 'A létszámot lépésenként szeretném emelni, közben mérve a késést, a sávszélességet és a szerver terhelését.',
  'roadmap.title': 'Ütemterv',
  'roadmap.hint': 'A mérföldkövek tervezett sorrendben. Dátumot nem ígérünk.',
  'roadmap.empty': 'Az ütemtervet még nem tették közzé. A mérföldkövek itt jelennek meg, amint a csapat bejelenti őket.',
  'rm.planned': 'Tervezett',
  'rm.in-progress': 'Folyamatban',
  'rm.testing': 'Tesztelés',
  'rm.done': 'Kész',
  'rm.on-hold': 'Szünetel',
  'maint.title': 'Karbantartás folyamatban',
  'footer.disclaimer': 'A WD2MP független rajongói projekt, nincs hivatalos kapcsolata az Ubisofttal. A használathoz a Watch Dogs 2 jogszerűen beszerzett példányára lesz szükség. A projekt nem terjeszt játékfájlokat, és nem támogatja a másolásvédelem, a csalás elleni védelem vagy a licencellenőrzés megkerülését.',
  'footer.updated': 'Adatok frissítve',
  'footer.ideas': 'Ötletek és visszajelzések',
  'common.loading': 'Betöltés…',
  'common.loadError': 'Az adatokat most nem sikerült betölteni. Próbáld újra később.',
};

// English strings that only exist in JS (the rest is the HTML's own text).
const EN_EXTRA = {
  'log.empty': 'Nothing has been published yet. Development news posted on Discord appears here automatically.',
  'log.emptyFilter': 'No posts in this category yet.',
  'log.download': 'Download',
  'kind.devupdate': 'Update',
  'kind.changelog': 'Changelog',
  'kind.release': 'Release',
  'kind.announcement': 'News',
  'status.updated': 'Updated',
  'status.never': 'The status has not been published yet.',
  'status.na': 'Not announced',
  'field.phase': 'Development phase',
  'field.client_version': 'Client version',
  'field.server_version': 'Server version',
  'field.launcher_version': 'Launcher version',
  'field.sync_status': 'Multiplayer sync',
  'field.launcher_status': 'Launcher',
  'field.testing_status': 'Testing',
  'field.next_milestone': 'Next milestone',
  'field.notes': 'Notes',
  'issues.empty': 'No known issues are listed right now.',
  'roadmap.empty': 'The roadmap has not been published yet. Milestones will appear here once the team announces them.',
  'rm.planned': 'Planned',
  'rm.in-progress': 'In progress',
  'rm.testing': 'Testing',
  'rm.done': 'Done',
  'rm.on-hold': 'On hold',
  'maint.title': 'Maintenance in progress',
  'common.loadError': 'The data could not be loaded right now. Please try again later.',
};

const STATUS_ORDER = ['phase', 'client_version', 'server_version', 'launcher_version', 'sync_status', 'launcher_status', 'testing_status', 'next_milestone', 'notes'];
const PAGE = 8;

const state = { lang: 'en', data: null, error: false, filter: 'all', shown: PAGE };
const EN = {};

const $ = (sel) => document.querySelector(sel);

function t(key) {
  if (state.lang === 'hu' && HU[key]) return HU[key];
  return EN[key] ?? EN_EXTRA[key] ?? key;
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return node;
}

function fmtDate(ms, withTime = false) {
  if (!ms) return '—';
  const opts = withTime ? { dateStyle: 'medium', timeStyle: 'short' } : { dateStyle: 'medium' };
  return new Intl.DateTimeFormat(state.lang === 'hu' ? 'hu-HU' : 'en-GB', opts).format(new Date(ms));
}

/* Minimal, safe Markdown: text is never inserted as HTML. Supports **bold**, *italic*, `code`, [text](https://…), bare https links, "- " lists. */
function inline(text) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^\s)]+\)|https:\/\/[^\s<>"')]+)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const s = m[0];
    if (s.startsWith('**')) out.push(el('strong', {}, s.slice(2, -2)));
    else if (s.startsWith('`')) out.push(el('code', {}, s.slice(1, -1)));
    else if (s.startsWith('[')) {
      const mm = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(s);
      out.push(el('a', { href: mm[2], rel: 'noopener nofollow ugc' }, mm[1]));
    } else if (s.startsWith('https://')) out.push(el('a', { href: s, rel: 'noopener nofollow ugc' }, s));
    else out.push(el('em', {}, s.slice(1, -1)));
    last = m.index + s.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function markdown(text) {
  const frag = document.createDocumentFragment();
  let list = null;
  let para = [];
  const flush = () => {
    if (para.length) { frag.append(el('p', {}, ...para.flatMap((l, i) => (i ? [el('br'), ...inline(l)] : inline(l))))); para = []; }
  };
  for (const raw of String(text).split('\n')) {
    const line = raw.trimEnd();
    const item = /^\s*[-*•]\s+(.*)$/.exec(line);
    if (item) { flush(); if (!list) { list = el('ul'); frag.append(list); } list.append(el('li', {}, ...inline(item[1]))); continue; }
    list = null;
    if (!line.trim()) { flush(); continue; }
    const heading = /^#{1,3}\s+(.*)$/.exec(line);
    if (heading) { flush(); frag.append(el('p', {}, el('strong', {}, heading[1]))); continue; }
    para.push(line);
  }
  flush();
  return frag;
}

// ------------------------------------------------------------------------------------ render

function applyStatic() {
  document.documentElement.lang = state.lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  for (const b of document.querySelectorAll('.lang button')) b.classList.toggle('active', b.dataset.lang === state.lang);
}

function renderPosts() {
  const box = $('#posts');
  box.replaceChildren();
  const more = $('#more');
  more.hidden = true;
  if (state.error) { box.append(el('p', { class: 'empty' }, t('common.loadError'))); return; }
  if (!state.data) { box.append(el('p', { class: 'empty' }, t('common.loading'))); return; }
  const all = state.data.posts ?? [];
  const posts = state.filter === 'all' ? all : all.filter((p) => p.kind === state.filter);
  if (!posts.length) { box.append(el('p', { class: 'empty' }, t(all.length ? 'log.emptyFilter' : 'log.empty'))); return; }
  for (const p of posts.slice(0, state.shown)) {
    const isImage = p.kind === 'devupdate' && p.url;
    box.append(
      el('article', { class: 'post' },
        el('div', { class: 'post-meta' },
          el('span', { class: 'tag' }, t(`kind.${p.kind}`)),
          p.component && p.kind !== 'changelog' && p.kind !== 'release' ? el('span', {}, p.component) : null,
          el('time', { datetime: new Date(p.createdAt).toISOString() }, fmtDate(p.createdAt, true)),
          el('span', {}, `· ${p.author}`),
        ),
        el('h3', {}, p.title),
        el('div', { class: 'post-body' }, markdown(p.body)),
        isImage ? el('img', { src: p.url, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : null,
        p.kind === 'release' && p.url ? el('a', { class: 'post-link', href: p.url, rel: 'noopener nofollow' }, `${t('log.download')} →`) : null,
      ),
    );
  }
  more.hidden = posts.length <= state.shown;
}

function renderStatus() {
  const d = state.data;
  const box = $('#status-fields');
  box.replaceChildren();
  const fields = d?.status?.fields ?? {};
  const keys = STATUS_ORDER.filter((k) => fields[k] || ['phase', 'client_version', 'server_version', 'next_milestone'].includes(k));
  for (const k of keys) {
    box.append(el('dt', {}, t(`field.${k}`)), el('dd', { class: fields[k] ? null : 'na' }, fields[k] ?? t('status.na')));
  }
  $('#status-updated').textContent = d?.status?.updatedAt ? `${t('status.updated')}: ${fmtDate(d.status.updatedAt, true)}` : d ? t('status.never') : '';
  if (fields.phase) $('#fact-phase').textContent = fields.phase;

  const banner = $('#maintenance');
  banner.hidden = !d?.maintenance?.active;
  banner.replaceChildren();
  if (d?.maintenance?.active) banner.append(el('strong', {}, t('maint.title')), d.maintenance.message ? ` — ${d.maintenance.message}` : '');

  const issues = $('#issues');
  issues.replaceChildren();
  const list = d?.knownIssues ?? [];
  if (!list.length) issues.append(el('li', {}, t('issues.empty')));
  for (const i of list.slice(0, 8)) issues.append(el('li', {}, el('small', {}, i.component), i.title));

  const rm = $('#roadmap-list');
  rm.replaceChildren();
  const items = d?.roadmap ?? [];
  if (!items.length) rm.append(el('li', {}, el('span', { class: 'state' }, '—'), el('div', {}, t('roadmap.empty'))));
  for (const m of items) {
    rm.append(el('li', {}, el('span', { class: `state ${m.status}` }, t(`rm.${m.status}`)), el('div', {}, el('strong', {}, m.title), m.description ? el('p', {}, m.description) : null)));
  }

  const join = $('#join');
  const invite = d?.discord?.invite;
  join.hidden = !invite;
  $('#join-missing').hidden = Boolean(invite);
  if (invite) join.href = invite;
  $('#fact-members').textContent = typeof d?.discord?.memberCount === 'number' ? new Intl.NumberFormat(state.lang).format(d.discord.memberCount) : '—';
  $('#updated').textContent = d?.updatedAt ? fmtDate(d.updatedAt, true) : '—';
}

function render() {
  applyStatic();
  if (state.data?.status?.fields?.phase) $('#fact-phase').textContent = state.data.status.fields.phase;
  renderStatus();
  renderPosts();
}

// ------------------------------------------------------------------------------------ boot

function init() {
  for (const node of document.querySelectorAll('[data-i18n]')) EN[node.dataset.i18n] = node.textContent;
  const saved = localStorage.getItem('wd2mp-lang');
  state.lang = saved === 'hu' || saved === 'en' ? saved : (navigator.language || '').toLowerCase().startsWith('hu') ? 'hu' : 'en';

  for (const b of document.querySelectorAll('.lang button')) {
    b.addEventListener('click', () => { state.lang = b.dataset.lang; localStorage.setItem('wd2mp-lang', state.lang); render(); });
  }
  for (const b of document.querySelectorAll('.tabs button')) {
    b.addEventListener('click', () => {
      state.filter = b.dataset.filter;
      state.shown = PAGE;
      for (const o of document.querySelectorAll('.tabs button')) { o.classList.toggle('active', o === b); o.setAttribute('aria-selected', String(o === b)); }
      renderPosts();
    });
  }
  $('#more').addEventListener('click', () => { state.shown += PAGE; renderPosts(); });

  render();
  fetch(`data/site.json?v=${Math.floor(Date.now() / 60000)}`, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((data) => { state.data = data; render(); })
    .catch(() => { state.error = true; render(); });
}

init();
