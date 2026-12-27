// ==========================================================================
// المحطة ١٢ — المسافة الزاوية بين نجمين
// قانون جيب التمام الكروي (أو هافرساين) يعطي المسافة بين نجمين من مطالعيهما
// وميليهما. الرسم يظهر القوس الحقيقي بينهما على الكرة.
// ==========================================================================
LAB.define({
  id: 'separation', num: 12, category: 'sphere', icon: LAB.ICON.star,
  title: { ar: 'المسافة الزاوية بين نجمين', en: 'The angular distance between two stars' },
  subtitle: { ar: 'قياس السماء', en: 'Measuring the sky' },
  card: {
    ar: 'المسافة بين نجمين تُقاس بالدرجات لا بالسنين الضوئية: قانون جيب التمام الكروي يعطيها من المطلع والميل مباشرة.',
    en: 'The distance between two stars is measured in degrees, not light years: the spherical law of cosines gives it straight from RA and Dec.'
  },
  fact: {
    ar: 'إذا كانت إحداثيات النجمين (α₁, δ₁) و(α₂, δ₂) فالمسافة الزاوية θ تُحسب من cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos(α₁ − α₂). هذه هي المسافة على الكرة، وليست الفرق بين المطالع أو بين الميول (الفرق في المطلع يتقلّص قرب القطبين). للقياس العملي: عرض إصبعك الصغير على ذراع ممدودة نحو درجة واحدة، وقبضة يدك نحو 10 درجات، وشبر اليد الكامل نحو 20 درجة. الفرق بين الدبة والمراق في الدب الأكبر نحو 5.4°، وهو ما يُستخدم كمسطرة في السماء.',
    en: 'For two stars at (α₁, δ₁) and (α₂, δ₂) the angular distance θ follows from cos θ = sin δ₁ sin δ₂ + cos δ₁ cos δ₂ cos(α₁ − α₂). That is distance on the sphere, not the difference in RA or Dec (an RA difference shrinks near the poles). For practical work: your little finger at arm length spans about 1°, your fist about 10°, a full hand span about 20°. The gap between Dubhe and Merak in the Big Dipper is about 5.4°, which is why it is used as a ruler in the sky.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختر الشعرى اليمانية ورجل الجبار: المسافة نحو 25°. جرّب نجمين قريبين من القطب وشوف الفرق في المطلع كبير لكن المسافة صغيرة.',
    en: '<b>Try this:</b> Pick Sirius and Rigel: about 25° apart. Then pick two stars near the pole: the RA difference is large but the distance is small.'
  },
  source: { label: 'Angular distance — spherical law of cosines', url: 'https://en.wikipedia.org/wiki/Angular_distance' },

  init: function (api) {
    var ia = 0, ib = 5;      // فهرسا النجمين في الكتالوج
    var mSep = api.metric({ label: { ar: 'المسافة الزاوية', en: 'Angular distance' }, unit: '°' });
    var mPA = api.metric({ label: { ar: 'زاوية الوضع', en: 'Position angle' }, unit: '°' });
    var mFist = api.metric({ label: { ar: 'بالقبضة', en: 'In fists' } });
    var mFinger = api.metric({ label: { ar: 'بالإصبع الصغير', en: 'In little fingers' } });

    function starSlider(idx, label, onch) {
      return api.ui.slider(api.panel, {
        label: label, min: 0, max: LAB.STARS.length - 1, step: 1, value: idx,
        format: function (v) { var s = LAB.STARS[v]; return LAB.lang === 'ar' ? s.ar : s.n; },
        oninput: onch
      });
    }
    starSlider(ia, { ar: 'النجم الأول', en: 'First star' }, function (v) { ia = v; draw(); });
    starSlider(ib, { ar: 'النجم الثاني', en: 'Second star' }, function (v) { ib = v; draw(); });

    var st = api.stage({ ratio: 0.74, onDraw: function () { draw(); } });

    function draw() {
      var a = LAB.STARS[ia], b = LAB.STARS[ib];
      var sep = LAB.gcDist(a.ra, a.dec, b.ra, b.dec);
      var pa = LAB.posAngle(a.ra, a.dec, b.ra, b.dec);
      var midRA = (a.ra + b.ra) / 2, midDec = (a.dec + b.dec) / 2;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var S = api.sphere({ centerRA: midRA, centerDec: midDec, radius: Math.min(W, H) * 0.42 });
      S.stars({ limit: 2.2 });
      S.arc(a.ra, a.dec, b.ra, b.dec, { color: api.C.amber, width: 2.2 });
      S.dot(a.ra, a.dec, { color: api.C.teal, r: 5 });
      S.dot(b.ra, b.dec, { color: api.C.teal, r: 5 });
      S.label(LAB.lang === 'ar' ? a.ar : a.n, a.ra, a.dec, { align: 'center', dy: -11, color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.label(LAB.lang === 'ar' ? b.ar : b.n, b.ra, b.dec, { align: 'center', dy: -11, color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.label(LAB.n(sep.toFixed(1) + '°'), midRA, midDec, { align: 'center', dy: 16, color: api.C.amber, font: '700 12px system-ui,sans-serif' });
      S.text(api.t('القوس البرتقالي هو المسافة الحقيقية على الكرة', 'the orange arc is the true distance on the sphere'),
        10, H - 8, { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mSep.set(sep.toFixed(2));
      mPA.set(pa.toFixed(0));
      mFist.set((sep / 10).toFixed(1));
      mFinger.set((sep / 1).toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> على الكرة لا تُجمع المسافات خطيًا: الفرق في المطلع لا يعني شيئًا قرب القطب. المسافة الحقيقية من قانون جيب التمام الكروي، ويدك مسطرة جاهزة.',
      '<b>Takeaway:</b> On a sphere distances do not add linearly: an RA difference means little near the pole. The real distance comes from the spherical law of cosines, and your hand is a ready ruler.'));
  }
});
