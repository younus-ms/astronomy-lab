// المحطة ١٤ — الفصول وميل المحور: النقطة تحت الشمسية
LAB.define({
  id: 'seasons', num: 14, category: 'sky', icon: LAB.ICON.orbit,
  title: { ar: 'الفصول وميل المحور', en: 'Seasons and axial tilt' },
  subtitle: { ar: 'السماء من الأرض', en: 'The sky from Earth' },
  card: { ar: 'الفصول ليست بسبب البعد عن الشمس (الأرض أقرب في يناير) بل بسبب الميل: 23.44° تجعل زاوية سقوط الضوء تتغيّر.', en: 'Seasons are not about distance (Earth is closest in January) but about tilt: 23.44° changes the angle at which sunlight lands.' },
  fact: { ar: 'النقطة تحت الشمسية هي المكان الذي تكون الشمس فيه فوق السمت تمامًا؛ خط عرضها يساوي ميل الشمس. مع ميل المحور ε تتحرك هذه النقطة بين ±ε في السنة، فتصبح النهارات أطول في نصف الكرة المواجه للشمس وتقصر في المقابل. الطاقة الواصلة إلى سطح أفقي تتناسب مع sin(الارتفاع)، لذلك صيف القاهرة ليس فقط أطول بل أكثر كثافة ضوئية.', en: 'The subsolar point is where the Sun stands exactly overhead; its latitude equals the solar declination. With tilt ε that point migrates between ±ε over a year, so days lengthen in the hemisphere facing the Sun and shorten in the other. Energy on a horizontal surface scales with sin(altitude), so Cairo summer is not only longer but more intense.' },
  tryThis: { ar: '<b>جرّب:</b> اضبط الميل على صفر: لا فصول وكل يوم 12 ساعة. أرجعه 23.44 وشاهد الفرق بين يونيو وديسمبر.', en: '<b>Try this:</b> Set the tilt to zero: no seasons and every day is 12 hours. Restore 23.44 and compare June with December.' },
  source: { label: 'Season — axial tilt and the subsolar point', url: 'https://en.wikipedia.org/wiki/Season' },
  init: function (api) {
    var day = 172, tilt = 23.44, lat = 30;
    var mSub = api.metric({ label: { ar: 'خط عرض النقطة تحت الشمسية', en: 'Subsolar latitude' }, unit: '°' });
    var mDay = api.metric({ label: { ar: 'طول النهار عند خطك', en: 'Day length at your latitude' }, unit: 'h' });
    var mFlux = api.metric({ label: { ar: 'شدة الضوء', en: 'Insolation' }, unit: '%' });
    var mAlt = api.metric({ label: { ar: 'ارتفاع الشمس ظهرًا', en: 'Noon altitude' }, unit: '°' });
    api.ui.slider(api.panel, { label: { ar: 'يوم السنة', en: 'Day of year' }, min: 1, max: 365, step: 1, value: day,
      oninput: function (v) { day = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'ميل المحور', en: 'Axial tilt' }, min: 0, max: 45, step: 0.5, value: tilt,
      format: function (v) { return v.toFixed(1) + '°'; }, oninput: function (v) { tilt = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -70, max: 70, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function decOf(d, eps) { return eps * LAB.sind(360 * (d - 80) / 365.24); }   // ميل الشمس مع ميل محور قابل للتغيير
    function draw() {
      var dec = decOf(day, tilt);
      var P = api.plot({ xlo: 1, xhi: 365, ylo: -45, yhi: 45, pad: { l: 46, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('يوم السنة', 'day of year'), ylab: api.t('ميل الشمس (°)', 'solar declination (°)') });
      P.hline(0, { color: 'rgba(247,178,63,.45)', dash: [4, 4], width: 1.1 });
      P.hline(tilt, { color: 'rgba(55,214,194,.3)', dash: [3, 5], width: 1 });
      P.hline(-tilt, { color: 'rgba(55,214,194,.3)', dash: [3, 5], width: 1 });
      P.curve(function (d) { return decOf(d, tilt); }, { from: 1, to: 365, color: api.C.teal, width: 2.4 });
      P.dot(day, dec, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(day, { color: 'rgba(247,178,63,.25)', dash: [3, 3] });
      P.text(api.t('±' + tilt.toFixed(1) + '° = ميل المحور', '±' + tilt.toFixed(1) + '° = the tilt'), P.gx1 - 6, P.Y(tilt) - 5,
        { align: 'right', color: api.C.teal, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // طول النهار من زاوية الساعة عند الارتفاع صفر.
      var cosH = -Math.tan(lat * LAB.D2R) * Math.tan(dec * LAB.D2R);
      var hours = Math.abs(cosH) >= 1 ? (cosH < -1 ? 24 : 0) : 2 * Math.acos(cosH) * LAB.R2D / 15;
      var noon = 90 - Math.abs(lat - dec);
      mSub.set(dec.toFixed(2)); mDay.set(hours.toFixed(2));
      mFlux.set((Math.max(0, LAB.sind(noon)) * 100).toFixed(1));
      mAlt.set(Math.max(-90, noon).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الميل وحده يصنع الفصول: بدون ميل كل يوم 12 ساعة على كل الأرض، ومع الميل يتذبذب طول النهار وشدة الضوء.', '<b>Takeaway:</b> Tilt alone makes seasons: with no tilt every day is 12 hours everywhere; with tilt, day length and light intensity both swing.'));
  }
});
