// ==========================================================================
// المحطة ١١ — إحداثيات المجرة: نظام ثالث
// مستوى مجرة درب التبانة مائل 62.87° عن خط الاستواء السماوي، ومركزها في
// كوكبة القوس (RA 17h45m، Dec −28.94°). الإحداثيان l و b يقيسان الموقع
// بالنسبة لمستوى المجرة نفسه.
// ==========================================================================
LAB.define({
  id: 'galactic', num: 11, category: 'sphere', icon: LAB.ICON.galaxy,
  title: { ar: 'إحداثيات المجرة: نظام ثالث للسماء', en: 'Galactic coordinates: a third frame' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'للمجرة نظامها الخاص: خط عرض مجري b من مستوى درب التبانة، وخط طول مجري l من اتجاه مركز المجرة. مستوى المجرة مائل 62.87° عن الاستواء السماوي.',
    en: 'The Galaxy has its own frame: galactic latitude b from the Milky Way plane, and galactic longitude l from the direction of the galactic centre. The plane is tilted 62.87° to the celestial equator.'
  },
  fact: {
    ar: 'إذا أردت دراسة مجرتنا فلا معنى للإحداثيات المرتبطة بمحور الأرض: نستخدم مستوى المجرة نفسه. خط العرض المجري b = 0 هو مستوى القرص، وخط الطول المجري l = 0 يشير إلى مركز المجرة في كوكبة القوس، ويزيد في اتجاه دوران المجرة. قطب المجرة الشمالي عند المطلع 192.86° والميل +27.13°. أهم نتيجة عملية: كل المادة في القرص (الغاز والغبار والنجوم الفتية) تتركز عند b قريب من الصفر، لذلك نرى شريط درب التبانة على طول b = 0، وأي رصد للمجرة بعيدًا عن هذا الشريط يرى شيئًا آخر.',
    en: 'To study our own Galaxy, a frame tied to Earth axis is a nuisance: we use the Milky Way plane itself. Galactic latitude b = 0 is the disk, galactic longitude l = 0 points at the galactic centre in Sagittarius and increases with the direction of galactic rotation. The north galactic pole sits at RA 192.86°, Dec +27.13°. The practical consequence: the disk material, gas, dust and young stars, concentrates near b = 0, which is why the Milky Way band runs along b = 0 and any survey away from that band is looking at something else.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع l = 0 و b = 0: مركز المجرة في القوس. ضع b = 90: قطب المجرة في كوكبة الهلبة. غيّر l وشوف المسار يمر على طول شريط المجرة.',
    en: '<b>Try this:</b> Set l = 0, b = 0: the galactic centre in Sagittarius. Set b = 90: the north galactic pole in Coma Berenices. Sweep l and watch the path run along the Milky Way band.'
  },
  source: { label: 'Galactic coordinate system — pole at RA 192.86°, Dec +27.13°', url: 'https://en.wikipedia.org/wiki/Galactic_coordinate_system' },

  init: function (api) {
    var l = 0, b = 0;
    var NGPs = { ra: 192.86, dec: 27.13 };   // قطب المجرة الشمالي
    // تحويل (l، b) إلى (RA، Dec): نجعل القطب المجري قطبًا لدائرة عظمى.
    function gal2eq(l, b) {
      // إطار المجرة: المحور z نحو NGP، والمحور x نحو مركز المجرة.
      var lr = l * LAB.D2R, br = b * LAB.D2R;
      var vg = [Math.cos(br) * Math.cos(lr), Math.cos(br) * Math.sin(lr), Math.sin(br)];
      // متجهات إطار المجرة في الإحداثيات الاستوائية.
      var gc = { ra: 266.405, dec: -28.936 };  // مركز المجرة (Sgr A*)
      var ez = [Math.cos(NGPs.dec * LAB.D2R) * Math.cos(NGPs.ra * LAB.D2R),
                Math.cos(NGPs.dec * LAB.D2R) * Math.sin(NGPs.ra * LAB.D2R), Math.sin(NGPs.dec * LAB.D2R)];
      var ex = [Math.cos(gc.dec * LAB.D2R) * Math.cos(gc.ra * LAB.D2R),
                Math.cos(gc.dec * LAB.D2R) * Math.sin(gc.ra * LAB.D2R), Math.sin(gc.dec * LAB.D2R)];
      // نطرح مركبة ex على ez حتى يكون متعامدًا.
      var d = ex[0] * ez[0] + ex[1] * ez[1] + ex[2] * ez[2];
      ex = [ex[0] - d * ez[0], ex[1] - d * ez[1], ex[2] - d * ez[2]];
      var n = Math.hypot(ex[0], ex[1], ex[2]); ex = [ex[0] / n, ex[1] / n, ex[2] / n];
      var ey = [ez[1] * ex[2] - ez[2] * ex[1], ez[2] * ex[0] - ez[0] * ex[2], ez[0] * ex[1] - ez[1] * ex[0]];
      var v = [0, 0, 0];
      for (var i = 0; i < 3; i++) v[i] = vg[0] * ex[i] + vg[1] * ey[i] + vg[2] * ez[i];
      var dec = Math.asin(v[2]) * LAB.R2D;
      var ra = LAB.wrap360(Math.atan2(v[1], v[0]) * LAB.R2D);
      return { ra: ra, dec: dec };
    }
    var mRA = api.metric({ label: { ar: 'المطلع', en: 'RA' } });
    var mDec = api.metric({ label: { ar: 'الميل', en: 'Dec' }, unit: '°' });
    var mBand = api.metric({ label: { ar: 'عند شريط المجرة؟', en: 'On the band?' } });
    var mSun = api.metric({ label: { ar: 'بعد الاتجاه عن الشمس', en: 'Angle from the Sun' }, unit: '°' });

    api.ui.slider(api.panel, { label: { ar: 'الطول المجري l', en: 'Galactic longitude l' }, min: 0, max: 359, step: 1, value: l,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { l = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'العرض المجري b', en: 'Galactic latitude b' }, min: -90, max: 90, step: 1, value: b,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { b = v; draw(); } });

    var st = api.stage({ ratio: 0.74, onDraw: function () { draw(); } });

    function draw() {
      var p = gal2eq(l, b);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var S = api.sphere({ centerRA: NGPs.ra, centerDec: NGPs.dec, radius: Math.min(W, H) * 0.4 });
      // شريط المجرة: دائرة b = 0.
      S.greatCircle(NGPs.ra, NGPs.dec, { color: 'rgba(197,140,248,.75)', width: 2.4 });
      S.greatCircle(NGPs.ra, NGPs.dec - 10, { color: 'rgba(197,140,248,.2)', width: 1 });
      S.greatCircle(NGPs.ra, NGPs.dec + 10, { color: 'rgba(197,140,248,.2)', width: 1 });
      S.decCircle(0, { color: 'rgba(247,178,63,.3)', width: 1, dash: [3, 5] });
      S.stars({ limit: 1.7 });
      S.dot(p.ra, p.dec, { color: api.C.teal, r: 5 });
      S.label(api.t('النقطة', 'the point'), p.ra, p.dec, { align: 'center', dy: -12, color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مركز المجرة.
      var gc = gal2eq(0, 0);
      S.dot(gc.ra, gc.dec, { color: api.C.amber, r: 5 });
      S.label(api.t('مركز المجرة', 'galactic centre'), gc.ra, gc.dec, { align: 'center', dy: 16, color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.text(api.t('البنفسجي: مستوى المجرة · الأصفر المتقطع: خط الاستواء السماوي',
        'Violet: the galactic plane · gold dashed: the celestial equator'), 10, H - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mRA.set(LAB.hms(p.ra));
      mDec.set(LAB.dms(p.dec));
      mBand.set(Math.abs(b) < 10 ? api.t('نعم، داخل الشريط', 'yes, inside the band') : api.t('لا، بعيد', 'no, far off'));
      mSun.set(LAB.gcDist(p.ra, p.dec, 266.4, -28.94).toFixed(0));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> لكل سؤال إطاره: خط الاستواء للأرض، والبروج للشمس، والمجرة لدرب التبانة. تغيير الإطار يغيّر ما تراه بوضوح.',
      '<b>Takeaway:</b> Every question has its frame: the equator for Earth, the ecliptic for the Sun, the galactic plane for the Milky Way. Changing the frame changes what stands out.'));
  }
});
