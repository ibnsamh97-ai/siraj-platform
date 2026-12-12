/* الصف الأول — القرآن الكريم والتربية الإسلامية. المصدر: curriculum/grade1/islamic.pdf */
{
const S = window.SIRAJ, ui = () => S.ui;

const SURAH = {
  fatiha: {n: 1, name: 'الفاتحة', ayat: [
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    'الرَّحْمَٰنِ الرَّحِيمِ',
    'مَالِكِ يَوْمِ الدِّينِ',
    'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
    'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ']},
  ikhlas: {n: 112, name: 'الإخلاص', ayat: [
    'قُلْ هُوَ اللَّهُ أَحَدٌ', 'اللَّهُ الصَّمَدُ', 'لَمْ يَلِدْ وَلَمْ يُولَدْ', 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ']},
  kawthar: {n: 108, name: 'الكوثر', ayat: [
    'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ']},
  nasr: {n: 110, name: 'النصر', ayat: [
    'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ', 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا', 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا']},
  asr: {n: 103, name: 'العصر', ayat: [
    'وَالْعَصْرِ', 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ']},
  masad: {n: 111, name: 'المسد', ayat: [
    'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ', 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ', 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ', 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ']}
};

/* surah lesson steps: listen, memorize, order */
const surahSteps = s => [
  {name: 'التلاوة', render: el => ui().surah(el, s)},
  {name: 'الحفظ', render: el => {
    ui().surah(el, s, {hide: true});
    el.insertAdjacentHTML('afterbegin', '<p class="note center" style="margin-top:0">الكلمات مخفية. استمع، ثم اقرأ مع القارئ، واضغط على الكلمة لتظهر.</p>');
  }},
  {name: 'رتّب الآيات', render: (el, c) => ui().order(el, s.ayat, {title: `رتّب آيات سورة ${s.name}`, quran: true, done: c.done})}
];

/* ---------- illustrations (inline svg) ---------- */
const G = '#B8862B', T = '#0E4D4F', TL = '#2B9C9E';
const pic = {
  rabb: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#CFE8EE"/><circle cx="150" cy="40" r="20" fill="#F2C14E"/><path d="M0 120q50-30 100-10t100-6v56H0z" fill="#7DB36A"/><path d="M0 132q60-18 120-4t80 0v32H0z" fill="#5E9A52"/><rect x="48" y="74" width="8" height="40" fill="#7A5230"/><circle cx="52" cy="66" r="22" fill="#4E8C46"/><path d="M110 60l6-4 6 4M128 50l5-3 5 3" stroke="#28434a" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  nabi: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#E7F1EA"/><rect x="40" y="88" width="120" height="56" fill="#F4EEDF"/><path d="M60 92a40 40 0 0 1 80 0z" fill="#2E8B57"/><path d="M100 46v-14" stroke="${G}" stroke-width="4"/><circle cx="100" cy="30" r="5" fill="${G}"/><rect x="150" y="50" width="14" height="94" fill="#F4EEDF"/><path d="M150 50l7-16 7 16z" fill="#2E8B57"/><path d="M92 144v-26a8 8 0 0 1 16 0v26z" fill="${T}"/></svg>`,
  islam: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#123F44"/><circle cx="160" cy="34" r="12" fill="#F7E7B0"/><circle cx="166" cy="30" r="11" fill="#123F44"/><path d="M30 140V96h140v44z" fill="#0A2E31"/><path d="M62 98a38 38 0 0 1 76 0z" fill="${TL}"/><path d="M100 60V44" stroke="${G}" stroke-width="3"/><rect x="22" y="56" width="12" height="84" fill="#0A2E31"/><path d="M22 56l6-14 6 14z" fill="${TL}"/><rect x="166" y="56" width="12" height="84" fill="#0A2E31"/><path d="M166 56l6-14 6 14z" fill="${TL}"/><rect x="92" y="114" width="16" height="26" rx="8" fill="${G}"/></svg>`,
  quran: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#F3EBDA"/><path d="M40 132l60-30 60 30" stroke="#7A5230" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M28 70q36-14 72 4v54q-36-18-72-4z" fill="#2E7D4F"/><path d="M172 70q-36-14-72 4v54q36-18 72-4z" fill="#2E7D4F"/><path d="M36 74q32-10 64 6v42q-32-14-64-4zM164 74q-32-10-64 6v42q32-14 64-4z" fill="#FFFBEF"/><path d="M48 88q22-6 44 4M48 98q22-6 44 4M108 92q22-10 44-4M108 102q22-10 44-4" stroke="#9FB5AC" stroke-width="2"/><path d="M100 76v48" stroke="${G}" stroke-width="2"/></svg>`,
  kaaba: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#0E2B3A"/><ellipse cx="100" cy="134" rx="90" ry="18" fill="#E9E4D6"/><path d="M60 52l40-14 40 14v74l-40 12-40-12z" fill="#111"/><path d="M100 38v100" stroke="#333" stroke-width="1"/><path d="M60 62l40 12 40-12v8l-40 12-40-12z" fill="${G}"/><rect x="112" y="92" width="12" height="26" fill="${G}"/></svg>`,
  ikhwa: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#F6E7B8"/><circle cx="68" cy="58" r="18" fill="#E8B98F"/><path d="M50 50q18-20 36 0" fill="#7A4A26"/><path d="M42 140q0-46 26-46t26 46z" fill="#4F86C6"/><circle cx="132" cy="58" r="18" fill="#D9A47A"/><path d="M114 52q18-22 36 0" fill="#2E2014"/><path d="M106 140q0-46 26-46t26 46z" fill="#E08A3C"/><path d="M90 108q10-8 20 0" stroke="#E8B98F" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
  akhawat: `<svg viewBox="0 0 200 160"><rect width="200" height="160" rx="16" fill="#E6F0E9"/><path d="M44 140q0-50 24-60 24 10 24 60z" fill="#2B9C9E"/><path d="M50 62a18 20 0 0 1 36 0q0 18-18 22-18-4-18-22z" fill="#2B9C9E"/><circle cx="68" cy="62" r="12" fill="#E8B98F"/><path d="M108 140q0-50 24-60 24 10 24 60z" fill="#B8862B"/><path d="M114 62a18 20 0 0 1 36 0q0 18-18 22-18-4-18-22z" fill="#B8862B"/><circle cx="132" cy="62" r="12" fill="#D9A47A"/></svg>`
};

const identity = [
  ['اللّٰهُ', 'رَبُّنا', 'rabb', 'إنّ الله سبحانه وتعالى هو ربُّنا، خالقُ كلِّ شيء: خلق الأرض والأشجار والأنهار، وخلق الحيوانات.'],
  ['مُحمَّدٌ', 'نَبِيُّنا', 'nabi', 'نبيُّنا محمد ﷺ أرسله الله تعالى إلى كلِّ الناس ليهديَهم إلى طريق الحقّ، وهو الإسلام.'],
  ['الإسلامُ', 'دينُنا', 'islam', 'الإسلام دينُ الله إلى الخلق كلِّهم، هدانا الله تعالى إلى الإيمان به.'],
  ['القرآنُ', 'كِتابُنا', 'quran', 'أنزل الله تعالى القرآن على نبيّنا محمد ﷺ، وكان المَلَك جبريل عليه السلام يتنزّل به.'],
  ['الكَعْبةُ', 'قِبْلَتُنا', 'kaaba', 'نتّجه في صلاتنا إلى الكعبة المشرّفة: بيتِ الله الحرام.'],
  ['المُسلمونَ', 'إخوانُنا', 'ikhwa', 'المسلمون إخوانُنا: الله ربُّنا، والكعبة قبلتُنا، والقرآن كتابُنا. لا فرقَ بيننا.'],
  ['المُسلِماتُ', 'أخَواتُنا', 'akhawat', 'المسلمات أخواتُنا، نحبّهنّ ونحترمهنّ.']
];

/* 3D Kaaba */
const kaaba = (THREE, root) => {
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, .2, 64), new THREE.MeshStandardMaterial({color: 0xEDE9DF, roughness: .6}));
  floor.position.y = -.1; root.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.6, 3.7, 64), new THREE.MeshBasicMaterial({color: 0xC9C2B0, side: THREE.DoubleSide}));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .01; root.add(ring);
  // kiswa texture: black cloth with gold band of repeated text
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024;
  const x = cv.getContext('2d');
  x.fillStyle = '#0b0b0b'; x.fillRect(0, 0, 1024, 1024);
  x.strokeStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 1024; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1024); x.stroke(); }
  x.fillStyle = '#C9A23A'; x.fillRect(0, 250, 1024, 110);
  x.fillStyle = '#0b0b0b'; x.font = 'bold 64px Amiri, serif'; x.textAlign = 'center'; x.direction = 'rtl';
  x.fillText('لا إله إلا الله محمد رسول الله', 512, 330);
  const tex = new THREE.CanvasTexture(cv);
  const cloth = new THREE.MeshStandardMaterial({map: tex, roughness: .85}), plain = new THREE.MeshStandardMaterial({color: 0x0b0b0b, roughness: .9});
  const k = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3, 2.1), [cloth, cloth, plain, plain, cloth, cloth]); k.position.y = 1.5; root.add(k);
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, .14, 2.3), new THREE.MeshStandardMaterial({color: 0xD8D2C2})); base.position.y = .07; root.add(base);
  const door = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.1, .05), new THREE.MeshStandardMaterial({color: 0xD4AF37, metalness: .7, roughness: .3}));
  door.position.set(.55, 1.45, 1.07); root.add(door);
  const stone = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 16), new THREE.MeshStandardMaterial({color: 0x3a2a22, metalness: .4}));
  stone.position.set(1.2, .9, 1.06); root.add(stone);
  // Hijr Ismail: low curved wall
  const wallM = new THREE.MeshStandardMaterial({color: 0xF5F2EA, roughness: .5});
  for (let j = 0; j <= 24; j++) {
    const a = Math.PI * j / 24, seg = new THREE.Mesh(new THREE.BoxGeometry(.24, .5, .16), wallM);
    seg.position.set(Math.cos(a) * 1.25, .25, -1.05 - Math.sin(a) * 1.5); seg.rotation.y = Math.atan2(Math.cos(a) * 1.5, Math.sin(a) * 1.25); root.add(seg);
  }
  // Maqam Ibrahim
  const maqam = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, .9, 12), new THREE.MeshStandardMaterial({color: 0xD4AF37, metalness: .6, roughness: .35}));
  maqam.position.set(1.6, .45, 2.4); root.add(maqam);
};

