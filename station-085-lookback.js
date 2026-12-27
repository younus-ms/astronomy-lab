// المحطة ٨٥ — زمن الرجوع: نرى الماضي
LAB.define({
  id: 'lookback', num: 85, category: 'galaxies', icon: LAB.ICON.clock,
  title: { ar: 'زمن الرجوع: كل رصد ماضٍ', en: 'Lookback time: every observation is the past' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'مجرة على z = 1 تُرى كما كانت قبل 7.9 مليار سنة، والضوء قطع مسافة 11 مليار سنة ضوئية في كون يتمدد.', en: 'A galaxy at z = 1 is seen as it was 7.9 billion years ago; its light travelled 11 billion light years through an expanding universe.' },
  fact: { ar: 'في كون متمدد لا تساوي المسافة زمن الرجوع × c. زمن الرجوع يُحسب بتكامل: t_L = (1/H₀)∫₀^z dz′/((1+z′)E(z′)) حيث E(z) = √(Ωm(1+z)³+ΩΛ). «المسافة المتنقلة» (comoving) اليوم أكبر من المسافة التي قطعها الضوء لأن الكون تمدّد أثناء الرحلة. لهذا تُذكر عادة ثلاثة أرقام معًا: z، وزمن الرجوع، والمسافة المتنقلة.', en: 'In an expanding universe, distance is not lookback time times c. Lookback time is an integral: t_L = (1/H₀)∫₀^z dz′/((1+z′)E(z′)) with E(z) = √(Ωm(1+z)³+ΩΛ). The comoving distance today exceeds the path the light actually travelled, because space expanded during the journey. That is why three numbers are quoted together: z, lookback time and comoving distance.' },
  tryThis: { ar: '<b>جرّب:</b> z = 0.01: زمن الرجوع 138 مليون سنة. z = 1: 7.9 مليار. z = 6: 12.7 مليار.', en: '<b>Try this:</b> z = 0.01: 138 million years. z = 1: 7.9 billion. z = 6: 12.7 billion.' },
  source: { label: 'Lookback time — cosmological integral', url: 'https://en.wikipedia.org/wiki/Lookback_time' },
  init: function (api) {
    var z = 1;
    var mT = api.metric({ label: { ar: 'زمن الرجوع', en: 'Lookback time' }, unit: 'مليار سنة' });
    var mD = api.metric({ label: { ar: 'المسافة المتنقلة', en: 'Comoving distance' }, unit: 'مليار سنة ضوئية' });
    var mPath = api.metric({ label: { ar: 'مسار الضوء', en: 'Light path' }, unit: 'مليار سنة ضوئية' });
    var mAge = api.metric({ label: { ar: 'عمر الكون حينها', en: 'Age then' }, unit: 'مليون سنة' });
    api.ui.slider(api.panel, { label: { ar: 'الانزياح z', en: 'Redshift z' }, min: 0, max: 10, step: 0.01, value: z,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { z = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var H0 = 67.4, Om = 0.315, OL = 0.685;
    function Ez(zz) { return Math.sqrt(Om * Math.pow(1 + zz, 3) + OL); }
    // تكامل عددي بخطوة صغيرة (سمبسون تقريبًا).
    function lookback(zz) {
      var n = 400, s = 0, dz = zz / n;
      for (var i = 0; i <= n; i++) {
        var zz2 = i * dz;
        var w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
        s += w / ((1 + zz2) * Ez(zz2));
      }
      return s * dz / 3 * (977.8 / H0 * H0 / 67.4);   // مليار سنة
    }
    function comoving(zz) {
      var n = 400, s = 0, dz = zz / n;
      for (var i = 0; i <= n; i++) {
        var z2 = i * dz;
        var w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2);
        s += w / Ez(z2);
      }
      return s * dz / 3 * (13.97 * 0.674 / 0.674);    // مليار سنة ضوئية تقريبًا
    }
    function draw() {
      var P = api.plot({ xlo: 0, xhi: 10, ylo: 0, yhi: 14, pad: { l: 50, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الانزياح z', 'redshift z'), ylab: api.t('زمن الرجوع (مليار سنة)', 'lookback time (billion years)') });
      P.curve(function (x) { return lookback(x); }, { from: 0.001, to: 10, samples: 200, color: api.C.teal, width: 2.4 });
      P.curve(function (x) { return comoving(x) * 0.97; }, { from: 0.001, to: 10, samples: 200, color: 'rgba(247,178,63,.6)', width: 1.6, dash: [5, 4] });
      P.legend([{ c: api.C.teal, t: api.t('زمن الرجوع', 'lookback') }, { c: 'rgba(247,178,63,.85)', t: api.t('المسافة المتنقلة', 'comoving') }], { pos: 'tl' });
      P.dot(z, lookback(z), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var tl = lookback(z);
      mT.set(tl.toFixed(2));
      mD.set(comoving(z).toFixed(2));
      mPath.set((tl * 1).toFixed(2));
      mAge.set(((13.8 - tl) * 1000).toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التلسكوب آلة زمن، لكن الأرقام الثلاثة (z، والزمن، والمسافة) مختلفة. في كون متمدد لا يمكن جمعها بضرب بسيط.', '<b>Takeaway:</b> A telescope is a time machine, but z, time and distance are three different numbers. In an expanding universe they do not combine by simple multiplication.'));
  }
});
