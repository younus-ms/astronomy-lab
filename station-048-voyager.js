// المحطة ٤٨ — الخروج من المجموعة الشمسية
LAB.define({
  id: 'escape-solar', num: 48, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'الخروج من المجموعة الشمسية', en: 'Leaving the solar system' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'من مدار الأرض تحتاج 42.1 كم/ث لمغادرة الشمس، ولديك 29.8 بالفعل: المطلوب 12.3 كم/ث إضافية بلا مساعدة الجاذبية.', en: 'From Earth orbit you need 42.1 km/s to leave the Sun, and you already have 29.8: 12.3 km/s more without any gravity assist.' },
  fact: { ar: 'سرعة الإفلات من الشمس عند 1 AU هي √(2GM/R) = 42.1 كم/ث. لكن الإفلات من الأرض أولًا يكلّف 11.2 كم/ث، وبعدها لا تستطيع استخدامها كلها. الحل هو المساعدة الجاذبية: المرور قرب كوكب يغيّر الاتجاه والسرعة في إطار الشمس دون وقود. بهذه الطريقة خرجت ڤويجر 1 و2 بسرعة 17 كم/ث بعد استغلال المشتري وزحل.', en: 'Escape speed from the Sun at 1 AU is √(2GM/R) = 42.1 km/s. Escaping Earth first costs 11.2 km/s and you cannot reuse all of it. The answer is a gravity assist: a close planetary pass changes direction and heliocentric speed without fuel. That is how Voyager 1 and 2 left at about 17 km/s after Jupiter and Saturn.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك المساعدة الجاذبية: كل كم/ث من الكوكب يُضاف بلا وقود. صفر يعني 12.3 كم/ث من الوقود.', en: '<b>Try this:</b> Add the assist: every km/s from the planet is free. Zero means 12.3 km/s of fuel.' },
  source: { label: 'Gravity assist — heliocentric speed change without fuel', url: 'https://en.wikipedia.org/wiki/Gravity_assist' },
  init: function (api) {
    var assist = 0, vinf = 3;
    var mu = 1.32712440018e20, AU = 1.496e11;
    var vEarth = Math.sqrt(mu / AU) / 1000;
    var vEsc = Math.sqrt(2 * mu / AU) / 1000;
    var mNeed = api.metric({ label: { ar: 'المطلوب من الوقود', en: 'Fuel needed' }, unit: 'km/s' });
    var mHave = api.metric({ label: { ar: 'السرعة النهائية', en: 'Final speed' }, unit: 'km/s' });
    var mLeft = api.metric({ label: { ar: 'بعد عن الشمس بعد سنة', en: 'Distance after a year' }, unit: 'AU' });
    var mKind = api.metric({ label: { ar: 'المسار', en: 'Trajectory' } });
    api.ui.slider(api.panel, { label: { ar: 'مساعدة الجاذبية (كم/ث)', en: 'Gravity assist (km/s)' }, min: 0, max: 15, step: 0.1, value: assist,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { assist = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'دفع الصاروخ من مدار الأرض (كم/ث)', en: 'Rocket burn from Earth orbit (km/s)' }, min: 0, max: 20, step: 0.1, value: vinf,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { vinf = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var v = vEarth + vinf + assist;
      var P = api.plot({ xlo: 0, xhi: 30, ylo: 0, yhi: 70, pad: { l: 48, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('الدفع + المساعدة (كم/ث)', 'burn + assist (km/s)'), ylab: api.t('سرعة الهليوسنترك (كم/ث)', 'heliocentric speed (km/s)') });
      P.hline(vEsc, { color: 'rgba(239,100,114,.65)', dash: [5, 4], width: 1.4 });
      P.text(api.t('الإفلات 42.1', 'escape 42.1'), P.gx0 + 8, P.Y(vEsc) - 5, { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.curve(function (b) { return vEarth + b; }, { from: 0, to: 30, color: api.C.teal, width: 2.4 });
      P.dot(vinf + assist, v, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mNeed.set(Math.max(0, vEsc - v).toFixed(1));
      mHave.set(v.toFixed(1));
      // مسافة تقريبية بعد سنة: v × سنة إذا كانت فوق الإفلات، وإلا موضع مداري.
      mLeft.set(v > vEsc ? (v * 3.15576e7 / AU).toFixed(1) : api.t('مربوط', 'bound'));
      mKind.set(v > vEsc ? api.t('قطع زائد: خارج', 'hyperbolic: leaving') : api.t('قطع ناقص: عائد', 'elliptical: returning'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> مغادرة الشمس مسألة 12 كم/ث، والمساعدة الجاذبية طريقة لأخذها من الكواكب بدل الوقود. ڤويجر خرجت هكذا.', '<b>Takeaway:</b> Leaving the Sun is a 12 km/s problem, and a gravity assist takes it from planets instead of fuel. That is how the Voyagers left.'));
  }
});
