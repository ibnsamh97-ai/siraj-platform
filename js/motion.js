/* حركة المنصة: دخول متتابع، تبدّل الخطوات، نجوم الإنجاز */
(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups = '.books>*, .map.path>.ls, .quick>button, .grades>*, .feats>*, .nums>*, .kid, .how>li, .fgrid>*, .rgrid>*';
  const stagger = () => document.querySelectorAll(groups).forEach(el => { if (el.classList.contains('mv-st')) return; const i = [...el.parentElement.children].indexOf(el); el.style.setProperty('--i', i); el.classList.add('mv-st'); });
  addEventListener('siraj:shell', () => { requestAnimationFrame(stagger); setTimeout(stagger, 80);
    const st = document.getElementById('stage'); if (!st || st._mv) return; st._mv = 1;
    new MutationObserver(() => { st.classList.remove('mv-step'); void st.offsetWidth; st.classList.add('mv-step'); }).observe(st, {childList: true}); });
  addEventListener('siraj:mark', e => { if (rm || !e.detail || e.detail.stars <= (e.detail.prev || 0)) return;
    const b = document.createElement('div'); b.className = 'mv-burst';
    b.innerHTML = Array.from({length: 14}, (_, i) => { const a = i / 14 * Math.PI * 2, r = 140 + (i % 3) * 60; return `<i style="--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;animation-delay:${i * 18}ms"></i>`; }).join('');
    document.body.appendChild(b); setTimeout(() => b.remove(), 1300); });
})();
