// المحطة ٢٣ — طول النهار من زاوية ساعة الشروق
LAB.define({
  id: 'day-length', num: 23, category: 'sky', icon: LAB.ICON.clock,
  title: { ar: 'طول النهار: زاوية ساعة الشروق', en: 'Day length: the sunrise hour angle' },
  subtitle: { ar: 'الشمس والأرض', en: 'Sun and Earth' },
  card: { ar: 'طول النهار = 2 × زاوية ساعة الشروق / 15، وزاوية الساعة تُحسب من cos H = −tan φ tan δ. لذلك يعتمد على خط العرض وميل الشمس معًا.', en: 'Day length = 2 × sunrise hour angle / 15, and the hour angle follows from cos H = −tan φ tan δ. So it depends on latitude and solar declination together.' },
  fact: { ar: 'الشروق يحدث عندما يكون ارتفاع مركز الشمس صفرًا (هندسيًا، بدون انكسار الغلاف الجوي). من معادلة الارتفاع: 0 = sin φ sin δ + cos φ cos δ cos H، إذن cos H = −tan φ tan δ. النهار = 2H/15 ساعة. عند خط الاستواء النهار 12 ساعة دائمًا؛ وعند الدائرة القطبية قد يكون 24 ساعة (شمس منتصف الليل) أو صفرًا. عند القطب تمامًا يكون النهار 6 أشهر.', en: 'Sunrise is when the Sun centre reaches zero altitude (geometrically, ignoring refraction). From the altitude equation: 0 = sin φ sin δ + cos φ cos δ cos H, so cos H = −tan φ tan δ and day length = 2H/15 hours. At the equator the day is always 12 hours; inside the polar circle it can be 24 hours (midnight sun) or zero. At the pole itself the day lasts six months.' },
  tryThis: { ar: '<b>جرّب:</b> عند خط عرض 60° ويونيو: النهار 18.5 ساعة. انزل إلى 30°: 14 ساعة. عند خط الاستواء: 12 دائمًا.', en: '<b>Try this:</b> At latitude 60° in June the day is 18.5 hours; at 30° it is 14; at the equator always 12.' },
  source: { label: 'Sunrise equation — cos H₀ = −tan φ tan δ', url: 'https://en.wikipedia.org/wiki/Sunrise_equation' },
  init: function (api) {
    var day = 172, lat = 30;
    var mHours = api.metric({ label: { ar: 'طول النهار', en: 'Day length' }, unit: 'h' });
    var mRise = api.metric({ label: { ar: 'زاوية ساعة الشروق', en: 'Sunrise hour angle' }, unit: '°' });
    var mAz = api.metric({ label: { ar: 'سمت الشروق', en: 'Sunrise azimuth' }, unit: '°' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    api.ui.slider(api.panel, { label: { ar: 'يوم السنة', en: 'Day of year' }, min: 1, max: 365, step: 1, value: day, oninput: function (v) { day = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -75, max: 78, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function jdOf(d) { return LAB.jd(2026, 1, 1) + (d - 1); }
    function draw() {
      var P = api.plot({ xlo: 1, xhi: 365, ylo: 0, yhi: 24, pad: { l: 44, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('يوم السنة', 'day of year'), ylab: api.t('طول النهار (ساعة)', 'day length (hours)') });
      P.hline(12, { color: 'rgba(247,178,63,.45)', dash: [4, 4], width: 1.1 });
      P.curve(function (d) {
        var dec = LAB.sun(jdOf(d)).dec;
        var cosH = -Math.tan(lat * LAB.D2R) * Math.tan(dec * LAB.D2R);
        if (cosH <= -1) return 24; if (cosH >= 1) return 0;
        return 2 * Math.acos(cosH) * LAB.R2D / 15;
      }, { from: 1, to: 365, color: api.C.teal, width: 2.4 });
      var dec = LAB.sun(jdOf(day)).dec;
      var cosH = -Math.tan(lat * LAB.D2R) * Math.tan(dec * LAB.D2R);
      var hours = cosH <= -1 ? 24 : cosH >= 1 ? 0 : 2 * Math.acos(cosH) * LAB.R2D / 15;
      P.dot(day, hours, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(day, { color: 'rgba(247,178,63,.22)', dash: [3, 3] });
      mHours.set(hours.toFixed(2));
      mRise.set(cosH <= -1 || cosH >= 1 ? '—' : (Math.acos(cosH) * LAB.R2D).toFixed(1));
      var az = cosH <= -1 || cosH >= 1 ? NaN : LAB.wrap360(LAB.atan2d(-LAB.cosd(dec) * Math.sin(Math.acos(cosH)), LAB.sind(dec) * LAB.cosd(lat) - LAB.cosd(dec) * LAB.sind(lat) * cosH));
      mAz.set(isFinite(az) ? az.toFixed(0) : '—');
      mState.set(cosH <= -1 ? api.t('شمس منتصف الليل', 'midnight sun') : cosH >= 1 ? api.t('ليل قطبي', 'polar night') : api.t('شروق وغروب', 'normal rise and set'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> طول النهار نتيجة هندسية بحتة لخط العرض وميل الشمس. عند الاعتدال يكون 12 ساعة في كل الأرض.', '<b>Takeaway:</b> Day length is pure geometry of latitude and solar declination. At an equinox it is 12 hours everywhere on Earth.'));
  }
});
