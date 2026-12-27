// المحطة ٢٧ — قانون كبلر الأول: القطع الناقص والبؤرة
LAB.define({
  id: 'kepler1', num: 27, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'قانون كبلر الأول: المدار قطع ناقص', en: 'Kepler first law: orbits are ellipses' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'الكوكب يدور في قطع ناقص والشمس في إحدى بؤرتيه، لا في المركز. الشذوذ e يقيس كم يبتعد القطع عن الدائرة.', en: 'A planet moves on an ellipse with the Sun at one focus, not at the centre. The eccentricity e measures how far the ellipse is from a circle.' },
  fact: { ar: 'القطع الناقص هو مجموعة النقاط التي مجموع بعديها عن بؤرتين ثابت. الشذوذ e = c/a حيث c البعد بين المركز والبؤرة. مدار الأرض e = 0.0167 (شبه دائرة)، المريخ 0.0934، عطارد 0.2056. المسافة عن الشمس تتغيّر بين a(1−e) عند الحضيض وa(1+e) عند الأوج. النسبة بينهما تشرح لماذا يبدو حجم الشمس أكبر قليلًا في يناير.', en: 'An ellipse is the set of points whose distances to two foci sum to a constant. Eccentricity e = c/a, where c is the focus offset. Earth orbit has e = 0.0167 (nearly a circle), Mars 0.0934, Mercury 0.2056. Distance from the Sun ranges from a(1−e) at perihelion to a(1+e) at aphelion, which explains why the Sun looks slightly larger in January.' },
  tryThis: { ar: '<b>جرّب:</b> اختر عطارد (e = 0.21): البؤرة بعيدة عن المركز بوضوح. اختر الأرض: المدار يكاد يكون دائرة.', en: '<b>Try this:</b> Pick Mercury (e = 0.21): the focus sits well off centre. Pick Earth: the orbit is nearly a circle.' },
  source: { label: 'Kepler laws — ellipse with the Sun at a focus', url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
  init: function (api) {
    var idx = 0;      // فهرس الكوكب
    var mE = api.metric({ label: { ar: 'الشذوذ e', en: 'Eccentricity e' } });
    var mQ = api.metric({ label: { ar: 'الحضيض', en: 'Perihelion' }, unit: 'AU' });
    var mQ2 = api.metric({ label: { ar: 'الأوج', en: 'Aphelion' }, unit: 'AU' });
    var mRatio = api.metric({ label: { ar: 'النسبة', en: 'Ratio' } });
    api.ui.slider(api.panel, {
      label: { ar: 'الكوكب', en: 'Planet' }, min: 0, max: LAB.PLANETS.length - 1, step: 1, value: idx,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; },
      oninput: function (v) { idx = v; draw(); }
    });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function draw() {
      var p = LAB.PLANETS[idx];
      var a = p.a, e = p.e, b = a * Math.sqrt(1 - e * e), c = a * e;
      var lim = a * (1 + e) * 1.15;
      var uw = api._st.w - 60, uh = api._st.h - 46;
      var xr = 2 * lim, yr = xr * uh / uw;
      var P = api.plot({ xlo: -lim, xhi: lim, ylo: -yr / 2, yhi: yr / 2, pad: { l: 30, r: 18, t: 16, b: 28 } });
      P.frame({ xfmt: function () { return ''; }, yfmt: function () { return ''; },
        xlab: api.t('المسافة (AU)', 'distance (AU)') });
      // القطع الناقص: x = a cos t، y = b sin t، متمركز عند المركز.
      P.ctx.save();
      P.ctx.beginPath();
      for (var i = 0; i <= 240; i++) {
        var t = i / 240 * Math.PI * 2;
        var x = a * Math.cos(t), y = b * Math.sin(t);
        if (i === 0) P.ctx.moveTo(P.X(x), P.Y(y)); else P.ctx.lineTo(P.X(x), P.Y(y));
      }
      P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 2; P.ctx.stroke();
      P.ctx.restore();
      // الشمس في البؤرة (x = -c).
      P.dot(-c, 0, { color: api.C.amber, r: 7, halo: 'rgba(247,178,63,.25)' });
      P.label(api.t('الشمس (البؤرة)', 'Sun (focus)'), -c, 0, { align: 'center', dy: -14, color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // البؤرة الثانية والمركز.
      P.dot(c, 0, { color: 'rgba(154,140,248,.7)', r: 3 });
      P.label(api.t('البؤرة الثانية', 'second focus'), c, 0, { align: 'center', dy: 16, color: 'rgba(154,140,248,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      // الحضيض والأوج.
      P.dot(-a, 0, { color: api.C.green, r: 4 });
      P.dot(a, 0, { color: api.C.red, r: 4 });
      P.label(api.t('حضيض', 'perihelion'), -a, 0, { align: 'center', dy: -10, color: api.C.green, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.label(api.t('أوج', 'aphelion'), a, 0, { align: 'center', dy: -10, color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mE.set(e.toFixed(4));
      mQ.set((a * (1 - e)).toFixed(3));
      mQ2.set((a * (1 + e)).toFixed(3));
      mRatio.set((1 + e) / (1 - e) > 0 ? ((1 + e) / (1 - e)).toFixed(3) : '—');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> «دائرة» تقريب جيد لكنها ليست الحقيقة: القطع الناقص والبؤرة الشمسية هما القانون الأول، والشذوذ يقيس انحراف المدار.', '<b>Takeaway:</b> A circle is a good approximation but not the truth: an ellipse with the Sun at a focus is the first law, and eccentricity measures the departure.'));
  }
});
