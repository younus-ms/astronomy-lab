// المحطة ٣٣ — سرعة الإفلات
LAB.define({
  id: 'escape', num: 33, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'سرعة الإفلات', en: 'Escape velocity' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'سرعة الإفلات من جسم = √(2GM/R)، وهي أعلى من سرعة المدار الدائري بـ √2. للأرض 11.2 كم/ث، وللقمر 2.4، وللشمس 618.', en: 'Escape velocity = √(2GM/R), √2 times the circular speed. Earth 11.2 km/s, Moon 2.4, Sun 618.' },
  fact: { ar: 'سرعة الإفلات هي السرعة التي تجعل الطاقة الكلية (حركية + جهدية) صفرًا: ½v² = GM/R. لا تعتمد على كتلة الجسم الهارب، بل على كتلة الجسم المركزي ونصف قطره. لذلك يمكن لجسم صغير أن يهرب من كويكب بقفزة، بينما تحتاج من الأرض صاروخًا. الثقب الأسود هو الحالة التي تصبح فيها هذه السرعة أكبر من سرعة الضوء.', en: 'Escape velocity makes total energy (kinetic plus potential) zero: ½v² = GM/R. It depends on the mass and radius of the central body, not on the escaping object. Hence a jump can leave a small asteroid, while Earth needs a rocket. A black hole is the case where this speed exceeds the speed of light.' },
  tryThis: { ar: '<b>جرّب:</b> اختر القمر: 2.4 كم/ث فقط. اضغط النسبة: سرعة المدار الدائري = سرعة الإفلات ÷ 1.414 دائمًا.', en: '<b>Try this:</b> Pick the Moon: only 2.4 km/s. Note the ratio: circular speed is always escape speed ÷ 1.414.' },
  source: { label: 'Escape velocity — √(2GM/R)', url: 'https://en.wikipedia.org/wiki/Escape_velocity' },
  init: function (api) {
    var bodies = [
      { ar: 'القمر', en: 'Moon', M: 7.342e22, R: 1.7374e6 },
      { ar: 'عطارد', en: 'Mercury', M: 3.3011e23, R: 2.4397e6 },
      { ar: 'المريخ', en: 'Mars', M: 6.4171e23, R: 3.3895e6 },
      { ar: 'الأرض', en: 'Earth', M: 5.9722e24, R: 6.371e6 },
      { ar: 'نبتون', en: 'Neptune', M: 1.02413e26, R: 2.4622e7 },
      { ar: 'المشتري', en: 'Jupiter', M: 1.8982e27, R: 6.9911e7 },
      { ar: 'الشمس', en: 'Sun', M: 1.98892e30, R: 6.957e8 },
      { ar: 'نجم نيوتروني', en: 'Neutron star', M: 2.8e30, R: 1.2e4 },
      { ar: 'ثقب أسود (10 كتلة شمسية)', en: 'Black hole (10 M☉)', M: 1.98892e31, R: 2.95e4 }
    ];
    var i = 3;
    var mV = api.metric({ label: { ar: 'سرعة الإفلات', en: 'Escape velocity' }, unit: 'km/s' });
    var mC = api.metric({ label: { ar: 'سرعة المدار الدائري', en: 'Circular speed' }, unit: 'km/s' });
    var mG = api.metric({ label: { ar: 'الجاذبية السطحية', en: 'Surface gravity' }, unit: 'm/s²' });
    var mP = api.metric({ label: { ar: 'كثافة', en: 'Density' }, unit: 'g/cm³' });
    api.ui.slider(api.panel, { label: { ar: 'الجسم', en: 'Body' }, min: 0, max: bodies.length - 1, step: 1, value: i,
      format: function (v) { return api.lang === 'ar' ? bodies[v].ar : bodies[v].en; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var G = 6.6743e-11;
      var P = api.plot({ xlo: 1e5, xhi: 1e8, ylo: 0.1, yhi: 1000, xlog: true, ylog: true, pad: { l: 54, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('نصف القطر (كم)', 'radius (km)'), ylab: api.t('سرعة الإفلات (كم/ث)', 'escape velocity (km/s)') });
      var pts = [];
      for (var k = 0; k < bodies.length; k++) {
        var b = bodies[k];
        var v = Math.sqrt(2 * G * b.M / b.R) / 1000;
        P.dot(b.R / 1000, v, { color: k === i ? api.C.teal : 'rgba(200,220,240,.6)', r: k === i ? 6 : 4 });
        if (k === i) P.label(api.lang === 'ar' ? b.ar : b.en, b.R / 1000, v, { align: 'center', dy: -12, color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // خط سرعة الضوء: ما فوقه ثقب أسود.
      P.hline(299792.458, { color: 'rgba(239,100,114,.6)', dash: [5, 4], width: 1.2 });
      P.text(api.t('سرعة الضوء: فوقها ثقب أسود', 'speed of light: beyond is a black hole'), P.gx0 + 8, P.Y(299792) - 6,
        { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var b2 = bodies[i];
      var v2 = Math.sqrt(2 * G * b2.M / b2.R) / 1000;
      mV.set(v2.toFixed(2));
      mC.set((v2 / Math.SQRT2).toFixed(2));
      mG.set((G * b2.M / (b2.R * b2.R)).toFixed(2));
      mP.set((b2.M / (4 / 3 * Math.PI * Math.pow(b2.R, 3)) / 1000).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الهروب من الجاذبية يعتمد على الكتلة ونصف القطر معًا: نجم نيوتروني بحجم مدينة يطلب نصف سرعة الضوء.', '<b>Takeaway:</b> Escaping gravity depends on mass and radius together: a city-sized neutron star demands half the speed of light.'));
  }
});
