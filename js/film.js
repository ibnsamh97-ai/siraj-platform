/* «فيلم الشرح»: مشاهد موشن جرافيك متتالية مبنية بالكود (SVG + CSS)، بتشغيل وإيقاف وتقديم.
   لا يُرسم نبيّ ولا مَلَك؛ تُرسم الأحداث والأشياء والأماكن فقط. */
{
const S = window.SIRAJ;
let uid = 0;
const css = `
.film{position:relative;border-radius:22px;overflow:hidden;background:#0b2a2c;box-shadow:0 18px 40px rgba(0,0,0,.25),inset 0 0 0 3px rgba(255,255,255,.08);max-width:1100px;margin:0 auto}
.film .stage{position:relative;aspect-ratio:16/9;width:100%}
.film .stage svg{position:absolute;inset:0;width:100%;height:100%}
.film .shot{animation:f-in .7s ease both}
.film .cap{position:relative;min-height:2.2em;background:#0b2a2c;color:#fff;font:700 calc(26px*var(--fs,1)) "Noto Kufi Arabic",sans-serif;line-height:1.7;padding:12px 20px;border-radius:16px;border-top:4px solid #D9A441;text-align:center;animation:f-up .6s .25s ease both}
.film .ttl{position:absolute;top:4%;right:4%;background:#D9A441;color:#0b2a2c;font:800 18px "Noto Kufi Arabic",sans-serif;padding:4px 14px;border-radius:30px}
.film .ctl{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#0E4D4F;direction:rtl}
.film .ctl button{border:0;border-radius:12px;background:#D9A441;color:#0b2a2c;font:800 18px "Noto Kufi Arabic",sans-serif;min-width:52px;min-height:46px;cursor:pointer}
.film .ctl .dots{flex:1;display:flex;gap:6px}
.film .ctl .dots i{flex:1;height:8px;border-radius:8px;background:rgba(255,255,255,.2);overflow:hidden;cursor:pointer}
.film .ctl .dots i b{display:block;height:100%;width:0;background:#D9A441}
.film .ctl .dots i.done b{width:100%}
.film .ctl .dots i.on b{animation:f-bar var(--d) linear forwards}
.film.paused .ctl .dots i.on b{animation-play-state:paused}
@keyframes f-in{from{opacity:0;transform:scale(1.04)}to{opacity:1}}
@keyframes f-up{from{opacity:0;transform:translateY(20px)}to{opacity:1}}
@keyframes f-bar{to{width:100%}}
@keyframes f-pop{from{opacity:0;transform:scale(.3)}60%{transform:scale(1.08)}to{opacity:1;transform:none}}
@keyframes f-drop{from{opacity:0;transform:translateY(-120px)}to{opacity:1;transform:none}}
@keyframes f-rise{from{opacity:0;transform:translateY(80px)}to{opacity:1;transform:none}}
@keyframes f-fade{from{opacity:0}to{opacity:1}}
@keyframes f-out{to{opacity:0;transform:scale(.6)}}
@keyframes f-bob{50%{transform:translateY(-8px) rotate(-1.5deg)}}
@keyframes f-wave{to{transform:translateX(-120px)}}
@keyframes f-rain{to{transform:translateY(160px)}}
@keyframes f-flick{50%{transform:scaleY(1.15) skewX(4deg)}}
@keyframes f-spin{to{transform:rotate(360deg)}}
@keyframes f-glow{50%{opacity:.45}}
@keyframes f-crack{0%,60%{transform:none}70%{transform:rotate(-8deg) translateY(4px)}100%{transform:rotate(-24deg) translate(-10px,40px);opacity:.3}}
@keyframes f-path{to{stroke-dashoffset:0}}
@keyframes f-sea{from{transform:translateY(120px)}to{transform:translateY(0)}}
@keyframes f-swing{0%,100%{transform:rotate(-40deg)}50%{transform:rotate(25deg)}}
@keyframes f-tilt{0%,30%{transform:rotate(0)}100%{transform:rotate(var(--a,8deg))}}
.film .pop{animation:f-pop .8s var(--t,0s) cubic-bezier(.3,1.5,.5,1) both;transform-box:fill-box;transform-origin:center}
.film .drop{animation:f-drop .9s var(--t,0s) cubic-bezier(.3,1.3,.5,1) both}
.film .rise{animation:f-rise 1s var(--t,0s) ease both}
.film .fade{animation:f-fade 1.2s var(--t,0s) ease both}
.film .bob{animation:f-bob 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
.film .flick{animation:f-flick .5s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}
.film .glow{animation:f-glow 2.4s ease-in-out infinite}
.film .spin{animation:f-spin 40s linear infinite;transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:reduce){.film *{animation-duration:.01s!important;animation-iteration-count:1!important}}
@media (max-width:700px){.film .cap{font-size:16px;padding:8px 12px}}`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

/* ---------- عناصر بنائية ---------- */
const P = () => 'f' + (uid++);
const T = t => `style="--t:${t}s"`;
const SKY = {day: ['#7cc4e8', '#dff2fb'], dawn: ['#f0a868', '#fde6c2'], night: ['#0d1b3a', '#2e4a7a'], dusk: ['#c45f4a', '#f6c48a'], storm: ['#3b4a5a', '#7b8b98']};
const sky = (k = 'day') => { const id = P(), [a, b] = SKY[k];
  let s = `<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${id}v" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs><rect width="1600" height="900" fill="url(#${id})"/>`;
  if (k === 'night') for (let i = 0; i < 40; i++) s += `<circle class="glow" style="animation-delay:${(i % 7) * .3}s" cx="${(i * 397) % 1600}" cy="${(i * 131) % 480}" r="${1 + i % 3}" fill="#fff"/>`;
  return s; };
const vig = () => { const id = P(); return `<defs><radialGradient id="${id}" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient></defs><rect width="1600" height="900" fill="url(#${id})" pointer-events="none"/>`; };
const sun = (x = 1300, y = 170, r = 70, c = '#ffd36b') => { const id = P(); return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle class="glow" cx="${x}" cy="${y}" r="${r * 2.4}" fill="url(#${id})" opacity=".5"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`; };
const moon = (x = 1300, y = 160) => `<circle cx="${x}" cy="${y}" r="60" fill="#fff6d8"/><circle cx="${x + 26}" cy="${y - 14}" r="54" fill="#13244a"/>`;
const dunes = (c1 = '#e8c17a', c2 = '#d29f55') => { const id = P(); return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="M0 600 Q300 520 600 590 T1200 560 T1600 580 V900 H0Z" fill="${c1}" opacity=".7"/><path d="M0 680 Q400 600 800 670 T1600 650 V900 H0Z" fill="url(#${id})"/><path d="M0 680 Q400 600 800 670 T1600 650" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>`; };
const grass = () => { const id = P(); return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="#8fcf6b"/><stop offset="1" stop-color="#4f9a45"/></linearGradient></defs><path d="M0 640 Q500 590 1000 630 T1600 620 V900 H0Z" fill="url(#${id})"/><path d="M0 640 Q500 590 1000 630 T1600 620" fill="none" stroke="#d8f5b8" stroke-width="5" opacity=".6"/>`; };
const floor = (c = '#c99a6b') => `<rect y="640" width="1600" height="260" fill="${c}"/><rect y="640" width="1600" height="10" fill="#fff" opacity=".25"/>`;
const sea = (rise = false) => { let w = ''; for (let i = 0; i < 3; i++) w += `<path style="animation:f-wave ${4 + i}s linear infinite" d="M-200 ${700 + i * 60} ${Array.from({length: 16}, (_, j) => `q60 -30 120 0`).join(' ')} V900 H-200Z" fill="${['#2b78a8', '#1f5f8a', '#174a6d'][i]}" opacity=".95"/>`;
  return `<g ${rise ? 'style="animation:f-sea 4s ease both"' : ''}>${w}</g>`; };
const rain = (n = 60) => { let s = '<g opacity=".7">'; for (let i = 0; i < n; i++) { const x = (i * 271) % 1600, y = (i * 97) % 600; s += `<line style="animation:f-rain ${0.5 + (i % 5) * .1}s linear infinite" x1="${x}" y1="${y - 160}" x2="${x - 8}" y2="${y - 120}" stroke="#cfe6f5" stroke-width="3"/>`; } return s + '</g>'; };
const cloud = (x, y, s = 1, c = '#fff') => `<g class="bob" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="20" rx="120" ry="26" fill="#000" opacity=".08"/><circle cx="-50" cy="0" r="45" fill="${c}"/><circle cx="10" cy="-20" r="60" fill="${c}"/><circle cx="70" cy="5" r="42" fill="${c}"/><rect x="-95" y="0" width="210" height="40" rx="20" fill="${c}"/></g>`;
const shadow = (x, y, rx = 120) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .16}" fill="#000" opacity=".2"/>`;
const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 70)}<path d="M-8 0 Q-2 -120 8 -240 L18 -240 Q12 -120 10 0Z" fill="#8a5a2b"/><g class="bob">${[-60, -20, 20, 60, 100].map(a => `<path transform="rotate(${a} 12 -240)" d="M12 -240 q60 -40 130 10 q-70 -10 -130 -10" fill="#3e8a4f"/>`).join('')}</g></g>`;
const house = (x, y, w = 160, h = 120, c = '#e9d3a8') => `<g transform="translate(${x} ${y})">${shadow(w / 2, 0, w * .7)}<rect x="0" y="${-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${w}" y="${-h + 10}" width="${w * .3}" height="${h - 10}" fill="#c9ae80" transform="skewY(-12)" transform-origin="${w} 0"/><rect x="0" y="${-h - 10}" width="${w + 6}" height="14" fill="#fff" opacity=".5"/><rect x="${w * .4}" y="${-h * .55}" width="${w * .2}" height="${h * .55}" rx="${w * .1}" fill="#6b4423"/><rect x="${w * .1}" y="${-h * .75}" width="${w * .18}" height="${h * .2}" fill="#3a5f7a"/></g>`;

const kaaba = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 170)}<path d="M-120 -40 L0 -10 L0 -230 L-120 -260Z" fill="#1b1b1b"/><path d="M0 -10 L130 -45 L130 -265 L0 -230Z" fill="#2c2c2c"/><path d="M-120 -260 L0 -230 L130 -265 L10 -290Z" fill="#3a3a3a"/>
  <path d="M-120 -200 L0 -170 L130 -205" fill="none" stroke="#D9A441" stroke-width="16"/><path d="M-120 -200 L0 -170 L130 -205" fill="none" stroke="#f3d38a" stroke-width="3"/><rect x="40" y="-140" width="36" height="80" fill="#c9962e" transform="skewY(-15)" transform-origin="40 -60"/></g>`;
