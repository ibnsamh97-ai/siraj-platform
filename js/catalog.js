/* فهرس المنهج: الصفوف والكتب. الدروس المبنية تُعرَّف في ملفات content-*.js */
window.SIRAJ = window.SIRAJ || {};
SIRAJ.subjects = {
  islamic:  {name:"القرآن الكريم والتربية الإسلامية", short:"التربية الإسلامية", color:"var(--isl)"},
  reading:  {name:"القراءة العربية", short:"القراءة", color:"var(--ara)"},
  grammar:  {name:"قواعد اللغة العربية", short:"القواعد", color:"#24578C"},
  math:     {name:"الرياضيات", short:"الرياضيات", color:"var(--mat)"},
  science:  {name:"العلوم", short:"العلوم", color:"var(--sci)"},
  social:   {name:"الاجتماعيات", short:"الاجتماعيات", color:"var(--soc)"},
  english:  {name:"English for Iraq", short:"الإنكليزي", color:"var(--eng)"}
};
SIRAJ.grades = [
  {n:1, name:"الأول",  books:{islamic:56, reading:112, math:188, science:200}},
  {n:2, name:"الثاني", books:{islamic:64, reading:120, math:180, science:196}},
  {n:3, name:"الثالث", books:{islamic:72, reading:144, math:176, science:196}},
  {n:4, name:"الرابع", books:{islamic:72, reading:148, grammar:80, math:196, science:216, social:64, english:119}},
  {n:5, name:"الخامس", books:{islamic:96, reading:162, grammar:84, math:198, science:200, social:104, english:118}},
  {n:6, name:"السادس", books:{islamic:92, reading:142, grammar:108, math:200, science:208, social:116, english:122}}
];
/* lessons[grade-subject] = [{t:title, k:kind}] ; الدروس الجاهزة لها build في content */
SIRAJ.lessons = {
  "1-islamic":[
    {t:"سورة الفاتحة", k:"للحفظ"},
    {t:"هويّة المسلم", k:"للحفظ"},
    {t:"سورة الإخلاص", k:"للحفظ والشرح"},
    {t:"أركان الإيمان", k:"عقيدة"},
    {t:"رضا الوالدين", k:"حديث شريف"},
    {t:"سورة الكوثر", k:"للحفظ والشرح"},
    {t:"عظمة الله ووحدانيته", k:"عقيدة"},
    {t:"عمل المعروف", k:"حديث شريف"},
    {t:"سورة النصر", k:"للحفظ والشرح"},
    {t:"آداب الطعام", k:"آداب"},
    {t:"محمد نبيّنا ﷺ", k:"سيرة"},
    {t:"سورة العصر", k:"للحفظ والشرح"},
    {t:"أخلاق المسلم", k:"حديث شريف"},
    {t:"تحية الإسلام", k:"آداب"},
    {t:"من السيرة النبوية", k:"سيرة"},
    {t:"كفّ الأذى", k:"آداب"},
    {t:"سورة المسد", k:"للحفظ والشرح"},
    {t:"من صفات المسلم", k:"آداب"}
  ]
};
SIRAJ.content = SIRAJ.content || {};
