// المحطة ١٠٠ — التقويم الهجري والأشهر القمرية
LAB.define({
  id: 'hijri', num: 100, category: 'time', icon: LAB.ICON.moon,
  title: { ar: 'التقويم الهجري والأشهر القمرية', en: 'The Hijri calendar and lunar months' },
  subtitle: { ar: 'الوقت والتقويم', en: 'Time and calendars' },
  card: { ar: 'الشهر القمري 29.53059 يومًا، والسنة الهجرية 354.37 يومًا، أي أقصر من الشمسية بنحو 10.9 يوم.', en: 'A lunar month is 29.53059 days and a Hijri year 354.37 days, about 10.9 days shorter than a solar year.' },
  fact: { ar: 'الشهر الاقتراني (من محاق إلى محاق) = 29.53059 يومًا. اثنا عشر شهرًا = 354.367 يومًا، مقابل 365.2422 للسنة الشمسية، فيتقدم التقويم الهجري 11 يومًا كل سنة تقريبًا ويدور عبر الفصول في 33 سنة. التقويم الحسابي (الجدولي) يتبع قاعدة 30 سنة فيها 11 سنة كبيسة، أما التقويم الرؤيوي فيبدأ الشهر برؤية الهلال، فيختلف يومًا أو يومين بين البلدان.', en: 'The synodic month, new moon to new moon, is 29.53059 days. Twelve of them make 354.367 days against the solar 365.2422, so the Hijri calendar drifts about 11 days a year and cycles through the seasons in 33 years. The tabular calendar uses a 30-year cycle with 11 leap years; the observational calendar starts the month at sighting of the crescent, which shifts dates by a day or two between countries.' },
  tryThis: { ar: '<b>جرّب:</b> 33 سنة: يعود الشهر إلى فصله الأول تقريبًا.', en: '<b>Try this:</b> 33 years: the month returns to roughly its original season.' },
  source: { label: 'Islamic calendar — synodic month and 30-year cycle', url: 'https://en.wikipedia.org/wiki/Islamic_calendar' },
  init: function (api) {
    var months = 1, startMonth = 8; // نبدأ من رمضان (الفهرس 8)
    var SYN = 29.53059, TROP = 365.2422;
    var names = [
      ['محرم', 'Muharram'], ['صفر', 'Safar'], ['ربيع الأول', 'Rabi I'], ['ربيع الآخر', 'Rabi II'],
      ['جمادى الأولى', 'Jumada I'], ['جمادى الآخرة', 'Jumada II'], ['رجب', 'Rajab'], ['شعبان', 'Shaban'],
      ['رمضان', 'Ramadan'], ['شوال', 'Shawwal'], ['ذو القعدة', 'Dhu al-Qidah'], ['ذو الحجة', 'Dhu al-Hijjah']
    ];
    var mDays = api.metric({ label: { ar: 'طول المدة', en: 'Span' }, unit: 'يوم' });
    var mSolar = api.metric({ label: { ar: 'ما يعادلها شمسيًا', en: 'Solar equivalent' }, unit: 'يوم' });
    var mDrift = api.metric({ label: { ar: 'الفرق عن الشمسية', en: 'Drift vs solar' }, unit: 'يوم' });
    var mSeason = api.metric({ label: { ar: 'الشهر القمري', en: 'Lunar month' } });
    api.ui.slider(api.panel, { label: { ar: 'عدد الأشهر القمرية', en: 'Lunar months' }, min: 1, max: 400, step: 1, value: months,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { months = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'شهر البداية', en: 'Starting month' }, min: 0, max: 11, step: 1, value: startMonth,
      format: function (v) { return api.t(names[v][0], names[v][1]); }, oninput: function (v) { startMonth = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var lunar = months * SYN;
      var drift = lunar - months * TROP / 12;
      // حلقة الأشهر: 12 قطاعًا حول دائرة، مُعلَّم عليها الشهر الحالي بعدد الأشهر الماضية.
      var cx = W * 0.5, cy = H * 0.5, R = Math.min(W, H) * 0.32;
      var idx = (startMonth + months - 1) % 12;
      for (var k = 0; k < 12; k++) {
        var a0 = -Math.PI / 2 + k * (Math.PI * 2 / 12);
        var a1 = a0 + Math.PI * 2 / 12;
        var active = k === idx;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, a0 + 0.012, a1 - 0.012);
        ctx.closePath();
        ctx.fillStyle = active ? 'rgba(55,214,194,.35)' : 'rgba(240,246,255,.055)';
        ctx.fill();
        ctx.strokeStyle = active ? api.C.teal : 'rgba(240,246,255,.16)';
        ctx.lineWidth = active ? 1.8 : 1; ctx.stroke();
        var am = (a0 + a1) / 2;
        var tx = cx + Math.cos(am) * R * 0.72, ty = cy + Math.sin(am) * R * 0.72;
        LAB.ctext(ctx, String(k + 1), tx, ty, { align: 'center', color: active ? api.C.teal : api.C.muted, font: '700 11px system-ui,sans-serif' });
      }
      ctx.fillStyle = 'rgba(240,246,255,.03)'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.46, 0, 6.2832); ctx.fill();
      // الشهر الحالي تحت الحلقة، بعيدًا عن القطاع الملوّن.
      LAB.ctext(ctx, api.t(names[idx][0], names[idx][1]), cx, cy + R + 24, { align: 'center', color: api.C.teal, font: '700 14px "Noto Kufi Arabic",system-ui,sans-serif' });

      // شريط الفرق عن السنة الشمسية.
      var bx0 = W * 0.12, bx1 = W * 0.88, by = H * 0.96;
      ctx.strokeStyle = 'rgba(240,246,255,.18)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(bx1, by); ctx.stroke();
      var frac = Math.max(-1, Math.min(1, drift / 400));
      var dx = (bx0 + bx1) / 2 + frac * (bx1 - bx0) / 2;
      ctx.fillStyle = api.C.amber; ctx.beginPath(); ctx.arc(dx, by, 3.6, 0, 6.2832); ctx.fill();
      LAB.ctext(ctx, api.t('الفرق عن السنة الشمسية', 'drift against the solar year'), (bx0 + bx1) / 2, by - 12, { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      mDays.set(lunar.toFixed(1));
      mSolar.set((months * TROP / 12).toFixed(1));
      mDrift.set(drift.toFixed(1));
      mSeason.set(api.t(names[idx][0], names[idx][1]));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الشهر القمري دقيق (29.53 يومًا)، لكن ربطه بالفصول يحتاج تصحيحًا. لذلك يتحرك رمضان 11 يومًا كل سنة.', '<b>Takeaway:</b> The lunar month is precise at 29.53 days, but tying it to the seasons needs correction. That is why Ramadan moves about 11 days a year.'));
  }
});
