/* أفلام شرح موشن لدروس التربية الإسلامية — الصف الرابع. تُضاف خطوةً ثانية لكل درس. */
{
const S = window.SIRAJ, F = S.F, {T} = F;
const W = (x, y, t, c, sz, d) => F.word(x, y, t, c, sz, d);
const FILMS = {
 2: [ // الله واحد
  {art: F.sky('day') + F.sun() + F.grass() + F.house(260, 660, 300, 200, '#f1d9a8') + F.person(700, 700, '#2F6FB0') + F.person(860, 700, '#3E8A4F') + `<g class="pop" ${T(.6)}><rect x="300" y="300" width="220" height="60" rx="10" fill="#b0485f"/><text x="410" y="342" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="34" fill="#fff">حلويات</text></g>`, cap: 'شريكان في محلّ حلوى، كلّ واحد منهما يريد أمراً مختلفاً.'},
  {art: F.sky('storm') + F.grass() + F.house(260, 660, 300, 200, '#b8a07a') + `<g class="drop" ${T(.4)}><rect x="300" y="420" width="220" height="70" rx="8" fill="#555"/><text x="410" y="470" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="800" font-size="34" fill="#fff">مُغلق</text></g>` + W(1100, 360, 'اختلفا ففسد العمل', '#b0485f', 52, .8), cap: 'اختلفا، فأُغلق المحلّ وفسد العمل.'},
  {art: F.sky('day') + F.sun(1100, 300, 110) + `<g class="spin" transform="translate(1100 300)"><ellipse rx="300" ry="90" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></g>` + F.grass() + F.palm(300, 680) + F.cloud(500, 180), cap: 'الشمس تشرق كلّ يوم، والليل والنهار يتعاقبان بنظام لا يختلّ.'},
  {art: F.sky('night') + F.moon(300, 200) + F.light(800, 380) + W(800, 760, 'اللهُ واحدٌ لا شريك له', '#0E4D4F', 64, .8), cap: 'لو كان للكون إلهان لاختلفا وفسد الكون؛ فالخالق واحدٌ لا شريك له.'}],
 3: [ // الرحمة
  {art: F.sky('day') + F.sun() + F.grass() + F.cat(700, 720) + `<g class="drop" ${T(.8)}>${F.bowl(880, 730)}</g>` + F.person(1100, 720, '#3E8A4F'), cap: 'قطّة عطشى، فيقدّم لها الطفل ماءً.'},
  {art: F.sky('dawn') + F.grass() + F.person(600, 720, '#6d5a8a', 1.1) + F.person(760, 720, '#2F6FB0', .8) + F.heart(680, 380, 1.2, .5) + F.heart(900, 300, .8, .9), cap: 'يساعد جدّه في المشي، ويرحم الكبير والصغير.'},
  {art: F.sky('day') + F.light(800, 320) + W(800, 700, 'مَن لا يَرحم النّاس لا يَرحمه الله', '#0E4D4F', 50, .6), cap: 'من رحم الناس رحمه الله.'}],
 4: [ // وفد يثرب
  {art: F.map() + F.route('M1050 760 Q900 500 820 260', .5) + F.pin(1050 , 760, 'مكّة', 0) + F.pin(820, 260, 'يثرب', 4.5) + `<g style="offset-path:path('M1050 760 Q900 500 820 260');animation:f-move 5s .5s ease forwards;offset-rotate:0deg">${F.camel(0, 0, .45)}</g>`, cap: 'يثرب مدينة في شمال مكّة، يبعد بينهما طريقٌ طويل في الصحراء.', d: 7},
  {art: F.sky('dusk') + F.dunes() + F.kaaba(800, 680, 1.1) + F.person(380, 760, '#8A5A2B') + F.person(500, 770, '#3E8A4F') + F.person(1200, 760, '#2F6FB0'), cap: 'جاء جماعةٌ من أهل يثرب إلى مكّة في موسم الحجّ، فالتقوا بالنبيّ وآمنوا.'},
  {art: F.sky('day') + F.sun() + F.dunes('#e8d29a', '#cfae6a') + F.palm(250, 690) + F.palm(1350, 700, .9) + F.mosque(800, 700, 1.2), cap: 'رجعوا فانتشر الإسلام في يثرب، وصار اسمها: المدينة المنوّرة.'}],
 5: [ // الصوم
  {art: F.sky('dawn') + F.sun(800, 640, 80, '#ffb347') + F.dunes() + W(800, 260, 'الفجر: يبدأ الصوم', '#0E4D4F', 56, .6), cap: 'يبدأ الصوم من طلوع الفجر.'},
  {art: F.sky('day') + F.sun(800, 160) + F.floor('#d9b98a') + F.table(800, 780) + `<g opacity=".35">${F.plate(650, 680)}${F.plate(950, 680, '#c4572e')}</g>` + W(800, 440, 'امتناعٌ عن الطعام والشراب', '#b0485f', 48, .6), cap: 'نمتنع عن الطعام والشراب طوال النهار بنيّة التقرّب إلى الله.'},
  {art: F.sky('dusk') + F.sun(800, 700, 90, '#ff8a4a') + F.dunes('#c9915a', '#9a6a3a') + F.moon(1300, 180) + F.mosque(300, 700, .7), cap: 'ينتهي الصوم عند غروب الشمس، فنُفطر ونحمد الله.'},
  {art: F.sky('night') + F.moon(800, 180) + F.floor('#b88a5a') + F.table(800, 800) + `<g class="drop" ${T(.3)}>${F.plate(560, 700)}</g><g class="drop" ${T(.6)}>${F.plate(800, 690, '#c4572e')}</g><g class="drop" ${T(.9)}>${F.plate(1040, 700, '#8fcf6b')}</g>` + F.heart(1300, 500, 1, 1.4), cap: 'الصوم يعلّمنا الصبر، ونشعر بجوع الفقراء فنعطف عليهم.'}],
 7: [ // الملائكة
  {art: F.sky('night') + F.light(800, 380) + F.cloud(300, 250, .8, '#dfe8ff') + F.cloud(1300, 220, .9, '#dfe8ff'), cap: 'الملائكة خلقٌ من نور، لا نراهم.'},
  {art: F.sky('storm') + F.rain(70) + F.cloud(500, 200, 1.2, '#cfd8e0') + F.cloud(1100, 180, 1.1, '#cfd8e0') + F.grass(), cap: 'ميكائيل موكّلٌ بالمطر والرزق بأمر الله.'},
  {art: F.sky('day') + F.light(800, 300) + F.book(800, 820, .9), cap: 'جبريل ينزل بالوحي على الأنبياء.'},
  {art: F.sky('dawn') + F.light(800, 380) + W(800, 760, 'يطيعون الله ولا يعصونه', '#0E4D4F', 56, .6), cap: 'لا يأكلون ولا يشربون ولا ينامون، ويطيعون الله دائماً.'}],
 8: [ // البنيان
  {art: F.sky('day') + F.sun() + F.grass() + F.brick(740, 580), cap: 'طابوقةٌ وحدها ضعيفة.'},
  {art: F.sky('day') + F.sun() + F.grass() + [0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(c => `<g class="drop" ${T((r * 4 + c) * .12)}>${F.brick(520 + c * 124 + (r % 2) * 62, 580 - r * 60, ['#c4572e', '#b04a26'][(r + c) % 2])}</g>`).join('')).join(''), cap: 'وإذا شدّ بعضها بعضاً صارت بناءً قويّاً.', d: 6},
  {art: F.sky('dawn') + F.grass() + [0, 1, 2, 3, 4].map(i => F.person(450 + i * 170, 720, ['#2F6FB0', '#3E8A4F', '#8A5A2B', '#6d5a8a', '#b0485f'][i])).join('') + F.heart(800, 380, 1.3, .5), cap: 'المؤمنون كالبنيان: يتعاونون فيصيرون أقوياء.'}],
 9: [ // هجرة آل الرسول
  {art: F.sky('night') + F.moon() + F.dunes('#b8a07a', '#8a7450') + F.house(500, 690, 300, 200, '#d9c49a') + `<g class="pop" ${T(.5)}><rect x="1000" y="560" width="120" height="90" rx="10" fill="#8A5A2B"/><rect x="1000" y="560" width="120" height="20" fill="#D9A441"/></g>`, cap: 'بقي الإمام عليّ في مكّة ثلاثة أيّام، يردّ الأمانات إلى أصحابها.'},
  {art: F.map() + F.route('M1050 760 Q900 500 820 260', .3) + F.pin(1050, 760, 'مكّة') + F.pin(820, 260, 'المدينة', 4.3), cap: 'ثمّ هاجر ليلاً ومعه الفواطم ونساءٌ من أقرباء الرسول.', d: 7},
  {art: F.sky('day') + F.sun() + F.dunes('#e8d29a', '#cfae6a') + F.mosque(800, 700) + F.palm(300, 700), cap: 'وصلوا المدينة، فاستقبلهم الرسول بفرح. تعلّمنا: أداء الأمانة.'}],
 10: [ // آداب الطعام
  {art: F.floor('#d9b98a') + `<rect width="1600" height="640" fill="#f3ead6"/>` + F.table(800, 820) + [560, 800, 1040].map((x, i) => `<g class="drop" ${F.T(i * .3)}>${F.plate(x, 720, ['#e2a24a', '#c4572e', '#8fcf6b'][i])}</g>`).join('') + F.person(400, 640, '#2F6FB0', .9) + F.person(1200, 640, '#b0485f', .9, '#f0c9a0', '#C4572E'), cap: 'مائدة الطعام تجمع الأسرة بمحبّة.'},
  {art: `<rect width="1600" height="900" fill="#e7f2f6"/>` + `<g class="pop"><rect x="650" y="300" width="300" height="40" rx="10" fill="#9fb3bd"/><path d="M780 340 v60" stroke="#9fb3bd" stroke-width="20"/></g>` + F.rain(20) + W(800, 700, 'أغسل يديّ', '#0E4D4F', 60, .5), cap: 'نغسل أيدينا قبل الطعام وبعده.'},
  {art: F.floor('#d9b98a') + `<rect width="1600" height="640" fill="#f3ead6"/>` + F.table(800, 820) + F.plate(800, 720) + W(800, 300, 'بسم الله', '#0E4D4F', 72, .3) + W(800, 470, 'باليمين وممّا يليني', '#3E8A4F', 46, 1.2), cap: 'نبدأ بـ«بسم الله»، ونأكل باليمين ممّا يلينا.'},
  {art: F.floor('#d9b98a') + `<rect width="1600" height="640" fill="#f3ead6"/>` + F.table(800, 820) + F.plate(800, 720, '#f3ead6') + W(800, 300, 'الحمد لله', '#0E4D4F', 72, .3) + W(800, 470, 'ولا تُسرفوا', '#b0485f', 52, 1), cap: 'لا نُسرف، ونقول بعد الطعام: الحمد لله.'}],
 12: [ // اليوم الآخر
  {art: F.sky('day') + F.sun() + F.grass() + F.house(300, 660) + F.person(800, 720, '#2F6FB0'), cap: 'نعيش حياتنا الدنيا ونعمل فيها.'},
  {art: F.sky('dawn') + F.light(800, 340) + F.dunes('#e8d29a', '#cfae6a'), cap: 'يوم القيامة يبعث الله الناس بعد الموت.'},
  {art: F.sky('day') + F.scale(800, 800, -10) + W(400, 300, 'الخير', '#3E8A4F', 52, 1.5) + W(1200, 300, 'الشرّ', '#b0485f', 52, 1.5), cap: 'يُحاسب الله الناس على أعمالهم، وتُوزن الأعمال بعدل.', d: 6},
  {art: F.sky('day') + F.sun() + F.grass() + F.palm(400, 700) + F.palm(1200, 700) + F.garden(800, 760) + F.sea(), cap: 'من عمل خيراً فجزاؤه الجنّة.'}],
 14: [ // المهاجرون والأنصار
  {art: F.map() + F.route('M1050 760 Q900 500 820 260', .3) + F.pin(1050, 760, 'مكّة') + F.pin(820, 260, 'المدينة', 4.3), cap: 'المهاجرون: تركوا بيوتهم وأموالهم في مكّة وهاجروا إلى المدينة.', d: 7},
  {art: F.sky('day') + F.sun() + F.dunes('#e8d29a', '#cfae6a') + F.mosque(800, 640, .8) + F.person(420, 760, '#8A5A2B') + F.person(560, 760, '#8A5A2B') + F.person(1040, 760, '#3E8A4F') + F.person(1180, 760, '#3E8A4F') + W(490, 360, 'المهاجرون', '#8A5A2B', 40, .5) + W(1110, 360, 'الأنصار', '#3E8A4F', 40, .8), cap: 'الأنصار: أهل المدينة، استقبلوا إخوانهم ونصروا الرسول.'},
  {art: F.sky('dawn') + F.grass() + F.person(700, 720, '#8A5A2B') + F.person(900, 720, '#3E8A4F') + F.heart(800, 380, 1.4, .5) + W(800, 200, 'إخوة', '#0E4D4F', 60, 1), cap: 'آخى الرسول بينهم، فصاروا إخوةً يتقاسمون كلّ شيء.'}],
 17: [ // الدنيا والآخرة
  {art: F.sky('day') + F.sun() + F.grass() + garden2() + W(800, 260, 'الدنيا: دارُ عمل', '#0E4D4F', 54, .5), cap: 'الدنيا تبدأ بالولادة وتنتهي بالموت، وهي دار عمل.'},
  {art: F.sky('dusk') + F.sun(800, 700, 90, '#ff8a4a') + F.dunes('#c9915a', '#9a6a3a') + W(800, 300, 'فانية', '#b0485f', 60, .5), cap: 'كلّ ما في الدنيا يفنى ويزول.'},
  {art: F.sky('dawn') + F.light(800, 360) + F.garden(800, 800) + W(800, 160, 'الآخرة: دارُ الخلود', '#0E4D4F', 54, .8), cap: 'الآخرة دار البقاء والخلود؛ فنعمل في الدنيا ما ينفعنا فيها.'}],
 19: [ // نوح
  {art: F.sky('day') + F.sun() + F.dunes('#d8c08a', '#b89a62') + F.palm(1300, 690) + `<g class="pop" ${T(.3)}>${F.house(200, 690, 220, 160, '#d9c49a')}</g>` + W(800, 260, 'بابل — العراق', '#0E4D4F', 52, .6), cap: 'عاش نبيّ الله نوح في بابل في العراق، وكان نجّاراً.'},
  {art: F.sky('day') + F.sun() + F.dunes('#d8c08a', '#b89a62') + F.idol(500, 720) + F.idol(700, 720, 1.2) + F.idol(900, 720) + F.person(1200, 740, '#555') + F.person(1340, 740, '#666'), cap: 'كان قومه يعبدون الأصنام، فدعاهم إلى عبادة الله الواحد.'},
  {art: F.sky('day') + F.sun() + F.dunes('#d8c08a', '#b89a62') + F.ark(800, 720, 1), cap: 'أمره الله أن يصنع سفينة، فبدأ يبنيها لوحاً لوحاً.', d: 6},
  {art: F.sky('day') + F.dunes('#d8c08a', '#b89a62') + F.ark(800, 720, 2), cap: 'وسخر منه المتكبّرون، وهو صابرٌ يكمل عمله.', d: 6},
  {art: F.sky('storm') + F.rain(90) + F.cloud(400, 160, 1.3, '#9aa6b0') + F.cloud(1200, 140, 1.4, '#9aa6b0') + `<g class="bob">${F.ark(800, 700, 3)}</g>` + F.sea(true), cap: 'جاء الطوفان، فركب المؤمنون السفينة ومن كلّ حيوانٍ زوجان.', d: 7},
  {art: F.sky('day') + F.sun() + F.sea() + `<g class="bob">${F.ark(800, 690, 3, .9)}</g>`, cap: 'فنجّى الله نوحاً والمؤمنين.'}],
 20: [ // أحب لعبي
  {art: F.floor() + `<rect width="1600" height="640" fill="#f3ead6"/>` + toy(800, 700, false), cap: 'جلب الأب قطاراً جميلاً لسارة.'},
  {art: F.floor() + `<rect width="1600" height="640" fill="#f3ead6"/>` + toy(800, 700, true) + W(800, 300, 'انكسر!', '#b0485f', 60, .8), cap: 'لكنّ ماجد لعب به بقسوة فكسره.'},
  {art: F.floor() + `<rect width="1600" height="640" fill="#f3ead6"/>` + F.person(650, 720, '#3E8A4F') + F.person(950, 720, '#B0485F', 1, '#f0c9a0', '#C4572E') + F.heart(800, 360, 1.1, .6), cap: 'اعتذر ماجد، ووعد أن يحافظ على ألعابه وألعاب أخته.'}],
 22: [ // العادل
  {art: F.sky('day') + F.scale(800, 820, 0) + W(800, 160, 'العادل', '#0E4D4F', 70, .4), cap: 'من أسماء الله الحسنى: العادل، لا يظلم أحداً.'},
  {art: F.sky('day') + F.scale(800, 820, -12) + `<g class="drop" ${T(.2)}>${F.heart(600, 620, .7)}</g>`, cap: 'لا يضيّع الله عمل الإنسان الطيّب، ويجازيه به.'},
  {art: F.sky('dawn') + F.grass() + F.person(650, 720, '#2F6FB0') + F.person(950, 720, '#3E8A4F') + `<g class="drop" ${T(.4)}>${F.plate(650, 520, '#D9A441')}</g><g class="drop" ${T(.6)}>${F.plate(950, 520, '#D9A441')}</g>`, cap: 'ونتعلّم من اسم العادل أن نعدل بين الناس.'}],
 23: [ // تعلم القرآن
  {art: F.sky('day') + F.mosque(800, 560, .7) + F.floor('#2e6b5e') + F.book(800, 860, .8), cap: 'القرآن كتاب الله، نتعلّم قراءته ونفهم معانيه.'},
  {art: `<rect width="1600" height="900" fill="#f3ead6"/>` + F.floor('#2e6b5e') + F.person(500, 760, '#0E4D4F', 1.2) + [800, 960, 1120].map((x, i) => `<g class="pop" ${T(i * .3)}>${F.person(x, 780, ['#2F6FB0', '#3E8A4F', '#8A5A2B'][i], .8)}</g>`).join(''), cap: 'ومن تعلّمه علّمه لغيره.'},
  {art: F.sky('dawn') + F.light(800, 360) + W(800, 760, 'خيرُكم من تعلّم القرآن وعلّمه', '#0E4D4F', 46, .6), cap: 'خير المسلمين من تعلّم القرآن وعلّمه.'}],
 24: [ // إبراهيم
  {art: F.sky('day') + F.sun() + F.dunes('#d8c08a', '#b89a62') + ziggurat(800, 700) + W(800, 160, 'أور — العراق', '#0E4D4F', 52, .6), cap: 'وُلد إبراهيم في مدينة أور في العراق.'},
  {art: F.sky('dusk') + F.floor('#a08060') + `<rect width="1600" height="640" fill="#d9c49a"/>` + [300, 520, 800, 1080, 1300].map((x, i) => `<g class="rise" ${T(i * .2)}>${F.idol(x, 740, i === 2 ? 1.5 : 1)}</g>`).join(''), cap: 'كان قومه يعبدون أصناماً من حجارة، لا تنفع ولا تضرّ.'},
  {art: F.sky('dusk') + F.floor('#a08060') + `<rect width="1600" height="640" fill="#d9c49a"/>` + [300, 520, 1080, 1300].map((x, i) => `<g style="animation:f-crack 2s ${.3 + i * .25}s ease forwards;transform-box:fill-box;transform-origin:center bottom">${F.idol(x, 740)}</g>`).join('') + F.idol(800, 740, 1.5), cap: 'حطّم الأصنام وترك كبيرها، ليفهموا أنّها لا تدفع عن نفسها.', d: 6},
  {art: F.sky('night') + F.floor('#5a3a20') + `<g style="animation:f-out 1.5s 2.5s ease forwards;transform-box:fill-box;transform-origin:center">${F.fire(800, 760, 1.6)}</g>` + `<g class="fade" style="--t:3s">${F.garden(800, 760)}${F.light(800, 420)}</g>`, cap: 'ألقوه في النار، فقال الله: يا نار كوني برداً وسلاماً على إبراهيم.', d: 7}],
 25: [ // سلمان
  {art: F.map() + F.route('M1450 300 Q1200 200 1000 300 Q850 400 820 260', .3) + F.pin(1450, 300, 'أصفهان') + F.pin(820, 260, 'المدينة', 4.3), cap: 'خرج سلمان من أصفهان في بلاد فارس، يبحث عن الدين الحقّ.', d: 7},
  {art: F.sky('day') + F.sun() + F.dunes('#e8d29a', '#cfae6a') + F.mosque(800, 700) + F.person(1200, 760, '#6d5a8a'), cap: 'وصل المدينة المنوّرة وآمن بالنبيّ.'},
  {art: F.sky('day') + F.dunes('#e8d29a', '#cfae6a') + `<path class="fade" d="M100 720 H1500 v60 H100Z" fill="#6b4a2a"/><path d="M100 720 H1500" stroke="#3a2a1a" stroke-width="8"/>` + [300, 600, 900, 1200].map(x => F.person(x, 700, '#8A5A2B', .8)).join(''), cap: 'أشار على المسلمين بحفر الخندق، فحمى الله المدينة.'}],
};
function garden2() { return F.palm(300, 700) + F.house(1100, 680, 240, 170); }
function toy(x, y, broken) { return `<g transform="translate(${x} ${y})">${F.shadow(0, 0, 260)}${[-170, 0, 170].map((d, i) => `<g ${broken && i === 2 ? 'style="transform:rotate(25deg) translate(60px,20px)"' : ''}><rect x="${d - 75}" y="-130" width="150" height="110" rx="14" fill="${['#c4572e', '#2F6FB0', '#3E8A4F'][i]}"/><rect x="${d - 75}" y="-130" width="150" height="20" rx="10" fill="#fff" opacity=".3"/><circle cx="${d - 40}" cy="-14" r="22" fill="#333"/><circle cx="${d + 40}" cy="-14" r="22" fill="#333"/></g>`).join('')}<rect x="-170" y="-190" width="50" height="60" fill="#c4572e"/></g>`; }
function ziggurat(x, y) { return `<g transform="translate(${x} ${y})">${F.shadow(0, 0, 360)}${[0, 1, 2].map(i => `<rect class="rise" ${F.T(i * .3)} x="${-330 + i * 90}" y="${-110 - i * 110}" width="${660 - i * 180}" height="110" fill="${['#c9a06a', '#b88f5a', '#a77e4a'][i]}"/>`).join('')}<rect x="-30" y="-330" width="60" height="330" fill="#d9b880"/></g>`; }

document.head.insertAdjacentHTML('beforeend', '<style>@keyframes f-move{from{offset-distance:0}to{offset-distance:100%}}</style>');
const C = S.content['4-islamic'], titles = S.lessons['4-islamic'];
for (const [n, shots] of Object.entries(FILMS)) if (C[n]) C[n].steps.splice(1, 0, S.filmStep(shots, titles[n - 1].t));
}
