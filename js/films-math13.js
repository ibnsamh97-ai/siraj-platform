/* أفلام سبّورة متحرّكة لرياضيات الصفوف ١–٣: كلّ درس يُرسم بمشاهد تناسب فكرته (عدّ، جمع، طرح، ضرب، قسمة، كسور، أشكال، وقت، قياس، منازل…) */
{
const S = window.SIRAJ, {board, fracBar, numLine, G, P, B} = S.MK, ar = S.math.ar;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
/* رسوم صغيرة */
const apple = (x, y, t, c = '#e2463b') => `<g class="pop" style="--t:${t}s"><circle cx="${x}" cy="${y}" r="34" fill="${c}"/><circle cx="${x - 12}" cy="${y - 12}" r="9" fill="#fff" opacity=".35"/><path d="M${x} ${y - 32}q4-18 16-22" stroke="#6b3e1d" stroke-width="6" fill="none"/><ellipse cx="${x + 16}" cy="${y - 42}" rx="14" ry="7" fill="#4caf50"/></g>`;
const row = (n, x0, y, c, t0 = .4, gap = 84) => Array.from({length: n}, (_, i) => apple(x0 + (i % 10) * gap, y + Math.floor(i / 10) * 84, t0 + i * .18, c)).join('');
const gone = (n, x0, y, t0 = 2.6, gap = 84) => Array.from({length: n}, (_, i) => `<g style="animation:f-out .6s ${t0 + i * .25}s both;transform-box:fill-box;transform-origin:center">${apple(x0 + i * gap, y, 0)}</g>`).join('');
const txt = (x, y, s, sz = 90, c = '#fff', t = 0) => `<text class="pop" style="--t:${t}s" x="${x}" y="${y}" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="${sz}" fill="${c}" direction="ltr">${s}</text>`;
const rod = (x, y, t) => `<g class="drop" style="--t:${t}s">${Array.from({length: 10}, (_, j) => `<rect x="${x}" y="${y + j * 30}" width="40" height="28" rx="4" fill="#4fb3a9" stroke="#fff" stroke-width="2"/>`).join('')}</g>`;
const cube = (x, y, t) => `<rect class="pop" style="--t:${t}s" x="${x}" y="${y}" width="40" height="28" rx="4" fill="${G}" stroke="#fff" stroke-width="2"/>`;
const flat = (x, y, t) => `<g class="drop" style="--t:${t}s"><rect x="${x}" y="${y}" width="200" height="200" rx="8" fill="#e46e5a" stroke="#fff" stroke-width="3"/>${Array.from({length: 9}, (_, j) => `<path d="M${x + 20 * (j + 1)} ${y}v200M${x} ${y + 20 * (j + 1)}h200" stroke="#fff" stroke-opacity=".5"/>`).join('')}</g>`;
const clock = (h, m, x = 800, y = 450) => { const ha = (h % 12 + m / 60) * 30, ma = m * 6;
  return `<g class="pop" style="--t:.3s"><circle cx="${x}" cy="${y}" r="210" fill="#fff" stroke="${G}" stroke-width="14"/>${Array.from({length: 12}, (_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${x + 165 * Math.sin(a)}" y="${y - 165 * Math.cos(a) + 16}" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="42" fill="#1f4a42">${ar(i + 1)}</text>`; }).join('')}
  <line x1="${x}" y1="${y}" x2="${x}" y2="${y - 105}" stroke="#1f4a42" stroke-width="16" stroke-linecap="round" transform="rotate(${ha} ${x} ${y})"/>
  <line x1="${x}" y1="${y}" x2="${x}" y2="${y - 160}" stroke="${G}" stroke-width="10" stroke-linecap="round" transform="rotate(${ma} ${x} ${y})"/><circle cx="${x}" cy="${y}" r="14" fill="#1f4a42"/></g>`; };
const shapes = () => [`<polygon class="pop" style="--t:.4s" points="260,600 380,380 500,600" fill="${G}"/>`, `<rect class="pop" style="--t:1s" x="600" y="400" width="200" height="200" fill="${P}"/>`, `<rect class="pop" style="--t:1.6s" x="900" y="430" width="280" height="170" fill="${B}"/>`, `<circle class="pop" style="--t:2.2s" cx="1350" cy="500" r="100" fill="#9be38f"/>`].join('')
  + [['مثلّث', 380], ['مربّع', 700], ['مستطيل', 1040], ['دائرة', 1350]].map(([n, x], i) => txt(x, 670, n, 44, '#fff', 2.6 + i * .3)).join('');
const solids = () => `<g class="pop" style="--t:.4s"><path d="M250 420l120-60 120 60v160l-120 60-120-60z" fill="#e46e5a"/><path d="M250 420l120 60 120-60M370 480v160" stroke="#fff" stroke-width="4" fill="none"/></g>
  <g class="pop" style="--t:1s"><ellipse cx="700" cy="400" rx="100" ry="30" fill="#7fc8f8"/><rect x="600" y="400" width="200" height="180" fill="#5aaee8"/><ellipse cx="700" cy="580" rx="100" ry="30" fill="#5aaee8"/></g>
  <g class="pop" style="--t:1.6s"><circle cx="1030" cy="490" r="110" fill="${G}"/><ellipse cx="1000" cy="450" rx="40" ry="24" fill="#fff" opacity=".35"/></g>
  <g class="pop" style="--t:2.2s"><path d="M1340 360l110 230h-220z" fill="#9be38f"/><ellipse cx="1340" cy="590" rx="110" ry="28" fill="#7cc76f"/></g>`
  + [['مكعّب', 370], ['أسطوانة', 700], ['كرة', 1030], ['مخروط', 1340]].map(([n, x], i) => txt(x, 680, n, 44, '#fff', 2.8 + i * .3)).join('');
const ruler = (cm = 10) => `<g class="rise" style="--t:.3s"><rect x="250" y="470" width="1100" height="110" rx="10" fill="#f6d77a"/>${Array.from({length: cm + 1}, (_, i) => `<path d="M${270 + i * 106} 470v${i % 5 ? 36 : 56}" stroke="#3b2a12" stroke-width="4"/><text x="${270 + i * 106}" y="560" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="30" fill="#3b2a12">${ar(i)}</text>`).join('')}</g>`
  + `<rect class="pop" style="--t:1.2s" x="270" y="400" width="${Math.min(cm, 7) * 106}" height="40" rx="20" fill="${P}"/>`;
const grid = (r, c, t0 = .4) => Array.from({length: r * c}, (_, i) => `<circle class="pop" style="--t:${t0 + i * .08}s" cx="${800 - (c - 1) * 45 + (i % c) * 90}" cy="${320 + Math.floor(i / c) * 80}" r="30" fill="${[G, P, B, '#9be38f'][Math.floor(i / c) % 4]}"/>`).join('');
const bars = vals => vals.map((v, i) => `<g class="rise" style="--t:${.4 + i * .3}s"><rect x="${360 + i * 240}" y="${640 - v * 40}" width="150" height="${v * 40}" rx="10" fill="${[G, P, B, '#9be38f', '#e46e5a'][i]}"/>${txt(435 + i * 240, 620 - v * 40, ar(v), 50)}</g>`).join('') + '<path d="M320 640h1000" stroke="#fff" stroke-width="5"/>';
const coin = (x, y, t, v) => `<g class="drop" style="--t:${t}s"><circle cx="${x}" cy="${y}" r="60" fill="#e0b54a" stroke="#a37a1a" stroke-width="8"/>${txt(x, y + 18, v, 46, '#5a3d06')}</g>`;
const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const months = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيّار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأوّل', 'تشرين الثاني', 'كانون الأوّل'];
const chips = (list, y = 420, sz = 40) => list.map((d, i) => `<g class="pop" style="--t:${.3 + i * .25}s"><rect x="${1400 - (i % 6) * 210}" y="${y + Math.floor(i / 6) * 110 - 50}" width="190" height="80" rx="40" fill="${[G, P, B, '#9be38f'][i % 4]}"/>${txt(1495 - (i % 6) * 210, y + Math.floor(i / 6) * 110 + 4, d, sz, '#1f4a42')}</g>`).join('');
const N = n => ar(n.toLocaleString('en').replace(/,/g, ' '));

/* القوالب: [نمط العنوان، (title) => مشاهد] — المشهد: {art, cap} */
const sh = (lines, cap, extra = '') => ({art: board(lines, extra), cap});
const T = [
 [/الضرب|ضرب/, t => { const m = (t.match(/[٠-٩]+/) || [])[0], k = m ? +m.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) : rnd(2, 5), r = k > 1 && k < 10 ? k : rnd(2, 5), c = rnd(2, 5); return [
   sh([[`${ar(r)} صفوف، في كلّ صفّ ${ar(c)}`, '#fff', 64]], 'نرتّب الأشياء صفوفاً متساوية.', grid(r, c)),
   sh([[Array(r).fill(ar(c)).join(' + ') + ` = ${ar(r * c)}`, B, 64]], 'الضرب جمعٌ متكرّر لعدد واحد.'),
   sh([[`${ar(r)} × ${ar(c)} = ${ar(r * c)}`, G]], `إذن ${ar(r)} × ${ar(c)} = ${ar(r * c)}، و${ar(c)} × ${ar(r)} يعطي الناتج نفسه.`)]; }],
 [/القسمة|قسمة/, () => { const g = rnd(2, 4), e = rnd(2, 4), n = g * e; return [
   sh([[`${ar(n)} تفّاحة على ${ar(g)} أطفال`, '#fff', 64]], `عندنا ${ar(n)} تفّاحة نريد توزيعها بالتساوي.`, row(n, 800 - (Math.min(n, 10) - 1) * 42, 400)),
   sh([[`${ar(n)} ÷ ${ar(g)} = ${ar(e)}`, G]], `كلّ طفل يأخذ ${ar(e)}. القسمة توزيع بالتساوي.`, Array.from({length: g}, (_, i) => `<rect class="pop" style="--t:${.3 + i * .3}s" x="${800 - g * 160 + i * 320 + 20}" y="360" width="280" height="280" rx="30" fill="#ffffff22" stroke="#fff" stroke-width="3"/>` + row(e, 800 - g * 160 + i * 320 + 70, 460 + 0, '#e2463b', 1 + i * .4, 70).replace(/r="34"/g, 'r="28"')).join('')),
   sh([[`${ar(g)} × ${ar(e)} = ${ar(n)}`, B]], 'نتحقّق بالضرب: القسمة عكس الضرب.')]; }],
 [/الكسر|الكسور|كسور|كسر/, t => { const q = /١\/٤|ربع/.test(t) ? 4 : /٢\/٣|٣\/٤/.test(t) ? 3 : /١\/٢|نصف/.test(t) ? 2 : rnd(2, 6); return [
   sh([['الكلّ: قطعة واحدة كاملة']], 'نبدأ بشريط كامل.', fracBar(q, q, 470)),
   sh([[`نقسمه ${ar(q)} أجزاء متساوية`, '#fff', 64]], 'نقسمه إلى أجزاء متساوية تماماً.', fracBar(0, q, 470)),
   sh([[`جزء واحد = ١/${ar(q)}`, G]], `الجزء الملوّن واحد من ${ar(q)}: نكتبه ١/${ar(q)}. البسط فوق والمقام تحت.`, fracBar(1, q, 470))]; }],
 [/الوقت|الساعة|ساعة|بالدقائق/, t => { const half = /نصف/.test(t), qu = /ربع/.test(t), m = half ? 30 : qu ? 15 : /دقائق/.test(t) ? 40 : 0, h = rnd(1, 11); return [
   sh([['الساعة']], 'العقرب القصير للساعات، والعقرب الطويل للدقائق.', clock(h, 0)),
   sh([[`${ar(h)}:${m ? ar(m) : '٠٠'}`, G]], m ? `العقرب الطويل عند ${ar(m / 5)}، يعني ${ar(m)} دقيقة بعد الساعة ${ar(h)}.` : `العقرب الطويل عند ١٢، فالساعة ${ar(h)} تماماً.`, clock(h, m))]; }],
 [/أيّام الأسبوع/, () => [sh([['أيّام الأسبوع سبعة']], 'الأحد، الاثنين، الثلاثاء، الأربعاء، الخميس، الجمعة، السبت.', chips(days)), sh([['الجمعة عيد المسلمين', G]], 'نصلّي الجمعة جماعةً في المسجد.')]],
 [/أشهر السنة|السنة الهجرية/, t => [sh([[/هجري/.test(t) ? 'السنة الهجرية ١٢ شهراً' : 'السنة ١٢ شهراً']], /هجري/.test(t) ? 'محرّم، صفر، ربيع الأوّل… وآخرها ذو الحجّة، ونعرفها بالهلال.' : 'كانون الثاني أوّلها، وكانون الأوّل آخرها.', chips(/هجري/.test(t) ? ['محرّم', 'صفر', 'ربيع الأوّل', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوّال', 'ذو القعدة', 'ذو الحجّة'] : months, 330, 30))]],
 [/الأطوال|الطول|بالسنتيمتر/, () => { const c = rnd(3, 7); return [sh([['نقيس الطول بالمسطرة']], 'نضع بداية الشيء عند الصفر تماماً.', ruler(10)), sh([[`الطول = ${ar(c)} سم`, G]], 'نقرأ الرقم عند نهاية الشيء.', ruler(c))]; }],
 [/الكتلة|بالغرام/, () => [sh([['الكتلة: كم يزن الشيء؟']], 'نقيس الكتلة بالميزان، ووحدتها الغرام والكيلوغرام.', `<g class="pop" style="--t:.3s"><path d="M800 330v260M560 380h480" stroke="#fff" stroke-width="10"/><path d="M520 380l40 120h-80zM1040 380l40 120h-80z" fill="${G}"/><rect x="740" y="590" width="120" height="30" fill="#fff"/></g>${apple(560, 470, 1)}<rect class="pop" style="--t:1.4s" x="1000" y="440" width="80" height="60" fill="#888"/>`), sh([['١ كغم = ١٠٠٠ غم', G]], 'الكيلوغرام ألف غرام.')]],
 [/السعة/, () => [sh([['السعة: كم يتّسع الإناء؟']], 'نقيس السعة باللتر أو بأكواب متساوية.', `<g class="rise" style="--t:.3s"><path d="M650 320h300l-30 330h-240z" fill="#ffffff33" stroke="#fff" stroke-width="6"/><path d="M675 480h250l-20 170h-210z" fill="#5aaee8"/></g>`), sh([['١ لتر = ١٠٠٠ مل', G]], 'اللتر ألف ملّيلتر.')]],
 [/المساحة/, () => [sh([['المساحة = عدد المربّعات']], 'نعدّ المربّعات التي تغطّي الشكل.', grid(3, 4).replace(/<circle/g, '<rect').replace(/cx="([\d.]+)" cy="([\d.]+)" r="30"/g, (m, x, y) => `x="${x - 40}" y="${y - 36}" width="80" height="72"`)), sh([['٣ × ٤ = ١٢ وحدة مربّعة', G]], 'المساحة ١٢ وحدة مربّعة.')]],
 [/الحجم/, () => [sh([['الحجم = عدد المكعّبات']], 'نعدّ المكعّبات التي تملأ المجسّم.', Array.from({length: 8}, (_, i) => `<g class="pop" style="--t:${.3 + i * .2}s" transform="translate(${640 + (i % 4) * 80 - Math.floor(i / 4) * 40} ${420 - Math.floor(i / 4) * 40})"><path d="M0 0h80v80h-80z" fill="${G}" stroke="#fff" stroke-width="3"/><path d="M0 0l40-40h80l-40 40zM80 0l40-40v80l-40 40z" fill="#c98f2a" stroke="#fff" stroke-width="3"/></g>`).join('')), sh([['٨ وحدات مكعّبة', G]], 'الحجم ٨ وحدات مكعّبة.')]],
 [/المجسّمات/, () => [sh([['المجسّمات']], 'المجسّم له طول وعرض وارتفاع: مكعّب، أسطوانة، كرة، مخروط.', solids())]],
 [/الأشكال|الزوايا|المستقيم|الرصف|أضلاع/, t => [sh([[/زوايا/.test(t) ? 'الزاوية: ضلعان ورأس' : 'الأشكال المستوية']], /زوايا/.test(t) ? 'الزاوية القائمة مثل زاوية الكتاب، والحادّة أصغر منها، والمنفرجة أكبر.' : 'المثلّث ٣ أضلاع، والمربّع ٤ أضلاع متساوية، والمستطيل ٤ أضلاع، والدائرة لا أضلاع لها.', /زوايا/.test(t) ? `<path class="rise" d="M400 600h300M400 600v-250" stroke="${G}" stroke-width="12" fill="none"/><rect x="400" y="560" width="40" height="40" fill="none" stroke="#fff" stroke-width="5"/><path class="rise" style="--t:1s" d="M900 600h300M900 600l220-200" stroke="${P}" stroke-width="12" fill="none"/>` : shapes())]],
 [/البيانات|مخطط|التمثيل بالصور|تصنيف/, () => { const v = [rnd(2, 8), rnd(2, 8), rnd(2, 8), rnd(2, 8)]; return [sh([['نمثّل البيانات بالأعمدة']], 'كلّ عمود يبيّن عدد شيء، والأطول هو الأكثر.', bars(v)), sh([[`الأكثر: ${ar(Math.max(...v))}`, G]], 'نقرأ الرسم ونقارن بين الأعمدة.', bars(v))]; }],
 [/النقود|دينار/, () => [sh([['النقود العراقية']], 'نعدّ النقود ونجمعها.', coin(500, 470, .3, '٢٥٠') + coin(800, 470, .7, '٥٠٠') + coin(1100, 470, 1.1, '١٠٠٠'))]],
 [/الأنماط|نمط/, () => { const a = rnd(1, 5), d = rnd(2, 5); return [sh([['أكمل النمط']], 'نبحث عن القاعدة التي تتكرّر.', chips([0, 1, 2, 3].map(i => ar(a + i * d)).concat(['؟']), 450, 48)), sh([[`القاعدة: نزيد ${ar(d)}`, G]], `العدد التالي ${ar(a + 4 * d)}.`)]; }],
 [/العشرات|الآحاد|القيمة المكانية|المئة|المئات|الألف|الألوف|الأعداد من|قراءة العدد/, t => { const k = /ألف|ألوف|٩٩٩٩/.test(t) ? 4 : /مئ|٩٩٩/.test(t) ? 3 : /العشرات|الآحاد/.test(t) ? 2 : GR + 1, n = k === 4 ? rnd(1000, 9999) : k === 3 ? rnd(100, 999) : rnd(11, 99), d = String(n).split('').map(Number); return [
   sh([[N(n)]], 'كلّ رقم في العدد له منزلة.', d.length === 2 ? Array.from({length: d[0]}, (_, i) => rod(400 + i * 55, 280, .3 + i * .15)).join('') + Array.from({length: d[1]}, (_, i) => cube(1000 + (i % 3) * 48, 300 + Math.floor(i / 3) * 34, 1.5 + i * .1)).join('') : d.length === 3 ? Array.from({length: Math.min(d[0], 4)}, (_, i) => flat(220 + i * 60, 300 + i * 20, .3 + i * .2)).join('') + Array.from({length: d[1]}, (_, i) => rod(760 + i * 55, 280, 1.2 + i * .1)).join('') + Array.from({length: d[2]}, (_, i) => cube(1300 + (i % 3) * 48, 300 + Math.floor(i / 3) * 34, 2 + i * .1)).join('') : S.MK.pvChart(d, 0)),
   sh([[d.map((x, i) => ar(x * 10 ** (d.length - 1 - i))).join(' + '), B, 64]], 'نحلّل العدد إلى قيم أرقامه.'),
   sh([[N(n), G]], ['', '', 'عشرات وآحاد', 'مئات وعشرات وآحاد', 'ألوف ومئات وعشرات وآحاد'][d.length] + '.')]; }],
 [/مقارنة|ترتيب|السابق|التالي|أقلّ بمئة|التقريب|تقريب/, t => { const big = /٩٩٩٩|الألوف/.test(t) ? 1000 : /٩٩|مئة|٢٠/.test(t) ? 10 : 1, a = rnd(1, 9) * big + rnd(0, big - 1), b = rnd(1, 9) * big + rnd(0, big - 1), s = a > b ? '>' : a < b ? '<' : '='; return [
   sh([[`${N(a)} ▢ ${N(b)}`]], 'من الأكبر؟ نقارن من المنزلة الكبرى.', big === 1 ? row(a, 200, 420, '#e2463b', .3, 60).replace(/r="34"/g, 'r="24"') + row(b, 900, 420, '#7cc242', .3, 60).replace(/r="34"/g, 'r="24"') : ''),
   sh([[`${N(a)} ${s} ${N(b)}`, G]], 'فتحة الرمز تتّجه نحو العدد الأكبر.')]; }],
 [/العدد صفر|العدد ١٠|العددان|الأعداد [٠-٩]|الأعداد من ١١|العدد الترتيبي/, t => { const ns = (t.match(/[٠-٩]+/g) || ['٣']).map(x => +x.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))), list = /إلى/.test(t) ? [ns[0], ns[ns.length - 1]] : ns; return list.map(n => sh([[ar(n), G, 160]], n ? `هذا العدد ${ar(n)}. لنعدّ معاً: ${Array.from({length: Math.min(n, 20)}, (_, i) => ar(i + 1)).join('، ')}.` : 'الصفر يعني: لا شيء. السلّة فارغة.', n ? row(n, 800 - (Math.min(n, 10) - 1) * 42, 480, '#e2463b', .5) : `<path class="pop" style="--t:.5s" d="M620 440h360l-40 200h-280z" fill="#c98f2a"/>`)); }],
 [/الحقائق المترابطة|العلاقة بين|الربط بين|العدد المفقود/, () => { const a = rnd(2, 9), b = rnd(2, 9); return [sh([[`${ar(a)} + ${ar(b)} = ${ar(a + b)}`], [`${ar(a + b)} − ${ar(b)} = ${ar(a)}`, G]], 'الجمع والطرح عائلة واحدة: كلّ جمع له طرح يعاكسه.')]; }],
 [/خصائص الجمع|خاصية الإبدال/, () => [sh([['٣ + ٥ = ٥ + ٣'], ['= ٨', G]], 'تبديل ترتيب الأعداد لا يغيّر الناتج.')]],
 [/التقدير|تقدير/, () => [sh([['٤٨ + ٣١ ≈ ٥٠ + ٣٠ = ٨٠', G, 70]], 'نقرّب الأعداد ثمّ نجمع لنعرف الناتج تقريباً.')]],
 [/مفهوم الطرح|حقائق الطرح|الطرح بالعدّ|طرح الصفر|الطرح باستعمال|الطرح بالمقارنة/, () => { const a = rnd(5, 9), b = rnd(1, a - 1); return [
   sh([[`${ar(a)} تفّاحات`]], `عندنا ${ar(a)} تفّاحات على الشجرة.`, row(a, 800 - (a - 1) * 42, 430)),
   sh([[`${ar(a)} − ${ar(b)} = ؟`]], `أكلنا ${ar(b)} منها… نراقب ما يختفي.`, row(a - b, 800 - (a - 1) * 42, 430, '#e2463b', 0) + gone(b, 800 - (a - 1) * 42 + (a - b) * 84, 430, 1)),
   sh([[`${ar(a)} − ${ar(b)} = ${ar(a - b)}`, G]], `بقي ${ar(a - b)}. الطرح يعني: ننقص ونرى كم بقي.`, row(a - b, 800 - (a - b - 1) * 42, 470))]; }],
 [/جمع|الجمع|قصص الجمع|تكوين الأعداد/, t => { const big = /مرتبتين|المئات|العشرات|أربع|إعادة|ثلاثة أعداد/.test(t);
   if (big) { const a = rnd(12, 48), b = rnd(13, 39); return [
     sh([[`${ar(a)} + ${ar(b)}`]], 'نجمع الآحاد أوّلاً ثمّ العشرات.', `${Array.from({length: Math.floor(a / 10)}, (_, i) => rod(300 + i * 55, 300, .3 + i * .2)).join('')}${Array.from({length: a % 10}, (_, i) => cube(560 + (i % 3) * 48, 300 + Math.floor(i / 3) * 34, 1 + i * .1)).join('')}${Array.from({length: Math.floor(b / 10)}, (_, i) => rod(900 + i * 55, 300, 1.6 + i * .2)).join('')}${Array.from({length: b % 10}, (_, i) => cube(1160 + (i % 3) * 48, 300 + Math.floor(i / 3) * 34, 2.2 + i * .1)).join('')}`),
     sh([[`آحاد: ${ar(a % 10)} + ${ar(b % 10)} = ${ar(a % 10 + b % 10)}`, B, 70], [`عشرات: ${ar(Math.floor(a / 10))} + ${ar(Math.floor(b / 10))}${a % 10 + b % 10 > 9 ? ' + ١' : ''}`, P, 70]], a % 10 + b % 10 > 9 ? 'إذا زادت الآحاد على تسعة، نكوّن منها عشرة ونحملها إلى العشرات.' : 'نجمع كلّ منزلة وحدها.'),
     sh([[`${ar(a)} + ${ar(b)} = ${ar(a + b)}`, G]], `الناتج ${ar(a + b)}.`)]; }
   const a = rnd(2, 5), b = rnd(1, 4); return [
   sh([[`${ar(a)} + ${ar(b)}`]], `في السلّة ${ar(a)} تفّاحات حمراء، ونضيف ${ar(b)} خضراء.`, row(a, 360, 450) + row(b, 1000, 450, '#7cc242', 1.4)),
   sh([[`${ar(a)} + ${ar(b)} = ${ar(a + b)}`, G]], `نعدّها كلّها معاً: ${Array.from({length: a + b}, (_, i) => ar(i + 1)).join('، ')}.`, row(a, 800 - (a + b - 1) * 42, 470) + row(b, 800 - (a + b - 1) * 42 + a * 84, 470, '#7cc242', .4 + a * .18)),
   sh([['الجمع = نضمّ ونعدّ الكلّ', '#fff', 70]], 'الجمع يعني أن نضمّ مجموعتين ونعرف العدد الكلّي.')]; }],
 [/الطرح|طرح/, t => { const a = rnd(40, 95), b = rnd(11, a - 10); return [
   sh([[`${ar(a)} − ${ar(b)}`]], 'نطرح الآحاد من الآحاد، والعشرات من العشرات.'),
   sh([[`${ar(a % 10)} − ${ar(b % 10)}`, B, 70]], a % 10 < b % 10 ? 'الآحاد لا تكفي، فنستلف عشرة من العشرات.' : 'الآحاد تكفي، نطرح مباشرة.'),
   sh([[`${ar(a)} − ${ar(b)} = ${ar(a - b)}`, G]], `الباقي ${ar(a - b)}، ونتحقّق: ${ar(a - b)} + ${ar(b)} = ${ar(a)}.`)]; }],
 [/خطة حلّ المسألة/, () => [sh([['أفهم'], ['أخطّط'], ['أحلّ'], ['أتحقّق', G]], 'نحلّ كلّ مسألة بأربع خطوات: نفهم، نخطّط، نحلّ، ثمّ نتحقّق.')]],
 [/البعد المكاني/, () => [sh([['فوق — تحت — يمين — يسار']], 'نصف مكان الأشياء: الكرة فوق الصندوق، والقطّة تحت الطاولة.', `<rect class="pop" x="650" y="480" width="300" height="160" fill="#c98f2a"/><circle class="drop" style="--t:1s" cx="800" cy="410" r="70" fill="${P}"/>`)]],
 [/الفردي|الزوجي/, () => [sh([['زوجي: ٢، ٤، ٦، ٨'], ['فردي: ١، ٣، ٥، ٧', G]], 'العدد الزوجي ينقسم أزواجاً بلا باقٍ، والفردي يبقى منه واحد.', grid(2, 3))]],
];
let GR = 1;
const make = t => { for (const [re, f] of T) if (re.test(t)) return f(t); return null; };
for (const g of [1, 2, 3]) {
  GR = g;
  const key = g + '-math', C = S.content[key]; if (!C) continue;
  (S.lessons[key] || []).forEach((l, i) => {
    const L = C[i + 1]; if (!L || L.steps.some(s => s.name === 'فيلم الشرح')) return;
    const step = {name: 'فيلم الشرح', render: el => { GR = g; const shots = make(l.t); if (shots) S.film(el, shots, {title: l.t}); }};
    if (make(l.t)) L.steps.splice(Math.min(1, L.steps.length), 0, step);
  });
}
}
