// المحطة ٣٨ — الشهر الاقتراني والنجمي
LAB.define({
  id: 'synodic', num: 38, category: 'solar', icon: LAB.ICON.clock,
  title: { ar: 'الشهر الاقتراني والنجمي', en: 'Synodic and sidereal month' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'القمر يكمل دورة بالنسبة للنجوم في 27.32 يومًا، وبالنسبة للشمس في 29.53 يومًا: الفرق لأن الأرض تحركت حول الشمس.', en: 'The Moon completes a circuit against the stars in 27.32 days, and against the Sun in 29.53: the difference is Earth own motion around the Sun.' },
  fact: { ar: '1/S = 1/P − 1/E حيث P الدورة النجمية وE دورة الأرض. النتيجة 29.53 يومًا للشهر الاقتراني، وهو الذي يحدد الأطوار والتقويم القمري. نفس المعادلة تعطي فترة المواجهة للكواكب الخارجية (المريخ 780 يومًا) وللمذنبات.', en: '1/S = 1/P − 1/E, with P the sidereal period and E Earth year. That gives the 29.53-day synodic month, which sets the phases and the lunar calendar. The same relation gives outer-planet oppositions (Mars every 780 days) and comet returns.' },
  tryThis: { ar: '<b>جرّب:</b> عند P = 27.32 وE = 365.25 احصل على 29.53. جرّب مدارًا قصيرًا جدًا: الفرق يصغر.', en: '<b>Try this:</b> With P = 27.32 and E = 365.25 you get 29.53. Try a very short orbit: the difference shrinks.' },
  source: { label: 'Synodic period — 1/S = 1/P − 1/E', url: 'https://en.wikipedia.org/wiki/Orbital_period' },
  init: function (api) {
    var P = 27.32, E = 365.25;
    var mS = api.metric({ label: { ar: 'الفترة الاقترانية', en: 'Synodic period' }, unit: 'd' });
    var mDiff = api.metric({ label: { ar: 'الفرق', en: 'Difference' }, unit: 'd' });
    var mYear = api.metric({ label: { ar: 'عدد الأشهر في السنة', en: 'Months per year' } });
    var mNow = api.metric({ label: { ar: 'القمر/المريخ', en: 'Moon / Mars' } });
    api.ui.slider(api.panel, { label: { ar: 'الفترة النجمية P (يوم)', en: 'Sidereal period P (days)' }, min: 2, max: 700, step: 0.5, value: P,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { P = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'دورة الأرض (يوم)', en: 'Earth year (days)' }, min: 100, max: 900, step: 1, value: E,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { E = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var S = 1 / Math.abs(1 / P - 1 / E);
      var Pa = api.plot({ xlo: 2, xhi: 700, ylo: 2, yhi: 1200, xlog: true, ylog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      Pa.frame({ xlab: api.t('الفترة النجمية P (يوم)', 'sidereal period P (days)'), ylab: api.t('الفترة الاقترانية (يوم)', 'synodic period (days)') });
      Pa.curve(function (p) { return 1 / Math.abs(1 / p - 1 / E); }, { from: 2, to: 700, color: 'rgba(55,214,194,.8)', width: 2.2 });
      Pa.vline(P, { color: 'rgba(247,178,63,.35)', dash: [3, 3] });
      Pa.dot(P, S, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      Pa.text(api.t('الشهر الاقتراني 29.53', 'synodic month 29.53'), Pa.X(27.32) + 6, Pa.Y(29.53) - 8,
        { color: api.C.teal, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mS.set(S.toFixed(2));
      mDiff.set((S - P).toFixed(2));
      mYear.set((365.25 / S).toFixed(2));
      mNow.set(api.t('القمر 29.53 · المريخ 780', 'Moon 29.53 · Mars 780'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الفرق بين 27.32 و29.53 ليس خطأً في القياس: هو أثر حركة الأرض. نفس المعادلة تحكم مواجهات الكواكب وعودة المذنبات.', '<b>Takeaway:</b> The gap between 27.32 and 29.53 is not measurement error but Earth own motion. The same relation governs planetary oppositions and comet returns.'));
  }
});
