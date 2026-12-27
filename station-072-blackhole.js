// المحطة ٧٢ — الثقب الأسود: نصف قطر شفارتزشيلد
LAB.define({
  id: 'blackhole', num: 72, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'الثقب الأسود: أفق الحدث', en: 'A black hole: the event horizon' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'نصف قطر شفارتزشيلد = 2GM/c². للأرض 9 مم، وللشمس 3 كم، ولثقب كتلته مليار شمس يساوي حجم النظام الشمسي.', en: 'The Schwarzschild radius is 2GM/c²: 9 mm for Earth, 3 km for the Sun, and the size of the solar system for a billion solar masses.' },
  fact: { ar: 'r_s = 2GM/c² = 2.95 كم × (M/M☉). عند هذا النصف قطر تصبح سرعة الإفلات مساوية لسرعة الضوء، فلا شيء يخرج. لاحظ أن الكثافة داخل الأفق تقل مع الكتلة: ثقب نجمي كثافته هائلة، وثقب فائق الكتلة كثافته أقل من كثافة الماء لأن الحجم ينمو بأسّ 3 والكتلة بأسّ 1. أول صورة حقيقية لظل ثقب أسود كانت لـ M87* في 2019.', en: 'r_s = 2GM/c² = 2.95 km × (M/M☉). At that radius escape speed equals the speed of light, so nothing gets out. Note that density inside the horizon falls with mass: a stellar black hole is unimaginably dense while a supermassive one is less dense than water, because volume grows as the cube and mass linearly. The first image of a black hole shadow was M87* in 2019.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 1: 2.95 كم. ضع 4.3 مليون (Sgr A*): 12.7 مليون كم. ضع 6.5 مليار (M87*): أكبر من مدار نبتون.', en: '<b>Try this:</b> Set 1: 2.95 km. Set 4.3 million (Sgr A*): 12.7 million km. Set 6.5 billion (M87*): larger than Neptune orbit.' },
  source: { label: 'Schwarzschild radius — r_s = 2GM/c²', url: 'https://en.wikipedia.org/wiki/Schwarzschild_radius' },
  init: function (api) {
    var M = 1;   // كتلة شمسية
    var mRs = api.metric({ label: { ar: 'نصف قطر شفارتزشيلد', en: 'Schwarzschild radius' }, unit: 'كم' });
    var mRho = api.metric({ label: { ar: 'الكثافة داخل الأفق', en: 'Density inside' }, unit: 'كجم/م³' });
    var mEsc = api.metric({ label: { ar: 'سرعة الإفلات', en: 'Escape speed' }, unit: 'c' });
    var mCmp = api.metric({ label: { ar: 'يقارن بـ', en: 'Compared with' } });
    api.ui.slider(api.panel, { label: { ar: 'الكتلة (مليون شمس)', en: 'Mass (million Suns)' }, min: 0.000001, max: 10000, step: 0.000001, value: M,
      format: function (v) { return LAB.sci(v, 2); }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var Msun = 1.98892e30;
    function draw() {
      var m = M * 1e6 * Msun;
      var rs = 2 * 6.6743e-11 * m / Math.pow(2.99792458e8, 2) / 1000;   // كم
      var P = api.plot({ xlo: 1, xhi: 1e10, ylo: 1, yhi: 1e10, xlog: true, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الكتلة (شمس)', 'mass (Sun)'), ylab: api.t('نصف القطر (كم)', 'radius (km)') });
      P.curve(function (x) { return 2.95 * x; }, { from: 1, to: 1e10, samples: 200, color: api.C.teal, width: 2.4 });
      // مراجع: الأرض، الشمس، الأرض المدارية، النظام الشمسي.
      [[1, api.t('الشمس', 'Sun')], [4.3e6, 'Sgr A*'], [6.5e9, 'M87*']].forEach(function (r) {
        P.dot(r[0], 2.95 * r[0], { color: 'rgba(247,178,63,.8)', r: 3.5 });
        P.text(r[1], P.X(r[0]), P.Y(2.95 * r[0]) - 8, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      });
      P.hline(1.496e8, { color: 'rgba(239,100,114,.35)', dash: [4, 4], width: 1 });
      P.text(api.t('1 AU = 1.5×10⁸ كم', '1 AU = 1.5×10⁸ km'), P.gx0 + 8, P.Y(1.496e8) - 5, { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(M * 1e6, Math.max(1, rs), { color: api.C.amber, r: 5.5, halo: 'rgba(247,178,63,.2)' });
      mRs.set(rs < 1e4 ? rs.toFixed(1) : LAB.sci(rs, 2));
      var rho = m / (4 / 3 * Math.PI * Math.pow(rs * 1000, 3));
      mRho.set(LAB.sci(rho, 2));
      mEsc.set('1.000');
      mCmp.set(rs > 1.496e8 ? api.t('أكبر من مدار الأرض', 'bigger than Earth orbit') : rs > 700000 ? api.t('أكبر من الشمس', 'bigger than the Sun') : rs > 6371 ? api.t('أكبر من الأرض', 'bigger than Earth') : api.t('بحجم مدينة', 'city-sized'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الأفق ليس سطحًا صلبًا بل حدّ عودة. حجمه يتناسب طرديًا مع الكتلة، ولهذا تكبر الثقوب الفائقة أكثر مما تزداد كثافتها.', '<b>Takeaway:</b> The horizon is not a surface but a point of no return. Its size scales with mass, which is why supermassive holes grow instead of getting denser.'));
  }
});