const mosque = (x, y, s = 1, c = '#f1e4c8') => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 220)}<rect x="-170" y="-160" width="340" height="160" fill="${c}"/><rect x="-170" y="-160" width="340" height="12" fill="#fff" opacity=".6"/><path d="M-90 -160 a90 90 0 0 1 180 0Z" fill="#3f9c8c"/><path d="M-60 -200 a40 60 0 0 1 60 -40" stroke="#fff" stroke-opacity=".5" stroke-width="8" fill="none"/><path d="M0 -250 v-30" stroke="#D9A441" stroke-width="6"/><circle cx="0" cy="-290" r="10" fill="#D9A441"/>
  <rect x="190" y="-330" width="40" height="330" fill="${c}"/><path d="M185 -330 h50 l-25 -50Z" fill="#3f9c8c"/>${[-110, -40, 40, 110].map(a => `<path d="M${a - 18} 0 v-70 a18 18 0 0 1 36 0 v70Z" fill="#6b4423" opacity=".8"/>`).join('')}</g>`;
/* إنسان بلا ملامح (للعامّة لا للأنبياء)، مظلَّل */
const person = (x, y, c = '#2F6FB0', s = 1, head = '#f0c9a0', scarf) => { const id = P(); return `<g transform="translate(${x} ${y}) scale(${s})"><defs><linearGradient id="${id}" x2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>${shadow(0, 0, 50)}
  <path d="M-38 0 L-28 -120 Q0 -140 28 -120 L38 0Z" fill="${c}"/><path d="M-38 0 L-28 -120 Q0 -140 28 -120 L38 0Z" fill="url(#${id})" opacity=".6"/><circle cx="0" cy="-150" r="28" fill="${scarf || head}"/>${scarf ? `<circle cx="0" cy="-146" r="18" fill="${head}"/>` : `<path d="M-28 -160 a28 26 0 0 1 56 0Z" fill="#fff" opacity=".9"/>`}<circle cx="-9" cy="-160" r="8" fill="#fff" opacity=".35"/></g>`; };
const camel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 90)}<g fill="#c08a4a"><rect x="-70" y="-90" width="12" height="90" rx="5"/><rect x="-40" y="-90" width="12" height="90" rx="5"/><rect x="30" y="-90" width="12" height="90" rx="5"/><rect x="55" y="-90" width="12" height="90" rx="5"/><path d="M-80 -90 Q-60 -170 -20 -120 Q10 -180 50 -120 Q80 -110 80 -90Z"/><path d="M70 -110 Q100 -150 110 -190 l22 0 q6 20 -10 24 Q110 -130 85 -95Z"/></g><path d="M-30 -160 h60 v18 h-60Z" fill="#b0485f"/></g>`;
const brick = (x, y, c = '#c4572e', w = 120, h = 56) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="${c}"/><rect width="${w}" height="10" rx="5" fill="#fff" opacity=".3"/><rect y="${h - 8}" width="${w}" height="8" fill="#000" opacity=".2"/></g>`;
const idol = (x, y, s = 1, c = '#9a9a9a') => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 60)}<rect x="-50" y="-30" width="100" height="30" fill="#777"/><path d="M-36 -30 L-30 -170 Q0 -190 30 -170 L36 -30Z" fill="${c}"/><path d="M0 -190 Q30 -170 36 -30 H0Z" fill="#000" opacity=".18"/><circle cx="0" cy="-200" r="30" fill="${c}"/><rect x="-14" y="-206" width="8" height="5" fill="#444"/><rect x="6" y="-206" width="8" height="5" fill="#444"/></g>`;
const fire = (x, y, s = 1) => { const id = P(); return `<g transform="translate(${x} ${y}) scale(${s})"><defs><radialGradient id="${id}" cy=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ffb02e"/><stop offset="1" stop-color="#e2461c"/></radialGradient></defs><circle class="glow" cy="-80" r="200" fill="#ff8a2e" opacity=".25"/>${[-70, 0, 70].map((d, i) => `<path class="flick" style="animation-delay:${i * .15}s" d="M${d - 50} 0 Q${d - 60} -120 ${d} -${190 - i % 2 * 40} Q${d + 60} -120 ${d + 50} 0Z" fill="url(#${id})"/>`).join('')}<rect x="-140" y="-10" width="280" height="22" rx="10" fill="#5a3a20"/></g>`; };
const garden = (x, y) => `<g transform="translate(${x} ${y})">${[-120, -40, 40, 120].map((d, i) => `<g class="pop" ${T(i * .2)}><path d="M${d} 0 v-70" stroke="#3e8a4f" stroke-width="8"/><circle cx="${d}" cy="-90" r="26" fill="${['#ff7aa2', '#ffd36b', '#ffffff', '#ff9e5e'][i]}"/><circle cx="${d}" cy="-90" r="10" fill="#D9A441"/></g>`).join('')}</g>`;
const ark = (x, y, stage = 3, s = 1) => { const planks = stage >= 1 ? [0, 1, 2, 3].map(i => `<path class="drop" ${T(i * .3)} d="M${-260 + i * 10} ${-20 - i * 34} H${260 - i * 10} l-12 34 H${-248 + i * 10}Z" fill="${i % 2 ? '#8a5a2b' : '#a0693a'}"/>`).join('') : '';
  const cabin = stage >= 2 ? `<g class="rise" ${T(1.3)}><rect x="-140" y="-250" width="280" height="110" fill="#c08a4a"/><path d="M-160 -250 L0 -320 L160 -250Z" fill="#6b4423"/>${[-90, -20, 50].map(a => `<rect x="${a}" y="-220" width="40" height="40" fill="#3a2a1a"/>`).join('')}</g>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 10, 260)}<path d="M-280 -140 Q-300 -60 -240 0 H240 Q300 -60 280 -140Z" fill="#7a4a20" opacity="${stage >= 3 ? 1 : 0}"/>${planks}${cabin}</g>`; };
