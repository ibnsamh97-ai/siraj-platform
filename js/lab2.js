/* مختبر سراج — الدفعة الثانية: الدائرة الكهربائية، توصيل الحرارة، المغناطيس، المنحدر، الذوبان، المحرار */
(() => {
const S = window.SIRAJ, K = window.ISO, L = S.lab, $ = (s, r = document) => r.querySelector(s);
const {plate, loop, follow, kit, bench, ar} = L;
document.head.insertAdjacentHTML('beforeend', `<style>
.lab-wire{fill:none;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.lab-wire.r{stroke:#c8402f}.lab-wire.k{stroke:#2b2b2e}.lab-wire-hi{fill:none;stroke:#fff;stroke-width:.9;opacity:.45;stroke-linecap:round}
.lab-copper>.iso-top{fill:#e9b07a}.lab-copper>.iso-shade{fill:#b8764a}.lab-copper>.iso-fill{fill:#cf915e}
.lab-red>.iso-top{fill:#e26a5c}.lab-red>.iso-shade{fill:#a83a2f}.lab-red>.iso-fill{fill:#c94c3f}
.lab-blue>.iso-top{fill:#6d9fe0}.lab-blue>.iso-shade{fill:#3f6fb6}.lab-blue>.iso-fill{fill:#5585cc}
.lab-dark>.iso-top{fill:#4a4a50}.lab-dark>.iso-shade{fill:#26262a}.lab-dark>.iso-fill{fill:#333338}
.lab-sponge>.iso-top{fill:#f3dc6a}.lab-sponge>.iso-shade{fill:#cdb03a}.lab-sponge>.iso-fill{fill:#e2c650}
.lab-cloth>.iso-top{fill:#e9a3b8}.lab-cloth>.iso-shade{fill:#c07088}.lab-cloth>.iso-fill{fill:#d88aa0}
.lab-wax{fill:#f4e6b0;stroke:#c9a45a;stroke-width:.6}
.lab-glow{fill:url(#labGlow)}
.lab-carpet>.iso-top{fill:#b85c7a}.lab-sand>.iso-top{fill:#e8d29a}.lab-icef>.iso-top{fill:#dff1fa}.lab-woodf>.iso-top{fill:#d9ad74}
.lab-grain{fill:#fff;stroke:#9aa;stroke-width:.3}
</style>`);
const glowDef = `<defs><radialGradient id="labGlow"><stop offset="0" stop-color="#fff6b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd84a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>`;
const byDepth = (P, arr, f) => arr.sort((a, b) => K.depthOf(f(a), P) - K.depthOf(f(b), P));
/* سلك معزول بين نقاط عالمية، بلونه */
const wire = (P, pts, c) => { const d = K.pathOf(pts.map(p => K.iso(p, P))); return `<path class="lab-wire ${c}" d="${d}"/><path class="lab-wire-hi" d="${d}"/>`; };
/* مصباح زجاجي على قاعدة: كرة زجاج وفتيل، يتوهّج حسب b */
const bulb = (P, [x, y], z, b) => { const {Sd, Ln, at} = kit(P), k = K.cameraOf(P).k, c = at([x, y, z + 30]), r = 11 * k;
  return Sd(K.slabOf({x: x - 12, y: y - 12, w: 24, d: 24, r: 3}, z, 5, P, 4, .5), {tone: 'mid'}) + Sd(K.cylinder(x, y, 6.5, z + 5, 12, P, 24), {tone: 'mid'}) +
    Ln([8, 11, 14].map(h => K.sideArc(x, y, 6.5, z + 5 + h * .8, P, 14)).join(''), {tone: 'lo'}) +
    (b > .02 ? `<circle class="lab-glow" cx="${c[0]}" cy="${c[1]}" r="${(r * (2.2 + b * 2.4)).toFixed(1)}" style="opacity:${b.toFixed(2)}"/>` : '') +
    `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${b > .02 ? `rgba(255,240,170,${.35 + b * .6})` : '#eef5f8'}" stroke="#8fb0c0" stroke-width=".8" fill-opacity="${b > .02 ? 1 : .55}"/>
     <path d="M${c[0] - r * .35} ${c[1] + r * .5}L${c[0] - r * .2} ${c[1] - r * .1}Q${c[0]} ${c[1] - r * .45} ${c[0] + r * .2} ${c[1] - r * .1}L${c[0] + r * .35} ${c[1] + r * .5}" fill="none" stroke="${b > .02 ? '#ff9a1f' : '#777'}" stroke-width="${b > .02 ? 1.4 : .8}"/>
     <path d="M${c[0] - r * .55} ${c[1] - r * .35}A${r * .7} ${r * .7} 0 0 1 ${c[0] - r * .1} ${c[1] - r * .7}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`; };
/* محرار زجاجي من نقطة a إلى b، يقرأ T بين lo و hi */
const thermometer = (P, a, b, T, lo = -10, hi = 110) => { const {at, Ln} = kit(P), f = Math.max(0, Math.min(1, (T - lo) / (hi - lo))), m = a.map((v, i) => v + (b[i] - v) * (.1 + .85 * f));
  const tk = Array.from({length: 12}, (_, i) => { const g = .1 + .85 * (i * 10) / (hi - lo) + .85 * (0 - lo) / (hi - lo), p = a.map((v, j) => v + (b[j] - v) * g); return K.pathOf([at(p), at([p[0] + (i % 5 === 0 ? 5 : 3), p[1], p[2]])]); }).join('');
  return `<path d="${K.pathOf([at(a), at(b)])}" stroke="#e9f1f4" stroke-width="6" stroke-linecap="round"/><path d="${K.pathOf([at(a), at(b)])}" stroke="#7fa9bf" stroke-width="6.8" stroke-linecap="round" fill="none" opacity=".35"/>
    <path class="lab-merc" d="${K.pathOf([at(a), at(m)])}"/><circle cx="${at(a)[0]}" cy="${at(a)[1]}" r="3.8" fill="#d9412b"/>${Ln(tk, {tone: 'mid'})}`; };
/* كأس زجاجية أسطوانية: خلف، ماء، وجه */
const beaker = (P, [x, y], z, R, H, lvl, tint = 0) => { const {at} = kit(P), g = K.cylinder(x, y, R, z, H, P, 40); let w = '';
  if (lvl > .5) { const c = K.cylinder(x, y, R - 1, z + .8, lvl, P, 36); w = `<path class="lab-water" d="${c.fill}" ${tint ? `style="fill:${tint}"` : ''}/><path class="lab-water-top" d="${c.top}" ${tint ? `style="fill:${tint}"` : ''}/>`; }
  return {back: `<path class="lab-glass" d="${g.fill}"/>`, water: w, front: `<path class="lab-glass-edge" d="${g.outline}"/><path class="lab-glass-edge" d="${K.ring(x, y, R, z + H, P, 40)}"/>
    <path class="lab-glass-shine" d="${K.pathOf([at([x - R * .7, y + R * .7, z + H * .85]), at([x - R * .7, y + R * .7, z + H * .3])])}"/>`}; };
Object.assign(L, {wire, bulb, thermometer, beaker, glowDef, byDepth});

/* ============ الدائرة الكهربائية: بطاريتان، مفتاح، مصباح، وفجوة اختبار بملقطين ============ */
const MATS = [['ملعقة معدن', 1, 'lab-steel', 'spoon'], ['مسمار حديد', 1, 'lab-steel', 'nail'], ['سلك نحاس', 1, 'lab-copper', 'rod'],
  ['قلم خشب', 0, 'lab-wood', 'rod'], ['ممحاة', 0, 'lab-cloth', 'block'], ['إسفنجة', 0, 'lab-sponge', 'block'], ['مسطرة بلاستيك', 0, 'lab-blue', 'flat']];
const matSolid = (P, m, x, y, z) => { const {Sd, cls} = kit(P), c = m[2];
  if (m[3] === 'block') return cls(Sd(K.slabOf({x: x - 9, y: y - 6, w: 18, d: 12, r: 2}, z, 7, P, 3, .5), {tone: 'hi'}), c);
  if (m[3] === 'flat') return cls(Sd(K.slabOf({x: x - 20, y: y - 3.5, w: 40, d: 7, r: 1}, z, 1.4, P, 2), {tone: 'hi'}), c);
  if (m[3] === 'spoon') return cls(Sd(K.slabOf({x: x - 20, y: y - 1.5, w: 28, d: 3, r: 1}, z, 1.2, P, 2), {tone: 'hi'}), c) + cls(Sd(K.slabOf({x: x + 6, y: y - 5, w: 14, d: 10, r: 4.5}, z, 2.2, P, 6), {tone: 'hi'}), c);
  if (m[3] === 'nail') return cls(Sd(K.slabOf({x: x - 18, y: y - 1.2, w: 36, d: 2.4, r: .6}, z, 2.4, P, 2), {tone: 'hi'}), c) + cls(Sd(K.slabOf({x: x - 20, y: y - 3, w: 3, d: 6, r: 1}, z, 3, P, 2), {tone: 'hi'}), c);
  return cls(Sd(K.slabOf({x: x - 20, y: y - 2, w: 40, d: 4, r: 1.6}, z, 3, P, 3), {tone: 'hi'}), c); };
S.ui.circuit = (el, {done} = {}) => {
  const W = 640, H = 400, B = {x: -120, y: -66, w: 240, d: 132, r: 6};
  const P = K.fitProjection([...K.boxCorners(B, -36, 0), [60, -30, 60], [-100, 40, 30]], W, H, {pad: 20, azimuth: 38});
  const v = plate(el, {title: 'متى يضيء المصباح؟', hint: 'أغلق المفتاح، وضع مادّة بين الملقطين', w: W, h: H});
  const {Sd, Ln, Dt, at, cls} = kit(P);
  /* لوح الدائرة الخشبي */
  const board = {x: -100, y: -50, w: 200, d: 100, r: 4};
  const BAT = [{x: -86, y: -40}, {x: -86, y: -22}], SW = [-10, 30], BU = [64, -24], GAP = [[16, 24], [56, 24]];
  const battery = ({x, y}) => 
    cls(Sd(K.slabOf({x, y, w: 46, d: 12, r: 5.8}, 3, 12, P, 8, .4), {tone: 'hi'}), 'lab-dark') + cls(Sd(K.slabOf({x: x + 30, y, w: 16, d: 12, r: 5.8}, 3, 12, P, 8), {tone: 'hi'}), 'lab-copper') +
    Sd(K.slabOf({x: x + 46, y: y + 3.5, w: 3, d: 5, r: 1.5}, 6.5, 5, P, 3), {tone: 'mid'});
  const holder = Sd(K.slabOf({x: -92, y: -46, w: 62, d: 38, r: 2}, 3, 3, P, 3, .4), {tone: 'lo'}) + Sd(K.slabOf({x: -92, y: -46, w: 3, d: 38, r: 1}, 6, 9, P, 2), {tone: 'mid'}) + Sd(K.slabOf({x: -33, y: -46, w: 3, d: 38, r: 1}, 6, 9, P, 2), {tone: 'mid'});
  const terminal = ([x, y]) => Sd(K.cylinder(x, y, 3.4, 3, 3, P, 16), {tone: 'mid'}) + Sd(K.cylinder(x, y, 1.6, 6, 3, P, 12), {tone: 'hi'});
  const clip = ([x, y], dir) => cls(Sd(K.slabOf({x: x - 6 * dir - (dir > 0 ? 0 : 0), y: y - 3, w: 12, d: 6, r: 1.5}, 3, 5, P, 3, .4), {tone: 'hi'}), dir > 0 ? 'lab-red' : 'lab-dark') +
    cls(Sd(K.slabOf({x: x + (dir > 0 ? 4 : -9), y: y - 2.5, w: 5, d: 5, r: .8}, 4, 3, P, 2), {tone: 'hi'}), 'lab-steel');
  const wires = wire(P, [[-30, -40, 9], [-20, -40, 9], [-20, 30, 4], [-22, 30, 4]], 'r') +
    wire(P, [[2, 30, 4], [10, 30, 4], [10, 24, 6], [12, 24, 6]], 'r') +
    wire(P, [[60, 24, 6], [70, 24, 4], [70, -10, 4], [64, -12, 6]], 'k') +
    wire(P, [[56, -24, 4], [40, -40, 4], [-36, -56, 4], [-94, -56, 4], [-94, -22, 9], [-89, -22, 9]], 'k');
  v.svg.innerHTML = glowDef + bench(P, B) + `<g>${Sd(K.slabOf(board, 0, 3, P, 4, .6), {tone: 'mid'})}${Ln(K.planOutline(K.insetPlan(board, 5), 3, P), {tone: 'faint'})}
    ${Dt(K.corners(board, 6).map(([x, y]) => at([x, y, 3])), {size: .55})}${holder}${BAT.map(battery).join('')}${[[-24, 30], [8, 30]].map(terminal).join('')}${wires}
    ${clip(GAP[0], 1)}${clip(GAP[1], -1)}</g><g class="sw"></g><g class="mat"></g><g class="bl"></g><g class="tray"></g>`;
  v.ctl.innerHTML = `<button id="swb">المفتاح: مفتوح</button>` + MATS.map((m, i) => `<button data-i="${i}">${m[0]}</button>`).join('') + `<button data-i="-1">أزل المادّة</button>`;
  let on = 0, lever = 0, mat = -1, glow = 0; const tried = new Map();
  $('#swb', v.root).onclick = () => { on ^= 1; $('#swb', v.root).textContent = 'المفتاح: ' + (on ? 'مغلق' : 'مفتوح'); $('#swb', v.root).classList.toggle('on', !!on); };
  v.ctl.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { mat = +b.dataset.i; v.ctl.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b && mat >= 0)); });
  loop(v.root, dt => {
    lever = follow(lever, on, 10, dt);
    const ang = (1 - lever) * .7, [sx, sy] = SW;
    const lv = [[sx - 14, sy, 6], [sx - 14 + 26 * Math.cos(ang), sy, 6 + 26 * Math.sin(ang)]];
    $('.sw', v.svg).innerHTML = Sd(K.slabOf({x: sx - 20, y: sy - 6, w: 40, d: 12, r: 2}, 3, 3, P, 3, .4), {tone: 'lo'}) + Sd(K.cylinder(sx - 14, sy, 2.4, 6, 2, P, 12), {tone: 'mid'}) + Sd(K.cylinder(sx + 12, sy, 2.4, 6, 2, P, 12), {tone: 'mid'}) +
      `<path d="${K.pathOf(lv.map(at))}" stroke="#9aa3aa" stroke-width="3.2" stroke-linecap="round"/><path d="${K.pathOf(lv.map(at))}" stroke="#fff" stroke-width=".8" opacity=".5"/>` +
      cls(Sd(K.slabOf({x: lv[1][0] - 3, y: sy - 3, w: 6, d: 6, r: 2.5}, lv[1][2] - 1, 4, P, 4), {tone: 'hi'}), 'lab-red');
    const m = MATS[mat], closed = on && m && m[1];
    glow = follow(glow, closed ? 1 : 0, 8, dt);
    $('.mat', v.svg).innerHTML = m ? matSolid(P, m, 36, 24, 8) : '';
    $('.bl', v.svg).innerHTML = bulb(P, BU, 3, glow);
    const st = !on ? 'المفتاح مفتوح: الدائرة مقطوعة' : !m ? 'لا شيء بين الملقطين: الدائرة مقطوعة' : m[1] ? `${m[0]} يوصل الكهرباء — أضاء المصباح` : `${m[0]} لا يوصل الكهرباء — المصباح مطفأ`;
    v.line(st); v.read(closed ? 'التيار يمرّ' : 'لا تيار');
    if (on && m && !tried.has(m[0])) { tried.set(m[0], m[1]); if (tried.size >= 4 && [...tried.values()].includes(1) && [...tried.values()].includes(0) && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); } }
  });
};

