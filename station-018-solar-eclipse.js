// المحطة ١٨ — كسوف الشمس: مخروط الظل وحجمه الصغير
LAB.define({
  id: 'solar-eclipse', num: 18, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'كسوف الشمس: مخروط الظل', en: 'A solar eclipse: the shadow cone' },
  subtitle: { ar: 'الكسوف', en: 'Eclipses' },
  card: { ar: 'القمر أصغر من الشمس 400 مرة وأقرب منها 400 مرة، لذلك يغطيها تمامًا. لكن ظله الكامل على الأرض لا يتجاوز 270 كم عرضًا.', en: 'The Moon is 400 times smaller than the Sun and 400 times closer, so it covers it exactly. Yet its full shadow on Earth is at most about 270 km wide.' },
  fact: { ar: 'الظل الكامل (الأمبرا) مخروط يتضيّق من القمر إلى نقطة على بعد نحو 374,000 كم — وهو نفس بعد الأرض تقريبًا، ولهذا يكون الكسوف الكلي ممكنًا بالكاد. قطر بقعة الظل على الأرض يُحسب من تشابه المثلثات: r_umbra = R_moon − (R_sun − R_moon)·d/(D_sun−D_moon)، ونصف قطر الظل على سطح الأرض عند مسافة x من القمر. الأرض تتحرك والقمر يتحرك، فلا يرى الظل إلا شريطًا ضيقًا، والباقي يرى كسوفًا جزئيًا من الظل الخارجي (البنمبرا).', en: 'The full shadow (umbra) is a cone narrowing from the Moon to a point about 374,000 km away, almost exactly Earth distance, which is why total eclipses are only just possible. The spot size on Earth follows from similar triangles: r = R_moon − (R_sun − R_moon)·d/(D_sun − D_moon). Earth and Moon both move, so the shadow sweeps a narrow track while everyone else sees a partial eclipse from the penumbra.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك بعد القمر: عند الأوج قد لا يصل الظل إلى الأرض فيكون كسوفًا حلقيًا. عند الحضيض يكون كليًا وأطول.', en: '<b>Try this:</b> Change the Moon distance: at apogee the shadow may not reach Earth, giving an annular eclipse. At perigee it is total and lasts longer.' },
  source: { label: 'Solar eclipse — umbra geometry and annular case', url: 'https://en.wikipedia.org/wiki/Solar_eclipse' },
  init: function (api) {
    var dist = 380000;        // بعد القمر عن الأرض، كم
    var Rs = 696000, Rm = 1737, Ds = 149600000;
    var mUmbra = api.metric({ label: { ar: 'نصف قطر الظل على الأرض', en: 'Umbra radius on Earth' }, unit: 'km' });
    var mType = api.metric({ label: { ar: 'نوع الكسوف', en: 'Eclipse type' } });
    var mCone = api.metric({ label: { ar: 'طول مخروط الظل', en: 'Umbra cone length' }, unit: 'ألف كم' });
    var mAng = api.metric({ label: { ar: 'الحجم الزاوي للقمر', en: 'Moon angular size' }, unit: '′' });
    api.ui.slider(api.panel, { label: { ar: 'بعد القمر عن الأرض (كم)', en: 'Moon distance (km)' }, min: 356000, max: 407000, step: 500, value: dist,
      format: function (v) { return (v / 1000).toFixed(0) + 'k'; }, oninput: function (v) { dist = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function draw() {
      // طول مخروط الظل: من تشابه المثلثات (نصف قطر الشمس ونصف قطر القمر).
      var cone = Rm * Ds / (Rs - Rm);                    // كم
      var rEarth = Rm - (Rs - Rm) * (dist) / (Ds - dist); // نصف قطر الظل عند سطح الأرض
      var angM = 2 * Math.atan(Rm / dist) * LAB.R2D * 60;  // دقائق قوسية
      var total = rEarth > 0;
      var P = api.plot({ xlo: 0, xhi: 420, ylo: -12, yhi: 12, pad: { l: 46, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('المسافة من القمر (ألف كم)', 'distance from the Moon (thousand km)'), ylab: api.t('نصف القطر (ألف كم)', 'radius (thousand km)'),
        xfmt: function (v) { return LAB.fmt(v, 0); }, yfmt: function (v) { return LAB.fmt(v, 0); } });
      // مخروط الظل: نصف قطره ينقص خطيًا من نصف قطر القمر إلى الصفر عند طول المخروط.
      P.curve(function (d) { return Math.max(0, Rm - (Rs - Rm) * (d * 1000) / (Ds - d * 1000)) / 1000; }, { from: 0, to: 420, color: api.C.teal, width: 2.2 });
      P.curve(function (d) { return -Math.max(0, Rm - (Rs - Rm) * (d * 1000) / (Ds - d * 1000)) / 1000; }, { from: 0, to: 420, color: api.C.teal, width: 2.2 });
      // سطح الأرض عند بعد القمر الحالي.
      P.vline(dist / 1000, { color: api.C.amber, width: 1.6 });
      P.text(api.t('سطح الأرض', 'Earth surface'), P.X(dist / 1000) + 6, P.gy1 + 14, { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.text(LAB.n(api.t('طول المخروط ', 'cone length ') + (cone / 1000).toFixed(0) + 'k'), P.gx0 + 8, P.gy1 + 14,
        { color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mUmbra.set(Math.abs(rEarth).toFixed(0));
      mCone.set((cone / 1000).toFixed(0));
      mAng.set(angM.toFixed(1));
      mType.set(total ? api.t('كلي (الظل يصل)', 'total (shadow reaches)') : api.t('حلقي (الظل لا يصل)', 'annular (shadow falls short)'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الكسوف الكلي معجزة هندسية: مخروط الظل يصل إلى الأرض بفارق صغير. تغيّر 40 ألف كم في بعد القمر يقلبه إلى حلقي.', '<b>Takeaway:</b> A total eclipse is a geometric near-miss: the umbra reaches Earth by a small margin. Forty thousand kilometres of lunar distance flips it to annular.'));
  }
});
