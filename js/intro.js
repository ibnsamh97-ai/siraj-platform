/* شاشة الافتتاح: تظهر مرة واحدة في كل جلسة، وتُتخطّى بلمسة */
(() => {
  const force = /[?&]intro=1/.test(location.search);
  if (!force && (navigator.webdriver || sessionStorage.getItem('siraj:intro'))) return;
  try { sessionStorage.setItem('siraj:intro', '1'); } catch (e) {}
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rays = Array.from({length: 16}, (_, i) => { const a = i * Math.PI / 8, w = .045, R = 190;
    return `<path d="M100 76L${100 + R * Math.cos(a - w)} ${76 + R * Math.sin(a - w)}L${100 + R * Math.cos(a + w)} ${76 + R * Math.sin(a + w)}Z"/>`; }).join('');
  const d = document.createElement('div'); d.className = 'intro'; d.setAttribute('role', 'presentation');
  d.innerHTML = `<svg class="pat" aria-hidden="true"><rect width="100%" height="100%" fill="url(#girih)"/></svg>
  <div class="box">
    <svg class="em" viewBox="0 0 200 200" aria-hidden="true">
      <defs><radialGradient id="inHalo"><stop offset="0" stop-color="#FFD978" stop-opacity=".7"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient>
        <radialGradient id="inFl" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#FFF1A8"/><stop offset=".8" stop-color="#FFB534"/><stop offset="1" stop-color="#F06A1E"/></radialGradient></defs>
      <g class="rays">${rays}</g>
      <rect class="fillst" x="38" y="38" width="124" height="124" rx="6"/><rect class="fillst" x="38" y="38" width="124" height="124" rx="6" transform="rotate(45 100 100)"/>
      <rect class="st" pathLength="1" x="38" y="38" width="124" height="124" rx="6"/>
      <rect class="st st2" pathLength="1" x="38" y="38" width="124" height="124" rx="6" transform="rotate(45 100 100)"/>
      <circle class="st ci" pathLength="1" cx="100" cy="100" r="48"/>
      <circle class="halo" cx="100" cy="76" r="46" fill="url(#inHalo)"/>
      <path class="fl" d="M100 54c11 13 15 21 15 29a15 15 0 0 1-30 0c0-8 4-16 15-29z" fill="url(#inFl)"/>
      <path class="fl" d="M100 70c5 6 6.5 10 6.5 13a6.5 6.5 0 0 1-13 0c0-3 1.5-7 6.5-13z" fill="#fff"/>
      <g class="bk"><path d="M60 112c14-6 28-6 40 2 12-8 26-8 40-2v26c-14-6-28-6-40 2-12-8-26-8-40-2z" fill="#FFF8E6" stroke="#E3B451" stroke-width="3" stroke-linejoin="round"/><path d="M100 114v26" stroke="#E3B451" stroke-width="3"/><path d="M70 122c8-3 15-3 22 0M70 129c8-3 15-3 22 0M108 122c7-3 14-3 22 0M108 129c7-3 14-3 22 0" stroke="#C9A45A" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>
    </svg>
    <h1>سِراج</h1>
    <p class="itl">نورٌ يُضيء طريق التعلّم</p>
    <p class="vs">﴿ وَسِرَاجًا مُّنِيرًا ﴾</p>
  </div>
  <p class="by"><span>تصميم وتطوير</span> <b>مؤمن العبيدي</b></p>
  <button class="skip" type="button">تخطّي</button>
  <div class="bar"><i></i></div>`;
  document.body.appendChild(d);
  let done = false;
  const end = () => { if (done) return; done = true; d.classList.add('out'); setTimeout(() => d.remove(), 950); removeEventListener('keydown', end); };
  d.addEventListener('click', end); addEventListener('keydown', end);
  setTimeout(end, rm ? 700 : 4100);
})();
