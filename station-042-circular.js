// المحطة ٤٢ — المدار الدائري: السرعة والدورة من الارتفاع
LAB.define({
  id: 'circular-orbit', num: 42, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'المدار الدائري: السرعة والدورة', en: 'A circular orbit: speed and period' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'كل ارتفاع له سرعة واحدة فقط: v = √(GM/r). محطة الفضاء على 400 كم تحتاج 7.67 كم/ث، والمدار الجغرافي على 35,786 كم يحتاج 3.07 كم/ث و24 ساعة.', en: 'Each altitude has exactly one speed: v = √(GM/r). The ISS at 400 km needs 7.67 km/s; geostationary orbit at 35,786 km needs 3.07 km/s and 24 hours.' },
  fact: { ar: 'في المدار الدائري تتساوى الجاذبية مع العجلة المركزية: GM/r² = v²/r، ومنها v = √(GM/r) وT = 2π√(r³/GM). السرعة تقل مع الارتفاع لكن المسافة تزيد أسرع، فالدورة تزيد. عند 35,786 كم تصبح الدورة 23h56m فتظل الأقمار فوق نفس النقطة: هذا هو المدار الجغرافي.', en: 'In a circular orbit gravity equals the centripetal need: GM/r² = v²/r, so v = √(GM/r) and T = 2π√(r³/GM). Speed falls with altitude but the path grows faster, so the period rises. At 35,786 km the period is 23h56m and satellites stay over one point: the geostationary orbit.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 400 كم: 7.67 كم/ث و92 دقيقة. ضع 35,786: 3.07 كم/ث و23.93 ساعة.', en: '<b>Try this:</b> Set 400 km: 7.67 km/s and 92 minutes. Set 35,786: 3.07 km/s and 23.93 hours.' },
  source: { label: 'Circular orbit — v = √(GM/r), T = 2π√(r³/GM)', url: 'https://en.wikipedia.org/wiki/Circular_orbit' },
  init: function (api) {
    var h = 400;
    var mV = api.metric({ label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' });
    var mT = api.metric({ label: { ar: 'الدورة', en: 'Period' }, unit: 'min' });
    var mG = api.metric({ label: { ar: 'الجاذبية هناك', en: 'Gravity there' }, unit: 'm/s²' });
    var mN = api.metric({ label: { ar: 'دورات في اليوم', en: 'Orbits per day' } });
    api.ui.slider(api.panel, { label: { ar: 'الارتفاع (كم)', en: 'Altitude (km)' }, min: 200, max: 50000, step: 100, value: h,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { h = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    var G = 6.6743e-11, Me = 5.9722e24, Re = 6.371e6;
    function draw() {
      var P = api.plot({ xlo: 200, xhi: 50000, ylo: 0.5, yhi: 9, pad: { l: 48, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('الارتفاع (كم)', 'altitude (km)'), ylab: api.t('السرعة (كم/ث)', 'speed (km/s)') });
      P.curve(function (x) { return Math.sqrt(G * Me / (Re + x * 1000)) / 1000; }, { from: 200, to: 50000, color: api.C.teal, width: 2.4 });
      // علامات مرجعية حقيقية.
      var marks = [[400, api.t('محطة الفضاء', 'ISS')], [20200, api.t('GPS', 'GPS')], [35786, api.t('جغرافي', 'geostationary')]];
      for (var i = 0; i < marks.length; i++) {
        var v = Math.sqrt(G * Me / (Re + marks[i][0] * 1000)) / 1000;
        P.dot(marks[i][0], v, { color: 'rgba(247,178,63,.75)', r: 3.5 });
        P.text(marks[i][1], P.X(marks[i][0]), P.Y(v) - 8, { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      P.vline(h, { color: 'rgba(55,214,194,.3)', dash: [3, 3] });
      var r = Re + h * 1000;
      var v2 = Math.sqrt(G * Me / r);
      var T = 2 * Math.PI * r / v2;
      P.dot(h, v2 / 1000, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mV.set((v2 / 1000).toFixed(3));
      mT.set((T / 60).toFixed(1));
      mG.set((G * Me / (r * r)).toFixed(3));
      mN.set((86400 / T).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المدار ليس ارتفاعًا تختاره بل زوج (ارتفاع، سرعة) متوافق. لو أبطأت تهبط، ولو أسرعت تبتعد.', '<b>Takeaway:</b> An orbit is not an altitude you pick but a matched pair of altitude and speed. Slow down and you fall; speed up and you climb.'));
  }
});