const scale = (x, y, tilt = 0) => `<g transform="translate(${x} ${y})">${shadow(0, 0, 120)}<rect x="-70" y="-14" width="140" height="14" fill="#8a6a2a"/><rect x="-8" y="-300" width="16" height="290" fill="#c9962e"/><g style="--a:${tilt}deg;animation:f-tilt 3s ease both;transform-origin:0 -290px"><rect x="-220" y="-296" width="440" height="12" rx="6" fill="#D9A441"/>${[-200, 200].map(d => `<path d="M${d} -290 L${d - 60} -170 M${d} -290 L${d + 60} -170" stroke="#8a6a2a" stroke-width="3"/><path d="M${d - 80} -170 h160 q-10 40 -80 40 q-70 0 -80 -40Z" fill="#D9A441"/>`).join('')}</g><circle cy="-300" r="16" fill="#f3d38a"/></g>`;
const book = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 10, 160)}<path d="M0 -20 L-170 -60 L-170 -260 L0 -220Z" fill="#fffaf0"/><path d="M0 -20 L170 -60 L170 -260 L0 -220Z" fill="#f3ead6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-150 ${-230 + i * 34} L-20 ${-200 + i * 34} M20 ${-200 + i * 34} L150 ${-230 + i * 34}" stroke="#0E4D4F" stroke-opacity=".35" stroke-width="6"/>`).join('')}<path d="M-180 -50 L0 -10 L180 -50 L180 -40 L0 0 L-180 -40Z" fill="#0E4D4F"/><circle class="glow" cy="-160" r="220" fill="#ffe9a8" opacity=".25"/></g>`;
const light = (x, y) => `<g transform="translate(${x} ${y})">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path class="glow" style="animation-delay:${i * .25}s" transform="rotate(${i * 45})" d="M-14 0 L0 -240 L14 0Z" fill="#fff6c8" opacity=".6"/>`).join('')}<circle r="70" fill="#fffbe6"/><circle r="110" fill="#fff3b0" opacity=".3"/></g>`;
const table = (x, y) => `<g transform="translate(${x} ${y})">${shadow(0, 0, 330)}<ellipse cy="-90" rx="330" ry="70" fill="#a0693a"/><ellipse cy="-100" rx="330" ry="70" fill="#c08a4a"/><ellipse cy="-104" rx="300" ry="58" fill="#fff" opacity=".2"/></g>`;
const plate = (x, y, food = '#e2a24a') => `<g transform="translate(${x} ${y})"><ellipse rx="70" ry="22" fill="#fff"/><ellipse rx="52" ry="15" fill="#e8edf0"/><ellipse cy="-8" rx="36" ry="14" fill="${food}"/></g>`;
const map = () => { const id = P(); return `<defs><linearGradient id="${id}" x2="1" y2="1"><stop offset="0" stop-color="#f3dfb0"/><stop offset="1" stop-color="#e2c07c"/></linearGradient></defs><rect width="1600" height="900" fill="#2b78a8"/><path d="M200 60 Q600 20 1100 80 Q1500 140 1520 500 Q1480 860 1000 880 L200 880 Q120 500 200 60Z" fill="url(#${id})"/><path d="M200 60 Q600 20 1100 80 Q1500 140 1520 500" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>`; };
const route = (d, t = 0) => `<path d="${d}" fill="none" stroke="#7a4a20" stroke-width="10" stroke-linecap="round" stroke-dasharray="6 22" opacity=".35"/><path d="${d}" fill="none" stroke="#b0485f" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" style="animation:f-path 5s ${t}s ease forwards"/>`;
const pin = (x, y, label, t = 0) => `<g transform="translate(${x} ${y})"><g class="pop" ${T(t)}><path d="M0 0 C-40 -50 -40 -100 0 -100 C40 -100 40 -50 0 0Z" fill="#0E4D4F"/><circle cy="-66" r="14" fill="#D9A441"/><rect x="-90" y="10" width="180" height="56" rx="28" fill="#fff"/><text y="48" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="30" fill="#0E4D4F">${label}</text></g></g>`;
const word = (x, y, txt, c = '#0E4D4F', sz = 56, t = 0) => `<g class="pop" ${T(t)}><rect x="${x - txt.length * sz * .32 - 30}" y="${y - sz - 6}" width="${txt.length * sz * .64 + 60}" height="${sz + 34}" rx="${(sz + 34) / 2}" fill="#fff" opacity=".95"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="${sz}" fill="${c}">${txt}</text></g>`;
const heart = (x, y, s = 1, t = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="pop" ${T(t)}><path d="M0 30 C-70 -20 -50 -80 0 -50 C50 -80 70 -20 0 30Z" fill="#e2465f"/><circle cx="-22" cy="-46" r="10" fill="#fff" opacity=".5"/></g></g>`;
const cat = (x, y) => `<g transform="translate(${x} ${y})">${shadow(0, 0, 60)}<ellipse cy="-40" rx="60" ry="38" fill="#e59a4a"/><circle cx="55" cy="-80" r="32" fill="#e59a4a"/><path d="M35 -105 l8 -26 l14 20Z M62 -108 l14 -22 l6 26Z" fill="#e59a4a"/><circle cx="62" cy="-84" r="5" fill="#222"/><path d="M-58 -50 q-40 -40 -10 -80" stroke="#e59a4a" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
const bowl = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-50 -30 h100 q-10 30 -50 30 q-40 0 -50 -30Z" fill="#2F6FB0"/><ellipse cy="-30" rx="50" ry="10" fill="#8fd0f0"/></g>`;
const quake = inner => `<g style="animation:f-shake .12s linear infinite">${inner}</g>`;
document.head.insertAdjacentHTML('beforeend', '<style>@keyframes f-shake{25%{transform:translate(6px,-3px)}75%{transform:translate(-6px,3px)}}</style>');

S.F = {sky, vig, sun, moon, dunes, grass, floor, sea, rain, cloud, shadow, palm, house, kaaba, mosque, person, camel, brick, idol, fire, garden, ark, scale, book, light, table, plate, map, route, pin, word, heart, cat, bowl, quake, T};

/* ---------- المشغّل ---------- */
S.film = (el, shots, {title = '', auto = true} = {}) => {
  let i = 0, playing = auto, timer;
  el.innerHTML = `<div class="film"><div class="stage"></div><div class="capw"></div><div class="ctl"><button data-a="prev" aria-label="السابق"><svg viewBox="0 0 24 24" width="22"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3"/></svg></button><button data-a="play" aria-label="تشغيل"></button><button data-a="next" aria-label="التالي"><svg viewBox="0 0 24 24" width="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3"/></svg></button><div class="dots">${shots.map(() => '<i><b></b></i>').join('')}</div></div></div>`;
  const f = el.querySelector('.film'), st = f.querySelector('.stage'), cap = f.querySelector('.capw'), dots = [...f.querySelectorAll('.dots i')], pb = f.querySelector('[data-a=play]');
  const PA='<svg viewBox="0 0 24 24" width="22"><rect x="6" y="5" width="4" height="14" fill="currentColor"/><rect x="14" y="5" width="4" height="14" fill="currentColor"/></svg>', PL='<svg viewBox="0 0 24 24" width="22"><path d="M17 5v14L6 12z" fill="currentColor"/></svg>';
  const show = n => {
    clearTimeout(timer); i = Math.max(0, Math.min(shots.length - 1, n)); const s = shots[i], d = s.d || Math.max(5, s.cap.length / 11);
    st.innerHTML = `<svg class="shot" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${s.art}${vig()}</svg>${title ? `<div class="ttl">${title}</div>` : ''}`; cap.innerHTML = `<div class="cap">${s.cap}</div>`;
    dots.forEach((x, j) => { x.className = j < i ? 'done' : j === i ? 'on' : ''; x.style.setProperty('--d', d + 's'); });
    if (S.say && playing) S.say(s.cap);
    if (playing && i < shots.length - 1) timer = setTimeout(() => show(i + 1), d * 1000);
  };
  const setPlay = p => { playing = p; f.classList.toggle('paused', !p); pb.innerHTML = p ? PA : PL; if (p) show(i === shots.length - 1 ? 0 : i); else clearTimeout(timer); };
  f.querySelector('.ctl').onclick = e => { const a = e.target.closest('button')?.dataset.a; if (a === 'play') setPlay(!playing); if (a === 'next') show(i + 1); if (a === 'prev') show(i - 1); };
  dots.forEach((x, j) => x.onclick = () => show(j));
  f.classList.toggle('paused', !playing); pb.innerHTML = playing ? PA : PL; show(0);
  const ob = new MutationObserver(() => { if (!document.body.contains(f)) { clearTimeout(timer); ob.disconnect(); } }); ob.observe(document.body, {childList: true, subtree: true});
};
S.filmStep = (shots, title) => ({name: 'فيلم الشرح', render: el => S.film(el, shots, {title})});
}

