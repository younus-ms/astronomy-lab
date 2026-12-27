// المحطة ٧٧ — قانون هابل: كلما بعدت ابتعدت أسرع
LAB.define({
  id: 'hubble-law', num: 77, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'قانون هابل: التمدد', en: 'Hubble law: the expansion' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'v = H₀·d. المجرة على بعد 100 ميجا فرستك تبتعد 6,740 كم/ث عند H₀ = 67.4.', en: 'v = H₀·d. A galaxy 100 Mpc away recedes at 6,740 km/s for H₀ = 67.4.' },
  fact: { ar: 'هابل 1929 وجد أن سرعة الابتعاد تتناسب مع المسافة. H₀ له وحدة غريبة: كم/ث لكل ميجا فرستك، ومقلوبه زمن: 1/H₀ ≈ 14.4 مليار سنة — أي أن كل المسافات كانت صفرًا في ذلك الوقت، وهذا أول تقدير لعمر الكون. قيمة H₀ ما زالت محل خلاف بين طرق القياس (67.4 من الخلفية الكونية، 73 من القيفاويات)، وهذا «التوتر» من أهم مسائل الكونيات اليوم.', en: 'Hubble showed in 1929 that recession speed is proportional to distance. H₀ has odd units, km/s per Mpc, and its inverse is a time: 1/H₀ ≈ 14.4 billion years, the moment all distances were zero, the first age estimate for the universe. H₀ itself is still contested between methods (67.4 from the CMB, 73 from Cepheids), a tension central to cosmology today.' },
  tryThis: { ar: '<b>جرّب:</b> غيّر H₀ بين 67 و73: المسافات المقاسة تتغيّر 9%. هذا هو مصدر «التوتر».', en: '<b>Try this:</b> Switch H₀ between 67 and 73: inferred distances shift 9%. That is the tension.' },
  source: { label: 'Hubble law — v = H₀d', url: 'https://en.wikipedia.org/wiki/Hubble%27s_law' },
  init: function (api) {
    var H0 = 67.4;
    var mV = api.metric({ label: { ar: 'سرعة الابتعاد', en: 'Recession speed' }, unit: 'كم/ث' });
    var mAge = api.metric({ label: { ar: '1/H₀', en: '1/H₀' }, unit: 'مليار سنة' });
    var mD = api.metric({ label: { ar: 'مسافة', en: 'Distance' }, unit: 'Mly' });
    var mZ = api.metric({ label: { ar: 'الانزياح z', en: 'Redshift z' } });
    api.ui.slider(api.panel, { label: { ar: 'H₀ (كم/ث/ميجا فرستك)', en: 'H₀ (km/s/Mpc)' }, min: 60, max: 80, step: 0.1, value: H0,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { H0 = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 0, xhi: 500, ylo: 0, yhi: 40000, pad: { l: 54, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('المسافة (ميجا فرستك)', 'distance (Mpc)'), ylab: api.t('السرعة (كم/ث)', 'speed (km/s)') });
      P.curve(function (d) { return H0 * d; }, { from: 0, to: 500, samples: 200, color: api.C.teal, width: 2.4 });
      // مجرات حقيقية تقريبية على الخط.
      [[0.78, 21.5, 'M31'], [16.5, 21.5, 'Virgo'], [100, 21.5, 'Coma'], [300, 21.5, 'ACO 3627']].forEach(function (g) {
        P.dot(g[0], H0 * g[0], { color: 'rgba(247,178,63,.8)', r: 4 });
        P.text(g[2], P.X(g[0]), P.Y(H0 * g[0]) - 8, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px system-ui,sans-serif' });
      });
      var d = 100;
      P.vline(d, { color: 'rgba(247,178,63,.3)', dash: [3, 3] });
      P.dot(d, H0 * d, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mV.set(LAB.fmt(H0 * d, 0));
      mAge.set((977.8 / H0).toFixed(1));
      mD.set((d * 3.26156).toFixed(0));
      mZ.set((H0 * d / 299792.458).toFixed(4));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> العلاقة خط مستقيم لأن التمدد يحدث في كل مكان. ميل الخط هو H₀، ومقلوبه يعطي عمرًا تقريبيًا للكون.', '<b>Takeaway:</b> The relation is a straight line because expansion happens everywhere. Its slope is H₀ and its inverse gives a rough age of the universe.'));
  }
});
