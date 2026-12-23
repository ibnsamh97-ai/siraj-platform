{
const S = window.SIRAJ;
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pat = '<svg class="pat" aria-hidden="true"><rect width="100%" height="100%" fill="url(#girih)"/></svg>';
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* ---------- storage: profiles & progress (on this device) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('siraj:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('siraj:' + k, JSON.stringify(v)); } catch {} }
};
let me = store.get('me', null);
const prog = () => store.get('p:' + (me ? me.id : 'guest'), {});
function mark(key, stars, id = me ? me.id : 'guest') {
  const p = store.get('p:' + id, {}), prev = p[key] || 0; p[key] = Math.max(prev, stars); store.set('p:' + id, p);
  const t = store.get('t:' + id, {}); t[key] = Date.now(); store.set('t:' + id, t);
  dispatchEvent(new CustomEvent('siraj:mark', {detail: {key, stars, prev}}));
}
const lessonTitle = key => { const [g, k, i] = key.split('-'); const l = (S.lessons[g + '-' + k] || [])[i - 1]; return l ? l.t : key; };
const ago = ms => { const d = Math.floor((Date.now() - ms) / 864e5); return d <= 0 ? 'اليوم' : d === 1 ? 'أمس' : 'قبل ' + ar(d) + ' أيام'; };

/* ---------- tts (explanations only, never Quran) ---------- */
let tts = null;
window.claude?.use?.('tts').then(t => { tts = t; document.body.classList.add('has-tts'); }).catch(() => {});
S.say = text => { if (!tts) return Promise.resolve(false); text = String(text).replace(/﴿[^﴾]*﴾/g, '').replace(/\s+/g, ' ').trim(); if (!text) return Promise.resolve(false); return tts.speak(text, {language: 'ar'}).then(() => true, () => false); };
S.hasTts = () => !!tts;
const sayBtn = text => tts ? `<button class="speak" data-say="${esc(text)}">🔈 استمع للشرح</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) S.say(b.dataset.say); });

/* ---------- audio (recitations) ---------- */
S.reciters = [
  {id: 'Husary_64kbps', name: 'الحصري'},
  {id: 'Minshawy_Murattal_128kbps', name: 'المنشاوي'},
  {id: 'Abdul_Basit_Murattal_64kbps', name: 'عبد الباسط'}
];
const audio = new Audio();
let reciter = store.get('reciter', S.reciters[0].id);
const file = (s, a) => `assets/audio/${reciter}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
function stopAudio() { audio.onended = null; audio.pause(); }

/* ---------- board tools ---------- */
function setBoard(on) { document.body.classList.toggle('board', on); store.set('board', on); }
setBoard(store.get('board', false));

/* ---------- views ---------- */
const app = $('#app');
const roleIcon = S.roleIcon = {
  teacher: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="6" y="8" width="36" height="22" rx="3"/><path d="M24 30v8M16 40h16M13 16h14M13 22h9"/></svg>',
  student: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M24 8 4 17l20 9 20-9z"/><path d="M12 21v9c0 3 5 6 12 6s12-3 12-6v-9M44 17v10"/></svg>',
  parent: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="17" cy="14" r="6"/><circle cx="33" cy="20" r="4.5"/><path d="M6 40c0-7 5-12 11-12s11 5 11 12M27 40c0-5 3-9 6-9s6 4 6 9"/></svg>'
};
/* أيقونات المواد والتنقّل */
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
S.ic = {
  islamic: ic('<path d="M4 20h16M6 20v-7h12v7M6 13c0-4 3-5 6-9 3 4 6 5 6 9"/><path d="M12 4V2M10 20v-3a2 2 0 0 1 4 0v3"/>'),
  reading: ic('<path d="M12 6c-2.500-1.800-5.500-2-9-1.200V19c3.500-.8 6.500-.6 9 1.200 2.500-1.800 5.500-2 9-1.200V4.800C17.500 4 14.500 4.200 12 6zM12 6v14"/>'),
  grammar: ic('<path d="M4 20l1.200-4.500L16 4.700a2.100 2.100 0 0 1 3 3L8.300 18.500 4 20zM14 6.700l3 3M13 20h7"/>'),
  math: ic('<path d="M5 7h6M8 4v6M14 7h6M5 15l5 5M10 15l-5 5M14 16h6M14 19.500h6"/>'),
  science: ic('<path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>'),
  social: ic('<path d="M12 21s-6-5.300-6-10a6 6 0 0 1 12 0c0 4.700-6 10-6 10z"/><circle cx="12" cy="11" r="2.200"/>'),
  english: ic('<path d="M3 18 7 6l4 12M4.300 14h5.400M14 6v12h3.200a3.200 3.200 0 0 0 .6-6.300A2.900 2.900 0 0 0 16.800 6z"/>'),
  home: ic('<path d="M4 11.500 12 4l8 7.500M6 10v10h12V10M10 20v-5h4v5"/>'),
  search: ic('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>'),
  daily: ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>'),
  review: ic('<path d="M4 12a8 8 0 1 1 2.500 5.800M4 12V7M4 12h5"/><path d="M12 8v4.500l3 2"/>'),
  about: ic('<path d="M12 3l2 3.600 4-.6-.6 4L21 12l-3.600 2 .6 4-4-.6L12 21l-2-3.600-4 .6.6-4L3 12l3.600-2L6 6l4 .6z"/><path d="M12 11v4M12 8.500v.1"/>'),
  full: ic('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),
  board: ic('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M12 16v4M8 20h8"/>'),
  out: ic('<path d="M14 4H6v16h8M10 12h11M17 8l4 4-4 4"/>'),
  play: ic('<path d="M8 5v14l11-7z" fill="currentColor"/>'),
  star: ic('<path d="m12 3 2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z" fill="currentColor"/>'),
  fire: ic('<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0C7 11 8.500 10 9 8c1.500 1 2 2 2 3.500C12.500 9.500 12.500 6 12 3z"/>'),
  book: ic('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>'),
  check: ic('<path d="m5 12.500 4.500 4.500L19 7.500"/>'),
  help: ic('<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.800 2.800 0 1 1 4 2.700c-.9.500-1.300 1-1.300 2M12 17v.1"/>'),
  back: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  eye: ic('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>'),
  ear: ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.500" width="4.500" height="7" rx="1.800"/><rect x="16.500" y="13.500" width="4.500" height="7" rx="1.800"/>'),
  hand: ic('<path d="M9 12V5.200a1.700 1.700 0 0 1 3.400 0V11l5.200 1.300A2.500 2.500 0 0 1 19.500 15l-.8 4.200A2.200 2.200 0 0 1 16.500 21h-4.300a3 3 0 0 1-2.300-1.100L5.500 14.600a1.600 1.600 0 0 1 2.300-2.200L9 13.500"/>'),
  pen: ic('<path d="M4 20l1.200-4.500L16 4.700a2.100 2.100 0 0 1 3 3L8.300 18.500 4 20z"/>'),
  say: ic('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>')
};
/* النقاط والمستوى والمواظبة */
S.stats = id => {
  const p = store.get('p:' + id, {}), t = store.get('t:' + id, {}), days = new Set(Object.values(t).map(x => new Date(x).toISOString().slice(0, 10)));
  let streak = 0; for (let d = new Date(); days.has(d.toISOString().slice(0, 10)); d.setDate(d.getDate() - 1)) streak++;
  const xp = Object.values(p).reduce((a, b) => a + b * 10, 0);
  return {xp, level: 1 + Math.floor(xp / 100), lessons: Object.keys(p).length, perfect: Object.values(p).filter(x => x === 3).length, streak,
    subjects: new Set(Object.keys(p).map(k => k.split('-')[1])).size, week: Object.values(t).filter(x => Date.now() - x < 7 * 864e5).length};
};
/* العدد مع معدوده: درس واحد، درسان، ٣ دروس، ١١ درساً */
S.cnt = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : `${ar(n)} ${n % 100 > 2 && n % 100 < 11 ? few : many}`;
/* حلقة تقدّم */
S.ring = (v, label, cls = '') => `<span class="sj-ring ${cls}" style="--v:${Math.max(0, Math.min(1, v || 0))}" role="img" aria-label="${ar(Math.round((v || 0) * 100))}٪"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42" pathLength="100"/></svg><b>${label ?? ar(Math.round((v || 0) * 100)) + '٪'}</b></span>`;
const roleName = {teacher: 'معلّم', student: 'طالب', parent: 'وليّ أمر'};



/* ---------- المطوّر وحساباته ---------- */
S.dev = {name: 'مؤمن العبيدي', ig: 'os_iraq0', igUrl: 'https://www.instagram.com/os_iraq0/', fbUrl: 'https://www.facebook.com/share/1ENNNmtozs/?mibextid=wwXIfr'};
S.icoIG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.6" cy="6.4" r="1.35" fill="currentColor"/></svg>';
S.icoFB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.6 21.5v-7.9h2.7l.4-3.1h-3.1V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.7v3.1h2.7v7.9z"/></svg>';
S.social = (mini = false) => mini
  ? `<span class="soc mini"><a class="sb ig" href="${S.dev.igUrl}" target="_blank" rel="noopener" aria-label="إنستغرام ${S.dev.name}">${S.icoIG}</a><a class="sb fb" href="${S.dev.fbUrl}" target="_blank" rel="noopener" aria-label="فيسبوك ${S.dev.name}">${S.icoFB}</a></span>`
  : `<div class="soc"><a class="sb ig" href="${S.dev.igUrl}" target="_blank" rel="noopener" aria-label="حساب إنستغرام: ${S.dev.ig}"><i>${S.icoIG}</i><span><small>تابعني على إنستغرام</small><b dir="ltr">@${S.dev.ig}</b></span></a>
     <a class="sb fb" href="${S.dev.fbUrl}" target="_blank" rel="noopener" aria-label="صفحة فيسبوك: ${S.dev.name}"><i>${S.icoFB}</i><span><small>تواصل معي على</small><b>فيسبوك</b></span></a></div>`;
S.fxSocial = root => {
  const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('.soc:not(.mini) .sb').forEach(a => {
    a.addEventListener('pointerdown', e => { const r = a.getBoundingClientRect(), w = document.createElement('em'); w.className = 'rip';
      w.style.left = e.clientX - r.left + 'px'; w.style.top = e.clientY - r.top + 'px'; a.appendChild(w); setTimeout(() => w.remove(), 700); });
    if (!fine) return;
    a.addEventListener('pointermove', e => { const r = a.getBoundingClientRect(); a.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
    a.addEventListener('pointerleave', () => a.style.transform = '');
  });
};
S.fxTilt = el => {
  if (!el || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = el.querySelector('.pcard');
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg)`; card.style.setProperty('--gx', (x + .5) * 100 + '%'); card.style.setProperty('--gy', (y + .5) * 100 + '%'); card.classList.add('hot'); });
  el.addEventListener('pointerleave', () => { card.style.transform = ''; card.classList.remove('hot'); });
};
const ico24 = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const devSection = () => `<section class="ldev" id="l-dev">${pat}<i class="dglow"></i>
    <div class="dv-art rv"><div class="pcard"><i class="ring"></i><svg class="star" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="#E3B451" stroke-width="1.2"><rect x="30" y="30" width="140" height="140" rx="4"/><rect x="30" y="30" width="140" height="140" rx="4" transform="rotate(45 100 100)"/><circle cx="100" cy="100" r="96" stroke-dasharray="2 6"/></g></svg><img src="assets/developer.webp" alt="${S.dev.name}، مصمّم منصّة سِراج ومطوّرها" loading="lazy"><i class="glare"></i>
      <span class="chip c1">${ico24('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>')}تصميم</span><span class="chip c2">${ico24('<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>')}برمجة</span><span class="chip c3">${ico24('<path d="M4 5h11a4 4 0 0 1 4 4v10H8a4 4 0 0 1-4-4z"/><path d="M8 10h7M8 14h5"/>')}محتوى تعليمي</span></div></div>
    <div class="dv-txt rv" style="--d:120ms"><span class="eyebrow">صانع المنصّة</span>
      <h2><small>صمّم المنصّة وطوّرها</small><span class="dn">${S.dev.name}</span></h2>
      <p>بنى <b>سِراج</b> ليكون رفيق المعلّم على السبورة الذكية ورفيق التلميذ في البيت: المنهج العراقي الابتدائي كاملاً، دروساً تُرى وتُسمع وتُلمس، حتى يفهم الطفل الفكرة حين يراها تتحرّك أمامه.</p>
      <blockquote>﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾</blockquote>
      ${S.social()}
    </div></section>`;

/* ---------- landing (welcome page) ---------- */
const ico = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const leafIco = ico('<path d="M10 38C10 20 22 10 40 10c0 18-10 30-28 28z"/><path d="M10 38 28 20"/>');
const globeIco = ico('<circle cx="24" cy="24" r="15"/><path d="M9 24h30M24 9c-8 9-8 21 0 30M24 9c8 9 8 21 0 30"/>');
const ficon = {
  film: ico('<rect x="6" y="10" width="36" height="26" rx="4"/><path d="M21 18v10l8-5z" fill="currentColor"/><path d="M14 42h20"/>'),
  quran: ico('<path d="M24 14c-5-4-11-4-17-2v24c6-2 12-2 17 2 5-4 11-4 17-2V12c-6-2-12-2-17 2z"/><path d="M24 14v24"/><path d="M33 19a4 4 0 1 0 2 6 3 3 0 1 1-2-6z" fill="currentColor" stroke="none"/>'),
  play: ico('<path d="M18 8h8v5a3 3 0 1 0 6 0V8h8v12h-5a3 3 0 1 0 0 6h5v14H28v-5a3 3 0 1 0-6 0v5H8V26h5a3 3 0 1 0 0-6H8V8z"/>'),
  book: ico('<path d="M10 8h22a6 6 0 0 1 6 6v26H16a6 6 0 0 1-6-6z"/><path d="M10 34a6 6 0 0 1 6-6h22M18 16h12M18 22h8"/>'),
  star: ico('<path d="m24 7 5 11 12 1.4-9 8.2 2.6 11.8L24 33.5 13.4 39.4 16 27.6l-9-8.2L19 18z"/>'),
  device: ico('<rect x="5" y="10" width="28" height="19" rx="2"/><path d="M2 33h34"/><rect x="34" y="18" width="11" height="20" rx="2"/><path d="M38.5 34h2"/>')};
const lantern = () => `<svg class="lantern" viewBox="0 0 300 470">
  <defs><radialGradient id="lgGlass" cx=".5" cy=".62" r=".7"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".45" stop-color="#FFD978"/><stop offset="1" stop-color="#E08A2C"/></radialGradient>
    <linearGradient id="lgBrass" x1="0" x2="1"><stop offset="0" stop-color="#8A5B14"/><stop offset=".35" stop-color="#F2C766"/><stop offset=".6" stop-color="#D49A35"/><stop offset="1" stop-color="#7A4E10"/></linearGradient>
    <linearGradient id="lgSide" x1="0" x2="1"><stop offset="0" stop-color="#C9792A"/><stop offset="1" stop-color="#F6C25A"/></linearGradient>
    <radialGradient id="lgHalo"><stop offset="0" stop-color="#FFD978" stop-opacity=".75"/><stop offset=".4" stop-color="#F3B33F" stop-opacity=".28"/><stop offset="1" stop-color="#F3B33F" stop-opacity="0"/></radialGradient>
    <radialGradient id="lgFlame" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#FFF1A8"/><stop offset=".75" stop-color="#FFB534"/><stop offset="1" stop-color="#F06A1E"/></radialGradient>
    <pattern id="lgLat" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 0 22 11 11 22 0 11z M11 5 17 11 11 17 5 11z" fill="none" stroke="#9A6417" stroke-width="1.4" opacity=".55"/></pattern></defs>
  <g class="rays">${Array.from({length: 12}, (_, i) => `<path d="M150 270 L${150 + 230 * Math.cos(i * Math.PI / 6 - .05)} ${270 + 230 * Math.sin(i * Math.PI / 6 - .05)} L${150 + 230 * Math.cos(i * Math.PI / 6 + .05)} ${270 + 230 * Math.sin(i * Math.PI / 6 + .05)}Z"/>`).join('')}</g>
  <circle class="halo" cx="150" cy="270" r="170" fill="url(#lgHalo)"/>
  <path d="M150 0v38" stroke="#C9962E" stroke-width="3" stroke-dasharray="6 4"/>
  <g class="lan">
    <circle cx="150" cy="48" r="11" fill="none" stroke="url(#lgBrass)" stroke-width="5"/>
    <path d="M150 58v12" stroke="#B8862B" stroke-width="5"/>
    <path d="M150 66c-32 6-52 30-60 62h120c-8-32-28-56-60-62z" fill="url(#lgBrass)"/>
    <path d="M150 74c-20 6-34 24-40 46" fill="none" stroke="#FFE7A0" stroke-width="3" opacity=".6"/>
    <rect x="80" y="126" width="140" height="16" rx="4" fill="url(#lgBrass)"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${92 + i * 23}" cy="134" r="3" fill="#7A4E10"/>`).join('')}
    <path d="M86 142h22v206H86l-12-14V156z" fill="url(#lgSide)" opacity=".8"/><path d="M214 142h-22v206h22l12-14V156z" fill="url(#lgSide)" opacity=".55"/>
    <path d="M108 142h84v206h-84z" fill="url(#lgGlass)"/>
    <path d="M108 142h84v206h-84z M86 142h22v206H86z M192 142h22v206h-22z" fill="url(#lgLat)"/>
    <path d="M118 340V196q32-46 64 0v144" fill="none" stroke="#9A6417" stroke-width="3" opacity=".7"/>
    <g class="flame"><path d="M150 214c14 18 22 32 22 46a22 22 0 0 1-44 0c0-14 8-28 22-46z" fill="url(#lgFlame)"/><path d="M150 238c6 8 9 14 9 20a9 9 0 0 1-18 0c0-6 3-12 9-20z" fill="#fff"/></g>
    <path d="M86 142h128M86 348h128" stroke="#7A4E10" stroke-width="3"/>
    <path d="M108 142v206M192 142v206" stroke="url(#lgBrass)" stroke-width="7"/><path d="M86 142v206M214 142v206" stroke="#9A6417" stroke-width="4"/>
    <path d="M72 348h156l-18 26H90z" fill="url(#lgBrass)"/>
    <path d="M100 374h100l-14 22h-72z" fill="#9A6417"/>
    <path d="M136 396h28l-6 18h-16z" fill="url(#lgBrass)"/><circle cx="150" cy="422" r="7" fill="url(#lgBrass)"/>
  </g>
  <g class="sparks">${[[118, 0], [176, .9], [140, 1.8], [196, 2.6], [104, 3.3], [162, 4.1]].map(([x, d]) => `<circle cx="${x}" cy="200" r="${2 + (x % 3)}" style="animation-delay:${d}s"/>`).join('')}</g>
</svg>`;
function landingFx() {
  const root = $('.landing'); if (!root) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('[data-to]').forEach(b => b.onclick = e => { e.preventDefault(); $('#' + b.dataset.to)?.scrollIntoView({behavior: rm ? 'auto' : 'smooth', block: 'start'}); });
  const nav = $('.lnav', root); const onS = () => nav.classList.toggle('on', scrollY > 40); addEventListener('scroll', onS, {passive: true}); onS();
  const count = el => { const n = +el.dataset.n, t0 = performance.now(), dur = rm ? 0 : 1400;
    const f = t => { const k = dur ? Math.min(1, (t - t0) / dur) : 1; el.textContent = ar(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  let filmOn = false;
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
    if (el.dataset.n) count(el); else el.classList.add('in');
    if (el.classList.contains('dwrap') && !filmOn) { filmOn = true; demoFilm(); } }), {threshold: .18});
  root.querySelectorAll('.rv,[data-n]').forEach(el => io.observe(el));
  S.fxSocial(root); S.fxTilt($('.dv-art', root));
}
function demoFilm() {
  const box = $('#demoFilm'); if (!box) return;
  const L = (S.content['4-math'] || {})[3], st = L?.steps.find(x => x.name === 'فيلم الشرح');
  if (st) try { st.render(box, {done() {}}); } catch (e) {}
}

function login() {
  const recent = store.get('profiles', []);
  const nLessons = Object.values(S.content).reduce((a, c) => a + Object.keys(c).length, 0);
  const subs = Object.entries(S.subjects);
  const feat = [
    ['film', 'أفلام شرح متحركة', 'كل درس يبدأ بفيلم قصير مرسوم بالكود: سبورة تكتب، ومجسّمات تدور، وقصص تتحرّك، حتى تصل الفكرة بلا عناء.'],
    ['quran', 'تلاوة بأصوات كبار القرّاء', 'السور والآيات بصوت الحصري والمنشاوي وعبد الباسط، تتلوّن الكلمة مع صوت القارئ آيةً آية.'],
    ['play', 'أنشطة وألعاب باللمس', 'صنّف، ورتّب، وطابق، واختر الجواب. أنشطة مصمَّمة لأصابع الصغار وللسبورة الذكية.'],
    ['book', 'صفحات الكتاب نفسها', 'صفحات كتاب وزارة التربية حاضرة داخل كل درس، فلا يضيع الطالب بين الكتاب والشاشة.'],
    ['star', 'نجوم وأوسمة وشهادات', 'يجمع الطالب النجوم ويرتقي في المستويات، ويحصل على شهادة يطبعها حين يتقن كتابه.'],
    ['device', 'سبورة وهاتف ولابتوب', 'يعمل في المتصفّح مباشرة دون تنزيل، ويتّسع للسبورة الذكية ويصغر للهاتف.']];
  const roleCard = {
    teacher: ['حصّة جاهزة للعرض', 'يفتح الدرس على السبورة الذكية بوضع العرض وملء الشاشة، ويشارك الصف في الترديد والأنشطة.'],
    student: ['رحلة تعلّم ممتعة', 'يتعلّم وحده بخطوات قصيرة، يسمع ويحفظ ويلعب، ويكمل من حيث توقّف.'],
    parent: ['متابعة مطمئنة', 'يرى ما أنجزه ابنه وما يحتاج مراجعة، مع نصائح بسيطة للمذاكرة في البيت.']};
  app.innerHTML = `<div class="landing">
    <header class="lnav"><a class="lg" href="#login" aria-label="سراج"><svg viewBox="0 0 100 100"><use href="#logo"/></svg><b>سِراج</b></a>
      <nav><a href="#" data-to="l-demo">جولة</a><a href="#" data-to="l-feat">المزايا</a><a href="#" data-to="l-roles">لمن؟</a><a href="#" data-to="l-books">الكتب</a><a href="#" data-to="l-dev">المطوّر</a></nav>
      <button class="btn gold sm" data-start>ادخل الآن</button></header>
    <section class="lhero">${pat}<i class="glow g1"></i><i class="glow g2"></i>
      <div class="lh-txt">
        <span class="eyebrow">المنهج العراقي · المرحلة الابتدائية</span>
        <h1>تعلّمٌ يُضيء<br><em>كما يُضيء السِّراج</em></h1>
        <p>كل كتب الصفوف من الأول إلى السادس، دروساً حيّة بين يديك: أفلام شرح متحركة، وتلاوات بأصوات كبار القرّاء، وأنشطة يلعبها الطالب بيده.</p>
        <div class="row"><button class="btn gold lg" data-start>${S.ic.play} ابدأ الآن مجاناً</button><button class="btn ghost light lg" data-to="l-demo">شاهد درساً</button></div>
        ${recent.length ? `<div class="lrec"><span>دخلت سابقاً؟ المس اسمك:</span>${recent.slice(0, 4).map((p, i) => `<button data-p="${i}">${S.ic.user}<b>${esc(p.name)}</b><small>${roleName[p.role]}</small></button>`).join('')}</div>` : ''}
        <ul class="lstats"><li><b data-n="6">٠</b>صفوف</li><li><b data-n="${Object.keys(S.content).length}">٠</b>كتاباً</li><li><b data-n="${nLessons}">٠</b>درساً تفاعلياً</li><li><b data-n="3">٠</b>قرّاء</li></ul>
        <button class="credit" data-to="l-dev"><img src="assets/developer.webp" alt=""><span><small>تصميم وتطوير</small><b>${S.dev.name}</b></span><i>←</i></button>
      </div>
      <div class="lh-art" aria-hidden="true">${lantern()}
        <span class="orb o1">ب</span><span class="orb o2">٣+٢</span><span class="orb o3" dir="ltr">ABC</span><span class="orb o4">${leafIco}</span><span class="orb o5">${globeIco}</span>
      </div>
      <button class="scrolld" data-to="l-demo" aria-label="انزل"><i></i></button>
    </section>
    <section class="lsec ldemo" id="l-demo">
      <div class="lhd rv"><span class="eyebrow">جولة سريعة</span><h2>درسٌ يتحرّك أمام عينيك</h2><p>هذا فيلم حقيقي من درس «الأعداد ضمن الملايين» للصف الرابع، يعمل الآن كما يراه الطالب.</p></div>
      <div class="dwrap rv"><div class="laptop"><div class="scr" id="demoFilm"></div><i class="base"></i></div>
        <ol class="dsteps"><li><b>١</b><div><h4>شاهِد</h4><p>فيلم قصير يشرح الفكرة بالرسم والحركة.</p></div></li><li><b>٢</b><div><h4>تفاعَل</h4><p>نشاط تلمسه بيدك: رتّب، صنّف، طابِق.</p></div></li><li><b>٣</b><div><h4>اختبِر نفسك</h4><p>أسئلة قصيرة تمنحك النجوم حين تتقن.</p></div></li></ol></div>
    </section>
    <section class="lsec lfeat" id="l-feat">
      <div class="lhd rv"><span class="eyebrow">لماذا سراج؟</span><h2>كل ما يحتاجه الدرس، في مكان واحد</h2></div>
      <div class="fgrid">${feat.map(([ic, t, d], i) => `<article class="fcard rv" style="--d:${i * 80}ms"><i class="fic">${ficon[ic]}</i><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
    </section>
    <section class="lsec lroles" id="l-roles">
      <div class="lhd rv"><span class="eyebrow">لمن صُمّمت؟</span><h2>للمعلّم والطالب ووليّ الأمر</h2></div>
      <div class="rgrid">${Object.keys(roleName).map((r, i) => `<button class="rcard rv" style="--d:${i * 100}ms" data-start="${r}"><i class="ric">${roleIcon[r]}</i><span class="tag">${roleName[r]}</span><h3>${roleCard[r][0]}</h3><p>${roleCard[r][1]}</p><span class="go">ادخل بصفة ${roleName[r]} ←</span></button>`).join('')}</div>
    </section>
    <section class="lsec lbooks" id="l-books">
      <div class="lhd rv"><span class="eyebrow">المكتبة</span><h2>كتب المنهج كلّها، كتاباً كتاباً</h2></div>
      <div class="marq rv"><div class="mtrack">${[0, 1].map(() => subs.map(([k, sub]) => `<div class="mb" style="--c:${sub.color}">${S.art ? S.art('cov-' + k) : ''}<b>${sub.short}</b></div>`).join('')).join('')}</div></div>
    </section>
    ${devSection()}
    <section class="lstart">${pat}
      <div class="ls-side rv"><svg class="mark" viewBox="0 0 100 100"><use href="#logo"/></svg><h2>جاهز تبدأ؟</h2>
        <p class="verse">﴿ وَدَاعِيًا إِلَى اللَّهِ بِإِذْنِهِ وَسِرَاجًا مُّنِيرًا ﴾</p><p class="sub">ثلاث لمسات فقط: مَن أنت، وفي أيّ صفّ، وما اسمك.</p></div>
    <section class="form rv" id="l-form">
      <div><h2>مَن أنت؟</h2><p>المس واحدة لتبدأ.</p></div>
      <div class="roles">${['student', 'teacher', 'parent'].map(r => `<button class="role" data-start="${r}">${roleIcon[r]}${roleName[r]}</button>`).join('')}</div>
      <p class="note">بلا تسجيل ولا كلمة مرور. تقدّمك يُحفظ على هذا الجهاز.</p>
    </section>    </section>
    <footer class="lfoot"><span><svg viewBox="0 0 100 100"><use href="#logo"/></svg> سِراج · منصة المنهج العراقي التفاعلية</span><span>تصميم وتطوير: ${S.dev.name} ${S.social(true)}</span></footer>
    <div class="lcta"><button class="btn gold lg" data-start>${S.ic.play} ابدأ الآن</button></div>
  </div>`;
  landingFx();
  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => S.wizard(b.dataset.start || null));
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => S.enter(recent[b.dataset.p]));
}
S.enter = p => {
  me = p; store.set('me', p);
  const list = store.get('profiles', []).filter(x => x.id !== p.id); list.unshift(p); store.set('profiles', list.slice(0, 6));
  setBoard(p.role === 'teacher' && innerWidth >= 900);
  location.hash === '#home' ? route() : location.hash = 'home';
};
S.setGrade = n => { S.enter({...me, grade: n}); };
S.logout = () => { store.set('me', null); me = null; location.hash = 'login'; };

/* إلى أين يعود زرّ «رجوع» */
function upOf(h) {
  let m;
  if ((m = h.match(/^g(\d)-([a-z]+)-\d+$/))) return [`g${m[1]}-${m[2]}`, 'كل الدروس'];
  if ((m = h.match(/^g(\d)-[a-z]+$/))) return me?.role === 'student' && +m[1] === me.grade ? ['home', 'رجوع'] : ['g' + m[1], 'رجوع'];
  return h && h !== 'home' && h !== 'login' ? ['home', 'رجوع'] : null;
}
function shell(crumbs, body) {
  const up = upOf(location.hash.slice(1));
  app.innerHTML = `<header class="top">
      <button class="home" onclick="location.hash='home'" aria-label="الرئيسية"><svg viewBox="0 0 100 100"><use href="#logo"/></svg><span>سِراج</span></button>
      ${me && up ? `<button class="back" id="bk">${S.ic.back}<span>${up[1]}</span></button>` : ''}
      <nav class="crumbs">${crumbs}</nav>
      <span class="who">${me ? esc(me.name) + ' · ' + roleName[me.role] : ''}</span>
      <div class="tools">
        <button id="hp" title="مساعدة">${S.ic.help}<span>مساعدة</span></button>
        <button id="tb" ${me?.role === 'student' ? 'hidden' : ''} title="وضع السبورة" aria-pressed="${document.body.classList.contains('board')}">${S.ic.board}<span>السبورة</span></button>
        <button id="fs" title="ملء الشاشة" aria-label="ملء الشاشة">${S.ic.full}</button>
        <button id="out" title="خروج" aria-label="خروج">${S.ic.out}<span>خروج</span></button>
      </div></header><main>${body}</main>`;
  $('#tb').onclick = () => { setBoard(!document.body.classList.contains('board')); $('#tb').setAttribute('aria-pressed', document.body.classList.contains('board')); };
  $('#fs').onclick = () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen())?.catch?.(() => {}); };
  $('#out').onclick = S.logout; $('#hp').onclick = () => S.help(); if (up) $('#bk').onclick = () => location.hash = up[0];
  document.body.classList.toggle('in-lesson', /^#g\d-[a-z]+-\d+$/.test(location.hash));
  /* عند أوّل فتح ننتظر تحميل بقية الملفات حتى لا تضيع النقاط والأوسمة والأدوات */
  const fire = () => setTimeout(() => dispatchEvent(new Event('siraj:shell')));
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', fire, {once: true}) : fire();
  return $('main');
}

function home() {
  if (me?.role === 'student') return homeStudent();
  if (me?.role === 'parent') return homeParent();
  return homeTeacher();
}
const gradeName = n => (S.grades.find(g => g.n === n) || S.grades[0]).name;
const readyLessons = n => Object.entries(S.content).filter(([k]) => k.startsWith(n + '-'))
  .flatMap(([k, c]) => Object.keys(c).map(i => ({key: k + '-' + i, h: 'g' + k + '-' + i, t: lessonTitle(k + '-' + i), sub: S.subjects[k.split('-')[1]].short})));
const bookOf = (n, k) => { const key = n + '-' + k, ls = S.lessons[key] || [], p = prog(); return {key, ls, done: ls.filter((_, i) => p[key + '-' + (i + 1)]).length, stars: ls.reduce((a, _, i) => a + (p[key + '-' + (i + 1)] || 0), 0)}; };
const gradesRow = (cur) => `<h2 class="sec">كل الصفوف</h2><div class="grades">${S.grades.map(g => { const L = readyLessons(g.n).length;
  return `<button class="grade ${g.n === cur ? 'cur' : ''}" onclick="location.hash='g${g.n}'">${pat}<i class="gnum" aria-hidden="true">${ar(g.n)}</i><b>${g.name}</b><span>${ar(Object.keys(g.books).length)} كتب · ${ar(L)} درساً</span></button>`; }).join('')}</div>`;

function homeTeacher() {
  const last = store.get('last:' + me.id, null), n = me.grade || 1, books = Object.keys(S.grades.find(g => g.n === n)?.books || {}).filter(k => S.content[n + '-' + k]);
  const m = shell('لوحة المعلّم', `
    <section class="welcome t">
      <div><span class="tag">لوحة المعلّم · الصف ${gradeName(n)}</span><h1>أهلاً ${esc(me.name)}، حصّتك جاهزة للعرض</h1>
        <p>افتح الدرس على السبورة الذكية. التلاوة تعمل بصوت القارئ، والرسوم تتقدم بلمسة، والأنشطة يحلّها التلاميذ على الشاشة.</p>
        <div class="row">${last ? `<button class="btn gold" onclick="location.hash='${last.h}'">${S.ic.play} تابِع: ${esc(lessonTitle(last.key))}</button>` : ''}<button class="btn ${last ? 'ghost light' : 'gold'}" onclick="location.hash='g${n}'">${S.ic.book} كتب الصف ${gradeName(n)}</button></div></div>
      <ol class="how"><li><b>اختر الدرس</b>من كتاب الصف.</li><li><b>اعرضه</b>بوضع السبورة وملء الشاشة.</li><li><b>شارك الصف</b>في الترديد والأنشطة والاختبار.</li></ol>
    </section>
    <h2 class="sec">دروس جاهزة للعرض الآن</h2>
    ${books.length ? `<div class="sj-tabs" role="tablist" aria-label="المواد">${books.map(k => `<button role="tab" data-k="${k}" style="--c:${S.subjects[k].color}">${S.ic[k]}<span>${S.subjects[k].short}</span></button>`).join('')}</div><div class="quick" id="tq"></div>` : '<p class="note">دروس هذا الصف قيد الإعداد.</p>'}
    ${gradesRow(n)}`);
  if (!books.length) return;
  const pick = k => { const {key, ls} = bookOf(n, k), at = last?.key?.startsWith(key + '-') ? Math.max(0, +last.key.split('-')[2] - 1) : 0, from = Math.min(at, Math.max(0, ls.length - 9));
    m.querySelectorAll('.sj-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === k));
    $('#tq').innerHTML = ls.slice(from, from + 9).map((l, j) => `<button class="mv-st" style="--i:${j};--c:${S.subjects[k].color}" onclick="location.hash='g${key}-${from + j + 1}'"><span class="tag">الدرس ${ar(from + j + 1)}</span><b>${l.t}</b></button>`).join('')
      + `<button class="all mv-st" style="--i:9;--c:${S.subjects[k].color}" onclick="location.hash='g${key}'">${S.ic.book}<b>كل دروس الكتاب</b><span>${ar(ls.length)} درساً</span></button>`; };
  m.querySelectorAll('.sj-tabs button').forEach(b => b.onclick = () => pick(b.dataset.k));
  const lk = last?.key?.split('-'); pick(lk && +lk[0] === n && books.includes(lk[1]) ? lk[1] : books[0]);
}

function homeStudent() {
  const n = me.grade || 1, p = prog(), last = store.get('last:' + me.id, null), ready = readyLessons(n), s = S.stats(me.id);
  const stars = Object.values(p).reduce((a, b) => a + b, 0), done = Object.keys(p).length, next = ready.find(l => !p[l.key]);
  const day = new Date().toISOString().slice(0, 10), dq = store.get('daily:' + me.id + ':' + day, []).length, weak = Object.values(p).filter(x => x < 3).length, lit = s.xp % 100;
  shell('رحلتي', `
    <section class="welcome s">
      <div><span class="tag">الصف ${gradeName(n)}</span><h1>أهلاً ${esc(me.name)}!</h1>
        <p>${done ? 'كل درس تكمله يعطيك نجوماً، وكل نجمة تزيد ضوء سراجك.' : 'اضغط الزرّ الذهبيّ لتبدأ أوّل درس، أو اختر كتابك من الأسفل.'}</p>
        <div class="row">${last ? `<button class="btn gold" onclick="location.hash='${last.h}'">${S.ic.play} أكمل: ${esc(lessonTitle(last.key))}</button>` : next ? `<button class="btn gold" onclick="location.hash='${next.h}'">${S.ic.play} ابدأ: ${next.t}</button>` : ''}</div></div>
      <div class="mylamp" style="--lit:${(.25 + lit / 100 * .75).toFixed(2)}">${lantern()}<div class="ml-t"><b>المستوى ${ar(s.level)}</b><div class="pbar"><i style="width:${lit}%"></i></div><small>${ar(100 - lit)} نقطة للمستوى التالي</small></div></div>
    </section>
    <h2 class="sec">كتبي <small>المس الكتاب لترى دروسه</small></h2>
    ${booksGrid(n)}
    ${done ? `    <div class="sj-stats"><div>${S.ic.star}<b data-cnt>${ar(stars)}</b><span>نجمة جمعتها</span></div><div>${S.ic.book}<b data-cnt>${ar(done)}</b><span>درساً أكملته</span></div><div>${S.ic.fire}<b data-cnt>${ar(s.streak)}</b><span>أيام متتالية</span></div></div>
    <h2 class="sec">مهمّات اليوم</h2>
    <div class="sj-today">
      <button class="tk d" onclick="location.hash='daily'"><i>${S.ic.daily}</i><span><b>تحدّي اليوم</b><small>${dq >= 3 ? 'أكملتَه اليوم، بطل!' : dq ? `بقي ${ar(3 - dq)} من ٣ أنشطة` : 'ثلاثة أنشطة جديدة من دروسك'}</small></span>${S.ring(dq / 3, `${ar(dq)}/٣`)}</button>
      <button class="tk r" onclick="location.hash='review'"><i>${S.ic.review}</i><span><b>مراجعتي</b><small>${weak ? `${S.cnt(weak, 'درس واحد يحتاج', 'درسان يحتاجان', 'دروس تحتاج', 'درساً يحتاج')} تقوية` : done ? 'كل دروسك بثلاث نجوم' : 'تظهر هنا بعد أوّل درس'}</small></span></button>
    </div>` : ''}`);
}

function homeParent() {
  const kids = store.get('profiles', []).filter(x => x.role === 'student');
  const card = k => {
    const p = store.get('p:' + k.id, {}), t = store.get('t:' + k.id, {}), ready = readyLessons(k.grade || 1);
    const done = ready.filter(l => p[l.key]), weak = ready.filter(l => p[l.key] === 1), todo = ready.filter(l => !p[l.key]);
    const lastT = Math.max(0, ...Object.values(t));
    return `<article class="kid"><header><h3>${esc(k.name)}</h3><span class="tag">الصف ${gradeName(k.grade || 1)} · آخر نشاط: ${lastT ? ago(lastT) : 'لم يبدأ بعد'}</span></header>
      <div class="khd">${S.ring(ready.length ? done.length / ready.length : 0, null, 'lg')}<div><p><b>${ar(done.length)}</b> من ${ar(ready.length)} درساً</p><div class="wk7" aria-label="أيام الدراسة هذا الأسبوع">${Array.from({length: 7}, (_, j) => { const d = new Date(Date.now() - (6 - j) * 864e5), on = Object.values(t).some(x => new Date(x).toDateString() === d.toDateString()); return `<span class="${on ? 'on' : ''}"><i>${on ? S.ic.check : ''}</i>${['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'][d.getDay()]}</span>`; }).join('')}</div></div></div>
      <div class="cols"><div><h4>أنجز</h4>${done.map(l => `<p>${l.t} <span class="stars">${'★'.repeat(p[l.key])}</span></p>`).join('') || '<p class="note">لا شيء بعد</p>'}</div>
      <div><h4>يحتاج مراجعة</h4>${weak.map(l => `<p>${l.t}</p>`).join('') || '<p class="note">لا شيء، أحسن!</p>'}</div>
      <div><h4>التالي</h4>${todo.slice(0, 3).map(l => `<p><a href="#${l.h}">${l.t}</a></p>`).join('') || '<p class="note">أكمل كل الدروس الجاهزة</p>'}</div></div></article>`;
  };
  shell('متابعة الأبناء', `
    <section class="welcome p"><div><span class="tag">وليّ الأمر</span><h1>أهلاً ${esc(me.name)}، هذا ما أنجزه أبناؤك</h1>
      <p>تظهر هنا حسابات الطلاب التي دخلت على هذا الجهاز. اجلس مع ابنك عشر دقائق: استمعا معاً للسورة، ثم دعه يحلّ النشاط وحده.</p></div></section>
    ${kids.length ? kids.map(card).join('') : `<div class="empty"><h2>لا يوجد طالب على هذا الجهاز بعد</h2><p>اخرج وادخل بصفة «طالب» باسم ابنك، وبعد أن يدرس ارجع هنا لترى تقدّمه.</p><button class="btn" onclick="document.getElementById('out').click()">دخول باسم ابني</button></div>`}
    <h2 class="sec">كيف تساعده في البيت</h2>
    <ol class="how wide"><li><b>اسمعا معاً</b>شغّل التلاوة واطلب منه أن يردّد بعد القارئ، ثم كرّر الآية ثلاث مرات.</li><li><b>دعه يحاول</b>في الأنشطة والاختبار؛ النجوم تشجعه على الإعادة حتى يتقن.</li><li><b>راجع الضعيف</b>الدروس في عمود «يحتاج مراجعة» حصل فيها على نجمة واحدة.</li></ol>`);
}

const bookTitle = (n, k) => (S.bookTitles || {})[n + '-' + k] || S.subjects[k].name;
S.bookTitles = {'1-reading': 'قراءتي الجديدة'};
function booksGrid(n) {
  const g = S.grades.find(x => x.n === n);
  return `<div class="books">${Object.entries(g.books).map(([k, pages]) => {
      const sub = S.subjects[k], key = n + '-' + k, {ls, done} = bookOf(n, k), built = S.content[key] ? Object.keys(S.content[key]).length : 0;
      return `<button class="book" data-b="g${key}" style="--c:${sub.color}" onclick="location.hash='g${key}'">
        <div class="cover">${S.art ? S.art("cov-" + k) : pat}<h3>${sub.short}</h3><i class="spine"></i><i class="edge"></i></div>
        <div class="meta"><b>${bookTitle(n, k)}</b><span class="tag ${built ? 'on' : ''}">${built ? ar(built) + ' درساً تفاعلياً' : 'قيد الإعداد'} · ${ar(pages)} صفحة</span>
        ${ls.length ? `<div class="pbar"><i style="width:${done / ls.length * 100}%"></i></div><small class="bp">${done ? `أكملت ${ar(done)} من ${ar(ls.length)}` : 'لم تبدأ بعد'}</small>` : ''}</div></button>`;
    }).join('')}</div>`;
}

function grade(n) {
  const g = S.grades.find(x => x.n === n); if (!g) return home();
  const p = prog(), L = readyLessons(n), d = L.filter(l => p[l.key]).length;
  shell(`<a href="#home">الصفوف</a> ‹ الصف ${g.name}`, `<section class="sj-hero g">${pat}<i class="hnum" aria-hidden="true">${ar(n)}</i>
      <div class="sj-ht"><h1>الصف ${g.name} الابتدائي</h1><p>${ar(Object.keys(g.books).length)} كتب · ${ar(L.length)} درساً تفاعلياً</p>
      <nav class="gsw" aria-label="الصفوف">${S.grades.map(x => `<a href="#g${x.n}" ${x.n === n ? 'aria-current="page"' : ''}>${x.name}</a>`).join('')}</nav></div>
      ${me?.role === 'student' ? S.ring(L.length ? d / L.length : 0, null, 'lg') : ''}</section>
    <h2 class="sec">اختر الكتاب</h2>${booksGrid(n)}`);
}

/* يقسّم دروس الكتاب إلى فصوله، والكتب التي بلا فصول إلى محطّات */
function unitsOf(ls) {
  const u = []; ls.forEach((l, i) => { if (!u.length || u[u.length - 1].k !== l.k) u.push({k: l.k, at: i, n: 0}); u[u.length - 1].n++; });
  if (u.length > 1 && ls.length / u.length >= 1.7) return u.map(x => ({...x, own: true}));
  return Array.from({length: Math.ceil(ls.length / 8)}, (_, j) => { const at = j * 8, n = Math.min(8, ls.length - at); return {k: 'المحطّة ' + ar(j + 1), at, n}; });
}
function book(n, k) {
  const g = S.grades.find(x => x.n === n), sub = S.subjects[k]; if (!g || !sub) return home();
  const {key, ls, done, stars} = bookOf(n, k), c = S.content[key] || {}, p = prog();
  const nx = ls.findIndex((_, i) => c[i + 1] && !p[key + '-' + (i + 1)]), U = unitsOf(ls);
  const card = (l, i, own, j) => { const ok = c[i + 1], st = p[key + '-' + (i + 1)] || 0, now = i === nx;
    return `<button class="ls ${ok ? '' : 'soon'} ${st ? 'done' : ''} ${now ? 'now' : ''}" ${ok ? `onclick="location.hash='g${key}-${i + 1}'"` : 'disabled'}>
      <span class="n">${ar(i + 1)}</span><span class="lb"><span class="t">${l.t}</span>${own || /^الدرس /.test(l.k) ? '' : `<span class="k">${l.k}</span>`}${ok ? '' : '<span class="k">قيد الإعداد</span>'}${st ? `<span class="stars" aria-label="${ar(st)} من ٣ نجوم">${[1, 2, 3].map(x => `<i class="${x <= st ? 'on' : ''}">${S.ic.star}</i>`).join('')}</span>` : now ? `<span class="go">${done ? 'درسك التالي' : 'ابدأ من هنا'}</span>` : ''}</span></button>`; };
  const body = ls.length ? `${U.length > 1 ? `<nav class="sj-jump" aria-label="فصول الكتاب">${U.map((u, j) => `<button data-u="${j}">${u.k.split(':')[0]}</button>`).join('')}</nav>` : ''}
    ${U.map((u, j) => { const d = ls.slice(u.at, u.at + u.n).filter((_, i) => p[key + '-' + (u.at + i + 1)]).length;
      return `<section class="sj-unit" id="u${j}"><header><h2>${u.k}</h2><span class="${d === u.n ? 'full' : ''}">${d === u.n ? S.ic.check : ''}${ar(d)} من ${ar(u.n)}</span></header><div class="map path">${ls.slice(u.at, u.at + u.n).map((l, i) => card(l, u.at + i, u.own, i)).join('')}</div></section>`; }).join('')}`
    : `<div class="empty"><h2>هذا الكتاب قيد الإعداد</h2><p>كتاب ${sub.name} للصف ${g.name} (${ar(g.books[k])} صفحة) محفوظ في المنصة، ودروسه التفاعلية تُبنى درساً درساً.</p></div>`;
  const m = shell(`<a href="#home">الصفوف</a> ‹ <a href="#g${n}">الصف ${g.name}</a> ‹ ${sub.short}`,
    `<section class="sj-hero b" style="--c:${sub.color}">${pat}<div class="hcover">${S.art ? S.art('cov-' + k) : ''}</div>
      <div class="sj-ht"><h1>${bookTitle(n, k)}</h1><p>الصف ${g.name} الابتدائي · ${ar(ls.length)} درساً${stars ? ' · ' + S.cnt(stars, 'نجمة واحدة', 'نجمتان', 'نجوم', 'نجمة') : ''}</p>
      ${nx >= 0 ? `<button class="btn gold" onclick="location.hash='g${key}-${nx + 1}'">${S.ic.play} ${done ? 'تابِع' : 'ابدأ'}: ${ls[nx].t}</button>` : ''}</div>
      ${ls.length ? S.ring(done / ls.length, null, 'lg') : ''}</section>${body}`);
  const J = [...m.querySelectorAll('.sj-jump button')];
  J.forEach(b => b.onclick = () => $('#u' + b.dataset.u).scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}));
  if (J.length) { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const b = J[+e.target.id.slice(1) || 0]; J.forEach(x => x.classList.toggle('on', x === b)); const bar = b.parentElement; bar.scrollTo({left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: 'smooth'}); }), {rootMargin: '-25% 0px -65% 0px'}); m.querySelectorAll('.sj-unit,.sj-hero').forEach(u => io.observe(u)); J[0].classList.add('on'); }
}

