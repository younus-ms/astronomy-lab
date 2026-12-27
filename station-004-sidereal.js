// ==========================================================================
// المحطة ٤ — اليوم النجمي مقابل اليوم الشمسي
// الأرض تدور 360° في 23h 56m 04s بالنسبة للنجوم، وتحتاج 3m 56s إضافية
// لتلحق بالشمس. النتيجة: كل نجم يشرق أبعد 3m56s كل يوم.
// ==========================================================================
LAB.define({
  id: 'sidereal-day', num: 4, category: 'sphere', icon: LAB.ICON.clock,
  title: { ar: 'اليوم النجمي واليوم الشمسي', en: 'The sidereal day and the solar day' },
  subtitle: { ar: 'الزمن والسماء', en: 'Time and the sky' },
  card: {
    ar: 'اليوم النجمي 23 ساعة و56 دقيقة و4 ثوانٍ، واليوم الشمسي 24 ساعة. الفرق 3 دقائق و56 ثانية يتجمّع فيصل إلى ساعتين في شهر.',
    en: 'A sidereal day is 23 h 56 m 4 s; a solar day is 24 h. The 3 m 56 s difference adds up to two hours in a month.'
  },
  fact: {
    ar: 'الأرض تدور حول نفسها 366.24 دورة في السنة الشمسية الواحدة، لأنها في الوقت نفسه تدور حول الشمس دورة واحدة. لذلك عدد الدورات بالنسبة للنجوم يزيد واحدة على عدد الأيام الشمسية. من هذا: اليوم النجمي = 23h 56m 04.09s، والفرق عن 24 ساعة هو 3m 55.9s، وهو ما يعادل 0.9856° من دوران الأرض (360°/365.24). النتيجة العملية: أي نجم (والشمس أيضًا في نظام النجوم) يشرق أبعد 3m56s كل يوم، وبعد شهر يسبق النجم الشمس بساعتين تقريبًا — وهذا سبب تحرّك السماء خلال الفصول.',
    en: 'Earth turns 366.24 times per solar year, because it also goes once around the Sun. So the number of turns relative to the stars is one more than the number of solar days. Hence the sidereal day is 23 h 56 m 04.09 s, and the shortfall from 24 h is 3 m 55.9 s, equal to 0.9856° of rotation (360°/365.24). Practically: any star rises 3 m 56 s earlier each day, and after a month a star leads the Sun by about two hours — which is why the sky shifts through the seasons.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك عدد الأيام إلى 30: النجم يشرق قبل الشمس بنحو ساعتين. إلى 365: يعود إلى نفس اللحظة.',
    en: '<b>Try this:</b> set 30 days: the star rises about two hours before the Sun. Set 365: it is back to the same clock time.'
  },
  source: { label: 'Sidereal time — the sidereal day is 23h 56m 04s', url: 'https://en.wikipedia.org/wiki/Sidereal_time' },

  init: function (api) {
    var days = 10;
    var sidereal = 23 * 3600 + 56 * 60 + 4.0905;
    var solar = 86400;
    var mDiff = api.metric({ label: { ar: 'الفرق في اليوم', en: 'Shortfall per day' }, unit: 's' });
    var mTotal = api.metric({ label: { ar: 'التراكم', en: 'Accumulated' } });
    var mDay = api.metric({ label: { ar: 'اليوم النجمي', en: 'Sidereal day' } });

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الأيام', en: 'Days' },
      min: 1, max: 200, step: 1, value: days,
      oninput: function (v) { days = v; draw(); }
    });

    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var jd0 = LAB.jd(2026, 1, 1);

    function draw() {
      var shortfall = solar - sidereal;              // 235.9095 ثانية
      var total = shortfall * days;                  // ثوانٍ متراكمة
      var P = api.plot({ xlo: 0, xhi: 200, ylo: 0, yhi: 800, pad: { l: 48, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('أيام', 'days'), ylab: api.t('التراكم (دقائق)', 'accumulated (minutes)') });
      P.curve(function (d) { return d * shortfall / 60; }, { from: 0, to: 200, color: api.C.teal, width: 2.4 });
      P.dot(days, total / 60, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(days, { color: 'rgba(247,178,63,.25)', dash: [3, 3] });
      P.hline(60, { color: 'rgba(154,140,248,.5)', dash: [5, 4], width: 1.2 });
      P.text(api.t('ساعة كاملة', 'one full hour'), P.gx1 - 6, P.Y(60) - 5,
        { align: 'right', color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // شريط زمني صغير: لحظة شروق النجم مقابل شروق الشمس بعد 30 يومًا.
      var shifted = (total / 3600) % 24;
      P.text(api.t('بعد ' + days + ' يومًا: النجم يشرق قبل الشمس بـ ' + shifted.toFixed(2) + ' ساعة',
        'after ' + days + ' days: the star rises ' + shifted.toFixed(2) + ' h before the Sun'),
        P.gx0 + 8, P.gy0 - 8, { color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mDiff.set(shortfall.toFixed(1));
      var hh = Math.floor(total / 3600), mm = Math.floor((total % 3600) / 60);
      mTotal.set(hh + 'h ' + (mm < 10 ? '0' : '') + mm + 'm');
      mDay.set('23h 56m 04s');
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> 366.24 دورة نجمية في 365.24 يومًا شمسيًا: فرق دورة واحدة في السنة ينتج 3m56s كل يوم، وساعتين في الشهر.',
      '<b>Takeaway:</b> 366.24 sidereal turns in 365.24 solar days: one extra turn per year gives 3 m 56 s per day, and two hours per month.'));
  }
});
