// ==========================================================================
// المحطة ١٠ — خط عرضك من ارتفاع القطب
// أقدم طريقة لقياس خط العرض: ارتفاع النجم القطبي فوق الأفق يساوي خط العرض.
// ==========================================================================
LAB.define({
  id: 'pole-latitude', num: 10, category: 'sphere', icon: LAB.ICON.sky,
  title: { ar: 'خط عرضك من ارتفاع القطب', en: 'Your latitude from the pole altitude' },
  subtitle: { ar: 'قياس الأرض من السماء', en: 'Measuring Earth from the sky' },
  card: {
    ar: 'ارتفاع القطب السماوي فوق أفقك يساوي خط عرضك بالضبط. قِس ارتفاع بولاريس فتعرف أين أنت على الأرض.',
    en: 'The altitude of the celestial pole above your horizon equals your latitude exactly. Measure Polaris and you know where you are on Earth.'
  },
  fact: {
    ar: 'المحور الذي تدور حوله السماء يوازي محور الأرض، والزاوية بين محور الأرض والأفق تساوي خط العرض. لذلك ارتفاع القطب = خط العرض، وارتفاع خط الاستواء السماوي عند الزوال = 90° − خط العرض. هذه هي الطريقة التي قاس بها الملاحون خط العرض قبل أن تُخترع الساعات الدقيقة، وبها عرفوا أن الأرض كروية: كل درجة شمالًا ترفع القطب درجة. الملاحظة الدقيقة تحتاج تصحيحًا لأن بولاريس ليس على القطب تمامًا (0.7° عنه في 2026).',
    en: 'The axis the sky turns about is parallel to Earth axis, and the angle between Earth axis and the horizon is the latitude. So the pole altitude equals the latitude, and the celestial equator crosses the meridian at 90° − latitude. This is how navigators measured latitude before accurate clocks, and how they knew Earth is round: each degree north raises the pole by a degree. A careful measurement needs a correction, because Polaris is not exactly on the pole (0.7° off in 2026).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع ارتفاع القطب 30°: خط العرض 30°، وهو خط عرض القاهرة. ضعه 51.5° فتصل إلى لندن.',
    en: '<b>Try this:</b> Set the pole altitude to 30°: the latitude is 30°, the latitude of Cairo. Set 51.5° and you are at London.'
  },
  source: { label: 'Latitude by meridian altitude of the pole', url: 'https://en.wikipedia.org/wiki/Celestial_pole' },

  init: function (api) {
    var poleAlt = 30;
    var mPhi = api.metric({ label: { ar: 'خط العرض φ', en: 'Latitude φ' }, unit: '°' });
    var mEq = api.metric({ label: { ar: 'ارتفاع خط الاستواء', en: 'Equator altitude' }, unit: '°' });
    var mZen = api.metric({ label: { ar: 'ميل السمت', en: 'Zenith declination' }, unit: '°' });
    var mPol = api.metric({ label: { ar: 'بعد بولاريس عن القطب', en: 'Polaris offset' }, unit: '°' });

    api.ui.slider(api.panel, { label: { ar: 'ارتفاع القطب المقيس', en: 'Measured pole altitude' }, min: 1, max: 89, step: 0.5, value: poleAlt,
      format: function (v) { return v.toFixed(1) + '°'; }, oninput: function (v) { poleAlt = v; draw(); } });

    var st = api.stage({ ratio: 0.76, onDraw: function () { draw(); } });

    function draw() {
      var lat = poleAlt;
      // رسم جانبي (مقطع رأسي) من الشمال إلى الجنوب: الأفق خط أفقي، القبة
      // نصف دائرة، والقطب عند زاوية تساوي خط العرض فوق الشمال. كل النقاط
      // محسوبة من خط العرض، لا مرسومة يدويًا.
      // نضبط المدى الأفقي من نسبة أبعاد اللوحة حتى تبقى الدائرة دائرة.
      var uw = api._st.w - 52, uh = api._st.h - 44, yr = 1.40;
      var xr = yr * uw / uh;
      var P = api.plot({ xlo: -xr / 2, xhi: xr / 2, ylo: -0.16, yhi: 1.24, pad: { l: 34, r: 18, t: 16, b: 26 } });
      P.frame({ xlab: api.t('شمال ← → جنوب', 'north ← → south'),
        xfmt: function () { return ''; }, yfmt: function () { return ''; } });
      // القبة: نصف دائرة نصف قطرها 1 حول مركز الراصد.
      P.ctx.save();
      P.ctx.beginPath();
      P.ctx.arc(P.X(0), P.Y(0), P.X(1) - P.X(0), Math.PI, 0);
      P.ctx.strokeStyle = 'rgba(120,160,200,.25)'; P.ctx.lineWidth = 1; P.ctx.stroke();
      P.ctx.restore();
      P.hline(0, { color: 'rgba(90,190,170,.8)', width: 1.6 });
      P.text(api.t('الأفق', 'horizon'), P.X(0.12), P.Y(0) - 6, { color: 'rgba(120,215,195,.8)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // اتجاه القطب: زاوية lat فوق الشمال.
      var px = -Math.cos(lat * LAB.D2R), py = Math.sin(lat * LAB.D2R);
      // اتجاه خط الاستواء عند الزوال: 90 − lat فوق الجنوب.
      var ex = Math.cos((90 - lat) * LAB.D2R), ey = Math.sin((90 - lat) * LAB.D2R);
      P.arrow(0, 0, px, py, { color: api.C.teal, width: 2 });
      P.arrow(0, 0, ex, ey, { color: api.C.amber, width: 2 });
      P.line(0, 0, 0, 1, { color: 'rgba(154,140,248,.55)', width: 1.4, dash: [4, 4] });
      P.dot(px, py, { color: api.C.teal, r: 4.5 });
      P.dot(ex, ey, { color: api.C.amber, r: 4.5 });
      P.label(api.t('القطب', 'pole'), px, py, { align: 'center', dy: -10, color: api.C.teal, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.label(api.t('خط الاستواء', 'equator'), ex, ey, { align: 'center', dy: -10, color: api.C.amber, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.label(api.t('السمت', 'zenith'), 0, 1, { align: 'center', dy: -6, color: api.C.violet, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.label(api.t('شمال', 'north'), -1, 0, { align: 'center', dy: 14, color: 'rgba(120,215,195,.9)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.label(api.t('جنوب', 'south'), 1, 0, { align: 'center', dy: 14, color: 'rgba(120,215,195,.9)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // قوس الزاوية بين الأفق والقطب مع رقمها.
      P.ctx.save();
      P.ctx.beginPath();
      P.ctx.arc(P.X(0), P.Y(0), (P.X(1) - P.X(0)) * 0.34, Math.PI, Math.PI + lat * LAB.D2R);
      P.ctx.strokeStyle = api.C.teal; P.ctx.lineWidth = 1.4; P.ctx.stroke();
      P.ctx.restore();
      P.text(LAB.n(lat.toFixed(1) + '°'), P.X(-0.42), P.Y(Math.sin(lat * LAB.D2R) * 0.30) + 4,
        { align: 'center', dir: 'ltr', color: api.C.teal, font: '700 11px system-ui,sans-serif' });
      mPhi.set(lat.toFixed(1));
      mEq.set((90 - lat).toFixed(1));
      mZen.set(lat.toFixed(1));
      var polaris = LAB.STARS.filter(function (s) { return s.n === 'Polaris'; })[0];
      // بعد بولاريس عن القطب الحقيقي (نقطة الميل +90) — قيمة ثابتة تقريبًا.
      mPol.set(LAB.gcDist(0, 90, polaris.ra, polaris.dec).toFixed(2));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> قياس واحد لارتفاع القطب يعطيك خط العرض بلا خرائط ولا ساعات. هذه هي الهندسة التي جعلت الملاحة ممكنة قبل الكرونومتر.',
      '<b>Takeaway:</b> One measurement of the pole altitude gives your latitude with no map and no clock. That geometry made navigation possible before the chronometer.'));
  }
});
