/* Siraj — animated story engine: illustrated scenes, characters that talk, synced caption.
   Narration uses TTS only (never for Quran). Without TTS it advances on a reading timer. */
(() => {
const S = window.SIRAJ, $ = (s, r = document) => r.querySelector(s);
S.ui = S.ui || {};
const SK = ['#F1C9A5', '#E2B48C', '#C98E66'];

/* ---------- characters ---------- */
const person = ({kind = 'kid', shirt = '#2B9C9E', hair = '#3B2A20', skin = 0, girl = false, scarf, beard, cane, mood = 'smile', face = 1} = {}) => {
  const big = kind !== 'kid', old = kind === 'old', s = SK[skin];
  const h = big ? 1.25 : 1, R = 30 * h;
  const mouth = mood === 'sad' ? `<path d="M-9 14 Q0 7 9 14" stroke="#5A3A2A" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : mood === 'wow' ? `<ellipse cx="0" cy="13" rx="5" ry="6" fill="#7A3B2E"/>`
    : mood === 'cry' ? `<path d="M-9 15 Q0 8 9 15" stroke="#5A3A2A" stroke-width="3" fill="none"/><path d="M-12 2 q-2 8 0 10" stroke="#6FB7E8" stroke-width="3" fill="none"/>`
    : `<path class="mo" d="M-10 9 Q0 19 10 9" stroke="#5A3A2A" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const head = `<g transform="translate(0,${-150 * h}) scale(${face})">
    ${girl || scarf ? `<path d="M${-R - 6} 6 Q${-R - 8} ${-R - 8} 0 ${-R - 10} Q${R + 8} ${-R - 8} ${R + 6} 6 L${R + 14} ${R + 26} L${-R - 14} ${R + 26}Z" fill="${scarf || '#C4572E'}"/>` : ''}
    ${girl || scarf ? "" : `<ellipse cx="${-R}" cy="4" rx="6" ry="8" fill="${s}"/><ellipse cx="${R}" cy="4" rx="6" ry="8" fill="${s}"/>`}<circle r="${R}" fill="${s}"/><circle r="${R}" fill="url(#stBall)"/><path d="M-2 2q3 5 0 7" stroke="#b97a55" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
    ${girl || scarf ? '' : `<path d="M${-R} -4 Q${-R + 2} ${-R - 6} 0 ${-R - 4} Q${R - 2} ${-R - 6} ${R} -4 Q${R - 10} ${-R + 8} 0 ${-R + 10} Q${-R + 10} ${-R + 8} ${-R} -4Z" fill="${old ? '#D9D4CC' : hair}"/>`}
    <g class="eye"><ellipse cx="-11" cy="-3" rx="4.2" ry="5" fill="#2A1C14"/><ellipse cx="11" cy="-3" rx="4.2" ry="5" fill="#2A1C14"/><circle cx="-9.6" cy="-5" r="1.5" fill="#fff"/><circle cx="12.4" cy="-5" r="1.5" fill="#fff"/></g><path d="M-17 -12q6-4 12-1M5 -13q6-3 12 1" stroke="#3b2a20" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="-19" cy="8" r="5" fill="#E88B7A" opacity=".35"/><circle cx="19" cy="8" r="5" fill="#E88B7A" opacity=".35"/>
    ${beard ? `<path d="M${-R + 4} 4 Q0 ${R + 26} ${R - 4} 4 Q0 ${R} ${-R + 4} 4Z" fill="${old ? '#E8E4DC' : beard}"/>` : ''}
    <g class="mouth">${mouth}</g></g>`;
  const bw = big ? 66 : 50, bh = big ? 92 : 64;
  return `<g class="who">
    <ellipse cx="0" cy="4" rx="${bw * .6}" ry="7" fill="#000" opacity=".12"/>
    <rect x="${-bw / 2 + 6}" y="${-bh * .55}" width="13" height="${bh * .55}" rx="6" fill="#33475B"/><rect x="${bw / 2 - 19}" y="${-bh * .55}" width="13" height="${bh * .55}" rx="6" fill="#33475B"/><ellipse cx="${-bw / 2 + 12}" cy="0" rx="10" ry="5" fill="#3a2a20"/><ellipse cx="${bw / 2 - 12}" cy="0" rx="10" ry="5" fill="#3a2a20"/>
    <path d="M${-bw / 2} ${-bh * .5} Q${-bw / 2} ${-bh - 40 * h} 0 ${-bh - 42 * h} Q${bw / 2} ${-bh - 40 * h} ${bw / 2} ${-bh * .5} ${girl || scarf ? `L${bw / 2 + 8} -4 L${-bw / 2 - 8} -4` : ''}Z" fill="${shirt}"/><path d="M${-bw / 2} ${-bh * .5} Q${-bw / 2} ${-bh - 40 * h} 0 ${-bh - 42 * h} Q${bw / 2} ${-bh - 40 * h} ${bw / 2} ${-bh * .5} ${girl || scarf ? `L${bw / 2 + 8} -4 L${-bw / 2 - 8} -4` : ''}Z" fill="url(#stCyl)"/>
    <g class="arm"><rect x="${bw / 2 - 6}" y="${-bh - 30 * h}" width="13" height="${bh * .7}" rx="6.5" fill="${shirt}"/><rect x="${bw / 2 - 6}" y="${-bh - 30 * h}" width="13" height="${bh * .7}" rx="6.5" fill="url(#stCyl)"/><circle cx="${bw / 2}" cy="${-bh - 30 * h + bh * .7}" r="7" fill="${s}"/></g>
    <rect x="${-bw / 2 - 7}" y="${-bh - 30 * h}" width="13" height="${bh * .7}" rx="6.5" fill="${shirt}"/>
    ${cane ? `<path d="M${-bw / 2 - 2} ${-bh * .4} v${bh * .4}" stroke="#7A5230" stroke-width="5"/>` : ''}
    ${head}</g>`;
};
const cat = () => `<g class="who"><ellipse cx="0" cy="2" rx="26" ry="5" fill="#000" opacity=".12"/><ellipse cx="0" cy="-18" rx="26" ry="16" fill="#E39B4F"/><circle cx="24" cy="-36" r="14" fill="#E39B4F"/><path d="M14 -46 l4 -14 l8 10Z M28 -48 l8 -12 l2 14Z" fill="#E39B4F"/><circle cx="20" cy="-38" r="2.4" fill="#222"/><circle cx="29" cy="-38" r="2.4" fill="#222"/><path d="M-26 -20 q-22 -10 -16 -32" stroke="#E39B4F" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
const sheep = () => `<g class="who"><ellipse cx="0" cy="2" rx="28" ry="5" fill="#000" opacity=".12"/>${[[-14, -26], [0, -32], [14, -26], [-6, -18], [10, -18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#F4F1EA"/>`).join('')}<ellipse cx="28" cy="-30" rx="10" ry="12" fill="#5A4A3E"/><rect x="-14" y="-12" width="6" height="14" fill="#5A4A3E"/><rect x="8" y="-12" width="6" height="14" fill="#5A4A3E"/></g>`;

/* ---------- backgrounds (800x450) ---------- */
const win = (x, y, night) => `<rect x="${x}" y="${y}" width="90" height="80" rx="8" fill="${night ? '#20335A' : '#BFE3EE'}" stroke="#fff" stroke-width="6"/><path d="M${x + 45} ${y} v80 M${x} ${y + 40} h90" stroke="#fff" stroke-width="5"/>`;
const BG = {
  home: `<rect width="800" height="450" fill="#F4E8D2"/><rect y="330" width="800" height="120" fill="#D9C2A0"/><rect y="326" width="800" height="8" fill="#C4A57E"/>${win(90, 90)}${win(600, 90)}<rect x="330" y="150" width="140" height="10" rx="4" fill="#B8862B"/><rect x="350" y="110" width="100" height="40" rx="6" fill="#0E4D4F"/><text x="400" y="138" font-size="20" fill="#E3B451" text-anchor="middle" font-family="Noto Kufi Arabic">بِسْمِ اللّٰه</text><ellipse cx="400" cy="395" rx="300" ry="38" fill="#b0473a" opacity=".9"/><ellipse cx="400" cy="395" rx="270" ry="30" fill="none" stroke="#e8c27a" stroke-width="4" stroke-dasharray="10 8"/><g opacity=".95"><rect x="600" y="262" width="170" height="70" rx="18" fill="#2f6f6a"/><rect x="590" y="232" width="190" height="44" rx="20" fill="#3b847e"/><rect x="584" y="262" width="26" height="60" rx="12" fill="#2a625e"/><rect x="760" y="262" width="26" height="60" rx="12" fill="#2a625e"/><rect x="618" y="270" width="64" height="30" rx="10" fill="#e8c27a"/></g><g><rect x="40" y="250" width="70" height="80" rx="6" fill="#8a5a33"/><rect x="48" y="258" width="54" height="30" rx="4" fill="#a87346"/><rect x="48" y="294" width="54" height="30" rx="4" fill="#a87346"/><path d="M75 250v-40" stroke="#4f8e33" stroke-width="5"/><ellipse cx="62" cy="214" rx="16" ry="8" fill="#6cab4a" transform="rotate(-30 62 214)"/><ellipse cx="88" cy="212" rx="16" ry="8" fill="#5f9e3e" transform="rotate(30 88 212)"/></g>`,
  kitchen: `<rect width="800" height="450" fill="#EAF1EC"/><rect y="330" width="800" height="120" fill="#CFDCD2"/>${win(80, 70)}<rect x="520" y="230" width="260" height="100" fill="#FFFFFF" stroke="#B9CBBF" stroke-width="4"/><rect x="560" y="200" width="60" height="30" rx="8" fill="#8C9BA5"/><path d="M575 200 q5 -20 0 -34 M600 200 q5 -20 0 -34" stroke="#BCC6CC" stroke-width="4" fill="none" opacity=".8"/><circle cx="700" cy="220" r="16" fill="#D23B33"/><path d="M700 204 q4 -8 10 -8" stroke="#3E8A4F" stroke-width="4" fill="none"/>`,
  table: `<rect width="800" height="450" fill="#F6EEDC"/>${win(340, 50)}<rect y="330" width="800" height="120" fill="#DCC9A6"/><rect x="170" y="280" width="460" height="22" rx="10" fill="#9A6A3C"/><rect x="200" y="300" width="14" height="80" fill="#7A5230"/><rect x="586" y="300" width="14" height="80" fill="#7A5230"/><ellipse cx="400" cy="272" rx="80" ry="14" fill="#fff" stroke="#E1D4BC" stroke-width="3"/><ellipse cx="400" cy="262" rx="50" ry="14" fill="#E3B451"/>${[[330, 270], [470, 270]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="7" fill="#fff" stroke="#E1D4BC" stroke-width="2"/>`).join('')}`,
  street: `<rect width="800" height="450" fill="#CFE8F0"/><circle cx="680" cy="80" r="40" fill="#F6D36B"/><rect x="40" y="130" width="160" height="200" fill="#E8D3B0"/>${win(75, 170)}<rect x="560" y="150" width="200" height="180" fill="#E3C79C"/>${win(615, 190)}<path d="M380 330 V200 M380 200 q-40 -10 -60 20 M380 200 q40 -10 60 20 M380 210 q-30 10 -40 40 M380 210 q30 10 40 40" stroke="#3E8A4F" stroke-width="12" fill="none" stroke-linecap="round"/><rect y="330" width="800" height="120" fill="#B9B2A4"/><path d="M0 390 H800" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>`,
  roof: `<rect width="800" height="450" fill="#10233F"/>${Array.from({length: 40}, (_, i) => `<circle class="tw" cx="${(i * 197) % 800}" cy="${(i * 89) % 260}" r="${1 + i % 3}" fill="#FFF6D8" style="animation-delay:${(i % 7) * .4}s"/>`).join('')}<path d="M690 60 a42 42 0 1 0 30 70 a34 34 0 1 1 -30 -70Z" fill="#F6E3A8"/><rect y="340" width="800" height="110" fill="#5B4A3A"/><rect y="330" width="800" height="14" fill="#7A6450"/>`,
  garden: `<rect width="800" height="450" fill="#D8ECF2"/><rect y="300" width="800" height="150" fill="#9FCB7E"/><path d="M0 300 H800" stroke="#7FB360" stroke-width="6"/>${[60, 120, 180, 240, 300].map(x => `<rect x="${x}" y="230" width="10" height="80" fill="#B88A5A"/>`).join('')}<path d="M50 250 H320 M50 280 H320" stroke="#B88A5A" stroke-width="6"/><rect x="520" y="140" width="220" height="170" fill="#EBD8B8"/><path d="M500 150 L630 70 L760 150Z" fill="#C4572E"/>${win(560, 190)}<rect x="660" y="210" width="50" height="100" fill="#8A5A2B"/>`,
  mecca: `<rect width="800" height="450" fill="#F3DDB0"/><circle cx="640" cy="90" r="46" fill="#F7C85C"/><path d="M0 300 Q200 230 400 280 T800 260 V450 H0Z" fill="#E2C18A"/><path d="M0 330 Q250 300 520 330 T800 320 V450 H0Z" fill="#D4AC6E"/><g transform="translate(330 175)"><rect width="140" height="130" fill="#1B1B1B"/><rect y="28" width="140" height="14" fill="#C9A24A"/><rect x="88" y="62" width="26" height="54" fill="#C9A24A"/></g>`,
  pasture: `<rect width="800" height="450" fill="#DDEFF3"/><path d="M0 280 Q200 200 420 260 T800 230 V450 H0Z" fill="#B7D88F"/><path d="M0 340 Q300 300 560 340 T800 330 V450 H0Z" fill="#9CC976"/><circle cx="120" cy="90" r="38" fill="#F6D36B"/><path d="M560 300 c0 -50 30 -60 40 -100 c10 40 40 50 40 100Z" fill="#3E8A4F"/><rect x="596" y="290" width="8" height="40" fill="#7A5230"/>`,
  class: `<rect width="800" height="450" fill="#EEF2EA"/><rect x="120" y="50" width="560" height="190" rx="10" fill="#24463A" stroke="#9A6A3C" stroke-width="12"/><text x="400" y="160" font-size="40" fill="#F3F1E6" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="700">السلامُ عليكم</text><rect y="330" width="800" height="120" fill="#D8CDB6"/>`
};

/* ---------- component ---------- */
const CSS = `<style>
.st-stage .who{transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
.st-stage g.c{transition:transform .9s cubic-bezier(.4,0,.2,1),opacity .6s}
.st-stage g.c.talk .who{animation:st-bob 1.1s ease-in-out infinite}
.st-stage g.c.talk .mouth{animation:st-talk .28s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
.st-stage g.c.wave .arm{animation:st-wave .9s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}
.st-stage .eye{animation:st-blink 4.2s infinite;transform-box:fill-box;transform-origin:center}
.st-stage .tw{animation:st-tw 2.4s ease-in-out infinite}
.st-stage .prop{animation:st-pop .7s cubic-bezier(.3,1.6,.5,1) both}
@keyframes st-bob{50%{transform:translateY(-6px)}}@keyframes st-talk{to{transform:scaleY(.35)}}
@keyframes st-wave{50%{transform:rotate(-55deg)}}@keyframes st-blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes st-tw{50%{opacity:.25}}@keyframes st-pop{from{transform:scale(0);opacity:0}}
</style>`;

S.ui.story = (el, scenes, {title, cast = {}} = {}) => {
  el.innerHTML = `${title ? `<h3 class="center" style="font-size:30px;margin:0 0 10px">${title}</h3>` : ''}
  <div class="story"><svg class="st-stage" viewBox="0 0 800 450" role="img">${CSS}<defs><radialGradient id="stBall" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3a1d0c" stop-opacity=".3"/></radialGradient><linearGradient id="stCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".3" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b1a22" stop-opacity=".35"/></linearGradient><radialGradient id="stLight" cx=".3" cy=".15" r="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b1d1e" stop-opacity=".32"/></radialGradient><linearGradient id="stFloor" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs><g class="bg"></g><rect width="800" height="450" fill="url(#stFloor)" pointer-events="none"/><rect width="800" height="450" fill="url(#stLight)" pointer-events="none"/><g class="props"></g><g class="cast"></g><g class="bub"></g></svg>
  <div class="st-cap"><b class="st-who"></b><p class="st-t"></p></div>
  <div class="st-ctl"><button class="btn ghost" data-a="prev">المشهد السابق</button><button class="btn gold" data-a="play">▶ شغّل القصة</button><button class="btn ghost" data-a="next">المشهد التالي</button><div class="st-dots">${scenes.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div></div></div>`;
  const svg = $('svg', el), bg = $('.bg', svg), props = $('.props', svg), castG = $('.cast', svg), bub = $('.bub', svg);
  const who = $('.st-who', el), tx = $('.st-t', el), play = $('[data-a=play]', el);
  let k = -1, playing = false, timer, token = 0, curBg;
  const nodes = {};
  const place = (id, x, flip) => `translate(${x}px, 400px) scale(${flip ? -1 : 1}, 1)`;
  const show = i => {
    k = Math.max(0, Math.min(i, scenes.length - 1));
    const sc = scenes[k];
    if (sc.bg !== curBg) { curBg = sc.bg; bg.innerHTML = BG[sc.bg] || ''; }
    props.innerHTML = sc.props || '';
    const on = sc.on || {};
    Object.keys(nodes).forEach(id => { if (!(id in on)) nodes[id].style.opacity = 0; });
    Object.entries(on).forEach(([id, p]) => {
      const [x, flip, mood] = Array.isArray(p) ? p : [p];
      const def = cast[id];
      const fresh = !nodes[id] || nodes[id].dataset.mood !== (mood || '');
      if (fresh) {
        const g = nodes[id] || document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'c'); g.dataset.mood = mood || '';
        g.innerHTML = def.draw ? def.draw() : person({...def, mood: mood || def.mood});
        if (!nodes[id]) { g.style.transform = place(id, x < 400 ? -120 : 920, flip); castG.append(g); nodes[id] = g; g.getBoundingClientRect(); }
      }
      const g = nodes[id]; g.style.opacity = 1; g.style.transform = place(id, x, flip);
      g.classList.toggle('talk', sc.say === id); g.classList.toggle('wave', (sc.wave || []).includes(id));
    });
    const sp = sc.say && cast[sc.say];
    who.textContent = sp && !sc.t.startsWith(sp.name) ? sp.name + ':' : (sp ? '' : 'الراوي:');
    who.style.color = sp?.shirt || 'var(--teal)';
    tx.textContent = sc.t;
    // speech bubble above the speaker
    bub.innerHTML = '';
    if (sp && on[sc.say] != null) {
      const x = Array.isArray(on[sc.say]) ? on[sc.say][0] : on[sc.say];
      const bx = Math.max(110, Math.min(690, x)), top = sp.kind && sp.kind !== 'kid' ? 120 : 160;
      bub.innerHTML = `<g class="prop"><path d="M${bx - 100} ${top - 78} h200 a14 14 0 0 1 14 14 v46 a14 14 0 0 1 -14 14 h-86 l-14 18 l-6 -18 h-94 a14 14 0 0 1 -14 -14 v-46 a14 14 0 0 1 14 -14Z" fill="#fff" stroke="#0E4D4F" stroke-width="3"/><text x="${bx}" y="${top - 38}" font-size="22" font-family="Noto Naskh Arabic" font-weight="700" text-anchor="middle" fill="#14302F">${sc.b || '…'}</text></g>`;
    }
    el.querySelectorAll('.st-dots i').forEach((d, j) => d.classList.toggle('on', j <= k));
    $('[data-a=next]', el).disabled = k >= scenes.length - 1; $('[data-a=prev]', el).disabled = k <= 0;
  };
  const stop = () => { playing = false; token++; clearTimeout(timer); play.textContent = '▶ شغّل القصة'; };
  const run = async () => {
    const my = ++token, t0 = Date.now();
    const spoke = await S.say((scenes[k].say ? cast[scenes[k].say].name + ': ' : '') + scenes[k].t);
    if (my !== token) return;
    const min = Math.max(3500, scenes[k].t.length * 75) - (Date.now() - t0);
    timer = setTimeout(() => { if (my !== token) return; if (k < scenes.length - 1) { show(k + 1); run(); } else stop(); }, spoke ? 700 : Math.max(400, min));
  };
  play.onclick = () => { if (playing) return stop(); playing = true; play.textContent = '⏸ إيقاف'; if (k >= scenes.length - 1) show(0); run(); };
  $('[data-a=next]', el).onclick = () => { const p = playing; stop(); show(k + 1); if (p) play.click(); };
  $('[data-a=prev]', el).onclick = () => { const p = playing; stop(); show(k - 1); if (p) play.click(); };
  el.querySelectorAll('.st-dots i').forEach(d => d.onclick = () => { stop(); show(+d.dataset.i); });
  svg.onclick = () => { if (!playing && k < scenes.length - 1) show(k + 1); };
  show(0);
  const prev = S.cleanup; S.cleanup = () => { prev?.(); stop(); };
};

/* a single illustrated "explainer card" rows: tap each to light + read */
S.ui.points = (el, items, {title, icon = '◆'} = {}) => {
  el.innerHTML = `${title ? `<h3 class="center" style="font-size:32px;margin:0 0 16px">${title}</h3>` : ''}<div class="points">${items.map(([ic, t], i) => `<button class="pt" style="animation-delay:${i * .12}s"><span class="ic">${ic || icon}</span><span>${t}</span></button>`).join('')}</div>`;
  el.querySelectorAll('.pt').forEach((b, i) => b.onclick = () => { el.querySelectorAll('.pt').forEach(x => x.classList.remove('on')); b.classList.add('on'); S.say(items[i][1]); });
};

/* true / false sort (✓ / ✗) */
S.ui.judge = (el, items, {title, done} = {}) => {
  let right = 0, n = 0;
  el.innerHTML = `<h3 class="center" style="font-size:30px;margin:0 0 16px">${title || 'صواب أم خطأ؟'}</h3><div class="judge">${items.map(([t], i) => `<div class="jr" data-i="${i}"><span>${t}</span><button class="ok">✓</button><button class="no">✗</button></div>`).join('')}</div><p class="note center jres"></p>`;
  el.querySelectorAll('.jr').forEach(r => r.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (r.dataset.done) return; r.dataset.done = 1; n++;
    const good = items[+r.dataset.i][1] === b.classList.contains('ok');
    if (good) right++; r.classList.add(good ? 'good' : 'bad'); b.classList.add('pick');
    if (n === items.length) { const st = right === n ? 3 : right >= n * .6 ? 2 : 1; $('.jres', el).textContent = `أحسنت! ${right} من ${n}`; done?.(st); }
  }));
};

S.story = {person, cat, sheep, BG};
})();