/* motion for lesson 4: five pillars rise and carry a dome */
const pillarsSvg = (() => {
  const xs = [40, 90, 140, 190, 240], names = ['بالله', 'بالملائكة', 'بالكتب', 'بالرسل', 'باليوم الآخر'];
  return `<svg viewBox="0 0 280 240" style="color:var(--ink)">
    <style>.pl{transform-box:fill-box;transform-origin:bottom;transform:scaleY(0);transition:transform .9s cubic-bezier(.2,.8,.2,1)}.on .pl,.pl.on{transform:scaleY(1)}
      g[data-k]{opacity:0;transition:opacity .6s}g[data-k].on{opacity:1}</style>
    <rect x="10" y="206" width="260" height="18" rx="4" fill="${G}"/>
    <rect x="0" y="222" width="280" height="10" rx="3" fill="#8A6A28"/>
    ${xs.map((x, i) => `<g data-k="${i + 1}"><rect class="pl ${''}" x="${x - 14}" y="90" width="28" height="116" rx="5" fill="${i % 2 ? TL : T}"/><rect x="${x - 18}" y="84" width="36" height="10" rx="3" fill="${G}"/>
      <text x="${x}" y="152" fill="#fff" font-size="13" font-family="Noto Kufi Arabic" font-weight="700" text-anchor="middle" transform="rotate(-90 ${x} 152)">${names[i]}</text></g>`).join('')}
    <g data-k="6"><rect x="18" y="70" width="244" height="16" rx="4" fill="${G}"/><path d="M60 70a80 56 0 0 1 160 0z" fill="${T}"/><path d="M140 14v-8" stroke="${G}" stroke-width="4"/><circle cx="140" cy="6" r="5" fill="${G}"/></g>
  </svg>`;
})();