/* ============ توصيل الحرارة: قضيب على حامل، كرات شمع، وموقد عند طرفه ============ */
/* نموذج: انتشار حرارة على قضيب بـ ٤٠ خلية، والشمع يسقط حين تتجاوز خليّته ٥٥° */
S.ui.conduct = (el, {done} = {}) => {
  const W = 640, H = 380, B = {x: -130, y: -50, w: 260, d: 100, r: 6}, RZ = 56, X0 = -90, X1 = 100;
  const P = K.fitProjection([...K.boxCorners(B, -36, 0), [X0, 0, RZ + 20], [X1, 0, RZ + 10]], W, H, {pad: 20, azimuth: 30});
  const v = plate(el, {title: 'أيّ المواد توصل الحرارة؟', hint: 'اختر القضيب، ثمّ أشعل الموقد', w: W, h: H});
  const {Sd, Ln, at, cls} = kit(P);
  const RODS = {metal: ['حديد', 'lab-steel', 1.0], copper: ['نحاس', 'lab-copper', 2.2], wood: ['خشب', 'lab-wood', .02], plastic: ['بلاستيك', 'lab-blue', .03]};
  let rod = 'metal', fire = 0, flame = 0, T = new Float32Array(40).fill(20), beads = [0, 1, 2, 3, 4].map(i => ({x: -40 + i * 30, z: RZ - 4, vz: 0, off: 0}));
  const stand = x => Sd(K.slabOf({x: x - 10, y: -12, w: 20, d: 24, r: 2}, 0, 4, P, 3, .4), {tone: 'mid'}) + Sd(K.cylinder(x, 0, 2.2, 4, RZ + 2, P, 12), {tone: 'mid', crease: 'none'}) + Sd(K.slabOf({x: x - 5, y: -5, w: 10, d: 10, r: 1.5}, RZ - 4, 10, P, 3, .4), {tone: 'mid'});
  v.svg.innerHTML = bench(P, B) + `<g>${stand(X1 - 10)}</g><g class="bn"></g><g class="rd"></g><g class="bd"></g><g>${stand(X0 + 24)}</g>`;
  v.ctl.innerHTML = Object.entries(RODS).map(([k, r]) => `<button data-r="${k}" class="${k === rod ? 'on' : ''}">قضيب ${r[0]}</button>`).join('') + `<button id="fi">أشعل الموقد</button>`;
  const reset = () => { T.fill(20); beads.forEach(b => { b.z = RZ - 4; b.vz = 0; b.off = 0; }); };
  v.ctl.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { rod = b.dataset.r; reset(); v.ctl.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#fi', v.root).onclick = () => { fire ^= 1; $('#fi', v.root).classList.toggle('on', !!fire); $('#fi', v.root).textContent = fire ? 'أطفئ الموقد' : 'أشعل الموقد'; };
  const tested = new Set();
  loop(v.root, (dt, t) => {
    flame = follow(flame, fire, 4, dt); const kd = RODS[rod][2];
    for (let s = 0; s < 6; s++) { const h = dt / 6, n = T.slice(); for (let i = 0; i < 40; i++) { const l = T[Math.max(0, i - 1)], r = T[Math.min(39, i + 1)]; n[i] += kd * 30 * (l + r - 2 * T[i]) * h - (T[i] - 20) * .02 * h; }
      if (flame > .1) n[0] += (400 - n[0]) * flame * 1.5 * h; T = n; }
    const cell = x => Math.max(0, Math.min(39, Math.round((x - X0) / (X1 - X0) * 39)));
    beads.forEach(b => { if (!b.off && T[cell(b.x)] > 55) b.off = 1; if (b.off) { b.vz -= 300 * dt; b.z = Math.max(3, b.z + b.vz * dt); if (b.z === 3) b.vz = 0; } });
    /* موقد صغير تحت الطرف */
    const bx = X0 + 4; const [px, py] = at([bx, 0, 18]), k = K.cameraOf(P).k, fh = (8 + flame * 32) * k, fw = (3 + flame * 3) * k;
    $('.bn', v.svg).innerHTML = Sd(K.cylinder(bx, 0, 12, 0, 4, P, 24, .5), {tone: 'mid'}) + Sd(K.cylinder(bx, 0, 4, 4, 13, P, 16), {tone: 'mid'}) +
      (flame > .03 ? `<path class="lab-flame-o" style="opacity:${Math.min(.9, flame * 1.4)}" d="M${px - fw} ${py}C${px - fw} ${py - fh * .5} ${px} ${py - fh * .8} ${px + Math.sin(t * 11) * k} ${py - fh}C${px} ${py - fh * .8} ${px + fw} ${py - fh * .5} ${px + fw} ${py}Z"/><path class="lab-flame-i" d="M${px - fw * .5} ${py}Q${px} ${py - fh * .9} ${px + fw * .5} ${py}Z"/>` : '');
    /* القضيب ملوّن بحرارته: كل خلية قطعة */
    let rd;
    rd = cls(Sd(K.slabOf({x: X0, y: -3, w: X1 - X0, d: 6, r: 2.9}, RZ, 6, P, 8), {tone: 'hi'}), RODS[rod][1]);
    const glowPts = []; for (let i = 0; i < 40; i += 1) { const h = Math.max(0, Math.min(1, (T[i] - 60) / 300)); if (h > .02) { const x0 = X0 + i / 39 * (X1 - X0); glowPts.push(`<path d="${K.pathOf([at([x0, 0, RZ + 6.2]), at([x0 + (X1 - X0) / 39, 0, RZ + 6.2])])}" stroke="rgb(255,${Math.round(150 - h * 100)},40)" stroke-width="${(5 * k).toFixed(1)}" opacity="${(h * .8).toFixed(2)}" stroke-linecap="round"/>`); } }
    $('.rd', v.svg).innerHTML = rd + glowPts.join('');
    $('.bd', v.svg).innerHTML = beads.map(b => { const c = at([b.x, 0, b.z]); return `<ellipse class="lab-wax" cx="${c[0]}" cy="${c[1] + (b.off ? 0 : 1)}" rx="${(4.4 * k).toFixed(1)}" ry="${(4 * k).toFixed(1)}"/>`; }).join('');
    const fell = beads.filter(b => b.off).length, Tend = T[39];
    v.read(`حرارة الطرف البعيد ${ar(Math.round(Tend))}° · سقط ${ar(fell)} من ٥`);
    if (fire && flame > .5) { if (fell === 5 || (RODS[rod][2] < .1 && T[0] > 300)) { tested.add(rod); }
      v.line(fell ? `سقطت ${ar(fell)} كرات: ${RODS[rod][0]} يوصل الحرارة${RODS[rod][2] > 2 ? ' بسرعة كبيرة' : ''}` : RODS[rod][2] < .1 ? `${RODS[rod][0]} لا يوصل الحرارة: الكرات باقية` : 'الحرارة تسري في القضيب…'); }
    else v.line('');
    if (tested.size >= 2 && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); }
  });
};

