/* مختبر سراج: أجهزة مختبر مجسّمة متحرّكة مبنية بالكود (عدّة ISO)، بدل الإيموجي.
   كلّ جهاز يُبنى في المتصفح من مجسّمات حقيقية: طاولة، أوعية زجاجية، موقد، محرار…
   والقراءة على الشاشة تأتي من النموذج نفسه الذي يحرّك الأجزاء. */
(() => {
const S = window.SIRAJ, K = window.ISO; S.ui = S.ui || {};
const $ = (s, r = document) => r.querySelector(s);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const say = t => S.say?.(t);
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ستايل خاص بالمختبر: ألوان المادة (ماء، لهب، خشب) لأنها هي الموضوع */
document.head.insertAdjacentHTML('beforeend', `<style>
.lab{max-width:760px;margin:0 auto}
.lab .iso-plate{background:var(--anatomy-card);border-radius:18px;box-shadow:var(--anatomy-lift);padding:14px 14px 10px;position:relative}
.lab .lab-head{display:flex;justify-content:space-between;align-items:baseline;font-size:15px;color:var(--anatomy-muted);padding:0 6px}
.lab .lab-head b{color:var(--anatomy-strong);font-size:19px}
.lab .lab-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;font-size:15px;color:var(--anatomy-muted);padding:4px 6px 0}
.lab .lab-read{font-weight:700;color:var(--anatomy-strong);font-size:17px;direction:rtl}
.lab .lab-ctl{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:12px 0 4px}
.lab .lab-ctl button{font:inherit;font-size:17px;padding:8px 14px;border-radius:12px;border:1px solid #0000001a;background:#fff;cursor:pointer;box-shadow:0 1px 2px #0000000f}
.lab .lab-ctl button.on{background:#0E4D4F;color:#fff}
.lab .lab-ctl button:disabled{opacity:.35}
.lab .lab-ctl input[type=range]{width:min(420px,80vw);accent-color:#C4572E}
.lab .lab-say{text-align:center;font-size:21px;min-height:32px;margin:6px 0 0;color:#0E4D4F;font-weight:700}
.lab-water{fill:#4f9fd6;opacity:.30}
.lab-water-top{fill:#8cc4ea;opacity:.45}
.lab-water-line{fill:none;stroke:#2f7fb8;stroke-width:.8;opacity:.8}
.lab-glass{fill:#bfe0f0;opacity:.3}
.lab-glass-edge{fill:none;stroke:#2f6f8f;stroke-width:1.4;opacity:.95}
.lab-glass-shine{fill:none;stroke:#fff;stroke-width:2.2;opacity:.75;stroke-linecap:round}
.lab-wood>.iso-top{fill:#e4b77c}.lab-wood>.iso-shade{fill:#c8935a}.lab-wood>.iso-fill{fill:#d7a46a}
.lab-cork>.iso-top{fill:#d9b98c}.lab-cork>.iso-shade{fill:#b9956a}.lab-cork>.iso-fill{fill:#c9a77b}
.lab-steel>.iso-top{fill:#dfe3e6}.lab-steel>.iso-shade{fill:#9aa3aa}.lab-steel>.iso-fill{fill:#b9c0c5}
.lab-stone>.iso-top{fill:#b7b1a8}.lab-stone>.iso-shade{fill:#7d776f}.lab-stone>.iso-fill{fill:#9a948b}
.lab-plastic>.iso-top{fill:#f6c54a}.lab-plastic>.iso-shade{fill:#d9a420}.lab-plastic>.iso-fill{fill:#e8b532}
.lab-ice>.iso-top{fill:#eef8fd}.lab-ice>.iso-shade{fill:#bfe0ef}.lab-ice>.iso-fill{fill:#d8eef8}
.lab-ice{opacity:.92}
.lab-flame-o{fill:#f2a23a;opacity:.85}.lab-flame-i{fill:#4f7fe0;opacity:.85}
.lab-merc{stroke:#d9412b;stroke-width:2.2;stroke-linecap:round}
.lab-bubble{fill:#fff;stroke:#7fb4d6;stroke-width:.5;opacity:.85}
.lab-steam{fill:none;stroke:#9aa7ad;stroke-width:3;stroke-linecap:round;opacity:.0}
.lab.iso,.lab.iso[data-theme="light"]{--anatomy-card:linear-gradient(180deg,#dcebef 0%,#c9dde3 100%);--anatomy-paper:#e3c79a;--anatomy-face:#eed6ad;--anatomy-top:#f7e6c6;
 --anatomy-shade-0:#9a6f40;--anatomy-shade-1:#b4854f;--anatomy-shade-2:#c99a62;--anatomy-shade-3:#dcb27a;--anatomy-lit-top:#fff4dc;--anatomy-lit-shade:#e2c28e;
 --anatomy-hi:#3a2410;--anatomy-mid:#6e4a26;--anatomy-lo:#9a7448;--anatomy-faint:#b9946a;--anatomy-halo:#24414a;--anatomy-halo-opacity:.45;--anatomy-dot:#1d3238;
 --anatomy-strong:#0E4D4F;--anatomy-muted:#3f5a62;--anatomy-weight:1px}
.lab .iso-plate{background:linear-gradient(180deg,#dcebef 0%,#c4d9df 100%)!important;border:1px solid #9fbcc4}
.lab .lab-ctl button{background:#0E4D4F;color:#fff;border-color:#0E4D4F;font-weight:700}
.lab .lab-ctl label{font-weight:700;color:#0E4D4F}
</style>`);

/* بطاقة الجهاز: رقم ‹مختبر›، عنوان، تلميح، قراءة حيّة */
function plate(el, {title, hint, w = 640, h = 400}) {
  el.innerHTML = `<div class="lab iso" data-theme="light"><div class="iso-plate">
    <div class="lab-head"><span>مختبر سراج</span><b>${title}</b></div>
    <svg class="iso-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"></svg>
    <div class="lab-foot"><span>${hint}</span><span class="lab-read"></span></div></div>
    <div class="lab-ctl"></div><p class="lab-say"></p></div>`;
  const root = $('.lab', el);
  return {root, svg: $('svg', root), ctl: $('.lab-ctl', root), read: t => { const r = $('.lab-read', root); if (r.textContent !== t) r.textContent = t; },
    line: t => { const p = $('.lab-say', root); if (p.textContent !== t) { p.textContent = t; say(t); } }};
}
/* حلقة رسم هادئة تتوقّف خارج الشاشة */
function loop(node, step) {
  let raf = 0, last = 0, vis = true;
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); });
  io.observe(node);
  function tick(t) { raf = 0; if (!node.isConnected) return io.disconnect(); const dt = Math.min(.05, last ? (t - last) / 1000 : 0); last = t; step(dt, t / 1000); if (vis) raf = requestAnimationFrame(tick); else last = 0; }
  raf = requestAnimationFrame(tick);
}
const follow = (v, to, rate, dt) => v + (to - v) * (1 - Math.exp(-rate * dt));

