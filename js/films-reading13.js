/* أفلام القراءة للصفوف ١–٣: حروف الأول (رسم الحرف، أشكاله، حركاته، كلماته بالصور)، والتنوين والشدّة واللام، والمحادثة والتعبير. */
{
const S = window.SIRAJ, {board, G, P, B} = S.MK;
const EM = {بقرة: '🐄', موز: '🍌', ليمون: '🍋', دب: '🐻', فنجان: '☕', فراشة: '🦋', فانوس: '🏮', رمان: '🍎', جزر: '🥕', شمس: '☀️', نمل: '🐜', نار: '🔥', حصان: '🐴', تمر: '🌴', توت: '🍓', مسطرة: '📏', مدرسة: '🏫', وردة: '🌹', طاووس: '🦚', يد: '✋', خيار: '🥒', طيور: '🐦', قلم: '✏️', قارب: '⛵', نقود: '💰', كلب: '🐕', طبيب: '👨‍⚕️', طفل: '👦', علم: '🇮🇶', عصفور: '🐦', حمامة: '🕊️', حوت: '🐋', مفتاح: '🔑', شمعة: '🕯️', زهرة: '🌸', غزال: '🦌', حلزون: '🐌', ثلج: '❄️', جامع: '🕌', صندوق: '📦', أسد: '🦁', أرنب: '🐇', أذن: '👂', فأر: '🐭', خبز: '🍞', خوخ: '🍑', ثعلب: '🦊', ثعبان: '🐍', كرة: '⚽', ديك: '🐓', كوب: '🥛', هدية: '🎁', زهور: '💐', ذبابة: '🪰', بذور: '🌱', عظام: '🦴', سلة: '🧺', قبعة: '🎩', لعبة: '🧸', ببغاء: '🦜', عالم: '🌍', خشب: '🪵', حذاء: '👟'};
const has = e => e && (S.picList[e] || S.picList[e.replace(/️/g, '')] || S.picList[[...e][0]]);
const pic = (w, x, y, s, t) => { const e = EM[w]; if (!has(e)) return ''; return `<g class="pop" style="--t:${t}s"><svg x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" viewBox="0 0 64 64">${S.pic(e).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`; };
const NJ = 'اأإآدذرزوؤة';
const forms = c => NJ.includes(c) ? [['منفصل', c], ['متّصل في الآخر', 'ـ' + c]] : [['في أوّل الكلمة', c + 'ـ'], ['في وسطها', 'ـ' + c + 'ـ'], ['في آخرها', 'ـ' + c], ['منفصلاً', c]];
const big = (s, x, y, sz, c, t, draw) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="${sz}" direction="rtl" fill="${draw ? 'none' : c}" stroke="${c}" stroke-width="${draw ? 6 : 0}" ${draw ? `stroke-dasharray="3000" stroke-dashoffset="3000" style="animation:f-path 2.6s ${t}s ease forwards, f-fill .8s ${t + 2.4}s forwards"` : `class="pop" style="--t:${t}s"`}>${s}</text>`;
const word = (w, c, x, y, sz, t) => `<text class="pop" style="--t:${t}s" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="${sz}" direction="rtl" fill="#fff">${[...w].map(ch => ch === c || (c === 'أ' && 'أإآ'.includes(ch)) ? `<tspan fill="${G}">${ch}</tspan>` : ch).join('')}</text>`;
const sh = (art, cap) => ({art, cap});
const BB = (extra, lines = []) => board(lines, extra);
const css = document.createElement('style'); css.textContent = '@keyframes f-fill{to{fill:#D9A441}}'; document.head.append(css);

const letterFilm = (c, words) => {
  const name = {ب:'الباء',م:'الميم',د:'الدال',ف:'الفاء',ر:'الراء',س:'السين',ن:'النون',ت:'التاء',ة:'التاء المربوطة',و:'الواو',ي:'الياء',ق:'القاف',ل:'اللام',ط:'الطاء',ع:'العين',ح:'الحاء',ش:'الشين',ز:'الزاي',ج:'الجيم',ص:'الصاد',أ:'الألف',ض:'الضاد',خ:'الخاء',ث:'الثاء',ك:'الكاف',غ:'الغين',ه:'الهاء',ذ:'الذال',ظ:'الظاء'}[c] || c;
  const shots = [
    sh(BB(big(c, 800, 380, 420, G, .3, 1)), `هذا حرف ${name}. انظر كيف يُرسَم، ثمّ ارسمه بإصبعك في الهواء.`),
    sh(BB(forms(c).map(([n, f], i, a) => `<g class="rise" style="--t:${.3 + i * .5}s"><rect x="${800 + (a.length / 2 - i - 1) * 330 + 15}" y="220" width="300" height="380" rx="26" fill="#ffffff14" stroke="${G}" stroke-width="3"/>${big(f, 800 + (a.length / 2 - i - 1) * 330 + 165, 390, 190, '#fff', .4 + i * .5)}<text x="${800 + (a.length / 2 - i - 1) * 330 + 165}" y="560" text-anchor="middle" font-family="Noto Kufi Arabic" font-size="34" fill="${G}" direction="rtl">${n}</text></g>`).join('')), `للحرف أشكال حسب مكانه في الكلمة.`),
    sh(BB([`${c}َ`, `${c}ُ`, `${c}ِ`, `${c}ا`, `${c}و`, `${c}ي`].map((f, i) => `<g class="pop" style="--t:${.3 + i * .4}s"><circle cx="${1300 - i * 200}" cy="400" r="88" fill="${[G, P, B][i % 3]}"/>${big(f, 1300 - i * 200, 400, 110, '#1f4a42', 0)}</g>`).join('')), `نقرأ الحرف مع الحركات والمدّ: ${c}َ، ${c}ُ، ${c}ِ، ${c}ا، ${c}و، ${c}ي.`),
    ...words.map((w, i) => sh(BB(pic(w, 800, 300, 300, .3) + word(w, c, 800, has(EM[w]) ? 560 : 400, has(EM[w]) ? 150 : 220, .9)), `نقرأ: ${w}. أين حرف ${name}؟ إنّه باللون الذهبي.`)),
  ];
  return shots;
};
const SPECIAL = {
  'تنوين الضم': [sh(BB(big('كتابٌ', 800, 360, 260, '#fff', .3)), 'تنوين الضمّ: ضمّتان فوق آخر الكلمة، ننطقهما «ـُنْ»: كتابُنْ.'), sh(BB(['قلمٌ', 'بابٌ', 'ولدٌ'].map((w, i) => big(w, 1250 - i * 450, 400, 150, [G, P, B][i], .3 + i * .5)).join('')), 'قلمٌ، بابٌ، ولدٌ.')],
  'تنوين الفتح': [sh(BB(big('كتاباً', 800, 360, 260, '#fff', .3)), 'تنوين الفتح: فتحتان، ننطقهما «ـَنْ»، وغالباً نضيف ألفاً: كتاباً.'), sh(BB(['قلماً', 'باباً', 'ولداً'].map((w, i) => big(w, 1250 - i * 450, 400, 150, [G, P, B][i], .3 + i * .5)).join('')), 'قلماً، باباً، ولداً.')],
  'تنوين الكسر': [sh(BB(big('كتابٍ', 800, 360, 260, '#fff', .3)), 'تنوين الكسر: كسرتان تحت آخر الكلمة، ننطقهما «ـِنْ»: كتابِنْ.'), sh(BB(['قلمٍ', 'بابٍ', 'ولدٍ'].map((w, i) => big(w, 1250 - i * 450, 400, 150, [G, P, B][i], .3 + i * .5)).join('')), 'قلمٍ، بابٍ، ولدٍ.')],
  'الشدّة': [sh(BB(big('ّ', 800, 420, 400, G, .3)), 'الشدّة تعني أنّ الحرف مكرّر: الأوّل ساكن والثاني متحرّك.'), sh(BB(big('مدَّ = مدْ + دَ', 800, 400, 140, '#fff', .3)), 'مدَّ = مدْدَ.'), sh(BB(['رمّان', 'سكّر', 'جدّة'].map((w, i) => big(w, 1250 - i * 450, 400, 140, [G, P, B][i], .3 + i * .5)).join('')), 'رمّان، سكّر، جدّة.')],
  'اللام الشمسية واللام القمرية': [sh(BB(big('الشَّمس', 1150, 380, 160, G, .3) + big('القَمَر', 450, 380, 160, B, .8)), 'اللام الشمسية تُكتب ولا تُلفظ، واللام القمرية تُكتب وتُلفظ.'), sh(BB(big('النّور · الرّجل', 800, 300, 110, G, .3) + big('الكتاب · البيت', 800, 520, 110, B, .9)), 'النّور والرّجل: لام شمسية. الكتاب والبيت: لام قمرية.')],
};
const talk = (topic, kind) => { const sc = S.sceneFor?.(topic), art = sc ? S.scene(sc).replace(/<svg\b/, '<svg x="380" y="90" width="840" height="520"') : '';
  return [sh(BB(art, art ? [] : [[topic, G, 110]]), `${kind === 'w' ? 'نكتب' : 'نتحدّث'} اليوم عن: ${topic}.`),
    sh(BB('', [['ماذا أرى؟', G], ['ماذا أفعل؟', P], ['بماذا أشعر؟', B]]), 'نجيب عن الأسئلة بجمل تامّة: أرى… ، أفعل… ، أشعر…'),
    sh(BB('', [['البداية'], ['الوسط'], ['الخاتمة', G]]), kind === 'w' ? 'نرتّب أفكارنا: جملة تبدأ الموضوع، ثمّ التفاصيل، ثمّ جملة تختم.' : 'نتكلّم بصوت واضح، وننتظر دورنا، ونحترم رأي زملائنا.')]; };

const add = (key, fn) => { const C = S.content[key]; if (!C) return; (S.lessons[key] || []).forEach((l, i) => { const L = C[i + 1]; if (!L || L.steps.some(s => s.name === 'فيلم الشرح')) return; const shots = fn(l, L); if (shots?.length) L.steps.splice(1, 0, {name: 'فيلم الشرح', render: el => S.film(el, shots, {title: l.t})}); }); };
add('1-reading', l => {
  const m = l.t.match(/^حرف (.)$/); if (m) { const w = (l.g.match(/يقرأ: ([^.]*)/) || [, ''])[1].split(/[،,]\s*/).filter(Boolean); return letterFilm(m[1], w); }
  if (SPECIAL[l.t]) return SPECIAL[l.t];
  if (/الاستماع والمحادثة/.test(l.t)) return talk(l.t.split(':')[0], 'c');
});
for (const k of ['2-reading', '3-reading']) add(k, l => { const m = l.t.match(/^(المحادثة|التعبير الكتابي): (.*)$/); if (m) return talk(m[2], m[1] === 'المحادثة' ? 'c' : 'w'); });

const poemFilm = (title, lines) => { const name = title.replace(/^نشيد\s*|\s*\(محفوظة\)/g, ''), sc = S.sceneFor?.(name), art = sc ? S.scene(sc).replace(/<svg\b/, '<svg x="430" y="200" width="740" height="480"') : '';
  const out = [sh(BB(art, [[name, G, 110]]), `نشيد «${name}»: نستمع أولاً، ثمّ نردّد معاً بصوت جميل.`)];
  (lines || []).forEach((ln, i) => { const [a, b] = ln.split(/\s*…\s*/); out.push(sh(BB('', b ? [[a, B, 84], [b, G, 84]] : [[a, B, 84]]), `البيت ${['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'][i] || ''}: نقرؤه ببطء ونفهم معناه.`)); });
  if (!lines) out.push(sh(BB('', [['نستمع', B], ['نردّد', G], ['نحفظ', P]]), 'نفتح الكتاب على صفحة النشيد، يقرأ المعلّم ونردّد بعده بيتاً بيتاً.'));
  out.push(sh(BB('', [['أحفظ البيت', G], ['ثمّ أُسمِعه', B]]), 'نكرّر كلّ بيت ثلاث مرات حتى نحفظه، ثمّ نسجّل أصواتنا.'));
  return out; };
add('1-reading', l => /^نشيد/.test(l.t) ? poemFilm(l.t) : null);
for (const k of ['2-reading', '3-reading']) { add(k, (l, L) => { if (!/محفوظة|نشيد/.test(l.t)) return; const st = L.steps.find(s => s.lines); return poemFilm(l.t, st?.lines); }); }
}
