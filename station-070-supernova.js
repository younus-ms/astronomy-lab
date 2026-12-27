// المحطة ٧٠ — المستعر الأعظم: شمعة قياسية
LAB.define({
  id: 'supernova', num: 70, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'المستعر الأعظم: شمعة قياسية', en: 'A supernova: a standard candle' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'المستعر من النوع Ia يبلغ قدرًا مطلقًا −19.3 دائمًا تقريبًا. لهذا يكشف مسافة أي مجرة يظهر فيها.', en: 'A Type Ia supernova always peaks near absolute magnitude −19.3, which is why it reveals the distance of any galaxy it appears in.' },
  fact: { ar: 'النوع Ia يحدث عندما يسحب قزم أبيض مادة من رفيق حتى يصل إلى حد تشاندراسيخار (1.44 كتلة شمسية) فينفجر. لأن الكتلة عند الانفجار ثابتة تقريبًا، فالطاقة ثابتة واللمعان ثابت: شمعة قياسية. من القدر الظاهري m والقدر المطلق M نحصل على المسافة: m − M = 5 log₁₀(d) − 5. هكذا اكتُشف أن الكون يتمدد، وبه قيست الطاقة المظلمة.', en: 'Type Ia happens when a white dwarf pulls matter from a companion until it reaches the Chandrasekhar limit (1.44 solar masses) and detonates. Because the mass at explosion is nearly fixed, so is the energy and the peak luminosity: a standard candle. From apparent m and absolute M the distance follows: m − M = 5 log₁₀(d) − 5. That is how expansion was discovered and dark energy measured.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 10 فرستك: القدر الظاهري 10.7. ضع 1000: 15.7. كل 10 أضعاف مسافة = 5 أقدار أخفت.', en: '<b>Try this:</b> Set 10 pc: apparent magnitude 10.7. Set 1,000: 15.7. Ten times farther is five magnitudes fainter.' },
  source: { label: 'Type Ia supernova — standard candle at M ≈ −19.3', url: 'https://en.wikipedia.org/wiki/Type_Ia_supernova' },
  init: function (api) {
    var d = 10;   // فرستك
    var mM = api.metric({ label: { ar: 'القدر الظاهري', en: 'Apparent magnitude' } });
    var mMabs = api.metric({ label: { ar: 'القدر المطلق', en: 'Absolute magnitude' } });
    var mNeed = api.metric({ label: { ar: 'يُرى بـ', en: 'Visible with' } });
    var mD = api.metric({ label: { ar: 'المسافة', en: 'Distance' }, unit: 'Mly' });
    api.ui.slider(api.panel, { label: { ar: 'المسافة (فرستك)', en: 'Distance (pc)' }, min: 1, max: 3e6, step: 1, value: d,
      format: function (v) { return LAB.sci(v, 1); }, oninput: function (v) { d = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var Mabs = -19.3;
    function draw() {
      var P = api.plot({ xlo: 1, xhi: 3e6, ylo: 30, yhi: 5, xlog: true, pad: { l: 50, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('المسافة (فرستك)', 'distance (pc)'), ylab: api.t('القدر الظاهري', 'apparent magnitude') });
      P.curve(function (x) { return Mabs + 5 * Math.log10(x) - 5; }, { from: 1, to: 3e6, samples: 300, color: api.C.teal, width: 2.4 });
      var m = Mabs + 5 * Math.log10(d) - 5;
      P.dot(d, Math.min(30, Math.max(5, m)), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // حدود الأدوات.
      [[6.5, api.t('العين', 'eye')], [14, api.t('تلسكوب 200 مم', '200 mm scope')], [31, api.t('هابل', 'Hubble')]].forEach(function (lim) {
        P.hline(lim[0], { color: 'rgba(239,100,114,.35)', dash: [4, 4], width: 1 });
        P.text(lim[1], P.gx1 - 6, P.Y(lim[0]) - 5, { align: 'right', color: 'rgba(239,100,114,.8)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      });
      mM.set(m.toFixed(1)); mMabs.set(String(Mabs));
      mNeed.set(m < 6.5 ? api.t('العين المجردة', 'the naked eye') : m < 14 ? api.t('تلسكوب هواة', 'amateur telescope') : m < 31 ? api.t('تلسكوب كبير', 'large telescope') : api.t('لا يُرى', 'not visible'));
      mD.set((d * 3.26156 / 1e6).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> مستعر متجانس اللمعان يصلح مسطرة كونية. بفضله عرفنا أن المجرات تبتعد، وأن التمدد يتسارع.', '<b>Takeaway:</b> A supernova of uniform brightness is a cosmic ruler. It revealed that galaxies recede and that the expansion accelerates.'));
  }
});
