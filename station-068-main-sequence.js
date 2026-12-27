// المحطة ٦٨ — لماذا النسق الرئيسي خط؟
LAB.define({
  id: 'main-sequence', num: 68, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'لماذا النسق الرئيسي خط واحد؟', en: 'Why is the main sequence a line?' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'النجم في النسق الرئيسي يوازن بين جاذبيته وضغط إشعاعه. هذا التوازن يفرض علاقة واحدة بين الكتلة والحرارة واللمعان، فتقع كل النجوم على خط.', en: 'A main-sequence star balances gravity against radiation pressure. That balance forces one relation between mass, temperature and luminosity, so all of them fall on a line.' },
  fact: { ar: 'التوازن الهيدروستاتي: dp/dr = −GMρ/r²، ومعه معدل إنتاج الطاقة. حلّ المعادلتين يعطي علاقات أسّية: R ∝ M^0.8، L ∝ M^3.5، T ∝ M^0.55. لهذا لا يمكن لنجم أن يكون ساخنًا وخافتًا في الوقت نفسه وهو في النسق الرئيسي: الحرارة العالية تعني كتلة كبيرة تعني لمعانًا كبيرًا. الشريط في الرسم هو العلاقة النظرية، والنقاط نجوم حقيقية.', en: 'Hydrostatic balance: dp/dr = −GMρ/r², together with the energy generation rate. Solving both gives power laws: R ∝ M^0.8, L ∝ M^3.5, T ∝ M^0.55. That is why a main-sequence star cannot be both hot and faint: high temperature means high mass means high luminosity. The band in the plot is the theoretical relation; the dots are real stars.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الكتلة: كل نقاط المنحنى تتحرك معًا. لا يوجد نجم في النسق الرئيسي أعلى أو أسفل الشريط بكثير.', en: '<b>Try this:</b> Move the mass: the whole curve shifts. No main-sequence star sits far off the band.' },
  source: { label: 'Hydrostatic equilibrium and the main sequence', url: 'https://en.wikipedia.org/wiki/Main_sequence' },
  init: function (api) {
    var M = 1;
    var mT = api.metric({ label: { ar: 'الحرارة', en: 'Temperature' }, unit: 'K' });
    var mL = api.metric({ label: { ar: 'اللمعان', en: 'Luminosity' }, unit: 'شمس' });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'Radius' }, unit: 'شمس' });
    var mClass = api.metric({ label: { ar: 'الصنف', en: 'Class' } });
    api.ui.slider(api.panel, { label: { ar: 'الكتلة (شمس)', en: 'Mass (Sun = 1)' }, min: 0.1, max: 30, step: 0.1, value: M,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function tOf(m) { return 5772 * Math.pow(m, 0.55); }
    function lOf(m) { return Math.pow(m, 3.5); }
    function rOf(m) { return Math.pow(m, 0.8); }
    function draw() {
      var P = api.plot({ xlo: 45000, xhi: 2500, ylo: 1e-3, yhi: 1e6, ylog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الحرارة (كلفن) ←', 'temperature (K) →'), ylab: api.t('اللمعان (شمس)', 'luminosity (Sun)') });
      // الشريط النظري.
      P.curve(function (t) { return lOf(Math.pow(t / 5772, 1 / 0.55)); }, { from: 2600, to: 42000, samples: 300, color: 'rgba(55,214,194,.85)', width: 7 });
      var T = tOf(M), L = lOf(M), R = rOf(M);
      P.dot(T, L, { color: api.C.amber, r: 7, halo: 'rgba(247,178,63,.25)' });
      P.label(api.t('النجم', 'the star'), T, L, { align: 'center', dy: -14, color: api.C.amber, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      mT.set(LAB.fmt(T, 0)); mL.set(LAB.fmt(L, L < 10 ? 2 : 0)); mR.set(R.toFixed(2));
      mClass.set(T < 3700 ? 'M' : T < 5200 ? 'K' : T < 6000 ? 'G' : T < 7500 ? 'F' : T < 10000 ? 'A' : T < 30000 ? 'B' : 'O');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الخط ليس صدفة إحصائية بل نتيجة توازن: الكتلة تفرض الحرارة، والحرارة تفرض اللمعان. لهذا يمكن قراءة الكتلة من موضع النجم.', '<b>Takeaway:</b> The line is not a statistical accident but a balance: mass fixes temperature and temperature fixes luminosity. So position reads mass.'));
  }
});
