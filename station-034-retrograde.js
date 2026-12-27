// المحطة ٣٤ — التراجع: لماذا يتراجع المريخ؟
LAB.define({
  id: 'retrograde', num: 34, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'التراجع: المريخ يمشي إلى الخلف', en: 'Retrograde motion: Mars walks backwards' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'المريخ لا يتراجع فعلًا: الأرض في مدار أسرع فتلحق به وتمرّه، فيبدو مساره في السماء حلقة صغيرة.', en: 'Mars does not reverse: Earth on the faster inner orbit overtakes it, so its path in our sky loops back.' },
  fact: { ar: 'هذه هي الظاهرة التي أجبرت بطليموس على تدويرات، وحلّها كوبرنيكوس بحركة الأرض. الحساب: نأخذ موقعَي الأرض والمريخ حول الشمس (دوائر تقريبية)، ثم نحسب اتجاه المريخ كما يُرى من الأرض (خط الطول السماوي الجغرافي). عند اللحاق يقل خط الطول ثم يعود، فتظهر الحلقة. كل الكواكب الخارجية تتراجع، ومدتها تعتمد على نسبة الدورتين.', en: 'This is the phenomenon that forced Ptolemy into epicycles and Copernicus solved by moving Earth. The calculation: take Earth and Mars heliocentric positions (near-circular), then compute the direction of Mars as seen from Earth. During the overtake the apparent longitude stalls and reverses, drawing a loop. Every outer planet retrogrades, for a duration set by the ratio of the two periods.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزمن: الحلقة تحدث كل 780 يومًا (فترة المواجهة). اختر المشتري: الحلقة أطول وأقل حدة.', en: '<b>Try this:</b> Move time: the loop repeats every 780 days (the synodic period). Choose Jupiter: a longer, gentler loop.' },
  source: { label: 'Apparent retrograde motion — geometric explanation', url: 'https://en.wikipedia.org/wiki/Apparent_retrograde_motion' },
  init: function (api) {
    var t = 0, idx = 3;   // زمن بالأيام، المريخ
    var mLong = api.metric({ label: { ar: 'الطول الظاهري', en: 'Apparent longitude' }, unit: '°' });
    var mDist = api.metric({ label: { ar: 'المسافة', en: 'Distance' }, unit: 'AU' });
    var mState = api.metric({ label: { ar: 'الحركة', en: 'Motion' } });
    var mSyn = api.metric({ label: { ar: 'فترة المواجهة', en: 'Synodic period' }, unit: 'd' });
    api.ui.slider(api.panel, { label: { ar: 'الكوكب', en: 'Planet' }, min: 3, max: 8, step: 1, value: idx,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; }, oninput: function (v) { idx = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الزمن (يوم)', en: 'Time (days)' }, min: 0, max: 2400, step: 5, value: t,
      oninput: function (v) { t = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function pos(planet, days) {
      var ang = 360 * days / (planet.P * 365.25);
      return { x: planet.a * LAB.cosd(ang), y: planet.a * LAB.sind(ang) };
    }
    function draw() {
      var earth = LAB.PLANETS[2], pl = LAB.PLANETS[idx];
      // خط الطول الظاهري مفكوكًا (بدون التواء عند ±180°) على مدى 2400 يوم.
      var curve = [], acc = null, prevRaw = null;
      for (var d = 0; d <= 2400; d += 5) {
        var e = pos(earth, d), m = pos(pl, d);
        var raw = LAB.atan2d(m.y - e.y, m.x - e.x);
        if (acc == null) acc = raw;
        else acc += LAB.wrap180(raw - prevRaw);
        prevRaw = raw;
        curve.push([d, acc]);
      }
      var lo = Math.min.apply(null, curve.map(function (q) { return q[1]; }));
      var hi = Math.max.apply(null, curve.map(function (q) { return q[1]; }));
      var padY = Math.max(10, (hi - lo) * 0.12);
      var P = api.plot({ xlo: 0, xhi: 2400, ylo: lo - padY, yhi: hi + padY, pad: { l: 52, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('الزمن (يوم)', 'time (days)'), ylab: api.t('الطول الظاهري (°)', 'apparent longitude (°)') });
      for (var k = 1; k < curve.length; k++) {
        P.line(curve[k - 1][0], curve[k - 1][1], curve[k][0], curve[k][1], { color: 'rgba(55,214,194,.8)', width: 1.7 });
      }
      var ix = Math.min(curve.length - 1, Math.round(t / 5));
      P.dot(curve[ix][0], curve[ix][1], { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      P.vline(curve[ix][0], { color: 'rgba(247,178,63,.22)', dash: [3, 3] });
      P.text(api.t('النزول = تراجع', 'a falling stretch = retrograde'), P.gx0 + 8, P.gy1 + 14,
        { color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var e2 = pos(earth, t), m2 = pos(pl, t);
      var dist = Math.hypot(m2.x - e2.x, m2.y - e2.y);
      var dA = curve[ix][1] - curve[Math.max(0, ix - 1)][1];
      mLong.set(LAB.wrap360(LAB.atan2d(m2.y - e2.y, m2.x - e2.x)).toFixed(1));
      mDist.set(dist.toFixed(3));
      mState.set(dA < 0 ? api.t('تراجع', 'retrograde') : api.t('مباشر', 'prograde'));
      mSyn.set((1 / Math.abs(1 / earth.P - 1 / pl.P) * 365.25).toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التراجع ليس حركة في المدار بل إسقاط لحركتين. الأرض الأسرع تمرّ بالكوكب الخارجي فتقلب اتجاهه في سمائنا.', '<b>Takeaway:</b> Retrograde is not orbital reversal but the projection of two motions: the faster Earth overtakes the outer planet and flips its apparent direction.'));
  }
});
