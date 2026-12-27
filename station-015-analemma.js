// المحطة ١٥ — الأنالما: لماذا لا تشرق الشمس في نفس الثانية كل يوم
LAB.define({
  id: 'analemma', num: 15, category: 'sky', icon: LAB.ICON.clock,
  title: { ar: 'الأنالما: شكل ٨ في السماء', en: 'The analemma: a figure eight in the sky' },
  subtitle: { ar: 'معادلة الزمن', en: 'The equation of time' },
  card: { ar: 'لو صوّرت الشمس كل يوم في نفس الساعة من نفس المكان سنة كاملة تحصل على شكل ٨: بسبب ميل المحور واختلاف سرعة الأرض في مدارها.', en: 'Photograph the Sun at the same clock time from the same spot for a year and you get a figure eight: the tilt of the axis plus Earth varying orbital speed.' },
  fact: { ar: 'معادلة الزمن هي الفرق بين الزمن الشمسي الحقيقي والمتوسط: 4×(الطول المتوسط − المطلع المستقيم) بالدقائق. لها سببان: ميل المحور (يجعل المطلع لا يزيد بمعدل ثابت) واختلاف المسافة عن الشمس (قانون كبلر الثاني: الأرض أسرع في يناير). مجموعهما يتراوح بين −14 و+16 دقيقة، والشكل الناتج ٨ لأن المدى الرأسي (الميل ±23.44°) أكبر بكثير من الأفقي.', en: 'The equation of time is apparent minus mean solar time: 4 × (mean longitude − right ascension) in minutes. Two causes: the tilt of the axis, which makes RA advance unevenly, and Earth varying distance, which makes it faster in January by Kepler second law. Together they swing between −14 and +16 minutes, and the figure is an eight because the vertical range (±23.44° of declination) is far larger than the horizontal one.' },
  tryThis: { ar: '<b>جرّب:</b> في أوائل نوفمبر تكون الشمس أسرع بـ16 دقيقة (تشرق قبل موعدها). في فبراير متأخرة 14 دقيقة.', en: '<b>Try this:</b> In early November the Sun runs 16 minutes fast (it transits early). In February it runs 14 minutes late.' },
  source: { label: 'Equation of time — components and range', url: 'https://en.wikipedia.org/wiki/Equation_of_time' },
  init: function (api) {
    var day = 300;
    var mEoT = api.metric({ label: { ar: 'معادلة الزمن', en: 'Equation of time' }, unit: 'min' });
    var mDec = api.metric({ label: { ar: 'ميل الشمس', en: 'Declination' }, unit: '°' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    api.ui.slider(api.panel, { label: { ar: 'يوم السنة', en: 'Day of year' }, min: 1, max: 365, step: 1, value: day,
      oninput: function (v) { day = v; draw(); } });
    var st = api.stage({ ratio: 0.7, onDraw: function () { draw(); } });
    function jdOf(d) { return LAB.jd(2026, 1, 1) + (d - 1); }
    function eot(d) { var s = LAB.sun(jdOf(d)); return 4 * LAB.wrap180(s.L - s.ra); }
    function draw() {
      var P = api.plot({ xlo: -18, xhi: 18, ylo: -25, yhi: 25, pad: { l: 46, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('معادلة الزمن (دقيقة)', 'equation of time (minutes)'), ylab: api.t('الميل (°)', 'declination (°)') });
      P.vline(0, { color: 'rgba(120,160,200,.25)', width: 1 });
      P.hline(0, { color: 'rgba(120,160,200,.25)', width: 1 });
      // المسار السنوي: 365 نقطة محسوبة.
      var pts = [];
      for (var d = 1; d <= 365; d++) pts.push([eot(d), LAB.sun(jdOf(d)).dec]);
      P.pts(pts, { color: 'rgba(55,214,194,.75)', r: 1.6 });
      // علامات الأشهر في مواضعها الحقيقية.
      var months = [[15, 'يناير', 'Jan'], [46, 'فبراير', 'Feb'], [74, 'مارس', 'Mar'], [105, 'أبريل', 'Apr'], [135, 'مايو', 'May'], [166, 'يونيو', 'Jun'], [196, 'يوليو', 'Jul'], [227, 'أغسطس', 'Aug'], [258, 'سبتمبر', 'Sep'], [288, 'أكتوبر', 'Oct'], [319, 'نوفمبر', 'Nov'], [349, 'ديسمبر', 'Dec']];
      for (var i = 0; i < months.length; i++) {
        var s = LAB.sun(jdOf(months[i][0]));
        P.text(api.t(months[i][1], months[i][2]), eot(months[i][0]), s.dec, { align: 'center', dy: -6, color: 'rgba(200,220,240,.55)', font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var s2 = LAB.sun(jdOf(day));
      P.dot(eot(day), s2.dec, { color: api.C.amber, r: 5.5, halo: 'rgba(247,178,63,.2)' });
      var e = eot(day);
      mEoT.set(e.toFixed(1));
      mDec.set(s2.dec.toFixed(2));
      mState.set(e > 0.5 ? api.t('الشمس متقدمة', 'Sun runs fast') : e < -0.5 ? api.t('الشمس متأخرة', 'Sun runs slow') : api.t('مضبوطة', 'on time'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> «الظهر» ليس لحظة واحدة ثابتة: الشمس تسبق الساعة أو تتأخر عنها حتى 16 دقيقة، بسبب الميل واختلاف سرعة الأرض معًا.', '<b>Takeaway:</b> Noon is not a fixed instant: the Sun runs up to 16 minutes ahead of or behind the clock, from the tilt and Earth varying speed together.'));
  }
});
