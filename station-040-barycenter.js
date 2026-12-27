// المحطة ٤٠ — مركز الكتلة: لا يدور جسم حول جسم
LAB.define({
  id: 'barycenter', num: 40, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'مركز الكتلة: لا يدور جسم حول جسم', en: 'The barycenter: nothing orbits nothing' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'الجسمان يدوران حول مركز كتلتهما المشترك. للأرض والقمر المركز داخل الأرض، ولبلوتو وشارون المركز في الفضاء بينهما.', en: 'Two bodies orbit their common centre of mass. For Earth and Moon it lies inside Earth; for Pluto and Charon it lies in space between them.' },
  fact: { ar: 'نسبة بعدي الجسمين عن المركز تتناسب عكسيًا مع كتلتيهما: r₁/r₂ = m₂/m₁. للأرض والقمر النسبة 81.3، فيقع المركز على 4,670 كم من مركز الأرض (أي تحت سطحها). لبلوتو وشارون النسبة 8.2 فقط، والمركز خارج بلوتو، ولهذا يُعدّان كوكبًا مزدوجًا.', en: 'Distances from the barycentre are inversely proportional to the masses: r₁/r₂ = m₂/m₁. For Earth and Moon the ratio is 81.3, putting the centre 4,670 km from Earth centre, inside the planet. For Pluto and Charon the ratio is only 8.2, the centre lies outside Pluto, which is why they are called a double system.' },
  tryThis: { ar: '<b>جرّب:</b> اختر الأرض-القمر ثم بلوتو-شارون: المركز يخرج من الكوكب. اختر الشمس-المشتري: المركز على سطح الشمس تقريبًا.', en: '<b>Try this:</b> Compare Earth-Moon with Pluto-Charon: the centre leaves the planet. Try Sun-Jupiter: the centre sits near the Sun surface.' },
  source: { label: 'Barycenter — mass ratio sets the radii', url: 'https://en.wikipedia.org/wiki/Barycenter_(astronomy)' },
  init: function (api) {
    var i = 0;
    var pairs = [
      { ar: 'الأرض والقمر', en: 'Earth and Moon', m1: 5.9722e24, m2: 7.342e22, d: 384400, R1: 6371 },
      { ar: 'بلوتو وشارون', en: 'Pluto and Charon', m1: 1.303e22, m2: 1.586e21, d: 19591, R1: 1188 },
      { ar: 'الشمس والمشتري', en: 'Sun and Jupiter', m1: 1.98892e30, m2: 1.8982e27, d: 7.785e8, R1: 696000 },
      { ar: 'الشمس والأرض', en: 'Sun and Earth', m1: 1.98892e30, m2: 5.9722e24, d: 1.496e8, R1: 696000 }
    ];
    var mR = api.metric({ label: { ar: 'بعد المركز عن الأول', en: 'Centre from first body' }, unit: 'كم' });
    var mIn = api.metric({ label: { ar: 'داخل الجسم؟', en: 'Inside the body?' } });
    var mRatio = api.metric({ label: { ar: 'نسبة الكتلتين', en: 'Mass ratio' } });
    var mSpeed = api.metric({ label: { ar: 'سرعة الأول حول المركز', en: 'First body speed' }, unit: 'm/s' });
    api.ui.slider(api.panel, { label: { ar: 'الزوج', en: 'Pair' }, min: 0, max: pairs.length - 1, step: 1, value: i,
      format: function (v) { return api.lang === 'ar' ? pairs[v].ar : pairs[v].en; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var p = pairs[i];
      var r1 = p.d * p.m2 / (p.m1 + p.m2);
      var r2 = p.d - r1;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.5, cy = H * 0.52, S = Math.min(W * 0.42, H * 0.4) / p.d;
      // المركز.
      ctx.save(); ctx.strokeStyle = api.C.amber; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('مركز الكتلة', 'barycentre'), cx, cy - 14, { align: 'center', color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مدارات كاملة حول المركز.
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.22)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(cx, cy, r1 * S, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r2 * S, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      // الجسمان.
      ctx.save(); ctx.fillStyle = '#4aa8e0';
      ctx.beginPath(); ctx.arc(cx - r1 * S, cy, Math.max(4, p.R1 * S), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#c9c3b8';
      ctx.beginPath(); ctx.arc(cx + r2 * S, cy, Math.max(3, Math.min(14, p.R1 * S * p.m2 / p.m1 * 0.9)), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.lang === 'ar' ? p.ar.split(' و')[0] : p.en.split(' and ')[0], cx - r1 * S, cy + 26, { align: 'center', color: '#4aa8e0', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.lang === 'ar' ? (p.ar.split(' و')[1] || '') : (p.en.split(' and ')[1] || ''), cx + r2 * S, cy + 26, { align: 'center', color: '#c9c3b8', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mR.set(r1.toFixed(0));
      mIn.set(r1 < p.R1 ? api.t('داخل الجسم الأول', 'inside the first body') : api.t('خارج الجسمين', 'outside both bodies'));
      mRatio.set((p.m1 / p.m2).toFixed(1));
      // سرعة الجسم الأول حول المركز من قانون كبلر الثالث.
      var P = 2 * Math.PI * Math.sqrt(Math.pow(p.d * 1000, 3) / (6.6743e-11 * (p.m1 + p.m2)));
      mSpeed.set((2 * Math.PI * r1 * 1000 / P).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المدار مشترك: كل جسم يدور حول مركز الكتلة بنسبة عكسية لكتلته. عندما يقترب المركز من السطح يصبح الزوج «كوكبًا مزدوجًا».', '<b>Takeaway:</b> Orbits are shared: each body circles the barycentre in inverse proportion to its mass. When the centre reaches the surface, the pair becomes a double planet.'));
  }
});
