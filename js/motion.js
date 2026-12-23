/* حركة المنصة: دخول متتابع، تبدّل الخطوات، نجوم الإنجاز */
(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]), en = t => +t.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const groups = '.books>*, .map.path>.ls, .grades>*, .feats>*, .nums>*, .kid, .how>li, .fgrid>*, .rgrid>*, .badges>*, .sj-today>*, .sj-stats>*';
  /* ما تحت الشاشة ينتظر وصول التمرير، ثم يدخل */
  const io = window.IntersectionObserver && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.remove('mv-wait'); } }), {rootMargin: '0px 0px -6% 0px'});
  const stagger = () => { document.querySelectorAll(groups).forEach(el => { if (el.classList.contains('mv-st')) return; const i = [...el.parentElement.children].indexOf(el), low = io && !rm && el.getBoundingClientRect().top > innerHeight;
      el.style.setProperty('--i', low ? i % 4 : i); el.classList.add('mv-st'); if (low) { el.classList.add('mv-wait'); io.observe(el); } });
    /* الأرقام تعدّ من الصفر */
    if (!rm) document.querySelectorAll('[data-cnt]:not([data-cd])').forEach(el => { el.dataset.cd = 1; const end = en(el.textContent), t0 = performance.now(); if (!end) return;
      const f = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = ar(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1 && el.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); }); };
  addEventListener('siraj:shell', () => { requestAnimationFrame(stagger); setTimeout(stagger, 80);
    const st = document.getElementById('stage'); if (!st || st._mv) return; st._mv = 1;
    new MutationObserver(() => { st.classList.remove('mv-step'); void st.offsetWidth; st.classList.add('mv-step'); }).observe(st, {childList: true}); });
  addEventListener('siraj:mark', e => { if (rm || !e.detail || e.detail.stars <= (e.detail.prev || 0)) return;
    const b = document.createElement('div'); b.className = 'mv-burst';
    b.innerHTML = Array.from({length: 14}, (_, i) => { const a = i / 14 * Math.PI * 2, r = 140 + (i % 3) * 60; return `<i style="--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;animation-delay:${i * 18}ms"></i>`; }).join('');
    document.body.appendChild(b); setTimeout(() => b.remove(), 1300); });
})();
