// ==========================================================================
// المحطة ٨ — من الأفق إلى الكتالوج: تحويل عكسي
// تعطي ارتفاعًا وسمتًا (ما تقيسه بالعين) فيُحسب المطلع والميل (ما في الكتالوج).
// ==========================================================================
LAB.define({
  id: 'altaz-to-radec', num: 8, category: 'sphere', icon: LAB.ICON.grid,
  title: { ar: 'من الأفق إلى الكتالوج: التحويل العكسي', en: 'From the horizon to the catalogue: the inverse' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'تقيس بالعين ارتفاعًا وسمتًا، فتحصل على مطلع وميل يمكن البحث بهما في الكتالوج. هذا هو التحويل العكسي، وله معادلاته الخاصة.',
    en: 'You measure an altitude and azimuth by eye and get a right ascension and declination you can look up. That is the inverse transform, and it has its own equations.'
  },
  fact: {
    ar: 'من (الارتفاع h، السمت A) و(خط العرض φ، الزمن النجمي θ) نحصل على الميل δ والمطلع α: sin δ = sin φ sin h + cos φ cos h cos A، وزاوية الساعة H من tan H = −sin A cos h / (sin h cos φ − cos h sin φ cos A)، ثم α = θ − H. هذه هي المعادلات التي يستخدمها أي برنامج رصد: الراصد يحرّك التلسكوب بالأفق، والبرنامج يحوّل إلى إحداثيات الكتالوج ليعرف ماذا يرصد. الغموض الوحيد في الربع (أي 180°) يُحل بدالة atan2 التي تأخذ إشارة البسط والمقام معًا.',
    en: 'From altitude h, azimuth A, latitude φ and sidereal time θ you get declination δ and right ascension α: sin δ = sin φ sin h + cos φ cos h cos A, and the hour angle H from tan H = −sin A cos h / (sin h cos φ − cos h sin φ cos A), then α = θ − H. This is what every observing program does: the observer points in the horizon frame, the program converts to catalogue coordinates to know what is being looked at. The quadrant ambiguity is resolved by atan2, which uses the signs of numerator and denominator.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع السمت 180° والارتفاع 45° عند خط عرض 30°: النتيجة نجم جنوب خط الزوال. غيّر السمت إلى 90° (الشرق) وشوف المطلع يزيد.',
    en: '<b>Try this:</b> Set azimuth 180° and altitude 45° at latitude 30°: the answer is a star south of the meridian. Move the azimuth to 90° (east) and watch the right ascension increase.'
  },
  source: { label: 'Horizontal to equatorial conversion formulas', url: 'https://en.wikipedia.org/wiki/Astronomical_coordinate_systems' },

  init: function (api) {
    var alt = 45, az = 180, lat = 30, lst = 120;
    var mRA = api.metric({ label: { ar: 'المطلع α', en: 'Right ascension α' } });
    var mDec = api.metric({ label: { ar: 'الميل δ', en: 'Declination δ' }, unit: '°' });
    var mH = api.metric({ label: { ar: 'زاوية الساعة H', en: 'Hour angle H' } });
    var mAir = api.metric({ label: { ar: 'كتلة الهواء', en: 'Air mass' } });

    api.ui.slider(api.panel, { label: { ar: 'الارتفاع', en: 'Altitude' }, min: 2, max: 89, step: 1, value: alt,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { alt = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'السمت', en: 'Azimuth' }, min: 0, max: 359, step: 1, value: az,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { az = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -60, max: 65, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الزمن النجمي', en: 'Sidereal time' }, min: 0, max: 360, step: 1, value: lst,
      format: function (v) { return LAB.hms(v); }, oninput: function (v) { lst = v; draw(); } });

    var st = api.stage({ ratio: 0.78, onDraw: function () { draw(); } });

    function draw() {
      var q = LAB.altaz2eq(alt, az, lat, lst);
      var S = api.sky({ centerAlt: 90, centerAz: 0, fov: 180 });
      S.bg();
      S.grid({ step: 30 });
      S.horizon({ fillGround: true });
      S.stars(lat, lst, { limit: 2.2, minAlt: 0 });
      // خط الزوال.
      S.track(function (d) { return { alt: d, az: 180 }; }, { from: 0, to: 90, color: 'rgba(154,140,248,.55)', width: 1.3, dash: [5, 4] });
      // النقطة المقيسة، وخطوط المساعدة إلى الأفق.
      S.line(0, az, alt, az, { color: 'rgba(247,178,63,.5)', width: 1.2, dash: [3, 3] });
      S.dot(alt, az, { color: api.C.amber, r: 5.5, halo: 'rgba(247,178,63,.2)' });
      S.label(api.t('النقطة المقيسة', 'measured point'), alt, az, { align: 'center', dy: -13, color: api.C.amber, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.label(LAB.t('خط الزوال', 'meridian'), 82, 180, { align: 'center', color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.text(api.t('الحساب: α = θ − H · sin δ = sin φ sin h + cos φ cos h cos A',
        'the calculation: α = θ − H · sin δ = sin φ sin h + cos φ cos h cos A'), 10, api._st.h - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mRA.set(LAB.hms(q.ra));
      mDec.set(LAB.dms(q.dec));
      mH.set((q.H / 15).toFixed(2) + 'h');
      // كتلة الهواء: 1/sin(h) تقريبًا (نموذج مسطّح بسيط، مذكور في SOURCES).
      mAir.set((1 / LAB.sind(alt)).toFixed(2));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القياس بالأفق والكتالوج بالاستواء، والتحويل بينهما رياضي بحت: ما دمت تعرف خط عرضك وزمنك النجمي، تعرف ماذا تنظر إليه.',
      '<b>Takeaway:</b> You measure in the horizon frame and look things up in the equatorial one; the bridge is pure mathematics. Know your latitude and sidereal time and you know what you are looking at.'));
  }
});
