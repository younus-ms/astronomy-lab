// المحطة ٢١ — المد والجزر: قوة الجاذبية التفاضلية
LAB.define({
  id: 'tides', num: 21, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'المد والجزر: قوة تفاضلية', en: 'Tides: a differential force' },
  subtitle: { ar: 'القمر والأرض', en: 'The Moon and Earth' },
  card: { ar: 'المد ليس جاذبية القمر وحدها، بل الفرق بين جاذبيته على الوجه القريب والبعيد: قوة تفاضلية تتناسب مع 1/المسافة³.', en: 'Tides are not the Moon pull alone but the difference in that pull across Earth: a differential force that scales as 1/distance³.' },
  fact: { ar: 'قوة المد على وحدة الكتلة تتناسب مع 2GMR/d³، أي مع مكعب المسافة لا مربعها. لذلك القمر أقوى من الشمس في المد بنحو 2.2 مرة رغم أن جاذبية الشمس أكبر: القمر أقرب 390 مرة، و(390)³ تعوّض الفرق في الكتلة. المد العالي يحدث على الوجهين القريب والبعيد لأن الأرض نفسها تُسحب نحو القمر، والمياه تبقى متأخرة. وفي المد الربيعي (المحاق والبدر) تتجمع الشمس والقمر فتصبح أعلى.', en: 'The tidal force per unit mass scales as 2GMR/d³: with the cube of distance, not the square. That is why the Moon raises tides about 2.2 times stronger than the Sun even though the Sun gravity is greater: the Moon is 390 times closer, and 390³ more than makes up the mass difference. High tide occurs on both the near and far side because Earth itself is pulled toward the Moon while the water lags. At spring tides (new and full moon) Sun and Moon add.' },
  tryThis: { ar: '<b>جرّب:</b> ضع نسبة القمر/الشمس: عند 2.17 يكون المد الربيعي 3.17 وحدة. لاحظ أن المد يحدث مرتين في اليوم لا مرة.', en: '<b>Try this:</b> Check the ratio: at 2.17 the spring tide is 3.17 units. Note two high tides a day, not one.' },
  source: { label: 'Tide — differential force ∝ 1/d³', url: 'https://en.wikipedia.org/wiki/Tide' },
  init: function (api) {
    var phase = 0;    // زاوية القمر بالنسبة للشمس
    var mRatio = api.metric({ label: { ar: 'قوة القمر / الشمس', en: 'Moon / Sun force' } });
    var mTide = api.metric({ label: { ar: 'المد النسبي', en: 'Relative tide' } });
    var mKind = api.metric({ label: { ar: 'نوع المد', en: 'Tide type' } });
    var mNext = api.metric({ label: { ar: 'المد التالي', en: 'Next high tide' }, unit: 'h' });
    api.ui.slider(api.panel, { label: { ar: 'زاوية القمر عن الشمس', en: 'Moon angle from the Sun' }, min: 0, max: 360, step: 1, value: phase,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { phase = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var Mm = 7.342e22, dm = 3.844e8, Ms = 1.98892e30, ds = 1.496e11, Re = 6.371e6;
      var tm = 2 * 6.6743e-11 * Mm * Re / Math.pow(dm, 3);
      var ts = 2 * 6.6743e-11 * Ms * Re / Math.pow(ds, 3);
      var ratio = tm / ts;
      var tide = Math.abs(ratio + Math.cos(phase * LAB.D2R)) / (ratio + 1);
      var P = api.plot({ xlo: 0, xhi: 360, ylo: -3.5, yhi: 3.5, pad: { l: 46, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('زاوية القمر عن الشمس (°)', 'Moon angle from the Sun (°)'), ylab: api.t('المد (وحدة)', 'tide (unit)') });
      P.hline(0, { color: 'rgba(120,160,200,.25)', width: 1 });
      P.curve(function (a) { return ratio * LAB.cosd(a) + LAB.cosd(a - 0); }, { from: 0, to: 360, color: 'rgba(55,214,194,.35)', width: 1.4, dash: [4, 4] });
      // المد الكلي = مجموع القوتين (القمر + الشمس) بزاوية الطور.
      P.curve(function (a) { return ratio * LAB.cosd(2 * a) * 0 + (ratio * LAB.cosd(a) + LAB.cosd(a)); }, { from: 0, to: 360, color: api.C.teal, width: 2.4 });
      P.dot(phase, ratio * LAB.cosd(phase) + LAB.cosd(phase), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(phase, { color: 'rgba(247,178,63,.22)', dash: [3, 3] });
      P.text(api.t('ربيعي', 'spring'), P.X(0) + 4, P.gy1 + 14, { color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.text(api.t('محيطي', 'neap'), P.X(180) + 4, P.gy1 + 14, { color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mRatio.set(ratio.toFixed(2));
      mTide.set((Math.abs(ratio * LAB.cosd(phase) + LAB.cosd(phase)) / (ratio + 1)).toFixed(2));
      mKind.set(Math.abs(LAB.cosd(phase)) > 0.5 ? api.t('ربيعي (قوي)', 'spring (strong)') : api.t('محيطي (ضعيف)', 'neap (weak)'));
      mNext.set((6.21 * (1 - Math.abs(LAB.cosd(phase))) + 6.21).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المد قوة تفاضلية تتناسب مع 1/d³، ولهذا يتفوّق القمر على الشمس. والمد يحدث مرتين يوميًا، ويعلو عند المحاق والبدر.', '<b>Takeaway:</b> Tides are a differential force scaling as 1/d³, which is why the Moon beats the Sun. They come twice a day and peak at new and full moon.'));
  }
});