/* ============ المغناطيس: مغناطيس حدوة يُسحب فوق أشياء على الطاولة ============ */
const MAGI = [['مشبك ورق', 1, 'lab-steel', 'nail'], ['مسمار حديد', 1, 'lab-steel', 'nail'], ['ملعقة حديد', 1, 'lab-steel', 'spoon'], ['قلم خشب', 0, 'lab-wood', 'rod'],
  ['ممحاة', 0, 'lab-cloth', 'block'], ['قطعة نحاس', 0, 'lab-copper', 'block'], ['مسطرة بلاستيك', 0, 'lab-blue', 'flat'], ['إسفنجة', 0, 'lab-sponge', 'block']];
S.ui.magnet = (el, {done} = {}) => {
  const W = 640, H = 400, B = {x: -120, y: -70, w: 240, d: 140, r: 6};
  const P = K.fitProjection([...K.boxCorners(B, -36, 0), ...K.boxCorners(B, 0, 82)], W, H, {pad: 20, azimuth: 40});
  const v = plate(el, {title: 'ماذا يجذب المغناطيس؟', hint: 'اسحب المغناطيس فوق الأشياء', w: W, h: H});
  const {Sd, Ln, at, cls} = kit(P);
  const items = MAGI.map((m, i) => ({m, x: -80 + (i % 4) * 52, y: -36 + Math.floor(i / 4) * 64, z: 0, stuck: 0, vz: 0}));
  const M = {x: -40, y: 0, z: 34, tx: -40, ty: 0};
  v.svg.innerHTML = bench(P, B) + `<g class="it"></g><g class="mg"></g>`;
  /* السحب: نحوّل نقطة الشاشة إلى أرضية الطاولة */
  const toFloor = (sx, sy) => { const r = v.svg.getBoundingClientRect(), vb = v.svg.viewBox.baseVal, X = (sx - r.left) * vb.width / r.width, Y = (sy - r.top) * vb.height / r.height;
    const o = at([0, 0, M.z]), ex = at([1, 0, M.z]), ey = at([0, 1, M.z]), ax = [ex[0] - o[0], ex[1] - o[1]], ay = [ey[0] - o[0], ey[1] - o[1]], det = ax[0] * ay[1] - ax[1] * ay[0];
    const dx = X - o[0], dy = Y - o[1]; return [(dx * ay[1] - dy * ay[0]) / det, (ax[0] * dy - ax[1] * dx) / det]; };
  let drag = 0; v.svg.style.touchAction = 'none';
  v.svg.onpointerdown = e => { drag = 1; v.svg.setPointerCapture(e.pointerId); [M.tx, M.ty] = toFloor(e.clientX, e.clientY); };
  v.svg.onpointermove = e => { if (drag) [M.tx, M.ty] = toFloor(e.clientX, e.clientY); };
  v.svg.onpointerup = () => drag = 0;
  v.ctl.innerHTML = `<button id="dr">أسقط ما علق ↓</button>`;
  $('#dr', v.root).onclick = () => items.forEach(it => { if (it.stuck) { it.stuck = 0; it.vz = 0; } });
  let tour = 0; const tested = new Set();
  loop(v.root, (dt, t) => {
    if (!drag && !tested.size) { tour += dt; M.tx = -80 + ((tour * 18) % 180); M.ty = -36 + 64 * (Math.floor(tour / 10) % 2); }
    M.tx = Math.max(-110, Math.min(110, M.tx)); M.ty = Math.max(-60, Math.min(60, M.ty));
    M.x = follow(M.x, M.tx, 10, dt); M.y = follow(M.y, M.ty, 10, dt);
    items.forEach(it => { const d = Math.hypot(it.x - M.x, it.y - M.y);
      if (d < 22 && !tested.has(it.m[0])) { tested.add(it.m[0]); v.line(it.m[0] + (it.m[1] ? ' ينجذب للمغناطيس — فيه حديد' : ' لا ينجذب للمغناطيس')); }
      if (it.m[1] && d < 18) it.stuck = 1;
      if (it.stuck) { it.x = follow(it.x, M.x + (it.m[0].length % 3 - 1) * 6, 14, dt); it.y = follow(it.y, M.y, 14, dt); it.z = follow(it.z, M.z - 8, 14, dt); }
      else if (it.z > 0) { it.vz -= 300 * dt; it.z = Math.max(0, it.z + it.vz * dt); } });
    const arr = byDepth(P, [...items], it => [it.x, it.y, 0]);
    $('.it', v.svg).innerHTML = arr.filter(it => !it.stuck).map(it => `<path class="iso-halo" style="opacity:.25" d="${K.haloOf({x: it.x - 10, y: it.y - 6, w: 20, d: 12, r: 4}, 0, .1, P)}"/>` + matSolid(P, it.m, it.x, it.y, it.z)).join('');
    /* المغناطيس: حدوة حمراء بطرفين فضّيين، فوقها مقبض */
    const {x, y, z} = M, legs = [-9, 9];
    let mg = arr.filter(it => it.stuck).map(it => matSolid(P, it.m, it.x, it.y, it.z)).join('');
    mg += legs.map(dy => cls(Sd(K.slabOf({x: x - 5, y: y + dy - 4, w: 10, d: 8, r: 1}, z - 6, 6, P, 2, .4), {tone: 'hi'}), 'lab-steel') + cls(Sd(K.slabOf({x: x - 5, y: y + dy - 4, w: 10, d: 8, r: 1}, z, 18, P, 2, .4), {tone: 'hi'}), 'lab-red')).join('');
    mg += cls(Sd(K.slabOf({x: x - 5, y: y - 13, w: 10, d: 26, r: 4}, z + 18, 7, P, 4, .5), {tone: 'hi'}), 'lab-red');
    mg += Sd(K.cylinder(x, y, 3, z + 25, 14, P, 14), {tone: 'mid'}) + cls(Sd(K.cylinder(x, y, 6, z + 39, 6, P, 20, .6), {tone: 'hi'}), 'lab-dark');
    $('.mg', v.svg).innerHTML = mg;
    const n = items.filter(i => i.stuck).length; v.read(`علق بالمغناطيس ${ar(n)}`);
    if (tested.size >= 6 && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); }
  });
};

