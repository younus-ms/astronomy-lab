// المحطة ٦٦ — أعمار النجوم
LAB.define({
  id: 'lifetimes', num: 66, category: 'stars', icon: LAB.ICON.clock,
  title: { ar: 'كم يعيش النجم؟', en: 'How long does a star live?' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'العمر ≈ 10 مليارات سنة × (الكتلة)^−2.5. الشمس 10 مليارات، ونجم 10 كتل شمسية 30 مليونًا فقط.', en: 'Lifetime ≈ 10 billion years × mass^−2.5. The Sun gets 10 billion; a ten-solar-mass star gets only about 30 million.' },
  fact: { ar: 'الوقود المتاح يتناسب مع الكتلة، ومعدل الصرف يتناسب مع اللمعان أي مع M^3.5. إذن العمر ∝ M/M^3.5 = M^−2.5. النتيجة غير البديهية: النجوم الكبيرة تعيش أقل. لهذا نرى نجومًا زرقاء فتية فقط في العناقيد الشابة، ولهذا تختفي العناقيد الزرقاء مع الزمن. عمر الشمس الحالي 4.6 مليار من أصل 10.', en: 'Available fuel scales with mass and the burn rate with luminosity, that is M^3.5, so lifetime ∝ M^−2.5. The counter-intuitive result: massive stars live shorter. That is why blue stars appear only in young clusters and why blue clusters fade with age. The Sun is 4.6 billion years into its 10.' },
  tryThis: { ar: '<b>جرّب:</b> ضع الكتلة 0.2: عمر 500 مليار سنة. ضع 30: 2 مليون سنة فقط.', en: '<b>Try this:</b> Mass 0.2: 500 billion years. Mass 30: only 2 million.' },
  source: { label: 'Stellar evolution — main-sequence lifetime', url: 'https://en.wikipedia.org/wiki/Stellar_evolution' },
  init: function (api) {
    var M = 1;
    var mAge = api.metric({ label: { ar: 'العمر الكلي', en: 'Total lifetime' } });
    var mNow = api.metric({ label: { ar: 'العمر الحالي للشمس', en: 'Sun age now' }, unit: 'مليار' });
    var mFrac = api.metric({ label: { ar: 'نسبة ما استُهلك', en: 'Fuel used' }, unit: '%' });
    var mEnd = api.metric({ label: { ar: 'النهاية', en: 'End state' } });
    api.ui.slider(api.panel, { label: { ar: 'الكتلة (شمس)', en: 'Mass (Sun = 1)' }, min: 0.08, max: 40, step: 0.02, value: M,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function life(m) { return 10 * Math.pow(m, -2.5); }   // مليار سنة
    function draw() {
      var P = api.plot({ xlo: 0.08, xhi: 40, ylo: 0.001, yhi: 1e5, xlog: true, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الكتلة (شمس)', 'mass (Sun = 1)'), ylab: api.t('العمر (مليار سنة)', 'lifetime (billion years)') });
      P.curve(function (m) { return life(m); }, { from: 0.08, to: 40, samples: 300, color: api.C.teal, width: 2.4 });
      // عمر الكون كخط مرجعي.
      P.hline(13.8, { color: 'rgba(239,100,114,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('عمر الكون 13.8', 'age of the universe 13.8'), P.gx0 + 8, P.Y(13.8) - 5,
        { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(M, life(M), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var a = life(M);
      mAge.set(a > 1 ? LAB.fmt(a, a > 100 ? 0 : 1) + ' مليار' : (a * 1000).toFixed(1) + ' مليون');
      mNow.set(M === 1 ? '4.6' : '—');
      mFrac.set(M === 1 ? (4.6 / a * 100).toFixed(0) : '—');
      mEnd.set(M > 8 ? api.t('مستعر أعظم ثم ثقب أسود أو نجم نيوتروني', 'supernova then black hole or neutron star')
        : M > 0.5 ? api.t('قزم أبيض', 'white dwarf') : api.t('قزم أحمر طويل العمر', 'long-lived red dwarf'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> النجوم الكبيرة تموت شابة لأن لمعانها ينمو أسرع من كتلتها. العمر يتراجع بأسّ −2.5، وهذا يفسّر توزيع النجوم في السماء.', '<b>Takeaway:</b> Massive stars die young because their luminosity outgrows their mass. Lifetime falls as M^−2.5, which shapes how stars are distributed in the sky.'));
  }
});
