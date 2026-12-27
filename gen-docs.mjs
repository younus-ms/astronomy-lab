// يولّد جدول المحطات من ملفات المصدر نفسها، حتى لا يختلف الدليل عن الكود.
import fs from 'fs';
const files = fs.readdirSync('.').filter(f => /^station-\d{3}-.*\.js$/.test(f)).sort();
const cats = {
  sphere: { ar: 'الكرة السماوية والإحداثيات', en: 'Celestial sphere and coordinates' },
  sky: { ar: 'السماء من الأرض', en: 'The sky from Earth' },
  solar: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  gravity: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  light: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  stars: { ar: 'النجوم', en: 'Stars' },
  galaxies: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  observing: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  time: { ar: 'الوقت والتقويم', en: 'Time and calendars' }
};
const rows = files.map(f => {
  const s = fs.readFileSync(f, 'utf8');
  const num = +f.slice(8, 11);
  const cat = (s.match(/category:\s*'([a-z]+)'/) || [])[1];
  const ta = (s.match(/title:\s*\{\s*ar:\s*'([^']*)'/) || [])[1];
  const te = (s.match(/title:\s*\{\s*ar:\s*'[^']*',\s*en:\s*'([^']*)'/) || [])[1];
  const ca = (s.match(/card:\s*\{\s*ar:\s*'([^']*)'/) || [])[1];
  const ce = (s.match(/card:\s*\{\s*ar:\s*'[^']*',\s*en:\s*'([^']*)'/) || [])[1];
  const sl = (s.match(/source:\s*\{\s*label:\s*'([^']*)'/) || [])[1];
  const su = (s.match(/source:\s*\{[^}]*url:\s*'([^']*)'/) || [])[1];
  return { num, file: f, cat, ta, te, ca, ce, sl, su };
});
fs.writeFileSync('/tmp/stations.json', JSON.stringify(rows, null, 1));

// ---- SOURCES.md ----
let out = [];
out.push('# المصادر — Astronomy Lab · Sources\n');
out.push('كل محطة تحسب كمياتها من المعادلات والثوابت في `core.js`، والجدول أدناه يذكر لكل محطة ما تحسبه والمرجع الذي تتبعه.\n');
out.push('الثوابت المستخدمة: `LAB.K` (وحدات فلكية، نصف قطر الأرض والشمس والقمر، ثابت الجذب، سرعة الضوء، ثابت هابل، وحدات الكتلة واللمعان)، `LAB.PLANETS` (العناصر المدارية والكتل وأنصاف الأقطار للكواكب التسعة)، `LAB.STARS` (60 نجمًا لامعًا بالمطلع والميل والقدر واللون). القيم من مصادر IAU/CODATA المنشورة، وكل محطة تذكر مرجعها في سطر `source` أسفل اللوحة.\n');
out.push('**ما تم تبسيطه:** الرسوم تخطيطية وليست صورًا فوتوغرافية أو محاكاة عددية كاملة؛ المدارات مرسومة في مستوى واحد؛ النجوم مرسومة كأقراص لا نقاط PSF؛ وحسابات المواقع تستخدم نماذج تحليلية مبسطة (دائرة البروج، معادلة كبلر بحل نيوتن، تحويلات إحداثيات كروية) لا نماذج فلكية دقيقة (VSOP/JPL). الأرقام المعروضة على الشاشة محسوبة من المعادلات فعلًا.\n');
let cur = '';
for (const r of rows) {
  if (r.cat !== cur) { cur = r.cat; out.push(`\n## ${cats[r.cat] ? cats[r.cat].ar : r.cat} — ${cats[r.cat] ? cats[r.cat].en : ''}\n`); out.push('| # | المحطة | Station | ما تحسبه | المرجع |'); out.push('|---|---|---|---|---|'); }
  out.push(`| ${r.num} | ${r.ta} | ${r.te} | ${r.ca} | ${r.sl} — ${r.su} |`);
}
fs.writeFileSync('SOURCES.md', out.join('\n') + '\n');

// ---- station table for README ----
let rt = ['| # | المحطة | Station | القسم |', '|---|---|---|---|'];
for (const r of rows) rt.push(`| ${r.num} | ${r.ta} | ${r.te} | ${cats[r.cat].ar} |`);
fs.writeFileSync('/tmp/station-table.md', rt.join('\n') + '\n');
console.log('stations:', rows.length, '| SOURCES.md written');
