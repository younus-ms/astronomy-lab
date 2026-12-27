// المحطة ٣٩ — قانون نيوتن: التفاحة والقمر بقانون واحد
LAB.define({
  id: 'newton', num: 39, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'قانون نيوتن: التفاحة والقمر', en: 'Newton law: the apple and the Moon' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'القوة تتناسب عكسيًا مع مربع المسافة. عند مدار القمر تكون الجاذبية أضعف 3600 مرة من سطح الأرض، وهو 60² — وهذا ما أثبت أن السبب واحد.', en: 'Force falls with the square of distance. At the Moon orbit gravity is 3600 times weaker than at Earth surface, which is 60² — the proof that it is one law.' },
  fact: { ar: 'g = GM/R² = 9.81 م/ث² عند سطح الأرض. عند بعد القمر (60 نصف قطر أرضي) تصبح 9.81/3600 = 0.0027 م/ث²، وهي بالضبط العجلة المركزية اللازمة لمداره: v²/r. هذا التطابق بين رقمين مقيسين بطريقتين مختلفتين هو ما جعل نيوتن يستنتج أن قوة التفاحة وقوة القمر واحدة.', en: 'g = GM/R² = 9.81 m/s² at Earth surface. At the Moon distance (60 Earth radii) it becomes 9.81/3600 = 0.0027 m/s², exactly the centripetal acceleration its orbit needs: v²/r. That agreement between two numbers measured in completely different ways is what let Newton conclude the apple force and the Moon force are one.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك المسافة إلى 60 نصف قطر: الجاذبية 0.0027 م/ث²، وهي عجلة القمر المدارية.', en: '<b>Try this:</b> Move the distance to 60 Earth radii: gravity is 0.0027 m/s², exactly the Moon orbital acceleration.' },
  source: { label: 'Newton law of universal gravitation — inverse square', url: 'https://en.wikipedia.org/wiki/Newton%27s_law_of_universal_gravitation' },
  init: function (api) {
    var r = 60;   // بوحدات نصف قطر الأرض
    var mG = api.metric({ label: { ar: 'الجاذبية', en: 'Gravity' }, unit: 'm/s²' });
    var mRatio = api.metric({ label: { ar: 'نسبة إلى سطح الأرض', en: 'Ratio to surface' } });
    var mCent = api.metric({ label: { ar: 'العجلة المركزية', en: 'Centripetal needed' }, unit: 'm/s²' });
    var mPeriod = api.metric({ label: { ar: 'الدورة عند هذه المسافة', en: 'Period at that radius' }, unit: 'd' });
    api.ui.slider(api.panel, { label: { ar: 'المسافة (نصف قطر أرضي)', en: 'Distance (Earth radii)' }, min: 1, max: 80, step: 0.5, value: r,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { r = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var G = 6.6743e-11, Me = 5.9722e24, Re = 6.371e6;
    function draw() {
      var P = api.plot({ xlo: 1, xhi: 80, ylo: 0.0001, yhi: 12, xlog: true, ylog: true, pad: { l: 54, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('المسافة (نصف قطر أرضي)', 'distance (Earth radii)'), ylab: api.t('الجاذبية (م/ث²)', 'gravity (m/s²)') });
      P.curve(function (x) { return G * Me / Math.pow(x * Re, 2); }, { from: 1, to: 80, color: api.C.teal, width: 2.4 });
      // القيمة عند سطح الأرض وعند القمر.
      P.dot(1, 9.81, { color: api.C.amber, r: 5 });
      P.label(api.t('سطح الأرض', 'surface'), 1, 9.81, { align: 'left', dx: 6, color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(60.3, 0.0027, { color: api.C.green, r: 5 });
      P.label(api.t('مدار القمر', 'Moon orbit'), 60.3, 0.0027, { align: 'right', dx: -6, color: api.C.green, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.vline(r, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      P.dot(r, G * Me / Math.pow(r * Re, 2), { color: api.C.teal, r: 4 });
      var g = G * Me / Math.pow(r * Re, 2);
      var v = Math.sqrt(G * Me / (r * Re));
      mG.set(g.toPrecision(4));
      mRatio.set((g / 9.81).toPrecision(4));
      mCent.set((v * v / (r * Re)).toPrecision(4));
      mPeriod.set((2 * Math.PI * r * Re / v / 86400).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> قانون واحد يفسّر سقوط التفاحة ودوران القمر: 1/r². عند 60 نصف قطر تصبح الجاذبية 1/3600، وهي بالضبط ما يحتاجه مدار القمر.', '<b>Takeaway:</b> One law explains the apple and the Moon: 1/r². At 60 Earth radii gravity is 1/3600, exactly what the Moon orbit needs.'));
  }
});
