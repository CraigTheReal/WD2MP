'use strict';

/* WD2MP website. Static page; the WD2MP Discord bot publishes data/site.json. No trackers, no cookies. */
{
  const HU = {
    'nav.about': 'A projekt',
    'nav.progress': 'Haladás',
    'nav.status': 'Állapot',
    'nav.log': 'Fejlesztési napló',
    'nav.community': 'Közösség',
    'nav.support': 'Támogatás',
    'nav.preview': 'Előnézet',
    'preview.title': 'Kliens előnézet',
    'preview.lead': 'Próbáld ki itt a WD2MP indítót: a kezdőképernyőt, a szerverböngészőt, a gyors csatlakozást, a kedvenceket és az F8 konzolt.',
    'preview.open': 'Megnyitás teljes ablakban',
    'preview.note': 'Demó, 0.1.0. A szerverek mintaadatok, és még semmi nem csatlakozik a Watch Dogs 2-höz. A beállítások és a kedvencek a böngésződben maradnak.',
    'support.title': 'Támogasd a WD2MP-t',
    'support.text': 'A WD2MP szabadidőben készül. Ha segítenél, legyél támogató: ezzel a fejlesztést segíted, és azonnal megnyílik számodra a teljes Discord-szerver.',
    'support.button': 'Hozzáférés vásárlása',
    'support.how': 'Fizess PayPallal vagy bankkártyával. Utána kapcsold össze a Discord-fiókodat az oldalon, nyisd meg a Discord-előteret, és a hozzáférés automatikusan megnyílik.',
    'support.soon': 'A hozzáférés vásárlása hamarosan elérhető lesz. Addig kérj baráti kódot egy tagtól.',
    'support.p1t': 'Azonnali belépés',
    'support.p1': 'A teljes Discord-szerver automatikusan megnyílik, kód nélkül.',
    'support.p2t': 'PayPal vagy bankkártya',
    'support.p2': 'A fizetést a fizetési szolgáltató intézi. A projekt soha nem látja a kártyaadataidat.',
    'support.p3t': 'Nem pay-to-win',
    'support.p3': 'A támogatás a fejlesztést segíti. Nem vásárol előnyt a játékban vagy a szervereken.',
    'hero.pill': 'Korai fejlesztés · még nincs játszható kiadás',
    'hero.lead': 'Közösségi szerverek a Watch Dogs 2 San Franciscójában, ahol a szerver gazdái döntik el, hogyan játszanak.',
    'hero.join': 'Csatlakozás a Discordhoz',
    'hero.read': 'Fejlesztési napló',
    'about.title': 'Multiplayer platform San Franciscóhoz',
    'about.p1': 'Szeretném, ha egy baráti társaság saját szervert indíthatna, és maga dönthetné el, hogyan játszik. Az egyik szerveren elég lehet közösen bejárni a várost. Egy másikon a közösség saját szabályokat, feladatokat és szerepjátékos rendszereket építhetne.',
    'about.p2': 'A WD2MP független, közösségi projekt. Az ötletet a FiveM, az MTA és a SA-MP közösségi szerverei inspirálták.',
    'facts.phase': 'Szakasz',
    'facts.phaseDefault': 'Korai fejlesztés',
    'facts.release': 'Játszható kiadás',
    'facts.releaseValue': 'Még nincs',
    'facts.members': 'Discord-tagok',
    'facts.updated': 'Utolsó frissítés',
    'facts.note': 'A szerver hálózati alapjait szimulált kliensekkel teszteltem. Két valódi Watch Dogs 2 klienssel még nem sikerült igazolni a közös játékot.',
    'progress.title': 'Hol tart a fejlesztés?',
    'progress.sub': 'Kézzel írt áttekintés. Százalékot nem mutatunk, mert az csak becslés lenne.',
    'st.works': 'Működik',
    'st.testClients': 'Tesztkliensekkel működik',
    'st.prototype': 'Prototípus',
    'st.open': 'Még megoldásra vár',
    'areas.server': 'Dedikált szerver',
    'areas.serverText': 'Önállóan elindul. Beállítható a neve, a portja és a játékoskerete. Konzolról lekérhető a játékoslista.',
    'areas.network': 'Hálózat',
    'areas.networkText': 'Csatlakozás, egyedi azonosítók kiosztása, a pozíció és a forgás továbbítása, a kapcsolat megszakadásának észlelése.',
    'areas.client': 'Játékkliens és indító',
    'areas.clientText': 'Elkészült az első prototípus. A játékbeli pozíció és nézési irány pontos követését még ellenőrizni kell.',
    'areas.shared': 'Közös játéktér',
    'areas.sharedText': 'A másik játékos karakterének megjelenítése és mozgatása a játékban.',
    'ms.unit': 'perc, két valódi játékossal',
    'ms.title': 'Az első mérföldkő',
    'ms.p1': 'Két játékos ugyanahhoz a szerverhez csatlakozik, és találkozik a városban. Amikor az egyikük átsétál az utca túloldalára, megáll és visszafordul, a másiknak pontosan ezt kell látnia.',
    'ms.c1': 'A mozgás és a fordulás mindkét irányban követhető',
    'ms.c2': 'Aki kilép, eltűnik, és visszacsatlakozáskor csak egy példányban jelenik meg',
    'ms.c3': 'Két valódi kliens legalább 15 percig stabilan együtt játszik',
    'log.title': 'Fejlesztési napló',
    'log.all': 'Összes',
    'log.devupdate': 'Frissítések',
    'log.changelog': 'Változásnaplók',
    'log.release': 'Kiadások',
    'log.announcement': 'Hírek',
    'log.more': 'Továbbiak',
    'log.hint': 'A bejegyzések automatikusan kerülnek ide a WD2MP Discord-szerveréről, azon a nyelven, amelyen írták őket.',
    'log.emptyT': 'Hamarosan itt az első bejegyzés',
    'log.empty': 'A Discordon közzétett fejlesztési hírek, változásnaplók és kiadások automatikusan itt jelennek meg.',
    'log.emptyFilter': 'Ebben a kategóriában még nincs bejegyzés.',
    'log.download': 'Letöltés',
    'log.discord': 'Megnyitás a Discordon',
    'kind.devupdate': 'Fejlesztési frissítés',
    'kind.changelog': 'Változásnapló',
    'kind.release': 'Kiadás',
    'kind.announcement': 'Hír',
    'status.title': 'Projektállapot',
    'status.na': 'Nincs bejelentve',
    'field.phase': 'Szakasz',
    'field.client_version': 'Kliens',
    'field.server_version': 'Szerver',
    'field.launcher_version': 'Indító',
    'field.sync_status': 'Szinkron',
    'field.launcher_status': 'Indító állapota',
    'field.testing_status': 'Tesztelés',
    'field.next_milestone': 'Következő mérföldkő',
    'status.updated': 'Frissítve',
    'status.never': 'Az állapotot még nem tették közzé.',
    'goal.none': 'Még nincs bejelentve',
    'goal.objectives': 'Fő célok',
    'issues.none': 'Nincs',
    'issues.open': 'nyitott hiba',
    'field.notes': 'Megjegyzés',
    'issues.title': 'Ismert hibák',
    'issues.empty': 'Jelenleg nincs listázott ismert hiba.',
    'next.title': 'Merre megyünk tovább?',
    'next.smoothT': 'Folyamatos mozgás',
    'next.smooth': 'Természetes mozgás két szerverfrissítés között, változó hálózati késés mellett is.',
    'next.vehiclesT': 'Közös járművek',
    'next.vehicles': 'A beszállástól az utasok helyzetéig minden résztvevő ugyanazt látja.',
    'next.modesT': 'Saját játékmódok',
    'next.modes': 'A szerverek készítői Lua-szkriptekkel adhatnak hozzá munkákat, küldetéseket vagy szerepjátékos funkciókat.',
    'next.playersT': 'Több játékos',
    'next.players': 'A létszám lépésenkénti emelése, közben mérve a késést, a sávszélességet és a szerver terhelését.',
    'roadmap.title': 'Bejelentett mérföldkövek',
    'rm.planned': 'Tervezett',
    'rm.in-progress': 'Folyamatban',
    'rm.testing': 'Tesztelés',
    'rm.done': 'Kész',
    'rm.on-hold': 'Szünetel',
    'join.title': 'Csatlakozz a közösséghez',
    'join.text': 'A fejlesztési hírek, a tesztelés és a beszélgetések a WD2MP Discord-szerverén zajlanak. A csatlakozás ingyenes: a #public-chat csatornán bárki azonnal beszélgethet.',
    'join.button': 'Ingyenes csatlakozás a Discordhoz',
    'join.noInvite': 'Az előtér linkje hamarosan itt lesz.',
    'join.s1t': 'Csatlakozz ingyen',
    'join.s1': 'Nyisd meg a Discord-linket. Kód nélkül azonnal írhatsz a #public-chat csatornán, és olvashatod a szabályzatot és a fejlesztési naplókat.',
    'join.s2t': 'Nyisd meg a teljes szervert',
    'join.s2': 'Kérj baráti kódot (WD2-XXXX-XXXX) egy tagtól, és illeszd be az #enter-code csatornán. Az új fiókokat előbb egy moderátor hagyja jóvá.',
    'join.s3t': 'Vagy legyél támogató',
    'join.s3': 'A támogatói tagság azonnal megnyitja a teljes szervert, és segíti a fejlesztést. Előnyt a játékban soha nem vásárol.',
    'maint.title': 'Karbantartás folyamatban',
    'footer.disclaimer': 'A WD2MP független rajongói projekt, nincs hivatalos kapcsolata az Ubisofttal. A használathoz a Watch Dogs 2 jogszerűen beszerzett példányára lesz szükség. A projekt nem terjeszt játékfájlokat, és nem támogatja a másolásvédelem, a csalás elleni védelem vagy a licencellenőrzés megkerülését.',
    'footer.ideas': 'Ötletek és visszajelzések',
  };

  const EN_EXTRA = {
    'log.emptyT': 'The first post is on its way',
    'log.empty': 'Development news, changelogs and releases posted on the Discord server appear here automatically.',
    'log.emptyFilter': 'No posts in this category yet.',
    'log.download': 'Download',
    'log.discord': 'Open on Discord',
    'kind.devupdate': 'Development update',
    'kind.changelog': 'Changelog',
    'kind.release': 'Release',
    'kind.announcement': 'News',
    'status.na': 'Not announced',
    'field.phase': 'Phase',
    'field.client_version': 'Client',
    'field.server_version': 'Server',
    'field.launcher_version': 'Launcher',
    'field.sync_status': 'Sync',
    'field.launcher_status': 'Launcher status',
    'field.testing_status': 'Testing',
    'status.updated': 'Updated',
    'status.never': 'The status has not been published yet.',
    'goal.none': 'Not announced yet',
    'issues.none': 'None',
    'issues.open': 'open',
    'field.notes': 'Notes',
    'issues.empty': 'No known issues are listed right now.',
    'rm.planned': 'Planned',
    'rm.in-progress': 'In progress',
    'rm.testing': 'Testing',
    'rm.done': 'Done',
    'rm.on-hold': 'On hold',
    'maint.title': 'Maintenance in progress',
  };

  const PAGE = 6;
  const EN = {};
  const state = { lang: 'en', data: null, filter: 'all', shown: PAGE };
  const $ = (s) => document.querySelector(s);
  const t = (k) => (state.lang === 'hu' && HU[k]) || EN[k] || EN_EXTRA[k] || k;

  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') n.className = v; else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) n.append(c instanceof Node ? c : String(c));
    return n;
  };

  const locale = () => (state.lang === 'hu' ? 'hu-HU' : 'en-GB');
  const fmt = (ms, o) => new Intl.DateTimeFormat(locale(), o).format(new Date(ms));

  /* Safe Markdown subset: text is never inserted as HTML. */
  const inline = (text) => {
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
  };

  const markdown = (text) => {
    const frag = document.createDocumentFragment();
    let list = null;
    let para = [];
    const flush = () => {
      if (para.length) frag.append(el('p', {}, ...para.flatMap((l, i) => (i ? [el('br'), ...inline(l)] : inline(l)))));
      para = [];
    };
    for (const raw of String(text).split('\n')) {
      const line = raw.trimEnd();
      const item = /^\s*[-*•]\s+(.*)$/.exec(line);
      if (item) { flush(); if (!list) { list = el('ul'); frag.append(list); } list.append(el('li', {}, ...inline(item[1]))); continue; }
      list = null;
      if (!line.trim()) { flush(); continue; }
      const h = /^#{1,3}\s+(.*)$/.exec(line);
      if (h) { flush(); frag.append(el('p', {}, el('strong', {}, h[1]))); continue; }
      para.push(line);
    }
    flush();
    return frag;
  };

  const renderPosts = () => {
    const box = $('#posts');
    const more = $('#more');
    box.replaceChildren();
    more.hidden = true;
    const all = state.data?.posts ?? [];
    const posts = state.filter === 'all' ? all : all.filter((p) => p.kind === state.filter);
    if (!posts.length) {
      box.append(all.length
        ? el('div', { class: 'empty' }, el('p', {}, t('log.emptyFilter')))
        : el('div', { class: 'empty' }, el('h3', {}, t('log.emptyT')), el('p', {}, t('log.empty'))));
      return;
    }
    for (const p of posts.slice(0, state.shown)) {
      const d = new Date(p.createdAt);
      box.append(el('article', { class: 'post' },
        el('div', { class: 'post-date' },
          el('b', {}, fmt(p.createdAt, { month: 'short', day: 'numeric' })),
          el('time', { datetime: d.toISOString() }, fmt(p.createdAt, { year: 'numeric' }))),
        el('div', {},
          el('span', { class: `kind ${p.kind}` }, t(`kind.${p.kind}`)),
          el('h3', {}, p.title),
          el('div', { class: 'body' }, markdown(p.body)),
          p.kind === 'devupdate' && p.url ? el('img', { src: p.url, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : null,
          el('p', { class: 'by' }, p.author,
            p.kind === 'release' && p.url ? [' · ', el('a', { href: p.url, rel: 'noopener nofollow' }, t('log.download'))] : null)),
      ));
    }
    more.hidden = posts.length <= state.shown;
  };

  const renderData = () => {
    const d = state.data;
    const f = d?.status?.fields ?? {};

    // Versions strip. Status fields that belong to a component are shown under its version.
    const subs = { '#v-launcher': f.launcher_status, '#v-server': f.sync_status, '#v-client': f.testing_status };
    for (const [id, k] of [['#v-client', 'client_version'], ['#v-server', 'server_version'], ['#v-launcher', 'launcher_version']]) {
      const v = $(id);
      v.textContent = f[k] ?? t('status.na');
      v.classList.toggle('na', !f[k]);
      $(`${id}-sub`).textContent = subs[id] ?? '';
    }
    const extra = $('#status-fields');
    extra.replaceChildren();
    for (const k of ['phase', 'notes'].filter((k) => f[k])) extra.append(el('div', {}, el('dt', {}, t(`field.${k}`)), el('dd', {}, markdown(f[k]))));
    extra.hidden = !extra.children.length;

    const list = d?.knownIssues ?? [];
    $('#issue-count').textContent = list.length ? String(list.length) : t('issues.none');
    $('#issue-count').classList.toggle('na', !list.length);
    $('#issue-sub').textContent = list.length ? t('issues.open') : '';
    const issues = $('#issues');
    issues.replaceChildren();
    for (const i of list.slice(0, 8)) issues.append(el('li', {}, el('small', {}, i.component), i.title));
    issues.hidden = !list.length;

    // Next milestone: first line = title (a leading "Next milestone" label is dropped).
    // Bullet points go to the objectives column; a line ending in ":" right before them is its label.
    const goal = (f.next_milestone ?? '').trim();
    const lines = goal.split('\n');
    const title = (lines.shift() ?? '').replace(/^\s*(next\s+milestone|következő\s+mérföldkő)\s*[:\-–—]?\s*/i, '').trim();
    const items = [];
    const text = [];
    let label = '';
    for (const raw of lines) {
      const m = /^\s*[-*•]\s+(.*)$/.exec(raw);
      if (m) { items.push(m[1].trim()); continue; }
      text.push(raw);
    }
    if (items.length) {
      // Find the "Key objectives:" style label (last non-empty text line before the first bullet).
      const firstBullet = lines.findIndex((l) => /^\s*[-*•]\s+/.test(l));
      for (let j = firstBullet - 1; j >= 0; j--) {
        if (!lines[j].trim()) continue;
        if (/:\s*$/.test(lines[j])) { label = lines[j].trim().replace(/:\s*$/, ''); text.splice(text.indexOf(lines[j]), 1); }
        break;
      }
    }
    $('#goal').classList.toggle('empty-goal', !goal);
    $('#goal').classList.toggle('single', !items.length);
    $('#goal-title').textContent = goal ? title || t('field.next_milestone') : t('goal.none');
    $('#goal-body').replaceChildren(goal ? markdown(text.join('\n').trim()) : '');
    $('#goal-list').hidden = !items.length;
    $('#goal-list-label').textContent = label || t('goal.objectives');
    $('#goal-items').replaceChildren(...items.map((x) => el('li', {}, ...inline(x.replace(/\.$/, '')))));
    $('#status-updated').textContent = d?.status?.updatedAt ? `${t('status.updated')}: ${fmt(d.status.updatedAt, { dateStyle: 'medium', timeStyle: 'short' })}` : d ? t('status.never') : '';
    if (f.phase) $('#fact-phase').textContent = f.phase;

    const rmItems = d?.roadmap ?? [];
    $('#milestones').hidden = !rmItems.length;
    const rm = $('#roadmap-list');
    rm.replaceChildren();
    for (const m of rmItems) {
      rm.append(el('li', {}, el('span', { class: `s ${m.status}` }, t(`rm.${m.status}`)),
        el('div', {}, el('strong', {}, m.title), m.description ? el('p', {}, m.description) : null)));
    }

    const maint = $('#maintenance');
    maint.hidden = !d?.maintenance?.active;
    maint.replaceChildren();
    if (d?.maintenance?.active) maint.append(el('strong', {}, t('maint.title')), d.maintenance.message ? ` — ${d.maintenance.message}` : '');

    const invite = d?.discord?.invite;
    const btn = $('#join-btn');
    btn.hidden = !invite;
    $('#join-missing').hidden = Boolean(invite);
    if (invite) btn.href = invite;
    for (const a of document.querySelectorAll('a[href="#join"]')) if (invite && a.classList.contains('btn-nav')) a.href = invite;

    const shop = d?.discord?.shop || (d?.discord?.supporter ? invite : null);
    $('#support-btn').hidden = !shop;
    $('#support-how').hidden = !shop;
    $('#support-soon').hidden = Boolean(shop);
    if (shop) $('#support-btn').href = shop;

    const n = d?.discord?.memberCount;
    $('#fact-members').textContent = typeof n === 'number' ? new Intl.NumberFormat(locale()).format(n) : '—';
    $('#fact-updated').textContent = d?.updatedAt ? fmt(d.updatedAt, { dateStyle: 'medium' }) : '—';
  };

  const render = () => {
    document.documentElement.lang = state.lang;
    for (const n of document.querySelectorAll('[data-i18n]')) n.textContent = t(n.dataset.i18n);
    for (const b of document.querySelectorAll('.lang button')) b.classList.toggle('active', b.dataset.lang === state.lang);
    renderData();
    renderPosts();
  };

  for (const n of document.querySelectorAll('[data-i18n]')) EN[n.dataset.i18n] = n.textContent;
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

  // Client preview: the launcher runs at 1280×720 inside the frame and is scaled to the width of the page.
  const screen = $('#preview-screen');
  const frame = $('#preview-frame');
  if (screen && frame) {
    const fit = () => { frame.style.transform = `scale(${screen.clientWidth / 1280})`; };
    new ResizeObserver(fit).observe(screen);
    fit();
  }

  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  render();
  fetch(`data/site.json?v=${Math.floor(Date.now() / 60000)}`, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((data) => { state.data = data; render(); })
    .catch(() => render());
}
