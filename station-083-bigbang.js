// المحطة ٨٣ — خط زمن الانفجار: من بلانك إلى اليوم
LAB.define({
  id: 'bigbang-timeline', num: 83, category: 'galaxies', icon: LAB.ICON.clock,
  title: { ar: 'خط زمن الانفجار الكبير', en: 'The Big Bang timeline' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'من زمن بلانك (10⁻⁴³ ثانية) إلى اليوم (13.8 مليار سنة) على محور لوغاريتمي: كل حدث مهم له لحظته.', en: 'From the Planck time (10⁻⁴³ s) to today (13.8 billion years) on a log axis: every milestone has its moment.' },
  fact: { ar: 'الحرارة تتناسب مع 1/√t في عصر الإشعاع تقريبًا: T ≈ 1.5×10¹⁰/√t كلفن (t بالثواني). عند 10⁻⁶ ثانية كانت 10¹³ كلفن (تشكّل الكواركات)، وعند 1 ثانية 10¹⁰ كلفن (تجمّد النيوترينوات)، وعند 3 دقائق 10⁹ (نوى الهيدروجين والهيليوم)، وعند 380,000 سنة 3,000 كلفن (اتحاد الإلكترونات وشفافية الكون)، ثم بدأت المجرات. هذا الجدول مبني على النموذج القياسي والقياسات، وليس تخمينًا.', en: 'Temperature scales roughly as 1/√t during the radiation era: T ≈ 1.5×10¹⁰/√t kelvin with t in seconds. At 10⁻⁶ s it was 10¹³ K (quarks bind), at 1 s 10¹⁰ K (neutrinos decouple), at three minutes 10⁹ K (nuclei form), at 380,000 years 3,000 K (electrons bind, the universe clears), then galaxies. This table follows the standard model and measurement, not guesswork.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزمن: الحرارة تتبع 1/√t. عند ثانية واحدة 10¹⁰ كلفن، واليوم 2.7 كلفن.', en: '<b>Try this:</b> Move the time: temperature follows 1/√t. At one second, 10¹⁰ K; today, 2.7 K.' },
  source: { label: 'Chronology of the universe — temperature versus time', url: 'https://en.wikipedia.org/wiki/Chronology_of_the_universe' },
  init: function (api) {
    var logT = 1;   // لوغاريتم الزمن بالثواني
    var mTemp = api.metric({ label: { ar: 'الحرارة', en: 'Temperature' }, unit: 'K' });
    var mEra = api.metric({ label: { ar: 'العصر', en: 'Era' } });
    var mTime = api.metric({ label: { ar: 'الزمن', en: 'Time' } });
    var mScale = api.metric({ label: { ar: 'عامل القياس', en: 'Scale factor' }, unit: '×10⁻⁹' });
    api.ui.slider(api.panel, { label: { ar: 'log₁₀ الزمن (ثانية)', en: 'log₁₀ time (s)' }, min: -43, max: 17.6, step: 0.1, value: logT,
      format: function (v) { return '10^' + v.toFixed(1); }, oninput: function (v) { logT = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    var events = [
      [-43, 'زمن بلانك', 'Planck time', 1e32], [-36, 'التضخم', 'inflation', 1e27], [-6, 'الكواركات', 'quarks bind', 1e13],
      [0, 'النيوترينوات', 'neutrinos freeze', 1e10], [2.5, 'النوى', 'nuclei form', 1e9],
      [13, 'الذرات', 'atoms form', 3000], [15.5, 'أول المجرات', 'first galaxies', 60],
      [17.6, 'اليوم', 'today', 2.725]
    ];
    function tempAt(lg) { return lg < 17.5 ? 1.5e10 / Math.sqrt(Math.pow(10, lg)) : 2.725; }
    function draw() {
      var P = api.plot({ xlo: -43, xhi: 18, ylo: 1, yhi: 1e33, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('log₁₀ الزمن (ثانية)', 'log₁₀ time (s)'), ylab: api.t('الحرارة (كلفن)', 'temperature (K)') });
      P.curve(function (x) { return tempAt(x); }, { from: -43, to: 17.6, samples: 400, color: api.C.teal, width: 2.6 });
      for (var i = 0; i < events.length; i++) {
        var e = events[i];
        P.dot(e[0], e[3], { color: 'rgba(247,178,63,.85)', r: 3.6 });
        P.text(api.t(e[1], e[2]), P.X(e[0]), P.Y(e[3]) - 9, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      P.dot(logT, tempAt(logT), { color: api.C.amber, r: 5.5, halo: 'rgba(247,178,63,.25)' });
      var T = tempAt(logT);
      mTemp.set(LAB.sci(T, 2));
      mTime.set(logT < 0 ? LAB.sci(Math.pow(10, logT), 1) + ' ث' : logT < 7 ? LAB.sci(Math.pow(10, logT), 1) + ' ث' : (Math.pow(10, logT) / 3.15576e7 / 1e6).toFixed(1) + ' مليون سنة');
      mEra.set(logT < -36 ? api.t('عصر بلانك', 'Planck era') : logT < -6 ? api.t('التضخم', 'inflation') : logT < 2 ? api.t('عصر الإشعاع', 'radiation era') : logT < 13 ? api.t('التخليق النووي', 'nucleosynthesis') : logT < 15.5 ? api.t('عصر الذرات', 'atom era') : api.t('عصر المجرات', 'galaxy era'));
      mScale.set(LAB.sci(2.725 / T * 1e9, 2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التاريخ الكوني محسوب لا محفوظ: الحرارة دالة في الزمن، وكل حدث يقع عند الحرارة التي يسمح بها.', '<b>Takeaway:</b> Cosmic history is computed, not memorised: temperature is a function of time and each event happens at the temperature that allows it.'));
  }
});
