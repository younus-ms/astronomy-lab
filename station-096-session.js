// المحطة ٩٦ — تخطيط جلسة رصد: كم يبقى الجرم فوق الأفق
LAB.define({
  id: 'session', num: 96, category: 'observing', icon: LAB.ICON.clock,
  title: { ar: 'تخطيط جلسة رصد', en: 'Planning an observing session' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'ساعات الجرم فوق الأفق = 2 × arccos(−tan φ · tan δ) ÷ 15، وهذه الساعات تحدد ما يمكنك رصده فعلًا في ليلتك.', en: 'Hours above the horizon = 2 × arccos(−tan φ · tan δ) ÷ 15, and those hours decide what you can actually observe tonight.' },
  fact: { ar: 'الجرم الذي ميله δ من موقع خط عرضه φ يبقى فوق الأفق مدة تعتمد على الاثنين. إذا كان δ > 90° − φ فهو أبدي الظهور (circumpolar)، وإذا كان δ < −(90° − φ) فهو لا يشرق أبدًا. الخطة الجيدة ترتب الأجرام بترتيب عبورها خط الزوال (meridian)، لأن ذلك أفضل ارتفاع لها وأقل كتلة هوائية.', en: 'An object at declination δ from latitude φ stays up for a time set by both. If δ > 90° − φ it is circumpolar; if δ < −(90° − φ) it never rises. A good plan orders objects by meridian transit, when each is highest and the airmass is least.' },
  tryThis: { ar: '<b>جرّب:</b> من القاهرة (30°): جرم بميل +70° أبدي الظهور. بميل −70° لا يشرق أبدًا.', en: '<b>Try this:</b> From Cairo (30°): declination +70° is circumpolar; −70° never rises.' },
  source: { label: 'Circumpolar star — hour angle and visibility', url: 'https://en.wikipedia.org/wiki/Circumpolar_star' },
  init: function (api) {
    var lat = 30, dec = 20;
    var mHours = api.metric({ label: { ar: 'ساعات فوق الأفق', en: 'Hours above horizon' }, unit: 'h' });
    var mMaxAlt = api.metric({ label: { ar: 'أقصى ارتفاع', en: 'Max altitude' }, unit: '°' });
    var mClass = api.metric({ label: { ar: 'التصنيف', en: 'Class' } });
    var mAirmass = api.metric({ label: { ar: 'أدنى كتلة هوائية', en: 'Min airmass' } });
    api.ui.slider(api.panel, { label: { ar: 'خط عرض الموقع φ', en: 'Site latitude φ' }, min: -70, max: 70, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'ميل الجرم δ', en: 'Object declination δ' }, min: -90, max: 90, step: 1, value: dec,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { dec = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cosH = -LAB.tand(lat) * LAB.tand(dec);
      var hours, cls;
      if (cosH <= -1) { hours = 24; cls = 'circ'; }
      else if (cosH >= 1) { hours = 0; cls = 'never'; }
      else { hours = 2 * Math.acos(cosH) * 180 / Math.PI / 15; cls = 'normal'; }
      var maxAlt = 90 - Math.abs(lat - dec);
      // مسار الجرم اليومي: نمر على زاوية الساعة H من 0 إلى 360 ونحسب الارتفاع والسمت
      // من المعادلتين، ثم نسقطهما على قرص أفقي متساوي المسافات مركزه سمت الرأس.
      var cx = W * 0.5, cy = H * 0.46, R = Math.min(W, H) * 0.33;
      function project(Hdeg) {
        var Hr = Hdeg * Math.PI / 180;
        var sinAlt = LAB.sind(lat) * LAB.sind(dec) + LAB.cosd(lat) * LAB.cosd(dec) * Math.cos(Hr);
        sinAlt = Math.max(-1, Math.min(1, sinAlt));
        var alt = Math.asin(sinAlt) * 180 / Math.PI;
        var cosAlt = Math.cos(alt * Math.PI / 180);
        var sinA = -LAB.cosd(dec) * Math.sin(Hr) / Math.max(1e-9, cosAlt);
        var cosA = (LAB.sind(dec) - sinAlt * LAB.sind(lat)) / Math.max(1e-9, cosAlt * LAB.cosd(lat));
        var A = Math.atan2(sinA, cosA);
        var r = (90 - alt) / 90 * R;
        return { x: cx + r * Math.sin(A), y: cy - r * Math.cos(A), alt: alt };
      }
      // الأفق.
      ctx.save(); ctx.strokeStyle = 'rgba(240,246,255,.22)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke(); ctx.restore();
      // القطب السماوي: ارتفاعه يساوي خط العرض.
      var palt = Math.abs(lat);
      var pr = (90 - palt) / 90 * R;
      var px0 = cx, py0 = lat >= 0 ? cy - pr : cy + pr;
      // المسار: نرسم كل نقطة بلون مختلف فوق الأفق أو تحته.
      ctx.save(); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      for (var a = 0; a < 360; a += 2) {
        var p1 = project(a), p2 = project(a + 2);
        ctx.strokeStyle = (p1.alt > 0) ? api.C.amber : 'rgba(55,214,194,.45)';
        ctx.setLineDash(p1.alt > 0 ? [] : [4, 4]);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = api.C.teal; ctx.beginPath(); ctx.arc(px0, py0, 3.2, 0, 6.2832); ctx.fill();
      LAB.ctext(ctx, api.t('القطب', 'pole'), px0, py0 - 9, { align: 'center', color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الأفق', 'horizon'), cx, cy + R - 4, { align: 'center', color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مركز اللوحة هو سمت الرأس.
      ctx.save(); ctx.fillStyle = 'rgba(240,246,255,.4)';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 4, cy + 7); ctx.lineTo(cx + 4, cy + 7); ctx.closePath(); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('سمت الرأس', 'zenith'), cx - 10, cy + 30, { align: 'right', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      // الشمال والشرق على القرص.
      LAB.ctext(ctx, api.t('ش', 'N'), cx, cy - R + 12, { align: 'center', color: api.C.faint, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('ق', 'E'), cx + R - 10, cy + 4, { align: 'center', color: api.C.faint, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, cls === 'circ' ? api.t('فوق الأفق دائمًا', 'always above horizon') : cls === 'never' ? api.t('تحت الأفق دائمًا', 'always below horizon') : api.t('الجزء البرتقالي هو ما تراه', 'the amber part is what you see'),
        W * 0.5, H * 0.1, { align: 'center', color: api.C.amber, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مفتاح اللونين.
      var ly = H * 0.93;
      ctx.save(); ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(W * 0.18, ly); ctx.lineTo(W * 0.28, ly); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('فوق الأفق', 'above horizon'), W * 0.30, ly + 4, { align: 'left', color: api.C.muted, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      ctx.save(); ctx.strokeStyle = 'rgba(55,214,194,.6)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(W * 0.56, ly); ctx.lineTo(W * 0.66, ly); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('تحت الأفق', 'below horizon'), W * 0.68, ly + 4, { align: 'left', color: api.C.muted, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      mHours.set(hours.toFixed(1));
      mMaxAlt.set(maxAlt.toFixed(0));
      mClass.set(cls === 'circ' ? api.t('أبدي الظهور', 'circumpolar') : cls === 'never' ? api.t('لا يشرق', 'never rises') : api.t('يشرق ويغرب', 'rises and sets'));
      mAirmass.set(maxAlt > 0 ? (1 / Math.max(0.05, LAB.sind(maxAlt))).toFixed(2) : '—');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> خط العرض يحدد ما تراه أصلًا. لا خطة تُنقذ جرمًا لا يشرق من موقعك.', '<b>Takeaway:</b> Latitude decides what you can see at all. No plan rescues an object that never rises from your site.'));
  }
});