/* فيلم تلقائي لكل درس ليس له فيلم مصنوع يدوياً: يجمع جمل الشرح من خطوات الدرس ويبني مشاهد بخلفية المادة ورسم الفكرة */
{
const S = window.SIRAJ, F = S.F;
const grab = L => {
  const out = [], u = S.ui, keep = {explain: u.explain, points: u.points, motion: u.motion, story: u.story};
  u.explain = (el, sc) => sc.forEach(([, t]) => out.push(t)); u.points = (el, ps) => ps.forEach(p => out.push(typeof p === 'string' ? p : p[1] || p[0]));
  u.motion = (el, svg, ls) => ls.forEach(l => out.push(l)); u.story = (el, sc) => sc.forEach(x => x.t && out.push(x.t));
  const sy = S.say; S.say = () => {};
  L.steps.slice(1).filter(s => /شرح|القصّة|القصة|المعنى|التفسير|نفهم|حديث|آية|الآية|الكريمة|نتعلّم|نتعلم|أتعلّم|معلومات|فكرة|الدرس|ملخّص|ملخص|نقاط|قاعدة|القاعدة|مفهوم/.test(s.name)).forEach(s => { try { s.render(document.createElement('div'), {done() {}}); } catch (e) {} });
  Object.assign(u, keep); S.say = sy;
  return [...new Set(out.map(t => String(t).replace(/<[^>]+>/g, '').trim()).filter(t => t.length > 6 && t.length < 160))].slice(0, 7);
};
const BG = {
  islamic: i => [F.sky(['dawn', 'day', 'dusk'][i % 3]) + F.dunes('#e8d29a', '#cfae6a') + F.mosque(1380, 690, .45) + F.palm(160, 700, .7)],
  science: i => [F.sky('day') + F.sun(1420, 120, 50) + F.cloud(260, 150, .6) + F.grass()],
  social: i => [F.sky(i % 2 ? 'dawn' : 'day') + F.dunes('#d8c08a', '#b89a62') + F.palm(1440, 700, .6) + F.house(60, 700, 180, 130)],
  math: () => [`<rect width="1600" height="900" fill="#e9e1cf"/><rect x="60" y="40" width="1480" height="640" rx="20" fill="#24463f"/><rect x="60" y="40" width="1480" height="640" rx="20" fill="none" stroke="#8a5a2b" stroke-width="22"/>` + F.floor('#b88a5a')],
};
const bgFor = (k, i) => (BG[k] || (() => [`<rect width="1600" height="900" fill="#f3ead6"/><rect x="0" y="0" width="1600" height="640" fill="#efe2c6"/>` + F.floor('#c99a6b') + `<rect x="1240" y="120" width="220" height="300" rx="12" fill="#8a5a2b"/>${[0, 1, 2].map(r => `<rect x="1260" y="${150 + r * 90}" width="180" height="60" fill="#${['c4572e', '2F6FB0', '3E8A4F'][r]}"/>`).join('')}`]))(i)[0];
const card = (svg, i) => {
  const s = svg.replace(/<svg\b/, '<svg x="340" y="70" width="920" height="560"');
  return `<g class="${['rise', 'pop', 'drop'][i % 3]}"><rect x="320" y="${i % 2 ? 66 : 74}" width="960" height="590" rx="34" fill="#000" opacity=".22" transform="translate(10 16)"/><rect x="320" y="60" width="960" height="590" rx="34" fill="#fffdf6"/>${s}<rect x="320" y="60" width="960" height="590" rx="34" fill="none" stroke="#D9A441" stroke-width="8"/></g>`;
};
S.autoFilm = (L, k, meta) => {
  if (!L || L.steps.some(s => s.name === 'فيلم الشرح') || L._af) return; L._af = 1;
  let lines; try { lines = grab(L); } catch (e) { return; } if (lines.length < 2) return;
  const shots = lines.map((t, i) => { const sn = S.sceneFor?.(t); const pic = sn ? S.scene(sn) : S.art('cov-' + k) || S.art('cov-reading');
    return {art: bgFor(k, i) + card(pic, i), cap: t}; });
  L.steps.splice(1, 0, S.filmStep(shots, meta?.t));
};
}
