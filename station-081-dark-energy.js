// المحطة ٨١ — الطاقة المظلمة: تمدد متسارع
LAB.define({
  id: 'dark-energy', num: 81, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'الطاقة المظلمة: التمدد يتسارع', en: 'Dark energy: the expansion accelerates' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'المجرات البعيدة تبتعد أبطأ مما تتوقع من المسافة: التمدد كان أبطأ في الماضي ثم تسارع. السبب طاقة مظلمة تشكل 68%.', en: 'Distant galaxies recede slower than their distance implies: expansion was slower in the past and has sped up. Dark energy, 68% of the budget, drives it.' },
  fact: { ar: 'قياس المستعرات Ia البعيدة 1998 أظهر أنها أخفت من المتوقع في كون يتباطأ، أي أبعد. النتيجة أن التمدد يتسارع. في نموذج ΛCDM: 68.3% طاقة مظلمة، 26.8% مادة مظلمة، 4.9% مادة عادية. عامل القياس a(t) يحل معادلة فريدمان؛ في كون مادة فقط يتباطأ النمو دائمًا، ومع Λ ينحني صاعدًا بعد نقطة انعطاف قبل نحو 6 مليارات سنة.', en: 'Distant Type Ia supernovae measured in 1998 were fainter than a decelerating universe predicts, hence farther. Expansion accelerates. In ΛCDM: 68.3% dark energy, 26.8% dark matter, 4.9% ordinary matter. The scale factor a(t) solves the Friedmann equation: in a matter-only universe growth always decelerates, while with Λ it bends upward after a transition about six billion years ago.' },
  tryThis: { ar: '<b>جرّب:</b> قارن المنحنيين: بدون طاقة مظلمة ينحني المنحنى لأسفل دائمًا. معها يرتفع في النهاية.', en: '<b>Try this:</b> Compare the curves: without dark energy the curve always bends down; with it, it turns up.' },
  source: { label: 'Dark energy — accelerating expansion, ΛCDM budget', url: 'https://en.wikipedia.org/wiki/Dark_energy' },
  init: function (api) {
    var t = 13.8;   // مليار سنة
    var mA = api.metric({ label: { ar: 'عامل القياس a', en: 'Scale factor a' } });
    var mH = api.metric({ label: { ar: 'معدل التمدد', en: 'Expansion rate' }, unit: 'H₀' });
    var mAge = api.metric({ label: { ar: 'العمر', en: 'Age' }, unit: 'مليار سنة' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'Regime' } });
    api.ui.slider(api.panel, { label: { ar: 'الزمن (مليار سنة)', en: 'Time (billion years)' }, min: 0.1, max: 30, step: 0.1, value: t,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { t = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var H0 = 67.4, Om = 0.315, OL = 0.685;
    // حل فريدمان عدديًا: da/dt = H0·a·sqrt(Ωm a⁻³ + ΩΛ).
    function scaleAt(tt) {
      var a = 1e-4, dt = 1e-3;
      for (var s = 0; s < tt * 1000; s++) {
        var H = H0 * Math.sqrt(Om / (a * a * a) + OL);
        a += H * dt * 1e-3 * a * 3.086e19 / 3.086e19;   // خطوة زمنية نسبية
      }
      return a;
    }
    function draw() {
      var P = api.plot({ xlo: 0, xhi: 30, ylo: 0, yhi: 2.6, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الزمن (مليار سنة)', 'time (billion years)'), ylab: api.t('عامل القياس a', 'scale factor a') });
      // حل رقمي لكل الزمن: نعيد الحساب مرة واحدة لكل رسم.
      var pts = [], a = 0.02, n = 600, dt = 30 / n;
      for (var i = 0; i <= n; i++) {
        var tt = i * dt;
        pts.push([tt, a]);
        var H = H0 * Math.sqrt(Om / (a * a * a) + OL);
        a += a * H * dt / 977.8;    // 977.8 = 1/H0 بالمليار سنة عند H0 = 67.4
      }
      for (var k = 1; k < pts.length; k++) P.line(pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1], { color: api.C.teal, width: 2.2 });
      // كون مادة فقط للمقارنة.
      var b = 0.02;
      for (var j = 0; j < n; j++) {
        var Hb = H0 * Math.sqrt(Om / (b * b * b));
        var b2 = b + b * Hb * dt / 977.8;
        P.line(j * dt, b, (j + 1) * dt, b2, { color: 'rgba(247,178,63,.55)', width: 1.4 });
        b = b2;
      }
      P.legend([{ c: api.C.teal, t: api.t('مع طاقة مظلمة', 'with dark energy') }, { c: 'rgba(247,178,63,.8)', t: api.t('مادة فقط', 'matter only') }], { pos: 'tl' });
      // قيمة الزمن الحالي.
      var idx = Math.min(pts.length - 1, Math.round(t / dt));
      P.dot(pts[idx][0], pts[idx][1], { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.vline(13.8, { color: 'rgba(154,140,248,.4)', dash: [4, 4], width: 1.2 });
      P.text(api.t('الآن 13.8', 'now 13.8'), P.X(13.8) + 4, P.gy1 + 14, { color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mA.set(pts[idx][1].toFixed(3));
      var H = Math.sqrt(Om / Math.pow(pts[idx][1], 3) + OL);
      mH.set(H.toFixed(2));
      mAge.set(t.toFixed(1));
      mState.set(t > 9 ? api.t('تسارع', 'accelerating') : api.t('تباطؤ', 'decelerating'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التمدد ليس بسرعة ثابتة: كان يتباطأ ثم تسارع. الطاقة المظلمة ليست مادة، وطبيعتها ما زالت مفتوحة.', '<b>Takeaway:</b> Expansion is not at a fixed rate: it slowed, then accelerated. Dark energy is not matter, and its nature is still open.'));
  }
});
