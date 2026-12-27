// المحطة ٣١ — معادلة كبلر وحلّها العددي
LAB.define({
  id: 'kepler-equation', num: 31, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'معادلة كبلر: الحل بالتكرار', en: 'Kepler equation: the iterative solution' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'M = E − e sin E لا تُحل جبريًا. نيوتن يحلها في 3–5 تكرارات، وكل تكرار يقلل الخطأ تربيعيًا.', en: 'M = E − e sin E has no algebraic solution. Newton solves it in three to five steps, and each step squares the error.' },
  fact: { ar: 'M زاوية متوسطة تزيد بانتظام مع الزمن، وE زاوية هندسية على القطع الناقص. العلاقة بينهما غير خطية بسبب الشذوذ. طريقة نيوتن: E ← E − (E − e sin E − M)/(1 − e cos E). لكل تكرار نصف عدد الأرقام الصحيحة تقريبًا، ولهذا يستخدمها كل برنامج فلكي بدل الحل المباشر.', en: 'M is a mean angle advancing uniformly with time; E is a geometric angle on the ellipse. Their relation is nonlinear because of the eccentricity. Newton step: E ← E − (E − e sin E − M)/(1 − e cos E). Each iteration roughly doubles the correct digits, which is why every ephemeris program uses it.' },
  tryThis: { ar: '<b>جرّب:</b> ضع e = 0.9 (مذنّب شديد الشذوذ): يحتاج عددًا أكبر من التكرارات. عند e = 0 يكون E = M مباشرة.', en: '<b>Try this:</b> Set e = 0.9 (a comet-like orbit): it needs more iterations. At e = 0, E = M exactly.' },
  source: { label: 'Kepler equation — Newton iteration', url: 'https://en.wikipedia.org/wiki/Kepler%27s_equation' },
  init: function (api) {
    var M = 40, e = 0.6;
    var mE = api.metric({ label: { ar: 'E بعد الحل', en: 'E after solving' }, unit: '°' });
    var mIt = api.metric({ label: { ar: 'عدد التكرارات', en: 'Iterations' } });
    var mErr = api.metric({ label: { ar: 'الخطأ النهائي', en: 'Final error' }, unit: '°' });
    var mNu = api.metric({ label: { ar: 'الشذوذ الحقيقي ν', en: 'True anomaly ν' }, unit: '°' });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ المتوسط M', en: 'Mean anomaly M' }, min: 0, max: 359, step: 1, value: M,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { M = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ e', en: 'Eccentricity e' }, min: 0, max: 0.95, step: 0.01, value: e,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { e = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var Mr = M * LAB.D2R, E = Mr, hist = [], it = 0;
      for (it = 0; it < 12; it++) {
        var f = E - e * Math.sin(E) - Mr;
        hist.push(Math.abs(f));
        var d = f / (1 - e * Math.cos(E));
        E -= d;
        if (Math.abs(d) < 1e-12) { it++; break; }
      }
      var P = api.plot({ xlo: 0, xhi: 12, ylo: 1e-14, yhi: 10, ylog: true, pad: { l: 54, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('تكرار', 'iteration'), ylab: api.t('الخطأ |f|', 'residual |f|') });
      for (var i = 0; i < hist.length; i++) {
        if (hist[i] <= 0) continue;
        P.dot(i + 1, Math.max(1e-14, hist[i]), { color: api.C.teal, r: 4 });
        if (i > 0 && hist[i] > 0) P.line(i, Math.max(1e-14, hist[i - 1]), i + 1, Math.max(1e-14, hist[i]), { color: 'rgba(55,214,194,.4)', width: 1.4 });
      }
      P.hline(1e-6, { color: 'rgba(247,178,63,.5)', dash: [4, 4], width: 1 });
      P.text(api.t('دقة كافية 10⁻⁶', 'good enough 10⁻⁶'), P.gx0 + 8, P.Y(1e-6) - 5, { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)) * LAB.R2D;
      mE.set((E * LAB.R2D).toFixed(4));
      mIt.set(String(it));
      mErr.set(Math.abs(E - e * Math.sin(E) - Mr) < 1e-12 ? '< 10⁻¹⁰' : String(hist[hist.length - 1]));
      mNu.set(LAB.wrap360(nu).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> نصف معادلات الفلك لا تُحل مغلقة. الحل العددي ليس تنازلًا: طريقة نيوتن تصل إلى 12 رقمًا في 5 خطوات.', '<b>Takeaway:</b> Half of astronomy equations have no closed form. Numerical solution is not a compromise: Newton reaches 12 digits in five steps.'));
  }
});
