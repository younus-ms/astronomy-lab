// المحطة ٩٩ — المناطق الزمنية والتوقيت المحلي
LAB.define({
  id: 'timezones', num: 99, category: 'time', icon: LAB.ICON.clock,
  title: { ar: 'المناطق الزمنية والتوقيت المحلي', en: 'Time zones and local time' },
  subtitle: { ar: 'الوقت والتقويم', en: 'Time and calendars' },
  card: { ar: 'كل 15 درجة طول تعني ساعة. القاهرة على 31° شرقًا تعني أن شمسها تسبق غرينتش بساعتين و4 دقائق بالتوقيت الشمسي.', en: 'Every 15° of longitude is one hour. Cairo at 31° E has its Sun two hours and four minutes ahead of Greenwich in mean solar time.' },
  fact: { ar: 'التوقيت الشمسي المحلي (LMT) = UTC + الطول/15 ساعة. أما التوقيت المدني فيُقرَّب إلى منطقة زمنية كاملة، فالقاهرة (UTC+2) تسبق توقيتها الشمسي بنحو 4 دقائق فقط، أما أسوان (32.9° شرقًا) فتسبق بـ 12 دقيقة. الفرق بين التوقيتين يُسمّى تصحيح الطول، وهو مهم في حساب شروق الشمس وأوقات الصلاة.', en: 'Local mean time (LMT) = UTC + longitude/15 hours. Civil time snaps to whole zones, so Cairo (UTC+2) runs only about 4 minutes ahead of its mean solar time, while Aswan at 32.9° E runs 12 minutes ahead. The gap is the longitude correction, and it matters for sunrise and prayer times.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك خط الطول إلى 45°: يصبح الفرق ثلاث ساعات كاملة.', en: '<b>Try this:</b> Move longitude to 45°: the gap becomes exactly three hours.' },
  source: { label: 'Local mean time — longitude to hour angle', url: 'https://en.wikipedia.org/wiki/Local_mean_time' },
  init: function (api) {
    var lon = 31.2, zone = 2, utcHour = 12;
    var mLMT = api.metric({ label: { ar: 'التوقيت الشمسي المحلي', en: 'Mean solar time' } });
    var mCorr = api.metric({ label: { ar: 'تصحيح الطول', en: 'Longitude correction' }, unit: 'د' });
    var mCivil = api.metric({ label: { ar: 'التوقيت المدني', en: 'Civil time' } });
    var mDiff = api.metric({ label: { ar: 'الفرق عن UTC', en: 'Offset from UTC' }, unit: 'س' });
    api.ui.slider(api.panel, { label: { ar: 'خط الطول (شرق موجب)', en: 'Longitude (east positive)' }, min: -180, max: 180, step: 0.1, value: lon,
      format: function (v) { return v.toFixed(1) + '°'; }, oninput: function (v) { lon = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'المنطقة الزمنية (UTC+)', en: 'Time zone (UTC+)' }, min: -12, max: 14, step: 1, value: zone,
      format: function (v) { return 'UTC' + (v >= 0 ? '+' : '') + v.toFixed(0); }, oninput: function (v) { zone = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الساعة UTC', en: 'UTC hour' }, min: 0, max: 23, step: 1, value: utcHour,
      format: function (v) { return String(v).padStart(2, '0') + ':00'; }, oninput: function (v) { utcHour = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function fmtHours(h) {
      h = ((h % 24) + 24) % 24;
      var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
      if (mm === 60) { hh = (hh + 1) % 24; mm = 0; }
      return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    }
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var lmt = utcHour + lon / 15;
      var civil = utcHour + zone;
      // شريط الكرة الأرضية: خطوط الطول كل 30 درجة، والموقع مُعلَّم.
      var x0 = W * 0.08, x1 = W * 0.92, y = H * 0.3, hgt = H * 0.16;
      ctx.fillStyle = 'rgba(240,246,255,.07)'; ctx.fillRect(x0, y, x1 - x0, hgt);
      ctx.strokeStyle = 'rgba(240,246,255,.25)'; ctx.lineWidth = 1; ctx.strokeRect(x0, y, x1 - x0, hgt);
      for (var L = -180; L <= 180; L += 30) {
        var px = x0 + ((L + 180) / 360) * (x1 - x0);
        ctx.strokeStyle = L === 0 ? 'rgba(255,184,77,.65)' : 'rgba(240,246,255,.16)';
        ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + hgt); ctx.stroke();
        LAB.ctext(ctx, L === 0 ? '0°' : String(Math.abs(L)) + (L < 0 ? 'W' : 'E'), px, y + hgt + 13, { align: 'center', dir: 'ltr', color: L === 0 ? api.C.amber : api.C.faint, font: '600 9px system-ui,sans-serif' });
      }
      var mx = x0 + ((lon + 180) / 360) * (x1 - x0);
      ctx.fillStyle = api.C.teal;
      ctx.beginPath(); ctx.moveTo(mx, y - 3); ctx.lineTo(mx - 6, y - 13); ctx.lineTo(mx + 6, y - 13); ctx.closePath(); ctx.fill();
      ctx.fillRect(mx - 1, y - 3, 2, hgt + 3);
      // مقارنة الساعات.
      var rows = [
        { lab: api.t('غرينتش UTC', 'UTC'), val: fmtHours(utcHour), c: api.C.muted },
        { lab: api.t('شمسي محلي', 'mean solar'), val: fmtHours(lmt), c: api.C.teal },
        { lab: api.t('مدني', 'civil'), val: fmtHours(civil), c: api.C.amber }
      ];
      rows.forEach(function (r, i) {
        var ry = H * 0.6 + i * 26;
        LAB.ctext(ctx, r.lab, x0, ry, { align: 'left', color: r.c, font: '600 11px "Noto Kufi Arabic",system-ui,sans-serif' });
        LAB.ctext(ctx, r.val, x1, ry, { align: 'right', dir: 'ltr', color: r.c, font: '700 15px ui-monospace,monospace' });
      });
      mLMT.set(fmtHours(lmt));
      mCorr.set(((lon / 15) * 60 - zone * 60).toFixed(1));
      mCivil.set(fmtHours(civil));
      mDiff.set((lon / 15).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التوقيت المدني تقريب سياسي. الفلك يحسب بالتوقيت الشمسي المحلي، والفرق بينهما دقائق تُزحزح شروق الشمس.', '<b>Takeaway:</b> Civil time is a political rounding. Astronomy works in local mean time, and the difference shifts sunrise by minutes.'));
  }
});
