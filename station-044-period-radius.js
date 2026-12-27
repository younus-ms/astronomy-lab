// المحطة ٤٤ — الدورة مقابل نصف القطر: من محطة الفضاء إلى القمر
LAB.define({
  id: 'period-radius', num: 44, category: 'gravity', icon: LAB.ICON.clock,
  title: { ar: 'الدورة مقابل نصف القطر', en: 'Period versus radius' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'من 400 كم (92 دقيقة) إلى القمر (27.3 يومًا): الدورة تزيد مع r^(3/2). كل مضاعفة للمسافة تعني 2.83 ضعفًا في الزمن.', en: 'From 400 km (92 minutes) to the Moon (27.3 days): period grows as r^(3/2). Each doubling of distance means 2.83 times the time.' },
  fact: { ar: 'T = 2π√(r³/GM) — نفس قانون كبلر الثالث بصيغته النيوتنية. على الرسم اللوغاريتمي يكون الخط مستقيمًا بميل 1.5. هذا الخط هو أداة التصميم الأساسية لأي مهمة: تعرف الدورة من الارتفاع أو العكس. المدار الجغرافي نقطة محددة على هذا الخط: 35,786 كم تعطي 23h56m.', en: 'T = 2π√(r³/GM), Kepler third law in Newton form. On a log-log plot it is a straight line of slope 1.5. That line is the basic design tool for any mission: get the period from the altitude or the reverse. Geostationary orbit is one specific point on it: 35,786 km gives 23h56m.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 384,400 كم: 27.3 يومًا. ضع 35,786: 23.9 ساعة. لاحظ الميل 1.5 على الرسم.', en: '<b>Try this:</b> Set 384,400 km: 27.3 days. Set 35,786: 23.9 hours. Note the slope of 1.5.' },
  source: { label: 'Orbital period — T = 2π√(r³/μ)', url: 'https://en.wikipedia.org/wiki/Orbital_period' },
  init: function (api) {
    var alt = 400;
    var mT = api.metric({ label: { ar: 'الدورة', en: 'Period' } });
    var mV = api.metric({ label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' });
    var mN = api.metric({ label: { ar: 'دورات في اليوم', en: 'Orbits per day' } });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'Radius' }, unit: 'ألف كم' });
    api.ui.slider(api.panel, { label: { ar: 'الارتفاع (كم)', en: 'Altitude (km)' }, min: 200, max: 400000, step: 200, value: alt,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { alt = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var G = 6.6743e-11, Me = 5.9722e24, Re = 6.371e6;
    function draw() {
      var P = api.plot({ xlo: 6.6e6, xhi: 4.1e8, ylo: 3e3, yhi: 3e6, xlog: true, ylog: true, pad: { l: 54, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('نصف القطر (كم)', 'radius (km)'), ylab: api.t('الدورة (ثانية)', 'period (s)') });
      P.curve(function (r) { return 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (G * Me)); }, { from: 6.6e6, to: 4.1e8, color: api.C.teal, width: 2.4 });
      var marks = [[6771e3, api.t('محطة الفضاء', 'ISS')], [42164e3, api.t('جغرافي', 'GEO')], [384400e3, api.t('القمر', 'Moon')]];
      for (var i = 0; i < marks.length; i++) {
        var T = 2 * Math.PI * Math.sqrt(Math.pow(marks[i][0], 3) / (G * Me));
        P.dot(marks[i][0], T, { color: 'rgba(247,178,63,.8)', r: 3.5 });
        P.text(marks[i][1], P.X(marks[i][0]), P.Y(T) - 8, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var r = Re + alt * 1000;
      var T2 = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (G * Me));
      P.dot(r, T2, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mT.set(T2 > 86400 ? (T2 / 86400).toFixed(2) + ' d' : T2 > 3600 ? (T2 / 3600).toFixed(2) + ' h' : (T2 / 60).toFixed(1) + ' min');
      mV.set((Math.sqrt(G * Me / r) / 1000).toFixed(3));
      mN.set((86400 / T2).toFixed(2));
      mR.set((r / 1000).toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> خط واحد بميل 1.5 يربط كل الأقمار الصناعية والقمر. تغيير الارتفاع يغيّر الزمن بقوة أسّية لا خطية.', '<b>Takeaway:</b> One line of slope 1.5 links every satellite and the Moon. Change the altitude and time changes by a power, not linearly.'));
  }
});