function lesson(n, k, i) {
  const key = n + '-' + k, L = (S.content[key] || {})[i], meta = (S.lessons[key] || [])[i - 1];
  if (!L) return book(n, k);
  S.autoFilm?.(L, k, meta);
  const g = S.grades.find(x => x.n === n), sub = S.subjects[k], total = (S.lessons[key] || []).length;
  let step = 0;
  const main = shell(`<a href="#home">الصفوف</a> ‹ <a href="#g${n}">الصف ${g.name}</a> ‹ <a href="#g${n}-${k}">${sub.short}</a> ‹ الدرس ${ar(i)}`,
    `<div class="lesson">
      <div class="lhead"><div><span class="tag">الدرس ${ar(i)} · ${meta.k}</span><h1>${meta.t}</h1>
        ${meta.g && me?.role !== 'student' ? `<details class="tnote"><summary>هدف الدرس وخطواته</summary><p><b>الهدف:</b> ${meta.g}</p><p><b>الخطوات:</b> ${L.steps.map(x => x.name).join(' ← ')}</p></details>` : ''}</div>
        <div class="steps" role="tablist">${L.steps.map((s, j) => `<button role="tab" data-s="${j}"><i>${ar(j + 1)}</i>${s.name}</button>`).join('')}</div></div>
      <div class="lprog" aria-hidden="true"><i id="lpr"></i></div>
      <div class="sj-do" id="ask" aria-live="polite"></div>
      <section class="stage" id="stage"></section>
      <div class="nav"><button class="btn ghost" id="prev">→ <span>السابق</span></button><button class="btn" id="next"></button></div>
    </div>`);
  store.set('last:' + (me ? me.id : 'guest'), {h: `g${n}-${k}-${i}`, key: key + '-' + i, at: Date.now()});
  const stage = $('#stage');
  /* صفحات الدرس: تُستعمل صورها الحقيقية في الشرح المتحرك */
  try { const tmp = document.createElement('div'); L.steps[0].render(tmp, {done() {}}); const base = tmp.querySelector('img')?.getAttribute('src') || '';
    const ns = [...tmp.querySelectorAll('[data-n]')].map(b => +b.dataset.n); const n0 = +(base.match(/(\d+)\.webp/) || [])[1];
    S.curPages = base ? (ns.length ? ns : [n0]).filter(Boolean).map(x => base.replace(/\d+\.webp$/, x + '.webp')) : []; stopAudio(); } catch (e) { S.curPages = []; }
  const ctx = {done: stars => mark(key + '-' + i, stars)};
  const show = j => {
    stopAudio(); S.cleanup?.(); S.cleanup = null;
    step = j; main.querySelectorAll('[data-s]').forEach(b => { b.setAttribute('aria-selected', +b.dataset.s === j); if (+b.dataset.s < j) b.classList.add('seen'); });
    $('#lpr').style.transform = `scaleX(${(j + 1) / L.steps.length})`;
    const tb = main.querySelector('[aria-selected=true]'), tr = tb?.parentElement; if (tr && tr.scrollWidth > tr.clientWidth) tr.scrollTo({left: tb.offsetLeft - (tr.clientWidth - tb.offsetWidth) / 2, behavior: 'smooth'});
    /* لكل خطوة حاوية جديدة، فلا يكتب مؤقّت خطوةٍ سابقة فوق الخطوة الحالية */
    const host = document.createElement('div'); host.className = 'sj-host'; stage.replaceChildren(host); main.classList.remove('fin');
    L.steps[j].render(host, {done: st => { ctx.done(st); if (step === j) $('#next')?.classList.add('ready'); }});
    S.asked = [$('#ask'), host, j, L.steps.length]; S.ask?.(...S.asked);
    $('#prev').disabled = j === 0 && i === 1;
    const nb = $('#next'); nb.classList.remove('ready');
    nb.innerHTML = j < L.steps.length - 1 ? `<span><small>التالي:</small>${L.steps[j + 1].name}</span> ←` : `<span>أنهيتُ الدرس</span> ${S.ic.check}`;
  };
  const go = j => { show(j); const y = main.querySelector('.lprog').getBoundingClientRect().top; if (y < 60 || innerWidth > 700) scrollTo({top: scrollY + y - 76, behavior: 'smooth'}); };
  main.querySelectorAll('[data-s]').forEach(b => b.onclick = () => go(+b.dataset.s));
  $('#prev').onclick = () => step > 0 ? go(step - 1) : location.hash = `g${n}-${k}-${i - 1}`;
  $('#next').onclick = () => {
    if (step < L.steps.length - 1) return go(step + 1);
    ctx.done(prog()[key + '-' + i] || 1);
    finish();
  };
  /* ختام الدرس: يرى الطالب أنه أنهى، ويعرف أين يذهب */
  const finish = () => {
    stopAudio(); S.cleanup?.(); S.cleanup = null; step = L.steps.length;
    const st = prog()[key + '-' + i] || 1, nx = (S.content[key] || {})[i + 1], nt = nx && S.lessons[key][i]?.t;
    main.classList.add('fin'); main.querySelectorAll('[data-s]').forEach(b => { b.setAttribute('aria-selected', 'false'); b.classList.add('seen'); });
    stage.innerHTML = `<div class="sj-fin"><div class="fs" aria-label="${ar(st)} من ٣ نجوم">${[1, 2, 3].map(x => `<i class="${x <= st ? 'on' : ''}" style="--i:${x}">${S.ic.star}</i>`).join('')}</div>
      <h2>${st === 3 ? 'ممتاز! أتقنتَ الدرس' : 'أحسنت! أنهيتَ الدرس'}</h2><p>${meta.t}</p>
      ${st < 3 ? '<p class="note">أعد الأنشطة وأجب من أوّل مرّة لتكسب ٣ نجوم.</p>' : ''}
      <div class="row">${nx ? `<button class="btn gold lg" id="fnx">${S.ic.play} الدرس التالي: ${nt}</button>` : ''}<button class="btn ghost" id="fre">${S.ic.review} أعد الدرس</button><button class="btn ghost" id="fbk">${S.ic.book} كل دروس الكتاب</button></div></div>`;
    if (nx) $('#fnx').onclick = () => location.hash = `g${n}-${k}-${i + 1}`;
    $('#fre').onclick = () => show(0); $('#fbk').onclick = () => location.hash = `g${n}-${k}`;
    scrollTo({top: 0, behavior: 'smooth'});
  };
  show(0);
}