/* أدوات رسم مختصرة */
const kit = P => {
  const at = p => K.iso(p, P), Sd = (paths, o) => K.solidSvg(paths, o), Ln = (d, o) => K.lineSvg(d, o), Dt = (pts, o) => K.dotsSvg(pts, o);
  const cls = (svg, c) => svg.replace('class="iso-solid', `class="iso-solid ${c}`);
  const poly = (pts, c) => `<path class="${c}" d="${K.pathOf(pts.map(at), true)}"/>`;
  return {at, Sd, Ln, Dt, cls, poly};
};

/* طاولة مختبر: سطح خشبي سميك بحافة، أرجل، شريط مسطرة وبراغي */
function bench(P, plan, z = 0) {
  const {Sd, Ln, Dt, at} = kit(P), H = 10, out = [`<path class="iso-halo" d="${K.haloOf(plan, z - H - 26, H, P)}"/>`];
  const legs = K.corners(plan, 14).sort((a, b) => K.depthOf([a[0], a[1], 0], P) - K.depthOf([b[0], b[1], 0], P));
  legs.forEach(([x, y]) => out.push(Sd(K.slabOf({x: x - 4, y: y - 4, w: 8, d: 8, r: 1.5}, z - H - 26, 26, P, 3, .4), {tone: 'lo'})));
  out.push(Sd(K.slabOf(K.insetPlan(plan, 8), z - H - 18, 3, P, 6), {tone: 'lo'}));
  out.push(Sd(K.slabOf(plan, z - H, H, P, 8, 1.4), {tone: 'mid'}));
  out.push(Ln(K.planOutline(K.insetPlan(plan, 6), z, P), {tone: 'faint'}));
  const scr = K.corners(plan, 11); out.push(Ln(scr.map(([x, y]) => K.ring(x, y, 2, z, P, 14)).join(''), {tone: 'lo'}), Dt(scr.map(([x, y]) => at([x, y, z])), {size: .5}));
  const strip = {x: plan.x + 22, y: plan.y + plan.d - 15, w: plan.w - 44, d: 7, r: 1};
  out.push(Sd(K.slabOf(strip, z, .6, P, 3), {tone: 'lo', crease: 'none'}));
  const tk = K.topTicks(strip.x + 4, strip.x + strip.w - 4, 5, 5, strip.y + .8, z + .6, [2, 3.6], P);
  out.push(Ln(tk.minor, {tone: 'lo'}), Ln(tk.major, {tone: 'mid'}));
  return out.join('');
}

