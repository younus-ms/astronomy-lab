// المحطة ٩٨ — التاريخ اليولياني وUTC
LAB.define({
  id: 'jd-utc', num: 98, category: 'time', icon: LAB.ICON.clock,
  title: { ar: 'التاريخ اليولياني وUTC', en: 'Julian date and UTC' },
  subtitle: { ar: 'الوقت والتقويم', en: 'Time and calendars' },
  card: { ar: 'التاريخ اليولياني عدّاد أيام متصل: JD 2460000.5 يوافق منتصف ليل 23 فبراير 2023.', en: 'The Julian date is one continuous day count: JD 2460000.5 is midnight on 23 February 2023.' },
  fact: { ar: 'الملاحظة تحتاج عدّادًا لا يتكرر: السنوات مختلفة الأطوال، والتقويم يغيّر أيامه. التاريخ اليولياني يبدأ من ظهر 1 يناير 4713 ق.م. بالتوقيت اليولياني، ويكون كسر اليوم .0 عند الظهر و.5 عند منتصف الليل. UTC هو الوقت المدني المعدّل بالتوقيت الذري، والفرق بينه وبين UT1 (زمن دوران الأرض) يُبقى تحت 0.9 ثانية بإضافة الثانية الكبيسة.', en: 'An observation needs a counter that never repeats: years vary in length and calendars shift days. The Julian date starts at noon on 1 January 4713 BC Julian, with .0 at noon and .5 at midnight. UTC is civil time steered by atomic clocks, and its difference from UT1 (Earth rotation time) is kept under 0.9 s by leap seconds.' },
  tryThis: { ar: '<b>جرّب:</b> أضف ساعة: يتغير الكسر بـ 1/24 = 0.04167 يوم.', en: '<b>Try this:</b> Add one hour: the fraction changes by 1/24 = 0.04167 day.' },
  source: { label: 'Julian day — continuous day count', url: 'https://en.wikipedia.org/wiki/Julian_day' },
  init: function (api) {
    var day = 23, month = 2, year = 2023, hour = 0, minute = 0;
    var mJD = api.metric({ label: { ar: 'JD', en: 'JD' } });
    var mMJD = api.metric({ label: { ar: 'MJD', en: 'MJD' } });
    var mFrac = api.metric({ label: { ar: 'كسر اليوم', en: 'Day fraction' } });
    var mWeekday = api.metric({ label: { ar: 'يوم الأسبوع', en: 'Weekday' } });
    var mElapsed = api.metric({ label: { ar: 'أيام من J2000', en: 'Days from J2000' } });
    function mk(name, label, min, max, step, val, fmt, set) {
      return api.ui.slider(api.panel, { label: label, min: min, max: max, step: step, value: val, format: fmt, oninput: function (v) { set(v); draw(); } });
    }
    mk('d', { ar: 'اليوم', en: 'Day' }, 1, 31, 1, day, function (v) { return String(v); }, function (v) { day = v; });
    mk('m', { ar: 'الشهر', en: 'Month' }, 1, 12, 1, month, function (v) { return String(v); }, function (v) { month = v; });
    mk('y', { ar: 'السنة', en: 'Year' }, 1900, 2100, 1, year, function (v) { return String(v); }, function (v) { year = v; });
    mk('h', { ar: 'الساعة (UTC)', en: 'Hour (UTC)' }, 0, 23, 1, hour, function (v) { return String(v); }, function (v) { hour = v; });
    mk('mi', { ar: 'الدقيقة', en: 'Minute' }, 0, 59, 5, minute, function (v) { return String(v); }, function (v) { minute = v; });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var dt = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
      var jd = LAB.jdFromDate(dt);
      var frac = (hour + minute / 60) / 24;
      // شريط اليوم: من .0 إلى 1.0 مع علامة منتصف الليل والظهر.
      var x0 = W * 0.1, x1 = W * 0.9, y = H * 0.42, hgt = H * 0.14;
      ctx.fillStyle = 'rgba(240,246,255,.08)'; ctx.fillRect(x0, y, x1 - x0, hgt);
      var grd = ctx.createLinearGradient(x0, 0, x1, 0);
      grd.addColorStop(0, 'rgba(55,214,194,.35)'); grd.addColorStop(1, 'rgba(255,184,77,.4)');
      ctx.fillStyle = grd; ctx.fillRect(x0, y, (x1 - x0) * frac, hgt);
      ctx.strokeStyle = 'rgba(240,246,255,.3)'; ctx.lineWidth = 1; ctx.strokeRect(x0, y, x1 - x0, hgt);
      // علامات الساعات.
      for (var hh = 0; hh <= 24; hh += 3) {
        var px = x0 + (hh / 24) * (x1 - x0);
        ctx.strokeStyle = 'rgba(240,246,255,.18)'; ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + hgt); ctx.stroke();
        LAB.ctext(ctx, String(hh), px, y + hgt + 14, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      }
      var mx = x0 + frac * (x1 - x0);
      ctx.fillStyle = api.C.ink; ctx.fillRect(mx - 1, y - 8, 2, hgt + 16);
      LAB.ctext(ctx, 'JD ' + jd.toFixed(5), W * 0.5, y - 26, { align: 'center', dir: 'ltr', color: api.C.teal, font: '700 13px ui-monospace,monospace' });
      LAB.ctext(ctx, api.t('منتصف الليل .5', 'midnight .5'), x0 + 4, y + hgt + 32, { align: 'left', color: api.C.faint, font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الظهر .0', 'noon .0'), x0 + (x1 - x0) * 0.5, y + hgt + 32, { align: 'center', color: api.C.faint, font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      mJD.set(jd.toFixed(5));
      mMJD.set((jd - 2400000.5).toFixed(5));
      mFrac.set(frac.toFixed(5));
      mWeekday.set(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dt.getUTCDay()]);
      mElapsed.set((jd - 2451545.0).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> استخدم JD في كل حساب فلكي: يوم واحد متصل بلا تقويم ولا مناطق زمنية. حوّل إلى التاريخ فقط عند العرض.', '<b>Takeaway:</b> Use JD in every astronomical calculation: one continuous day with no calendar or time zone. Convert to a date only for display.'));
  }
});