function route() {
  stopAudio(); S.cleanup?.(); S.cleanup = null;
  const h = location.hash.slice(1);
  if (!me || h === 'login') return login();
  let m;
  if ((m = h.match(/^g(\d)-([a-z]+)-(\d+)$/))) return lesson(+m[1], m[2], +m[3]);
  if ((m = h.match(/^g(\d)-([a-z]+)$/))) return book(+m[1], m[2]);
  if ((m = h.match(/^g(\d)$/))) return grade(+m[1]);
  if (['about', 'search', 'daily', 'review', 'help'].includes(h)) return shell('', ''); /* يملؤها plus.js */
  home();
}
addEventListener('hashchange', () => {
  const go = () => { route(); scrollTo(0, 0); }, h = location.hash.slice(1);
  /* غلاف الكتاب ينتقل من الرفّ إلى صفحة الكتاب */
  const cv = /^g\d-[a-z]+$/.test(h) && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches && $(`.book[data-b="${h}"] .cover`);
  if (!cv) return go();
  cv.style.viewTransitionName = 'cover';
  document.startViewTransition(() => { go(); $('main').style.animation = 'none'; });
});

/* =========================================================
   UI components shared by all lessons
   ========================================================= */
S.ui = S.ui || {};

/* Surah: mushaf + recitation synced ayah by ayah */
S.ui.surah = (el, s, opts = {}) => {
  const words = a => a.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  el.innerHTML = `<div class="mushaf ${opts.hide ? 'hide' : ''}">
      <div class="sname">سورة ${s.name}</div>
      ${s.n !== 1 ? '<div class="basm ay" data-a="0">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' : ''}
      <div class="ayat">${s.ayat.map((a, j) => `<span class="ay" data-a="${j + 1}">${words(a)}</span><span class="num">${ar(j + (s.from || 1))}</span> `).join('')}</div>
    </div>
    <div class="player">
      <button class="btn gold" id="pl">▶ استمع للسورة</button>
      <div class="seg" role="group" aria-label="القارئ">${S.reciters.map(r => `<button data-r="${r.id}" aria-pressed="${r.id === reciter}">${r.name}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="التكرار">${[1, 3, 5].map(x => `<button data-x="${x}" aria-pressed="${x === 1}">${x === 1 ? 'مرة' : ar(x) + ' مرات'}</button>`).join('')}</div>
      ${opts.hide ? '<button class="btn ghost" id="rv">إظهار الكل</button>' : ''}
    </div>
    <p class="note center">اضغط على أي آية لتسمعها وحدها${opts.hide ? '، وعلى الكلمة المخفية لإظهارها' : ''}. التلاوة من everyayah.com.</p>`;
  const mush = $('.mushaf', el), pl = $('#pl', el);
  let rep = 1, queue = [], playing = false;
  const hl = a => el.querySelectorAll('.ay').forEach(x => x.classList.toggle('now', +x.dataset.a === a));
  const playOne = (a, after) => {
    hl(a);
    if (opts.hide && a) el.querySelectorAll(`.ay[data-a="${a}"] .w`).forEach(w => w.classList.add('shown'));
    audio.src = a === 0 ? `assets/audio/${reciter}/001001.mp3` : file(s.n, a + (s.from || 1) - 1);
    audio.onended = after; audio.play().catch(() => { playing = false; pl.textContent = '▶ استمع للسورة'; });
  };
  const run = () => {
    if (!queue.length) { playing = false; hl(-1); pl.textContent = '▶ استمع للسورة'; opts.onEnd?.(); return; }
    playOne(queue.shift(), run);
  };
  const start = list => { stopAudio(); queue = list; playing = true; pl.textContent = '⏸ إيقاف'; run(); };
  pl.onclick = () => {
    if (playing) { stopAudio(); playing = false; hl(-1); pl.textContent = '▶ استمع للسورة'; return; }
    const list = s.n !== 1 ? [0] : [];
    for (let j = 1; j <= s.ayat.length; j++) for (let r = 0; r < rep; r++) list.push(j);
    start(list);
  };
  el.querySelectorAll('.ay').forEach(x => x.onclick = e => {
    const w = e.target.closest('.w');
    if (opts.hide && w && !w.classList.contains('shown')) { w.classList.add('shown'); return; }
    const a = +x.dataset.a; start(Array(a === 0 ? 1 : rep).fill(a));
  });
  el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    reciter = b.dataset.r; store.set('reciter', reciter);
    el.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (playing) { stopAudio(); playing = false; pl.click(); }
  });
  el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => {
    rep = +b.dataset.x; el.querySelectorAll('[data-x]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  $('#rv', el)?.addEventListener('click', () => el.querySelectorAll('.w').forEach(w => w.classList.add('shown')));
  return mush;
};

/* Order the ayat / items */
S.ui.order = (el, items, {title, quran, done} = {}) => {
  const shuffled = items.map((t, j) => ({t, j})).sort(() => Math.random() - .5);
  let next = 0;
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin-bottom:18px">${title}</h3>
    <div class="order">${items.map((_, j) => `<div class="slot" data-j="${j}"><span class="num">${ar(j + 1)}</span></div>`).join('')}</div>
    <div class="pool">${shuffled.map(x => `<button class="tile" style="${quran ? '' : 'font-family:var(--fn)'}" data-j="${x.j}">${x.t}</button>`).join('')}</div>
    <div class="result" id="res"></div>`;
  let miss = 0;
  el.querySelectorAll('.pool .tile').forEach(b => b.onclick = () => {
    if (+b.dataset.j === next) {
      const slot = el.querySelector(`.slot[data-j="${next}"]`);
      slot.classList.add('fill'); slot.insertAdjacentHTML('beforeend', `<span class="${quran ? 'ayah' : ''}" style="font-size:24px">${b.innerHTML}</span>`);
      b.remove(); next++;
      if (next === items.length) { const st = miss === 0 ? 3 : miss < 3 ? 2 : 1; $('#res', el).textContent = 'أحسنت! ' + '★'.repeat(st); done?.(st); }
    } else { miss++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
  });
};

/* Match pairs: tap one on the right, then its partner on the left */
S.ui.match = (el, pairs, {title, done} = {}) => {
  const L = pairs.map((p, j) => ({t: p[0], j})), R = pairs.map((p, j) => ({t: p[1], j})).sort(() => Math.random() - .5);
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin-bottom:18px">${title}</h3>
    <div class="match">${L.map((a, r) => `<button class="tile" data-side="a" data-j="${a.j}">${a.t}</button><button class="tile" data-side="b" data-j="${R[r].j}">${R[r].t}</button>`).join('')}</div>
    <div class="result" id="res"></div>`;
  let sel = null, got = 0, miss = 0;
  el.querySelectorAll('.tile').forEach(b => b.onclick = () => {
    if (!sel || sel.dataset.side === b.dataset.side) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    if (sel.dataset.j === b.dataset.j) {
      sel.classList.replace('sel', 'ok'); b.classList.add('ok'); got++;
      if (got === pairs.length) { const st = miss === 0 ? 3 : miss < 3 ? 2 : 1; $('#res', el).textContent = 'ممتاز! ' + '★'.repeat(st); done?.(st); }
    } else { miss++; [sel, b].forEach(x => { x.classList.remove('no', 'sel'); void x.offsetWidth; x.classList.add('no'); }); }
    sel = null;
  });
};

/* Multiple choice quiz */
S.ui.mcq = (el, qs, {done} = {}) => {
  let q = 0, right = 0;
  const draw = () => {
    if (q === qs.length) {
      const st = right === qs.length ? 3 : right >= qs.length / 2 ? 2 : 1;
      el.innerHTML = `<div class="empty"><h2>${right === qs.length ? 'ما شاء الله، كلها صحيحة!' : 'أحسنت المحاولة'}</h2><p style="font-size:24px">${ar(right)} من ${ar(qs.length)}</p><p class="stars" style="font-size:48px">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</p><button class="btn" id="again">أعد الاختبار</button></div>`;
      done?.(st); $('#again', el).onclick = () => { q = 0; right = 0; draw(); }; return;
    }
    const it = qs[q], opts = it.o.map((t, j) => ({t, j})).sort(() => Math.random() - .5);
    el.innerHTML = `<div class="mcq"><div class="dots">${qs.map((_, j) => `<i class="${j < q ? 'on' : ''}"></i>`).join('')}</div>
      <h3>${it.q}</h3><div class="opts">${opts.map(o => `<button data-j="${o.j}">${o.t}</button>`).join('')}</div><div class="result" id="res"></div></div>`;
    let locked = false;
    el.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      if (locked) return;
      if (+b.dataset.j === 0) { locked = true; b.classList.add('ok'); right += b.dataset.tried ? 0 : 1; $('#res', el).textContent = 'صحيح ✓'; setTimeout(() => { q++; draw(); }, 900); }
      else { b.classList.add('no'); el.querySelectorAll('.opts button').forEach(x => x.dataset.tried = 1); }
    });
  };
  draw();
};

/* Motion explainer: scenes advance with a click; each scene shows its picture parts and line */
S.ui.motion = (el, svg, lines, {auto = true} = {}) => {
  el.innerHTML = `<div class="motion"><div>${svg}</div><div class="txt">${lines.map(l => `<p>${l}</p>`).join('')}
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="mn">الجملة التالية</button><button class="btn ghost" id="mr">من البداية</button>${sayBtn(lines.join('، '))}</div></div></div>`;
  let k = -1, tm;
  const ps = el.querySelectorAll('.txt p');
  const go = j => {
    k = Math.min(j, lines.length - 1);
    ps.forEach((p, i) => p.classList.toggle('on', i === k));
    el.querySelectorAll('[data-k]').forEach(g => g.classList.toggle('on', +g.dataset.k <= k));
    $('#mn', el).disabled = k >= lines.length - 1;
  };
  $('#mn', el).onclick = () => { clearInterval(tm); go(k + 1); };
  $('#mr', el).onclick = () => { clearInterval(tm); go(0); };
  go(0);
  if (auto) { tm = setInterval(() => k < lines.length - 1 ? go(k + 1) : clearInterval(tm), 3800); S.cleanup = () => clearInterval(tm); }
};

/* Lines that light up one after another (for chanting together) */
S.hem = l => String(l).includes('…') ? String(l).split(/\s*…\s*/).map(x => `<span class="h">${x}</span>`).join('') : l;
S.ui.poem = (el, lines, {title, note} = {}) => {
  el.innerHTML = `${title ? `<h3 class="center" style="font-size:32px;margin-bottom:6px">${title}</h3>` : ''}${note ? `<p class="note center">${note}</p>` : ''}
    <div class="poem">${lines.map(l => `<div>${S.hem(l)}</div>`).join('')}</div>
    <div class="player"><button class="btn gold" id="pp">▶ نردّد معاً</button>${sayBtn(lines.join('. '))}</div>`;
  let tm;
  $('#pp', el).onclick = () => {
    clearInterval(tm); const ds = el.querySelectorAll('.poem div'); let j = 0;
    const step = () => { ds.forEach((d, i) => d.classList.toggle('now', i === j)); if (j++ >= ds.length) clearInterval(tm); };
    step(); tm = setInterval(step, 2600);
  };
  S.cleanup = () => clearInterval(tm);
};

S.ui.qa = (el, items, title = 'المناقشة') => {
  el.innerHTML = `<h3 class="center" style="font-size:32px;margin-bottom:18px">${title}</h3>
    <div class="qa">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
};

/* 3D viewer (three.js, loaded on demand). build(THREE, scene) adds the model. */
let threeP;
const loadThree = () => threeP ||= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload = () => ok(window.THREE); s.onerror = no; document.head.appendChild(s);
});
S.ui.three = (el, build, {hint = 'اسحب لتدوير المجسم · قرّب بإصبعين أو بالأزرار', dist = 9} = {}) => {
  el.innerHTML = `<div class="three"><div class="zb"><button id="zi" aria-label="تكبير">+</button><button id="zo" aria-label="تصغير">−</button><button id="zr" aria-label="دوران تلقائي">⟳</button></div><div class="hint">جارٍ تحميل المجسم…</div></div>`;
  const box = $('.three', el), hintEl = $('.hint', el);
  loadThree().then(THREE => {
    const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); box.prepend(r.domElement);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
    scene.add(new THREE.HemisphereLight(0xfff4dd, 0x30454a, .9));
    const sun = new THREE.DirectionalLight(0xffffff, .8); sun.position.set(6, 10, 4); scene.add(sun);
    const root = new THREE.Group(); scene.add(root); const built = build(THREE, root);
    let yaw = .6, pitch = .38, d = dist, spin = true, alive = true;
    const size = () => { const w = box.clientWidth, h = box.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(box); size();
    const pts = new Map(); let pinch = 0;
    box.onpointerdown = e => { box.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); spin = false; };
    box.onpointermove = e => {
      if (!pts.has(e.pointerId)) return;
      const [x, y] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { yaw -= (e.clientX - x) * .008; pitch = Math.max(-.2, Math.min(1.3, pitch + (e.clientY - y) * .006)); }
      else { const [a, b] = [...pts.values()], dd = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) d = Math.max(dist * .4, Math.min(dist * 2.2, d * pinch / dd)); pinch = dd; }
    };
    box.onpointerup = box.onpointercancel = e => { pts.delete(e.pointerId); pinch = 0; };
    box.onwheel = e => { e.preventDefault(); d = Math.max(dist * .4, Math.min(dist * 2.2, d * (e.deltaY > 0 ? 1.1 : .9))); };
    $('#zi', el).onclick = () => d = Math.max(dist * .4, d * .85);
    $('#zo', el).onclick = () => d = Math.min(dist * 2.2, d * 1.15);
    $('#zr', el).onclick = () => spin = !spin;
    hintEl.textContent = hint;
    const loop = () => {
      if (!alive) return;
      if (spin) yaw += .004;
      built?.tick?.(performance.now() / 1000);
      cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 1, Math.cos(yaw) * Math.cos(pitch) * d);
      cam.lookAt(0, 1, 0); r.render(scene, cam); requestAnimationFrame(loop);
    };
    loop();
    S.cleanup = () => { alive = false; ro.disconnect(); r.dispose(); };
  }).catch(() => { hintEl.textContent = 'تعذّر تحميل المجسم. تأكد من الاتصال بالإنترنت.'; });
};

S.lessonTitle = lessonTitle; S.ui.esc = esc; S.ui.ar = ar; S.ui.sayBtn = sayBtn;
route();
}