/* motion for lesson 3 explanation (meaning of al-Ikhlas) */
const ikhlasSvg = `<svg viewBox="0 0 300 240">
  <style>g[data-k]{opacity:0;transform:translateY(10px);transition:opacity .7s,transform .7s}g[data-k].on{opacity:1;transform:none}</style>
  <rect width="300" height="240" rx="20" fill="#0E4D4F"/>
  <g data-k="0"><circle cx="150" cy="110" r="46" fill="none" stroke="${G}" stroke-width="3"/><text x="150" y="124" fill="#FFF6E0" font-size="40" font-family="Noto Kufi Arabic" font-weight="700" text-anchor="middle">أحد</text></g>
  <g data-k="1">${[[40, 40], [260, 40], [40, 190], [260, 190], [150, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${TL}"/><path d="M${x} ${y}L${150 + (x - 150) * .45} ${110 + (y - 110) * .45}" stroke="#7CC9C9" stroke-width="2" stroke-dasharray="5 5"/>`).join('')}</g>
  <g data-k="2"><text x="150" y="36" fill="#F2D28A" font-size="18" font-family="Noto Kufi Arabic" font-weight="700" text-anchor="middle">لم يلد ولم يولد</text></g>
  <g data-k="3"><text x="150" y="182" fill="#F2D28A" font-size="18" font-family="Noto Kufi Arabic" font-weight="700" text-anchor="middle">لا مثيلَ له</text></g>
