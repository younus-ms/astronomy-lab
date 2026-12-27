// المحطة ٧٩ — القيفاويات: العلاقة بين الدورة واللمعان
LAB.define({
  id: 'cepheid', num: 79, category: 'galaxies', icon: LAB.ICON.star,
  title: { ar: 'القيفاويات: ساعة وشمعة معًا', en: 'Cepheids: clock and candle at once' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'نجم نابض دورته تحدد لمعانه: M = −2.81 log₁₀P − 1.43. قِس الدورة تعرف اللمعان، قِس السطوع تعرف المسافة.', en: 'In a Cepheid the pulsation period fixes the luminosity: M = −2.81 log₁₀P − 1.43. Read the period for luminosity, then brightness for distance.' },
  fact: { ar: 'هنريتا ليفيت اكتشفت 1912 العلاقة في سدم ماجلان: كلما طالت الدورة كان النجم ألمع. لأن السدم كلها على نفس المسافة تقريبًا، كان السطوع الظاهر مقياسًا للمطلق. بهذه العلاقة قاس هابل مسافة أندروميدا 1923 وأثبت أن المجرات خارج مجرتنا. القيفاوي نجم عملاق نابض يتمدّد وينكمش بانتظام، ودورته من 1 إلى 50 يومًا.', en: 'Henrietta Leavitt found the relation in 1912 in the Magellanic Clouds: the longer the period, the brighter the star. Because those clouds are all at nearly the same distance, apparent brightness tracked absolute brightness. Hubble used it in 1923 to measure Andromeda and prove galaxies lie outside ours. A Cepheid is a pulsating giant, expanding and contracting with a period of one to fifty days.' },
  tryThis: { ar: '<b>جرّب:</b> ضع الدورة 10 أيام: القدر المطلق −4.24، أي 3,000 ضعف الشمس. اضبط السطوع الظاهر لتحصل على المسافة.', en: '<b>Try this:</b> Set a 10-day period: absolute magnitude −4.24, about 3,000 Suns. Set the apparent brightness to get the distance.' },
  source: { label: 'Cepheid variable — Leavitt law period-luminosity relation', url: 'https://en.wikipedia.org/wiki/Cepheid_variable' },
  init: function (api) {
    var P = 10, m = 18;
    var mM = api.metric({ label: { ar: 'القدر المطلق', en: 'Absolute magnitude' } });
    var mL = api.metric({ label: { ar: 'اللمعان', en: 'Luminosity' }, unit: 'شمس' });
    var mD = api.metric({ label: { ar: 'المسافة', en: 'Distance' }, unit: 'Mpc' });
    var mCheck = api.metric({ label: { ar: 'يصلح لـ', en: 'Useful for' } });
    api.ui.slider(api.panel, { label: { ar: 'الدورة (يوم)', en: 'Period (days)' }, min: 1, max: 50, step: 0.5, value: P,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { P = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'القدر الظاهري', en: 'Apparent magnitude' }, min: 10, max: 26, step: 0.1, value: m,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { m = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function absMag(P) { return -2.81 * Math.log10(P) - 1.43; }
    function draw() {
      var P2 = api.plot({ xlo: 1, xhi: 50, ylo: -7, yhi: 0, xlog: true, pad: { l: 50, r: 18, t: 18, b: 34 } });
      P2.frame({ xlab: api.t('الدورة (يوم)', 'period (days)'), ylab: api.t('القدر المطلق', 'absolute magnitude') });
      P2.curve(function (p) { return absMag(p); }, { from: 1, to: 50, samples: 200, color: api.C.teal, width: 2.4 });
      P2.dot(P, absMag(P), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var M = absMag(P);
      var dist = Math.pow(10, (m - M + 5) / 5);      // فرستك
      mM.set(M.toFixed(2));
      // اللمعان من القدر المطلق (الشمس 4.83).
      mL.set(LAB.fmt(Math.pow(10, (4.83 - M) / 2.5), 0));
      mD.set((dist / 1e6).toFixed(2));
      mCheck.set(dist < 4e7 ? api.t('داخل المجموعة المحلية', 'within the Local Group') : api.t('خارج المدى الموثوق', 'beyond the reliable range'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القيفاوي يجمع وظيفتين: ساعة من دورته وشمعة من لمعانه. به قيست المسافات التي أثبتت أن المجرات عوالم منفصلة.', '<b>Takeaway:</b> A Cepheid is both clock and candle: period gives luminosity, brightness gives distance. It measured the distances that proved galaxies are separate worlds.'));
  }
});
