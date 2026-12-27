// المحطة ٢٨ — قانون كبلر الثاني: المساحات المتساوية
LAB.define({
  id: 'kepler2', num: 28, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'قانون كبلر الثاني: مساحات متساوية في أزمنة متساوية', en: 'Kepler second law: equal areas in equal times' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'الكوكب يقطع مساحة متساوية في زمن متساوٍ، فيكون أسرع عند الحضيض وأبطأ عند الأوج: هذا هو حفظ الزخم الزاوي.', en: 'A planet sweeps equal areas in equal times: faster at perihelion, slower at aphelion. That is conservation of angular momentum.' },
  fact: { ar: 'المساحة المقطوعة في زمن dt هي ½r²dθ/dt، وثباتها يعني ثبات r²ω وهو الزخم الزاوي. النتيجة العملية: سرعة الكوكب تتناسب عكسيًا مع بعده عن الشمس (v·r ثابت تقريبًا)، والأرض أسرع في يناير بنحو 3.4% منها في يوليو. الرسم يحسب المساحات عددياً من موقع حقيقي على المدار.', en: 'Area swept in dt is ½r²dθ/dt, and constancy means constant r²ω, the angular momentum. Practically, speed varies inversely with distance (v·r is nearly constant), and Earth moves about 3.4% faster in January than in July. The drawing computes the swept areas numerically from a real position on the orbit.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزاوية: عند الحضيض يقطع الكوكب نفس المساحة في زمن أقل، أي أسرع.', en: '<b>Try this:</b> Move the angle: near perihelion the same area is swept in less time, so the planet is faster.' },
  source: { label: 'Kepler second law — equal areas, conservation of angular momentum', url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
  init: function (api) {
    var idx = 2, M = 30;      // الأرض، وزاوية متوسط
    var mV = api.metric({ label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' });
    var mR = api.metric({ label: { ar: 'البعد عن الشمس', en: 'Distance' }, unit: 'AU' });
    var mArea = api.metric({ label: { ar: 'مساحة 30 يومًا', en: 'Area in 30 days' }, unit: 'AU²' });
    var mRatio = api.metric({ label: { ar: 'سرعة/متوسط', en: 'Speed / mean' } });
    api.ui.slider(api.panel, { label: { ar: 'الكوكب', en: 'Planet' }, min: 0, max: LAB.PLANETS.length - 1, step: 1, value: idx,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; }, oninput: function (v) { idx = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ المتوسط M', en: 'Mean anomaly M' }, min: 0, max: 360, step: 1, value: M,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    // حل معادلة كبلر M = E − e sin E بطريقة نيوتن.
    function eccAnom(Mdeg, e) {
      var Mr = Mdeg * LAB.D2R, E = Mr;
      for (var i = 0; i < 12; i++) E = E - (E - e * Math.sin(E) - Mr) / (1 - e * Math.cos(E));
      return E;
    }
    function draw() {
      var p = LAB.PLANETS[idx], a = p.a, e = p.e, b = a * Math.sqrt(1 - e * e);
      var E = eccAnom(M, e);
      var x = a * (Math.cos(E) - e), y = b * Math.sin(E);
      var r = Math.hypot(x, y);
      var v = Math.sqrt(6.6743e-11 * 1.98892e30 * (2 / (r * 1.496e11) - 1 / (a * 1.496e11))) / 1000;
      var vMean = 2 * Math.PI * a * 1.496e11 / (p.P * 3.15576e7) / 1000;
      var lim = a * (1 + e) * 1.2, uw = api._st.w - 60, uh = api._st.h - 46;
      var xr = 2 * lim, yr = xr * uh / uw;
      var P = api.plot({ xlo: -lim, xhi: lim, ylo: -yr / 2, yhi: yr / 2, pad: { l: 30, r: 18, t: 16, b: 28 },
        xfmt: function () { return ''; }, yfmt: function () { return ''; } });
      P.frame({ xlab: api.t('x (AU)', 'x (AU)') });
      // المدار.
      P.ctx.save(); P.ctx.beginPath();
      for (var i = 0; i <= 240; i++) {
        var t = i / 240 * Math.PI * 2;
        var xx = a * (Math.cos(t) - e), yy = b * Math.sin(t);
        if (i === 0) P.ctx.moveTo(P.X(xx), P.Y(yy)); else P.ctx.lineTo(P.X(xx), P.Y(yy));
      }
      P.ctx.strokeStyle = 'rgba(55,214,194,.55)'; P.ctx.lineWidth = 1.6; P.ctx.stroke(); P.ctx.restore();
      // مساحتان متساويتان في زمنين متساويين: 30 يومًا قبل الموضع و30 بعده.
      function posAt(Mdeg) {
        var EE = eccAnom(((Mdeg % 360) + 360) % 360, e);
        return { x: a * (Math.cos(EE) - e), y: b * Math.sin(EE) };
      }
      function wedge(M0, M1, color) {
        var n = 24;
        P.ctx.save(); P.ctx.beginPath(); P.ctx.moveTo(P.X(0), P.Y(0));
        for (var k = 0; k <= n; k++) {
          var q = posAt(M0 + (M1 - M0) * k / n);
          P.ctx.lineTo(P.X(q.x), P.Y(q.y));
        }
        P.ctx.closePath();
        P.ctx.fillStyle = color; P.ctx.fill();
        P.ctx.strokeStyle = color.replace(/[\d.]+\)$/, '0.9)'); P.ctx.lineWidth = 1; P.ctx.stroke();
        P.ctx.restore();
      }
      var dM = 360 * 30 / (p.P * 365.25);
      wedge(M - dM, M, 'rgba(247,178,63,.25)');
      wedge(M, M + dM, 'rgba(154,140,248,.25)');
      P.dot(0, 0, { color: api.C.amber, r: 6 });
      P.dot(x, y, { color: api.C.teal, r: 5 });
      // مساحة القطاع: ½ r² Δθ تقريبًا من الفرق في الشذوذ الحقيقي.
      var nu1 = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
      var E2 = eccAnom(((M + dM) % 360 + 360) % 360, e);
      var nu2 = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E2 / 2), Math.sqrt(1 - e) * Math.cos(E2 / 2));
      var dNu = Math.abs(nu2 - nu1);
      mV.set(v.toFixed(2)); mR.set(r.toFixed(3));
      mArea.set((0.5 * r * r * dNu).toFixed(4));
      mRatio.set((v / vMean).toFixed(3));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المساحات المتساوية هي الزخم الزاوي محفوظًا. الكوكب لا يسرع بجهد، بل لأنه يقترب من الشمس.', '<b>Takeaway:</b> Equal areas are angular momentum conserved. The planet does not speed up on effort; it speeds up because it is nearer the Sun.'));
  }
});
