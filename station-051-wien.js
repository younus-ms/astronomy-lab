// المحطة ٥١ — قانون فين: لون النجم يقول حرارته
LAB.define({
  id: 'wien', num: 51, category: 'light', icon: LAB.ICON.star,
  title: { ar: 'قانون فين: الحرارة من اللون', en: 'Wien law: temperature from colour' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'ذروة الطيف تتناسب عكسيًا مع الحرارة: λ_max = 2.898×10⁶ / T نانومتر. نجم أزرق 30,000 كلفن، والشمس 5772.', en: 'Peak wavelength is inversely proportional to temperature: λ_max = 2.898×10⁶/T nm. A blue star is 30,000 K; the Sun 5772.' },
  fact: { ar: 'λ_max·T = 2.897771955×10⁻³ م·كلفن. النجم الأزرق ذروته في الأشعة فوق البنفسجية فنراه أزرق، والأحمر ذروته في تحت الأحمر فنراه أحمر. هذا هو أساس مقياس درجة الحرارة للنجوم وأيضًا لقياس حرارة سطح الأرض من الأقمار (الإشعاع الحراري).', en: 'λ_max·T = 2.897771955×10⁻³ m·K. A blue star peaks in the ultraviolet and looks blue; a red star peaks in the infrared and looks red. That is the basis of stellar temperature scales and of measuring Earth surface temperature from satellites.' },
  tryThis: { ar: '<b>جرّب:</b> اختر نجمة من القائمة: الشعرى اليمانية 9940 كلفن، منكب الجوزاء 3600. الذروة تتحرك في الاتجاه المعاكس.', en: '<b>Try this:</b> Pick a star: Sirius 9,940 K, Betelgeuse 3,600. The peak moves the opposite way.' },
  source: { label: 'Wien displacement law — λ_max·T = 2.898×10⁻³ m·K', url: 'https://en.wikipedia.org/wiki/Wien%27s_displacement_law' },
  init: function (api) {
    var T = 5772;
    var mPeak = api.metric({ label: { ar: 'ذروة الطول الموجي', en: 'Peak wavelength' }, unit: 'nm' });
    var mBand = api.metric({ label: { ar: 'النطاق', en: 'Band' } });
    var mColor = api.metric({ label: { ar: 'اللون', en: 'Colour' } });
    var mFreq = api.metric({ label: { ar: 'التردد', en: 'Frequency' }, unit: 'Hz' });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة (كلفن)', en: 'Temperature (K)' }, min: 1500, max: 40000, step: 50, value: T,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { T = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 1500, xhi: 40000, ylo: 0, yhi: 2200, xlog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الحرارة (كلفن)', 'temperature (K)'), ylab: api.t('ذروة الطول الموجي (نانومتر)', 'peak wavelength (nm)') });
      P.curve(function (t) { return 2.897771955e6 / t; }, { from: 1500, to: 40000, samples: 300, color: api.C.teal, width: 2.4 });
      // نطاق الرؤية للمقارنة.
      P.rect(1500, 40000, 380, 750, { fill: 'rgba(90,217,122,.10)', stroke: null });
      P.text(api.t('المرئي 380–750', 'visible 380–750'), P.gx1 - 8, P.Y(560), { align: 'right', color: 'rgba(90,217,122,.85)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // نجوم حقيقية كعلامات.
      var stars = [[9940, 'الشعرى اليمانية', 'Sirius'], [3600, 'منكب الجوزاء', 'Betelgeuse'], [5772, 'الشمس', 'Sun'], [30000, 'نجم O', 'O star']];
      for (var i = 0; i < stars.length; i++) {
        var pk = 2.897771955e6 / stars[i][0];
        if (pk > 2200) continue;
        P.dot(stars[i][0], pk, { color: 'rgba(247,178,63,.8)', r: 3.5 });
        P.text(api.t(stars[i][1], stars[i][2]), P.X(stars[i][0]), P.Y(pk) - 7, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var peak = 2.897771955e6 / T;
      P.dot(T, peak, { color: api.C.amber, r: 5.5, halo: 'rgba(247,178,63,.2)' });
      mPeak.set(peak.toFixed(0));
      mBand.set(peak < 380 ? api.t('فوق بنفسجي', 'ultraviolet') : peak < 750 ? api.t('مرئي', 'visible') : api.t('تحت أحمر', 'infrared'));
      mColor.set(T < 3500 ? api.t('أحمر', 'red') : T < 5000 ? api.t('برتقالي', 'orange') : T < 6500 ? api.t('أصفر-أبيض', 'yellow-white') : T < 10000 ? api.t('أبيض', 'white') : api.t('أزرق', 'blue'));
      mFreq.set(LAB.sci(2.99792458e8 / (peak * 1e-9), 2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> اللون مقياس حرارة. من ذروة طيف نجم تعرف حرارته بلا أي قياس آخر، وهي أول ما يُقاس في أي رصد طيفي.', '<b>Takeaway:</b> Colour is a thermometer. From a star spectrum peak you get its temperature with no other measurement, the first thing any spectrum yields.'));
  }
});
