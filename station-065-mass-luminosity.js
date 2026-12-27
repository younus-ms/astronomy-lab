// المحطة ٦٥ — علاقة الكتلة باللمعان
LAB.define({
  id: 'mass-luminosity', num: 65, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'الكتلة تحدد كل شيء', en: 'Mass decides everything' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'اللمعان يتناسب مع الكتلة أسّ 3.5 تقريبًا: نجمة كتلتها 10 أضعاف الشمس ألمع منها 3000 مرة.', en: 'Luminosity scales roughly as mass to the 3.5: a star ten times the Sun mass is about 3,000 times brighter.' },
  fact: { ar: 'L ∝ M^3.5 (لنجوم النسق الرئيسي بين 0.5 و20 كتلة شمسية). المعامل ليس ثابتًا: عند الكتل الصغيرة يقترب من 2.3، وعند الكبيرة من 3.0. سبب العلاقة أن ضغط النجم ودرجة حرارته يتحددان بالكتلة، ومعدل الاندماج حساس جدًا للحرارة. النتيجة المهمة: النجوم الكبيرة تحرق وقودها أسرع بكثير وتعيش أقل، رغم أن لديها وقودًا أكثر.', en: 'L ∝ M^3.5 for main-sequence stars between 0.5 and 20 solar masses. The exponent is not constant: about 2.3 at low mass and 3.0 at high mass. The relation exists because mass sets the core pressure and temperature, and fusion rate is extremely sensitive to temperature. The consequence: massive stars burn far faster and live shorter, despite having more fuel.' },
  tryThis: { ar: '<b>جرّب:</b> كتلة 0.5: لمعان 0.09. كتلة 10: لمعان 3160. لاحظ الفرق الهائل بين الاثنين.', en: '<b>Try this:</b> Mass 0.5: luminosity 0.09. Mass 10: 3,160. Note the enormous spread.' },
  source: { label: 'Mass-luminosity relation — L ∝ M^3.5', url: 'https://en.wikipedia.org/wiki/Mass%E2%80%93luminosity_relation' },
  init: function (api) {
    var M = 1;
    var mL = api.metric({ label: { ar: 'اللمعان', en: 'Luminosity' }, unit: 'شمس' });
    var mT = api.metric({ label: { ar: 'الحرارة', en: 'Temperature' }, unit: 'K' });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'Radius' }, unit: 'شمس' });
    var mC = api.metric({ label: { ar: 'العمر', en: 'Lifetime' }, unit: 'مليار سنة' });
    api.ui.slider(api.panel, { label: { ar: 'الكتلة (شمس)', en: 'Mass (Sun = 1)' }, min: 0.1, max: 40, step: 0.1, value: M,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function lum(m) { return Math.pow(m, m < 0.43 ? 2.3 : m < 2 ? 4 : m < 20 ? 3.5 : 3); }
    function temp(m) { return 5772 * Math.pow(m, 0.55); }        // تقريب تعليمي
    function draw() {
      var P = api.plot({ xlo: 0.1, xhi: 40, ylo: 1e-3, yhi: 1e6, xlog: true, ylog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الكتلة (شمس)', 'mass (Sun = 1)'), ylab: api.t('اللمعان (شمس)', 'luminosity (Sun)') });
      P.curve(function (m) { return lum(m); }, { from: 0.1, to: 40, samples: 300, color: api.C.teal, width: 2.4 });
      // خط ميل 3.5 للمقارنة.
      P.curve(function (m) { return Math.pow(m, 3.5); }, { from: 0.1, to: 40, samples: 200, color: 'rgba(247,178,63,.4)', width: 1.2, dash: [5, 4] });
      P.dot(M, lum(M), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.text(api.t('ميل 3.5', 'slope 3.5'), P.X(20), P.Y(Math.pow(20, 3.5)) - 8, { align: 'right', color: 'rgba(247,178,63,.8)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mL.set(lum(M) < 0.01 ? LAB.sci(lum(M), 2) : LAB.fmt(lum(M), lum(M) < 10 ? 2 : 0));
      mT.set(LAB.fmt(temp(M), 0));
      mR.set(Math.sqrt(lum(M) / Math.pow(temp(M) / 5772, 4)).toFixed(2));
      mC.set((10 / Math.pow(M, 2.5)).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الكتلة هي المتغير الوحيد الذي يحدد مصير النجم: اللمعان والعمر والحرارة كلها تتبعها. نجمة كبيرة تعيش قصيرة رغم وقودها الأكبر.', '<b>Takeaway:</b> Mass is the one variable that fixes a star fate: luminosity, lifetime and temperature all follow it. A massive star lives short despite more fuel.'));
  }
});