/* ============ المنحدر: لوح مائل بزاوية قابلة للتغيير، وسيارة لعبة، وأسطح مختلفة ============ */
/* فيزياء صادقة: على المنحدر a = g(sinθ − μcosθ)، وعلى الأرض تتباطأ بـ μg */
S.ui.ramp = (el, {done} = {}) => {
  const W = 640, H = 360, B = {x: -160, y: -40, w: 320, d: 80, r: 6};
  const P = K.fitProjection([...K.boxCorners(B, -34, 0), [-140, 0, 70]], W, H, {pad: 18, azimuth: 28});
  const v = plate(el, {title: 'على أيّ سطح تذهب السيارة أبعد؟', hint: 'اختر السطح ثمّ أطلق السيارة', w: W, h: H});
  const {Sd, Ln, at, cls, Dt} = kit(P);
  const SF = [['جليد', .15, 'lab-icef'], ['خشب أملس', .25, 'lab-woodf'], ['سجّاد', .45, 'lab-carpet'], ['رمل', .8, 'lab-sand']];
  let k = 1, ang = 28, s = 0, vel = 0, run = 0; const L0 = 90, X0 = -140; const res = {};
  v.ctl.innerHTML = SF.map((f, i) => `<button data-k="${i}" class="${i === k ? 'on' : ''}">${f[0]}</button>`).join('') + `<button id="go">▶ أطلق</button>`;
  v.ctl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { k = +b.dataset.k; s = 0; vel = 0; run = 0; v.ctl.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#go', v.root).onclick = () => { s = 0; vel = 0; run = 1; };
  v.svg.innerHTML = bench(P, B) + `<g class="rp"></g><g class="car"></g>`;
  loop(v.root, dt => {
    const th = ang * Math.PI / 180, top = [X0, 0, Math.sin(th) * L0], foot = [X0 + Math.cos(th) * L0, 0, 0], mu = SF[k][1], g = 600;
    if (run) { for (let i = 0; i < 4; i++) { const h = dt / 4;
      if (s < L0) vel += g * (Math.sin(th) - .05 * Math.cos(th)) * h; else vel = Math.max(0, vel - mu * g * h);
      s += vel * h; }
      if (s > L0 && vel === 0) { run = 0; const d = s - L0; res[k] = d; v.line(d >= 300 - Math.cos(th) * L0 - 27 ? `على ${SF[k][0]}: وصلت السيارة إلى نهاية اللوح — الاحتكاك قليل جدّاً` : `على ${SF[k][0]}: قطعت السيارة ${ar(Math.round(d))} سم`); if (Object.keys(res).length >= 3 && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); } }
      const END = 300 - (Math.cos(th) * L0) - 26; if (s > L0 + END) { s = L0 + END; vel = 0; } }
    /* المنحدر: لوح على دعامة، والسطح الأرضي مغطّى بالمادّة */
    const strip = {x: foot[0], y: -14, w: 300 - (foot[0] - X0) - 10, d: 28, r: 1};
    let rp = cls(Sd(K.slabOf(strip, 0, 1, P, 2), {tone: 'hi'}), SF[k][2]);
    rp += Sd(K.slabOf({x: 150, y: -16, w: 7, d: 32, r: 1}, 0, 10, P, 2, .4), {tone: 'mid'});
    const tk = K.topTicks(strip.x + 5, strip.x + strip.w - 5, 10, 5, strip.y + strip.d - 1, 1, [2.5, 5], P); rp += Ln(tk.minor, {tone: 'lo'}) + Ln(tk.major, {tone: 'mid'});
    const quad = (y0, y1) => [[top[0], y0, top[2]], [foot[0], y0, 0], [foot[0], y1, 0], [top[0], y1, top[2]]];
    rp += Sd(K.slabOf({x: X0 - 6, y: -16, w: 6, d: 32, r: 1}, 0, top[2], P, 2, .4), {tone: 'mid'});
    rp += `<path class="iso-shade" data-shade="1" d="${K.pathOf([[X0, 16, top[2]], [foot[0], 16, 0], [foot[0], 16, -1.5], [X0, 16, top[2] - 1.5]].map(at), true)}"/><path class="iso-top" d="${K.pathOf(quad(-16, 16).map(at), true)}" style="fill:#d9ad74"/><path class="iso-line" data-tone="mid" d="${K.pathOf(quad(-16, 16).map(at), true)}"/>`;
    $('.rp', v.svg).innerHTML = rp;
    /* السيارة: جسم أحمر وأربع عجلات */
    const pos = s < L0 ? [top[0] + Math.cos(th) * s, 0, top[2] - Math.sin(th) * s] : [foot[0] + (s - L0), 0, 0], tilt = s < L0 ? th : 0;
    const local = (dx, dz) => [pos[0] + dx * Math.cos(tilt) + dz * Math.sin(tilt), 0, pos[2] - dx * Math.sin(tilt) + dz * Math.cos(tilt)];
    const box = (dx0, dx1, dz0, dz1, y0, y1, c) => { const pts = [[dx0, dz0], [dx1, dz0], [dx1, dz1], [dx0, dz1]].map(([a, b]) => local(a, b)); const side = pts.map(p => at([p[0], y1, p[2]])), side0 = pts.map(p => at([p[0], y0, p[2]]));
      return `<path fill="${c[2]}" d="${K.pathOf(side0, true)}"/><path fill="${c[0]}" d="${K.pathOf([at([pts[3][0], y0, pts[3][2]]), at([pts[2][0], y0, pts[2][2]]), at([pts[2][0], y1, pts[2][2]]), at([pts[3][0], y1, pts[3][2]])], true)}"/><path fill="${c[1]}" stroke="#7a2a22" stroke-width=".5" d="${K.pathOf(side, true)}"/>`; };
    const wheel = (dx, y) => { const c = at([...local(dx, 3.5).slice(0, 1), y, local(dx, 3.5)[2]]); const kk = K.cameraOf(P).k; return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${3.6 * kk}" ry="${4 * kk}" fill="#2b2b2e"/><ellipse cx="${c[0]}" cy="${c[1]}" rx="${1.4 * kk}" ry="${1.6 * kk}" fill="#c9cdd0"/>`; };
    $('.car', v.svg).innerHTML = wheel(-7, -7) + wheel(7, -7) + box(-12, 12, 2, 9, -7, 7, ['#e26a5c', '#c94c3f', '#a83a2f']) + box(-6, 6, 9, 15, -6, 6, ['#bfe0ef', '#c94c3f', '#a83a2f']) + wheel(-7, 7) + wheel(7, 7);
    v.read(Object.entries(res).map(([i, d]) => `${SF[i][0]} ${ar(Math.round(d))}`).join(' · ') || `زاوية المنحدر ${ar(ang)}°`);
  });
};

/* ============ الذوبان: كأس ماء وملعقة تحرّك، ومواد تذوب أو تبقى ============ */
S.ui.mix = (el, {done} = {}) => {
  const W = 600, H = 400, B = {x: -100, y: -60, w: 200, d: 120, r: 6};
  const P = K.fitProjection([...K.boxCorners(B, -34, 0), [0, 0, 120]], W, H, {pad: 20, azimuth: 40});
  const v = plate(el, {title: 'هل تذوب في الماء؟', hint: 'أضف مادّة، ثمّ حرّك بالملعقة', w: W, h: H});
  const {Sd, Ln, at, cls} = kit(P);
  const M = [['ملح', 1, '#ffffff'], ['سكّر', 1, '#fffbe8'], ['رمل', 0, '#d8b66a'], ['حصى', 0, '#8a857c'], ['عدس', 0, '#b8622b']];
  let cur = -1, stir = 0, mixed = 0, ang = 0, parts = []; const res = {};
  v.ctl.innerHTML = M.map((m, i) => `<button data-i="${i}">${m[0]}</button>`).join('') + `<button id="st" disabled>حرّك بالملعقة</button>`;
  v.ctl.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { cur = +b.dataset.i; mixed = 0; v.line('');
    parts = Array.from({length: 36}, () => ({x: (Math.random() - .5) * 40, y: (Math.random() - .5) * 40, z: 90 + Math.random() * 30, vz: 0, r: M[cur][1] ? .9 : 1.8 + Math.random(), a: 1}));
    $('#st', v.root).disabled = false; v.ctl.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#st', v.root).onclick = () => { stir = 2.5; };
  const R = 30, Z = 0, HH = 72, LV = 50;
  loop(v.root, dt => {
    const bk = beaker(P, [0, 0], Z, R, HH, LV, cur >= 0 && M[cur][1] ? `rgba(110,170,215,${.3 + mixed * .05})` : 0);
    if (stir > 0) { stir -= dt; ang += dt * 9; if (cur >= 0) mixed = Math.min(1, mixed + dt / 2.4); }
    parts.forEach(p => { if (p.z > 2) { p.vz -= (p.z > LV ? 300 : 40) * dt; p.vz = Math.max(p.vz, p.z > LV ? -200 : -30); p.z = Math.max(2, p.z + p.vz * dt); }
      if (stir > 0) { const a = Math.atan2(p.y, p.x) + dt * 4, r = Math.hypot(p.x, p.y); p.x = Math.cos(a) * r; p.y = Math.sin(a) * r; if (M[cur][1]) p.a = Math.max(0, 1 - mixed * 1.05); else p.z = Math.min(LV - 4, p.z + dt * 20); } });
    const dots = parts.filter(p => p.a > .03).map(p => { const c = at([p.x, p.y, p.z]); return `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${(p.r * K.cameraOf(P).k).toFixed(2)}" fill="${M[cur][2]}" stroke="#555" stroke-width=".3" opacity="${p.a.toFixed(2)}"/>`; }).join('');
    const sx = Math.cos(ang) * 14, sy = Math.sin(ang) * 14;
    const spoon = cur >= 0 && (stir > 0) ? `<path d="${K.pathOf([at([sx, sy, 8]), at([sx * .3, sy * .3 + 20, HH + 40])])}" stroke="#b9c0c5" stroke-width="3.5" stroke-linecap="round"/>` : '';
    v.svg.innerHTML = bench(P, B) + bk.back + bk.water + dots + spoon + bk.front;
    if (cur >= 0 && stir <= 0 && mixed > 0 && res[cur] === undefined) { res[cur] = M[cur][1]; v.line(M[cur][1] ? `${M[cur][0]} ذاب في الماء واختفى، لكنّ طعمه باقٍ` : `${M[cur][0]} لم يذب: بقي في قاع الكأس`); if (Object.keys(res).length >= 4 && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); } }
    v.read(cur >= 0 ? `${M[cur][0]} · ${M[cur][1] ? `ذاب ${ar(Math.round(mixed * 100))}٪` : 'في القاع'}` : '');
  });
};

/* ============ المحرار: أربع كؤوس بحرارات مختلفة، والمحرار ينتقل بينها ============ */
const thermoLab = (el, {done, ask} = {}) => {
  const W = 640, H = 380, B = {x: -140, y: -50, w: 280, d: 100, r: 6};
  const P = K.fitProjection([...K.boxCorners(B, -34, 0), [0, 0, 110]], W, H, {pad: 18, azimuth: 34});
  const {at} = kit(P);
  const v = plate(el, {title: 'اقرأ المحرار', hint: 'اختر الكأس ليُغمس فيه المحرار', w: W, h: H});
  const C = [['ماء مثلّج', 2, 'rgba(190,225,245,.55)'], ['ماء الحنفيّة', 25, 0], ['ماء دافئ', 48, 'rgba(240,200,170,.4)'], ['ماء ساخن', 80, 'rgba(235,150,120,.45)']];
  let i = 1, T = 25, px = -90; const seen = new Set();
  v.ctl.innerHTML = C.map((c, j) => `<button data-i="${j}">${c[0]}</button>`).join('');
  v.ctl.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { i = +b.dataset.i; v.ctl.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b)); });
  loop(v.root, (dt, t) => {
    const cx = -105 + i * 70; px = follow(px, cx, 6, dt); const near = Math.abs(px - cx) < 2; if (near) T = follow(T, C[i][1], 1.4, dt);
    let out = bench(P, B);
    C.forEach((c, j) => { const bk = beaker(P, [-105 + j * 70, 0], 0, 22, 50, 36, c[2]); out += bk.back + bk.water;
      if (c[1] > 40) out += [0, 1].map(s => { const ph = (t * .5 + s * .5) % 1, a = at([-105 + j * 70 + s * 8 - 4, 0, 54 + ph * 30]); return `<path class="lab-steam" style="opacity:${((1 - ph) * .7 * (c[1] - 40) / 40).toFixed(2)}" d="M${a[0]} ${a[1]}q-4 -6 0 -12q4 -6 0 -12"/>`; }).join('');
      if (Math.abs(px - (-105 + j * 70)) < 30) out += thermometer(P, [px + 4, -6, 8], [px + 12, -10, 110], T, -10, 110);
      out += bk.front; });
    v.svg.innerHTML = out;
    v.read(`${ar(Math.round(T))} °س`);
    if (near && Math.abs(T - C[i][1]) < 1 && !seen.has(i)) { seen.add(i); v.line(`${C[i][0]}: ${ar(C[i][1])} درجة — ${C[i][1] < 10 ? 'بارد جدّاً' : C[i][1] < 35 ? 'معتدل' : C[i][1] < 60 ? 'دافئ' : 'ساخن، احذر!'}`); if (seen.size >= 3 && !v.root.dataset.ok) { v.root.dataset.ok = 1; done?.(3); } }
  });
};
S.ui.thermo = thermoLab; S.ui.heat = thermoLab;
})();