</svg>`;

S.content['1-islamic'] = {
  1: {steps: surahSteps(SURAH.fatiha)},
  2: {steps: [
    {name: 'بطاقات الهويّة', render: el => {
      el.innerHTML = `<p class="note center" style="margin-top:0">اضغط على البطاقة لتكمل الجملة وتقرأ شرحها.</p><div class="cards">${identity.map(([a, b, p, more]) =>
        `<button class="card"><div class="pic real"><img src="assets/img/g1-islamic/${p}.webp" alt="" loading="lazy"></div><div class="cap">${a} <em>${b}</em></div><div class="more">${more}</div></button>`).join('')}</div>`;
      el.querySelectorAll('.card').forEach((c, i) => c.onclick = () => { c.classList.toggle('open'); if (c.classList.contains('open')) S.say?.(identity[i][0] + ' ' + identity[i][1] + '. ' + identity[i][3]); });
    }},
    {name: 'الكعبة المشرّفة', render: el => {
      const box = document.createElement('div'); el.append(box);
      el.insertAdjacentHTML('afterbegin', '<p class="center" style="font-size:22px;margin-top:0"><b>الكعبةُ قِبلتُنا:</b> نتّجه إليها في صلاتنا. دوّر المجسم وتعرّف على بابها والحِجر ومقام إبراهيم.</p>');
      ui().three(box, kaaba, {dist: 12});
    }},
    {name: 'نردّد معاً', render: el => ui().poem(el, ['اللّٰهُ رَبُّنا', 'مُحمّدٌ نَبِيُّنا', 'الإسلامُ دينُنا', 'القرآنُ كِتابُنا', 'الكَعْبةُ قِبلتُنا', 'المُسلمونَ إخوانُنا', 'المُسلماتُ أخواتُنا', 'أنا مُسلمٌ أُطيعُ اللّٰهَ ورَسولَه', 'أنا أُحِبُّ اللّٰهَ ورَسولَهُ الكريم'], {title: 'هويّة المسلم', note: 'يردّد التلاميذ مع المعلّم، والسطر المضيء هو دورنا.'})},
    {name: 'نشاط: صِل', render: (el, c) => ui().match(el, identity.map(x => [x[0], x[1]]), {title: 'صِل الكلمة بما يناسبها', done: c.done})}
  ]},
  3: {steps: [
    ...surahSteps(SURAH.ikhlas).slice(0, 1),
    {name: 'معاني الكلمات', render: el => {
      const m = [['اللّٰه', 'الإلهُ الذي نعبدُه'], ['أَحَدٌ', 'ربُّنا واحدٌ لا شريكَ له'], ['الصَّمَدُ', 'الذي يقصِدُه الناسُ في حوائجهم'], ['كُفُوًا', 'مُماثِلاً']];
      el.innerHTML = `<h3 class="center" style="font-size:32px;margin-bottom:18px">معاني الكلمات</h3><div class="cards">${m.map(([w, d]) => `<button class="card"><div class="cap ayah" style="font-size:44px">${w}</div><div class="more" style="font-size:22px;color:var(--ink)">${d}</div></button>`).join('')}</div>`;
      el.querySelectorAll('.card').forEach((c, i) => c.onclick = () => { c.classList.toggle('open'); if (c.classList.contains('open')) S.say?.(m[i][0] + ': ' + m[i][1]); });
    }},
    {name: 'الشرح', render: el => ui().motion(el, ikhlasSvg, [
      'سُئل النبيُّ ﷺ عن الإله الذي يعبده، فأوحى الله إليه: قُلْ لهم إنّ الله واحدٌ لا شريك له، وهو الذي نعبده ويعبده الناس جميعاً.',
      'الخلقُ كلُّهم يحتاجون إلى الله الخالق، وهو لا يحتاج إلى أحد.',
      'الله واحدٌ ليس له ابنٌ ولا بنت، وليس له أبٌ ولا أم.',
      'الله ربُّنا لا مثيلَ له، ولا يُشبهه أحدٌ في الوجود.'])},
    {name: 'الحفظ', render: el => { ui().surah(el, SURAH.ikhlas, {hide: true}); }},
    {name: 'أنا مسلم', render: el => ui().poem(el, ['يا ناسُ إنّي مُسلِمُ', 'يُحبُّني المُعلِّمُ', 'دستوريَ القرآنُ', 'أوحى بهِ الرَّحمنُ', 'شِعاريَ التَّوحيدُ', 'وعنهُ لا أحيدُ', 'وقُلْ هوَ اللّٰهُ أحَد', 'عقيدتي إلى الأبَدْ', 'نَبيُّنا مُحمَّد', 'وهوَ الرَّسولُ المُرشِد', 'جاءَ بدينِ الحقِّ', 'وبالهُدى والصِّدقِ'], {title: 'أنا مُسلم', note: 'نشيد للحفظ يردّده التلاميذ جماعياً.'})},
    {name: 'المناقشة', render: el => ui().qa(el, [
      ['ما اسمُ هذه السورة؟', 'سورة الإخلاص.'],
      ['عمّاذا سُئل النبيُّ محمد ﷺ؟ وبماذا أجاب؟', 'سُئل عن الإله الذي يعبده، فأجاب بما أوحى الله إليه: قُلْ هو الله أحد.'],
      ['مَنْ يحتاج إلى الله؟ وهل يحتاج الله إلى أحد؟', 'الخلق كلُّهم يحتاجون إلى الله، والله لا يحتاج إلى أحد.'],
      ['ما معنى «لم يلِدْ»؟', 'ليس لله ابنٌ ولا بنت.'],
      ['ما معنى «لم يُولَدْ»؟', 'ليس لله أبٌ ولا أم.'],
      ['هل لربّنا مثيلٌ أو شبيه؟', 'لا، الله لا مثيلَ له ولا يُشبهه أحد.']])},
    {name: 'اختبر نفسك', render: (el, c) => ui().mcq(el, [
      {q: 'معنى «أحَدٌ»:', o: ['ربُّنا واحدٌ لا شريك له', 'كثيرٌ', 'قريبٌ']},
      {q: 'معنى «الصَّمَدُ»:', o: ['الذي يقصده الناس في حوائجهم', 'الذي ينام', 'الذي يحتاج إلى غيره']},
      {q: 'معنى «كُفُوًا»:', o: ['مُماثِلاً', 'صغيراً', 'بعيداً']},
      {q: 'هل يحتاج الله تعالى إلى أحد؟', o: ['لا، الخلق كلُّهم يحتاجون إليه', 'نعم']}], {done: c.done})}
  ]},
  4: {steps: [
    {name: 'الأركان الخمسة', render: el => {
      ui().motion(el, pillarsSvg, [
        'أركانُ الإيمان خمسة، مثل أعمدةٍ تحمل البيت.',
        '١. الإيمانُ بالله تعالى.',
        '٢. الإيمانُ بالملائكة.',
        '٣. الإيمانُ بالكتب السماويّة.',
        '٤. الإيمانُ بالرُّسل والأنبياء.',
        '٥. الإيمانُ باليوم الآخر.']);
      el.querySelectorAll('.pl').forEach(p => p.classList.remove('on'));
      const sync = () => el.querySelectorAll('g[data-k]').forEach(g => g.querySelector('.pl')?.classList.toggle('on', g.classList.contains('on')));
      const mo = new MutationObserver(sync); mo.observe(el, {subtree: true, attributes: true, attributeFilter: ['class']}); sync();
      const prev = S.cleanup; S.cleanup = () => { prev?.(); mo.disconnect(); };
    }},
    {name: 'رتّب الأركان', render: (el, c) => ui().order(el, ['الإيمانُ بالله تعالى', 'الإيمانُ بالملائكة', 'الإيمانُ بالكتب السماويّة', 'الإيمانُ بالرُّسل والأنبياء', 'الإيمانُ باليوم الآخر'], {title: 'رتّب أركان الإيمان', done: c.done})},
    {name: 'اختبر نفسك', render: (el, c) => ui().mcq(el, [
      {q: 'كم عددُ أركان الإيمان؟', o: ['خمسة', 'ثلاثة', 'سبعة']},
      {q: 'أوّلُ أركان الإيمان:', o: ['الإيمانُ بالله تعالى', 'الإيمانُ باليوم الآخر', 'الإيمانُ بالملائكة']},
      {q: 'آخرُ أركان الإيمان:', o: ['الإيمانُ باليوم الآخر', 'الإيمانُ بالرسل', 'الإيمانُ بالكتب']}], {done: c.done})}
  ]},
  6: {steps: surahSteps(SURAH.kawthar)},
  9: {steps: surahSteps(SURAH.nasr)},
  12: {steps: surahSteps(SURAH.asr)},
  17: {steps: surahSteps(SURAH.masad)}
};
S.surahSteps = surahSteps; S.SURAH = SURAH;
}
