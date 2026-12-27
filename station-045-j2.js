// المحطة ٤٥ — انتفاخ الأرض يلفّ المدار: تراوح العقدة
LAB.define({
  id: 'j2', num: 45, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'انتفاخ الأرض يلفّ المدار', en: 'Earth bulge twists the orbit' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'الأرض ليست كرة: انتفاخها الاستوائي (J₂) يسبب تراوحًا بطيئًا لمستوى المدار. عند الميل 98° يصبح التراوح درجة يوميًا: مدار متزامن مع الشمس.', en: 'Earth is not a sphere: its equatorial bulge (J₂) slowly rotates the orbital plane. At 98° inclination the precession is about a degree a day: a sun-synchronous orbit.' },
  fact: { ar: 'dΩ/dt = −(3/2)·J₂·(R/p)²·n·cos i، حيث p = a(1−e²) و n السرعة الزاوية. علامة cos i هي المفتاح: المدارات المائلة أقل من 90° تتراجع غربًا، وفوق 90° تتقدّم. لذلك تُختار مدارات الاستشعار عن بُعد بميل 98° وارتفاع 700 كم لتظل الشمس في نفس الزاوية عند كل تصوير.', en: 'dΩ/dt = −(3/2)·J₂·(R/p)²·n·cos i, with p = a(1−e²) and n the mean motion. The sign of cos i is the key: orbits below 90° precess westward, above 90° eastward. That is why imaging satellites choose 98° and 700 km, to keep the Sun at the same angle for every pass.' },
  tryThis: { ar: '<b>جرّب:</b> اضبط الميل على 98° والارتفاع 700: التراوح نحو 0.99° يوميًا، أي دورة كاملة في السنة.', en: '<b>Try this:</b> Set 98° and 700 km: precession is about 0.99° a day, a full turn in a year.' },
  source: { label: 'Nodal precession — J₂ perturbation', url: 'https://en.wikipedia.org/wiki/Nodal_precession' },
  init: function (api) {
    var inc = 51.6, alt = 400;
    var mRate = api.metric({ label: { ar: 'تراوح العقدة', en: 'Nodal precession' }, unit: '°/يوم' });
    var mYear = api.metric({ label: { ar: 'دورة كاملة في', en: 'Full turn in' }, unit: 'يوم' });
    var mT = api.metric({ label: { ar: 'دورة المدار', en: 'Orbital period' }, unit: 'min' });
    var mKind = api.metric({ label: { ar: 'الاتجاه', en: 'Direction' } });
    api.ui.slider(api.panel, { label: { ar: 'الميل (°)', en: 'Inclination (°)' }, min: 0, max: 145, step: 0.5, value: inc,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { inc = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الارتفاع (كم)', en: 'Altitude (km)' }, min: 300, max: 2000, step: 10, value: alt,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { alt = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var G = 6.6743e-11, Me = 5.9722e24, Re = 6.371e6, J2 = 1.08263e-3;
    function rate(incDeg, altKm) {
      var r = Re + altKm * 1000;
      var n = Math.sqrt(G * Me / Math.pow(r, 3));
      return -(1.5) * J2 * Math.pow(Re / r, 2) * n * LAB.cosd(incDeg) * LAB.R2D * 86400;
    }
    function draw() {
      var P = api.plot({ xlo: 0, xhi: 145, ylo: -6, yhi: 6, pad: { l: 52, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('الميل (°)', 'inclination (°)'), ylab: api.t('التراوح (°/يوم)', 'precession (°/day)') });
      P.hline(0, { color: 'rgba(120,160,200,.3)', width: 1 });
      P.vline(90, { color: 'rgba(247,178,63,.3)', dash: [4, 4], width: 1 });
      P.curve(function (x) { return rate(x, alt); }, { from: 0, to: 145, color: api.C.teal, width: 2.4 });
      // خط هدف: متزامن مع الشمس (0.9856°/يوم).
      P.hline(0.9856, { color: 'rgba(90,217,122,.6)', dash: [5, 4], width: 1.2 });
      P.text(api.t('متزامن مع الشمس 0.986°/يوم', 'sun-synchronous 0.986°/day'), P.gx0 + 8, P.Y(0.9856) - 5,
        { color: api.C.green, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(inc, rate(inc, alt), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var r0 = rate(inc, alt);
      mRate.set(r0.toFixed(3));
      mYear.set(Math.abs(360 / r0).toFixed(0));
      var r = Re + alt * 1000;
      mT.set((2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (G * Me)) / 60).toFixed(1));
      mKind.set(Math.abs(r0) < 0.01 ? api.t('ثابت', 'fixed') : r0 < 0 ? api.t('غربًا', 'westward') : api.t('شرقًا', 'eastward'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> شكل الأرض نفسه يتحكم في اتجاه المدار. هذا ليس اضطرابًا صغيرًا يُهمل بل أداة تصميم: به تُثبّت الشمس في زاوية واحدة.', '<b>Takeaway:</b> Earth own shape steers the orbital plane. This is not a small perturbation to ignore but a design tool: it pins the Sun at one angle.'));
  }
});