/* وعاء زجاجي مستطيل (حوض): نصف خلفي ونصف أمامي ليُرسم المحتوى بينهما */
function tankParts(P, plan, z, h) {
  const {at, poly} = kit(P), {x, y, w, d} = plan, c = [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
  const dep = ([a, b]) => K.depthOf([a, b, 0], P);
  const walls = c.map((p, i) => [p, c[(i + 1) % 4]]).map(([a, b]) => ({a, b, k: dep([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])})).sort((p, q) => p.k - q.k);
  const wall = ({a, b}) => [[...a, z], [...b, z], [...b, z + h], [...a, z + h]];
  const edge = ({a, b}) => `<path class="lab-glass-edge" d="${K.pathOf(wall({a, b}).map(at), true)}"/>`;
  const back = [poly(c.map(p => [...p, z]), 'lab-glass'), ...walls.slice(0, 2).map(w2 => poly(wall(w2), 'lab-glass') + edge(w2))].join('');
  const front = [...walls.slice(2).map(w2 => poly(wall(w2), 'lab-glass') + edge(w2)),
    `<path class="lab-glass-edge" d="${K.pathOf(c.map(p => at([...p, z + h])), true)}"/>`,
    `<path class="lab-glass-shine" d="${K.pathOf([at([x + w * .15, y + d, z + h * .82]), at([x + w * .15, y + d, z + h * .35])])}"/>`].join('');
  return {back, front, water: lvl => {
    const top = c.map(p => [...p, z + lvl]);
    return poly([...c.map(p => [...p, z]), ...top].map(p => p), 'lab-water') /* hull approximated below */;
  }};
}
/* جسم الماء: مجسّم شفاف بسطح علوي */
function waterBox(P, plan, z, lvl) {
  const e = K.slabOf(plan, z, lvl, P, 2);
  return `<path class="lab-water" d="${e.fill}"/><path class="lab-water-top" d="${e.top}"/><path class="lab-water-line" d="${K.planOutline(plan, z + lvl, P, 2)}"/>`;
}

/* ============ 1) يطفو أم يغطس: حوض زجاجي على طاولة، وأجسام بكثافاتها الحقيقية ============ */
const BODIES = [
  {n: 'مكعّب خشب', c: 'lab-wood', rho: .6, s: 22, h: 22},
  {n: 'سدادة فلّين', c: 'lab-cork', rho: .24, s: 18, h: 16, round: 1},
  {n: 'كرة بلاستيك مجوّفة', c: 'lab-plastic', rho: .1, s: 20, h: 20, round: 1},
  {n: 'قطعة حديد', c: 'lab-steel', rho: 7.8, s: 18, h: 12},
  {n: 'حجر', c: 'lab-stone', rho: 2.6, s: 20, h: 14},
  {n: 'مكعّب ثلج', c: 'lab-ice', rho: .92, s: 18, h: 18},
];
S.ui.floatSink = (el, {done} = {}) => {
  const W = 640, H = 400, TANK = {x: -76, y: -42, w: 150, d: 84, r: 0}, TZ = 0, TH = 70, LVL = 50, BENCH = {x: -110, y: -60, w: 270, d: 120, r: 6};
  const P = K.fitProjection([...K.boxCorners(BENCH, -46, 0), [TANK.x, TANK.y, TH + 60], [TANK.x + TANK.w, TANK.y + TANK.d, TH + 60]], W, H, {pad: 26, azimuth: 38});
  const v = plate(el, {title: 'يطفو أم يغطس؟', hint: 'اختر جسماً لتسقطه في الحوض', w: W, h: H});
  const tank = tankParts(P, TANK, TZ, TH);
  const stat = `<g>${bench(P, BENCH)}</g>`;
  /* حامل الأجسام على يمين الحوض */
  const tray = {x: 84, y: -50, w: 56, d: 100, r: 3}, {Sd, Ln, cls} = kit(P);
  const trayArt = Sd(K.slabOf(tray, 0, 3, P, 4, .5), {tone: 'mid'}) + Ln(K.planOutline(K.insetPlan(tray, 4), 3, P), {tone: 'faint'});
  v.svg.innerHTML = stat + `<g>${trayArt}</g><g class="tb">${tank.back}</g><g class="sunk"></g><g class="wat"></g><g class="fl"></g><g>${tank.front}</g><g class="air"></g>`;
  const slot = i => [tray.x + 14 + (i % 2) * 28, tray.y + 18 + Math.floor(i / 2) * 32];
  const body = (b, x, y, z) => {
    if (b.round) { /* أسطوانة قائمة للسدادة والكرة */
      return cls(Sd(K.cylinder(x, y, b.s / 2, z, b.h, P, 28, .6), {tone: 'hi'}), b.c);
    }
    return cls(Sd(K.slabOf({x: x - b.s / 2, y: y - b.s / 2, w: b.s, d: b.s, r: b.c === 'lab-stone' ? 6 : 1.2}, z, b.h, P, b.c === 'lab-stone' ? 6 : 3, .6), {tone: 'hi'}), b.c);
  };
  const st = BODIES.map((b, i) => { const [x, y] = slot(i); return {b, x, y, z: 3, vz: 0, mode: 'tray', i}; });
  let picked = null, splash = 0;
  v.ctl.innerHTML = BODIES.map((b, i) => `<button data-i="${i}">${b.n}</button>`).join('') + '<button data-r>↺ أفرغ الحوض</button>';
  const seen = new Set();
  v.ctl.querySelectorAll('[data-i]').forEach(btn => btn.onclick = () => {
    const s = st[btn.dataset.i]; if (s.mode !== 'tray') return;
    btn.disabled = true; const n = [...st].filter(q => q.mode !== 'tray').length;
    s.mode = 'fall'; s.x = TANK.x + 22 + (n % 3) * 46; s.y = TANK.y + 22 + Math.floor(n / 3) * 36; s.z = TH + 34; s.vz = 0; picked = s;
  });
  v.ctl.querySelector('[data-r]').onclick = () => { st.forEach((s, i) => { const [x, y] = slot(i); Object.assign(s, {x, y, z: 3, vz: 0, mode: 'tray'}); }); v.ctl.querySelectorAll('[data-i]').forEach(b => b.disabled = false); v.line(''); };
  /* فيزياء بسيطة صادقة: الجزء المغمور من الجسم الطافي = كثافته ÷ كثافة الماء */
  const G = 260;
  loop(v.root, dt => {
    for (const s of st) {
      if (s.mode === 'fall' || s.mode === 'water') {
        const b = s.b, bottom = TZ + 2, sub = Math.max(0, Math.min(b.h, LVL - s.z)) / b.h;
        let a = -G; if (sub > 0) { a += G * sub / b.rho; s.mode = 'water'; a -= s.vz * 4; }
        s.vz += a * dt; s.z += s.vz * dt;
        if (s.z <= bottom) { s.z = bottom; s.vz = 0; }
        if (s.mode === 'water' && !s.told && Math.abs(s.vz) < 3 && (s.z <= bottom + .1 || sub < 1)) {
          s.told = 1; const fl = b.rho < 1; seen.add(fl);
          v.line(`${b.n} ${fl ? 'يطفو' : 'يغطس'} — ${fl ? `${ar(Math.round(b.rho * 100))}٪ منه تحت الماء` : 'لأنه أثقل من الماء بحجمه'}`);
          if (seen.size === 2 && st.filter(q => q.told).length >= 3) done?.(3);
        }
      }
      if (s.mode === 'tray') s.told = 0;
    }
    if (picked && picked.z < LVL + 2 && picked.mode === 'water' && !picked.splashed) { picked.splashed = 1; splash = 1; }
    splash = follow(splash, 0, 2.5, dt);
    const ord = q => K.depthOf([q.x, q.y, 0], P);
    const draw = arr => arr.sort((a, b) => ord(a) - ord(b)).map(s => body(s.b, s.x, s.y, s.z)).join('');
    const inTank = st.filter(s => s.mode !== 'tray'), trayArr = st.filter(s => s.mode === 'tray');
    $('.sunk', v.svg).innerHTML = draw(inTank.filter(s => s.z + s.b.h <= LVL - .5 || s.mode === 'fall' && false));
    const lvl = LVL + inTank.reduce((m, s) => m + Math.max(0, Math.min(s.b.h, LVL - s.z)) * s.b.s * s.b.s, 0) / (TANK.w * TANK.d);
    $('.wat', v.svg).innerHTML = waterBox(P, K.insetPlan(TANK, .8), TZ + .8, lvl) +
      (splash > .05 ? `<path class="lab-water-line" style="opacity:${splash}" d="${K.ring(picked.x, picked.y, 14 + (1 - splash) * 30, lvl, P, 40)}"/>` : '');
    $('.fl', v.svg).innerHTML = draw(inTank.filter(s => !(s.z + s.b.h <= LVL - .5)));
    $('.air', v.svg).innerHTML = draw(trayArr);
    const told = inTank.filter(s => s.told);
    v.read(`مستوى الماء ${ar(lvl.toFixed(1))} مم · في الحوض ${ar(inTank.length)}`);
  });
};

/* ============ 2) حالات المادة: كأس زجاجية على حامل فوق موقد، ومحرار يقرأ الحرارة ============ */
/* نموذج صادق: الحرارة ترتفع، تثبت عند ٠ حتى يذوب الثلج، ثم ترتفع، وتثبت عند ١٠٠ والماء يغلي */
S.ui.states = (el, {done} = {}) => {
  const W = 640, H = 420, BENCH = {x: -100, y: -62, w: 200, d: 124, r: 6};
  const C = [0, 0], R = 30, BZ = 64, BH = 66; /* الكأس */
  const P = K.fitProjection([...K.boxCorners(BENCH, -46, 0), [0, 0, BZ + BH + 70], [60, 0, BZ + BH + 70]], W, H, {pad: 22, azimuth: 40});
  const v = plate(el, {title: 'من الثلج إلى البخار', hint: 'حرّك مقبض الموقد', w: W, h: H});
  const {Sd, Ln, Dt, at, cls} = kit(P);
  /* الموقد (بنزن): قاعدة، أنبوب، صمام بمقبض */
  const burner = [Sd(K.cylinder(0, 0, 18, 0, 5, P, 32, .6), {tone: 'mid'}), Ln(K.ring(0, 0, 14, 5, P, 32), {tone: 'faint'}),
    Sd(K.cylinder(0, 0, 5, 5, 14, P, 20), {tone: 'mid'}), Ln(K.sideArc(0, 0, 5, 12, P, 12), {tone: 'lo'}),
    Sd(K.cylinder(0, 0, 6, 19, 2, P, 20), {tone: 'mid'}),
    Sd(K.slabOf({x: 10, y: -3, w: 16, d: 6, r: 2}, 2, 5, P, 3), {tone: 'mid'})].join('');
  /* الحامل ثلاثي الأرجل وشبكة */
  const tri = [0, 1, 2].map(i => { const a = i * 2.094 + .6; return [Math.cos(a) * 34, Math.sin(a) * 34]; });
  const legs = side => tri.filter(([x, y]) => (K.depthOf([x, y, 0], P) > 0) === side)
    .map(([x, y]) => Sd(K.cylinder(x, y, 1.8, 0, BZ - 2, P, 10), {tone: 'mid', crease: 'none'})).join('');
  const gauze = Sd(K.slabOf({x: -36, y: -36, w: 72, d: 72, r: 3}, BZ - 2, 2, P, 4), {tone: 'mid'}) +
    Ln(Array.from({length: 9}, (_, i) => K.lineOnTop([-30 + i * 7.5, -30], [-30 + i * 7.5, 30], BZ, P) + K.lineOnTop([-30, -30 + i * 7.5], [30, -30 + i * 7.5], BZ, P)).join(''), {tone: 'faint'}) +
    Ln(K.ring(0, 0, 16, BZ + .1, P, 30), {tone: 'lo'});
  /* الكأس: ظهر، محتوى، وجه، مع تدريج */
  const glass = K.cylinder(C[0], C[1], R, BZ, BH, P, 48);
  const tickArt = Ln(Array.from({length: 5}, (_, i) => { const z = BZ + 14 + i * 11; const a = Math.PI * .62; return K.pathOf([at([Math.cos(a) * R, Math.sin(a) * R, z]), at([Math.cos(a + .18) * R, Math.sin(a + .18) * R, z])]); }).join(''), {tone: 'mid'});
  /* المحرار: قضيب زجاجي مائل داخل الكأس */
  const TB = [10, -8, BZ + 6], TT = [22, -14, BZ + BH + 58];
  v.svg.innerHTML = bench(P, BENCH) + `<g>${legs(false)}</g><g>${burner}</g><g class="fl"></g><g>${gauze}</g>
    <path class="lab-glass" d="${glass.fill}"/><g class="in"></g>
    <path class="lab-glass-edge" d="${glass.outline}"/><path class="lab-glass-edge" d="${K.ring(0, 0, R, BZ + BH, P, 48)}"/>${tickArt}
    <path class="lab-glass-shine" d="${K.pathOf([at([-R * .7, R * .7, BZ + BH * .85]), at([-R * .7, R * .7, BZ + BH * .25])])}"/>
    <g>${legs(true)}</g><g class="th"></g><g class="stm"></g>`;
  v.ctl.innerHTML = `<label style="font-size:17px">🔥 قوّة اللهب <input type="range" min="0" max="100" value="0" id="pw"></label><button id="rs">↺ ثلج جديد</button>`;
  let T = -10, ice = 1, water = 0, steam = 0, pw = 0, flame = 0, t0 = 0;
  const reset = () => { T = -10; ice = 1; water = 0; };
  $('#rs', v.root).onclick = reset; $('#pw', v.root).oninput = e => pw = +e.target.value / 100;
  const seen = new Set();
  const bubbles = Array.from({length: 14}, (_, i) => ({x: (Math.random() - .5) * 40, y: (Math.random() - .5) * 40, z: Math.random(), s: 1 + Math.random() * 1.6}));
  loop(v.root, (dt, t) => {
    flame = follow(flame, pw, 4, dt);
    const Q = flame * 4 * dt; /* حرارة تدخل الكأس */
    if (ice > 0 && T >= 0) { ice = Math.max(0, ice - Q / 26); water = 1 - ice; T = 0; }
    else if (T < 100) T += Q * (ice > 0 ? 3 : 1.1);
    else { water = Math.max(0, water - Q / 200); T = 100; }
    if (ice > 0 && T > 0) T = 0;
    if (pw === 0 && T > 22) T -= dt * 2;
    const boiling = T >= 99.5 && water > 0 && flame > .05;
    /* اللهب */
    const fh = 8 + flame * 40, fw = 3.5 + flame * 4.5;
    const fp = (hh, ww, jig) => { const [bx, by] = at([0, 0, 21]), [tx, ty] = at([0, 0, 21 + hh]), w = ww * K.cameraOf(P).k, j = Math.sin(t * 11) * jig * K.cameraOf(P).k;
      return `M${bx - w} ${by}C${bx - w} ${by - (by - ty) * .5} ${bx - w * .3 + j} ${ty + (by - ty) * .2} ${tx + j} ${ty}C${bx + w * .3 + j} ${ty + (by - ty) * .2} ${bx + w} ${by - (by - ty) * .5} ${bx + w} ${by}A${w} ${w * .45} 0 0 1 ${bx - w} ${by}Z`; };
    $('.fl', v.svg).innerHTML = flame > .02 ? `<path class="lab-flame-o" style="opacity:${Math.min(.9, flame * 1.5)}" d="${fp(fh, fw, 1.2)}"/><path class="lab-flame-i" d="${fp(fh * .45, fw * .55, .4)}"/>` : '';
    /* المحتوى: ماء + ثلج */
    const lvl = 4 + 36 * water + 10 * ice, base = BZ + 1.2;
    let inn = '';
    if (water > .01) { const w = K.cylinder(0, 0, R - 1.2, base, Math.max(.5, 4 + 36 * water), P, 40);
      inn += `<path class="lab-water" d="${w.fill}"/><path class="lab-water-top" d="${w.top}"/>`; }
    if (ice > .01) { const s = 12 * Math.cbrt(ice); const top = water > .01 ? base + 4 + 36 * water - s * .1 : base;
      [[-10, -6], [8, 4], [-2, 12]].forEach(([x, y], i) => { inn += cls(Sd(K.slabOf({x: x - s / 2, y: y - s / 2, w: s, d: s, r: 2.2}, top - (i === 2 ? 0 : 1), s * .9, P, 3, .5), {tone: 'hi'}), 'lab-ice'); }); }
    if (boiling || (T > 70 && water > 0)) bubbles.forEach(b => { b.z += dt * (boiling ? .9 : .3) * b.s; if (b.z > 1) b.z = 0;
      const p = at([b.x, b.y, base + 2 + b.z * (36 * water)]); inn += `<circle class="lab-bubble" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(b.s * (boiling ? 1.4 : .8)).toFixed(2)}"/>`; });
    $('.in', v.svg).innerHTML = inn;
    /* البخار فوق الكأس */
    steam = follow(steam, boiling ? 1 : T > 80 ? .3 : 0, 1.5, dt);
    $('.stm', v.svg).innerHTML = steam > .02 ? [-10, 0, 10].map((x, i) => { const ph = (t * .6 + i * .33) % 1, z = BZ + BH + 6 + ph * 50;
      const a = at([x, 0, z]), b = at([x + 6 * Math.sin(t * 2 + i), 0, z + 14]), c = at([x, 0, z + 28]);
      return `<path class="lab-steam" style="opacity:${(steam * (1 - ph) * .9).toFixed(2)}" d="M${a}Q${b} ${c}"/>`; }).join('') : '';
    /* المحرار: الزئبق يقرأ T */
    const frac = Math.max(0, Math.min(1, (T + 20) / 130)), mid = [0, 1, 2].map(i => TB[i] + (TT[i] - TB[i]) * (.12 + .8 * frac));
    const ticks = Array.from({length: 14}, (_, i) => { const f = .12 + .8 * (i * 10 + 20) / 130, p = [0, 1, 2].map(j => TB[j] + (TT[j] - TB[j]) * f); return K.pathOf([at(p), at([p[0] + (i % 5 === 3 ? 5 : 3), p[1], p[2]])]); }).join('');
    $('.th', v.svg).innerHTML = `<path class="lab-glass-edge" style="stroke-width:5;stroke:#e9f1f4;opacity:1" d="${K.pathOf([at(TB), at(TT)])}"/>
      <path class="lab-glass-edge" style="stroke-width:5.8;opacity:.6;fill:none" d="${K.pathOf([at(TB), at(TT)])}"/>
      <path class="lab-merc" d="${K.pathOf([at(TB), at(mid)])}"/><circle cx="${at(TB)[0]}" cy="${at(TB)[1]}" r="3.6" fill="#d9412b"/>${Ln(ticks, {tone: 'mid'})}`;
    const state = ice > .02 && water < .05 ? 0 : ice > .02 ? 'm' : boiling ? 2 : water > 0 ? 1 : 3;
    const msg = {0: 'الماء صُلب: ثلج', m: 'الثلج ينصهر… والحرارة ثابتة عند الصفر', 1: 'الماء سائل', 2: 'الماء يغلي ويتحوّل إلى بخار (غاز)', 3: 'تبخّر الماء كلّه!'}[state];
    v.line(msg); if (state !== 'm') seen.add(state); if (seen.has(0) && seen.has(1) && seen.has(2) && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); }
    v.read(`${ar(Math.round(T))} °س · ثلج ${ar(Math.round(ice * 100))}٪ · ماء ${ar(Math.round(water * 100))}٪`);
  });
};
S.lab = {plate, loop, follow, kit, bench, waterBox, tankParts, ar, say};
})();
