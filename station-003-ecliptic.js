// ==========================================================================
// المحطة ٣ — دائرة البروج: مسار الشمس السنوي بين النجوم
// ميل الشمس محسوب من نموذج فلكي بسيط (طول متوسط + شذوذ + ميل المحور)،
// والدائرة نفسها هي دائرة عظمى مائلة 23.44° عن خط الاستواء السماوي.
// ==========================================================================
LAB.define({
  id: 'ecliptic', num: 3, category: 'sphere', icon: LAB.ICON.sky,
  title: { ar: 'دائرة البروج: مسار الشمس في سنة', en: 'The ecliptic: the Sun path over a year' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'الشمس تتحرك بين النجوم درجة واحدة تقريبًا كل يوم على دائرة عظمى مائلة 23.44°: دائرة البروج. هذه هي التي تصنع الفصول.',
    en: 'The Sun drifts about one degree a day against the stars along a great circle tilted 23.44° to the equator: the ecliptic. That tilt is what makes seasons.'
  },
  fact: {
    ar: 'دائرة البروج هي تقاطع مستوى مدار الأرض مع الكرة السماوية، وتصنع مع خط الاستواء السماوي زاوية 23.44° (ميل محور الأرض). الشمس تعبر الاعتدال الربيعي في مارس عند مطلع 0h وميل 0، ثم تصل أقصى ميل شمالي +23.44° عند الانقلاب الصيفي في يونيو، ثم تعود فتقطع الاعتدال الخريفي في سبتمبر عند 12h، وتصل −23.44° في ديسمبر. ميل الشمس هو أيضًا خط عرض النقطة التي تكون الشمس فوق سمت رأسها تمامًا (النقطة تحت الشمسية)، ولهذا تتحرك هذه النقطة بين مدارَي السرطان والجدي.',
    en: 'The ecliptic is where Earth orbital plane cuts the celestial sphere; it makes 23.44° with the celestial equator (Earth axial tilt). The Sun crosses the vernal equinox in March at RA 0h, Dec 0, reaches +23.44° at the June solstice, crosses the autumn equinox in September at 12h, and reaches −23.44° in December. The solar declination is also the latitude where the Sun stands exactly overhead (the subsolar point), which is why that point migrates between the tropics of Cancer and Capricorn.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اذهب إلى يوم 172 (الانقلاب الصيفي) وشوف الميل +23.44°. عند الاعتدال يكون الميل صفرًا والنهار 12 ساعة في كل مكان على الأرض.',
    en: '<b>Try this:</b> go to day 172 (June solstice) and read +23.44°. At an equinox the declination is zero and day length is 12 hours everywhere on Earth.'
  },
  source: { label: 'Ecliptic — obliquity and the solar declination', url: 'https://en.wikipedia.org/wiki/Ecliptic' },

  init: function (api) {
    var day = 80, lat = 30;          // يوم في السنة، خط العرض
    var mDec = api.metric({ label: { ar: 'ميل الشمس δ', en: 'Solar declination δ' }, unit: '°' });
    var mRA = api.metric({ label: { ar: 'المطلع α', en: 'Right ascension α' } });
    var mLam = api.metric({ label: { ar: 'الطول البروجي', en: 'Ecliptic longitude' }, unit: '°' });
    var mNoon = api.metric({ label: { ar: 'ارتفاع الشمس ظهرًا', en: 'Noon altitude' }, unit: '°' });

    api.ui.slider(api.panel, {
      label: { ar: 'يوم في السنة', en: 'Day of the year' },
      min: 1, max: 365, step: 1, value: day,
      oninput: function (v) { day = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'خط العرض', en: 'Latitude' },
      min: -60, max: 60, step: 1, value: lat,
      oninput: function (v) { lat = v; draw(); }
    });

    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    // تاريخ جوليان لليوم المعطى في سنة 2026 (سنة مرجعية ثابتة).
    function jdOf(d) { return LAB.jd(2026, 1, 1) + (d - 1); }

    function draw() {
      var jd = jdOf(day);
      var sun = LAB.sun(jd);
      // منحنى الميل على مدار السنة: محسوب لكل يوم، لا مرسوم يدويًا.
      var P = api.plot({ xlo: 1, xhi: 365, ylo: -26, yhi: 26, pad: { l: 44, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('يوم السنة', 'day of year'), ylab: api.t('ميل الشمس (°)', 'solar declination (°)') });
      P.hline(0, { color: 'rgba(247,178,63,.5)', dash: [4, 4], width: 1.2 });
      P.hline(23.44, { color: 'rgba(55,214,194,.35)', dash: [3, 5], width: 1 });
      P.hline(-23.44, { color: 'rgba(55,214,194,.35)', dash: [3, 5], width: 1 });
      P.curve(function (d) { return LAB.sun(jdOf(d)).dec; }, { from: 1, to: 365, color: api.C.teal, width: 2.4 });
      P.dot(day, sun.dec, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(day, { color: 'rgba(247,178,63,.25)', dash: [3, 3] });
      P.text(api.t('+23.44° انقلاب يونيو', '+23.44° June solstice'), P.gx1 - 6, P.Y(23.44) - 5,
        { align: 'right', color: api.C.teal, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.text(api.t('الاعتدالان: الميل صفر', 'equinoxes: declination zero'), P.gx0 + 8, P.Y(0) - 5,
        { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // أسماء الفصول عند مواضعها الحقيقية على المحور.
      var marks = [[80, api.t('مارس', 'Mar')], [172, api.t('يونيو', 'Jun')], [266, api.t('سبتمبر', 'Sep')], [355, api.t('ديسمبر', 'Dec')]];
      for (var i = 0; i < marks.length; i++) {
        P.vline(marks[i][0], { color: 'rgba(120,160,200,.16)', width: 1 });
        P.text(marks[i][1], P.X(marks[i][0]), P.gy1 + 12, { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      mDec.set(sun.dec.toFixed(2));
      mRA.set(LAB.hms(sun.ra));
      mLam.set(sun.lambda.toFixed(1));
      var noon = 90 - Math.abs(lat - sun.dec);
      mNoon.set(noon.toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الميل يتذبذب بين ±23.44° في سنة كاملة، والاعتدالان هما اللحظتان اللتان يقطع فيهما صفرًا. الفصول ليست تقويمًا موضوعًا، بل نتيجة هندسية لميل المحور.',
      '<b>Takeaway:</b> The declination swings between ±23.44° over one year, and the equinoxes are the two moments it crosses zero. Seasons are not a calendar convention; they are the geometry of a tilted axis.'));
  }
});
