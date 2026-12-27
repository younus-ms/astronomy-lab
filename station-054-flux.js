// المحطة ٥٤ — التدفق واللمعان وقانون التربيع العكسي
LAB.define({
  id: 'flux', num: 54, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'التدفق واللمعان: التربيع العكسي', en: 'Flux and luminosity: the inverse square' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'اللمعان صفة النجم، والتدفق ما يصل إلينا: F = L/(4πd²). مضاعفة المسافة تعني ربع الضوء.', en: 'Luminosity belongs to the star; flux is what arrives: F = L/(4πd²). Double the distance and you get a quarter of the light.' },
  fact: { ar: 'لهذا لا يمكن مقارنة سطوع نجمين من الأرض مباشرة: القريب الخافت قد يبدو ألمع من البعيد اللامع. لهذا يستخدم الفلك «القدر المطلق» (اللمعان عند 10 فرستك) إلى جانب القدر الظاهري. المسافة تُقاس بالفرستك (3.26 سنة ضوئية)، وعند 10 فرستك يكون التدفق 4π(10pc)² أقل.', en: 'That is why two stars cannot be compared from Earth directly: a nearby faint star can look brighter than a distant luminous one. Hence absolute magnitude, the brightness at 10 parsecs, alongside apparent magnitude. Distance is measured in parsecs (3.26 light years), and at 10 pc the flux is diluted over 4π(10 pc)².' },
  tryThis: { ar: '<b>جرّب:</b> ضع 10 فرستك: التدفق 1/100 من قيمته عند 1 فرستك. ضع 100: 1/10,000.', en: '<b>Try this:</b> Set 10 pc: flux is 1/100 of the 1 pc value. Set 100 pc: 1/10,000.' },
  source: { label: 'Flux — F = L/(4πd²)', url: 'https://en.wikipedia.org/wiki/Flux' },
  init: function (api) {
    var d = 10, L = 1;
    var mF = api.metric({ label: { ar: 'التدفق النسبي', en: 'Relative flux' } });
    var mF2 = api.metric({ label: { ar: 'التدفق (واط/م²)', en: 'Flux (W/m²)' } });
    var mMag = api.metric({ label: { ar: 'القدر الظاهري', en: 'Apparent magnitude' } });
    var mAbs = api.metric({ label: { ar: 'القدر المطلق', en: 'Absolute magnitude' } });
    api.ui.slider(api.panel, { label: { ar: 'المسافة (فرستك)', en: 'Distance (pc)' }, min: 0.1, max: 1000, step: 0.1, value: d,
      format: function (v) { return v < 10 ? v.toFixed(1) : LAB.fmt(v, 0); }, oninput: function (v) { d = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'اللمعان (شمس = 1)', en: 'Luminosity (Sun = 1)' }, min: 0.001, max: 10000, step: 0.001, value: L,
      format: function (v) { return v < 1 ? v.toFixed(3) : LAB.fmt(v, 0); }, oninput: function (v) { L = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var Lsun = 3.828e26, pc = 3.0857e16;
    function draw() {
      var P = api.plot({ xlo: 0.1, xhi: 1000, ylo: 1e-12, yhi: 10, xlog: true, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('المسافة (فرستك)', 'distance (pc)'), ylab: api.t('التدفق (واط/م²)', 'flux (W/m²)') });
      P.curve(function (x) { return L * Lsun / (4 * Math.PI * Math.pow(x * pc, 2)); }, { from: 0.1, to: 1000, samples: 300, color: api.C.teal, width: 2.4 });
      var f = L * Lsun / (4 * Math.PI * Math.pow(d * pc, 2));
      P.dot(d, Math.max(1e-12, f), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      // خط 10 فرستك: القدر المطلق.
      P.vline(10, { color: 'rgba(154,140,248,.45)', dash: [4, 4], width: 1.2 });
      P.text(api.t('10 فرستك: القدر المطلق', '10 pc: absolute magnitude'), P.X(10) + 5, P.gy1 + 14,
        { color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mF.set((1 / (d * d)).toPrecision(3));
      mF2.set(LAB.sci(f, 3));
      // القدر الظاهري بالنسبة للشمس على 1 فرستك (تقدير تعليمي).
      var mSun1pc = 4.83 - 2.5 * Math.log10(1 / Math.pow(1, 2));
      mMag.set((4.83 - 2.5 * Math.log10(L / (d * d))).toFixed(2));
      mAbs.set((4.83 - 2.5 * Math.log10(L)).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التدفق ليس صفة النجم بل صفة المسافة أيضًا. القدر المطلق يفصل الاثنين، ولهذا يُستخدم في قياس المسافات.', '<b>Takeaway:</b> Flux is not a property of the star alone but of the distance too. Absolute magnitude separates them, which is why it measures distance.'));
  }
});
