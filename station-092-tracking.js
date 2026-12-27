// المحطة ٩٢ — التتبع والتوجيه: لماذا تحتاج حاملًا يلحق بالسماء
LAB.define({
  id: 'tracking', num: 92, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'التتبع والتوجيه', en: 'Tracking and guiding' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'السماء تدور 15 ثانية قوسية في الثانية عند خط الاستواء السماوي، فتعريض 30 ثانية بلا تتبع يعطي خطًا بطول 451 ثانية قوسية.', en: 'The sky moves 15 arcseconds per second at the celestial equator, so a 30-second untracked exposure draws a 451-arcsecond trail.' },
  fact: { ar: 'معدل الحركة = 15.04 × cos δ ثانية قوسية/ثانية: أقصى ما يكون عند خط الاستواء السماوي وصفر عند القطب. الحامل الاستوائي يدور بمعدل نجمة واحدة في اليوم، لكن التروس تخطئ بضع ثوانٍ قوسية ذهابًا وإيابًا (الخطأ الدوري)، لذلك يُضاف تلسكوب توجيه صغير يصحّح كل ثانية أو اثنتين. القاعدة العملية: ألا يتجاوز الخطأ نصف حجم البكسل.', en: 'The rate is 15.04 × cos δ arcsec per second: maximum at the celestial equator and zero at the pole. An equatorial mount turns once per sidereal day, but gears err by a few arcseconds back and forth (periodic error), so a small guide scope corrects once or twice a second. The working rule: keep the error under half a pixel.' },
  tryThis: { ar: '<b>جرّب:</b> تعريض 10 ثوانٍ عند الميل 0 يعطي 150″؛ وعند الميل 60 يعطي 75″ فقط.', en: '<b>Try this:</b> A 10-second exposure at declination 0 draws 150″; at 60°, only 75″.' },
  source: { label: 'Astrophotography — sidereal tracking rate 15″/s', url: 'https://en.wikipedia.org/wiki/Astrophotography' },
  init: function (api) {
    var t = 30, dec = 0, pe = 5, pixel = 5;   // حجم البكسل بالثواني القوسية
    var mTrail = api.metric({ label: { ar: 'طول الخط', en: 'Trail length' }, unit: '″' });
    var mPix = api.metric({ label: { ar: 'بكسلات مقطوعة', en: 'Pixels crossed' }, unit: 'px' });
    var mRate = api.metric({ label: { ar: 'معدل الحركة', en: 'Drift rate' }, unit: '″/ث' });
    var mVerdict = api.metric({ label: { ar: 'الحكم', en: 'Verdict' } });
    api.ui.slider(api.panel, { label: { ar: 'زمن التعريض (ثانية)', en: 'Exposure (s)' }, min: 0.5, max: 300, step: 0.5, value: t,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { t = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الميل δ', en: 'Declination δ' }, min: 0, max: 85, step: 1, value: dec,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { dec = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الخطأ الدوري (″)', en: 'Periodic error (″)' }, min: 0, max: 20, step: 0.5, value: pe,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { pe = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var rate = 15.041 * LAB.cosd(dec);
      var trail = rate * t;
      // مقياس: نعرض حتى 400″ على عرض 80% من اللوحة، والبكسل 5″.
      var S = (W * 0.8) / 400;
      var px = pixel * S;                       // حجم البكسل على الشاشة
      var cx = W * 0.5, cy = H * 0.42;
      // شبكة بكسلات الكاشف.
      ctx.save(); ctx.strokeStyle = 'rgba(240,246,255,.07)'; ctx.lineWidth = 1;
      for (var gx = cx % px; gx < W; gx += px) { ctx.beginPath(); ctx.moveTo(gx, H * 0.12); ctx.lineTo(gx, H * 0.72); ctx.stroke(); }
      for (var gy = cy % px + px; gy < H * 0.72; gy += px) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      ctx.restore();
      // أثر النجم: بقعة مستطيلة بعرض يساوي حجم صورة النجم (2 بكسل) وطول يساوي الحركة.
      var len = Math.min(trail * S, W * 0.86);
      var thick = Math.max(2, px * 0.9);
      var lg = ctx.createLinearGradient(cx - len / 2, 0, cx + len / 2, 0);
      lg.addColorStop(0, 'rgba(150,190,255,.10)');
      lg.addColorStop(0.15, 'rgba(235,244,255,.85)');
      lg.addColorStop(0.85, 'rgba(235,244,255,.85)');
      lg.addColorStop(1, 'rgba(150,190,255,.10)');
      ctx.save();
      ctx.shadowColor = 'rgba(140,190,255,.55)'; ctx.shadowBlur = 12;
      ctx.fillStyle = lg; ctx.fillRect(cx - len / 2, cy - thick / 2, Math.max(2, len), thick);
      ctx.restore();
      LAB.ctext(ctx, trail.toFixed(0) + '″  ·  ' + (trail / pixel).toFixed(0) + ' px', cx, cy - 16,
        { align: 'center', dir: 'ltr', color: api.C.ink, font: '700 12px system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('البكسل = 5 ثانية قوسية', 'one pixel = 5 arcseconds'), 10, H * 0.72 + 16,
        { color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      // إطار صغير للخطأ الدوري: موجة ذهابًا وإيابًا مع تصحيح التوجيه.
      var ix = W * 0.06, iy = H * 0.86, iw = W * 0.5, ih = H * 0.14;
      ctx.save(); ctx.strokeStyle = 'rgba(240,246,255,.14)'; ctx.lineWidth = 1;
      ctx.strokeRect(ix, iy - ih, iw, ih); ctx.restore();
      ctx.save(); ctx.strokeStyle = api.C.amber; ctx.lineWidth = 1.6; ctx.beginPath();
      for (var k = 0; k <= 120; k++) {
        var f = k / 120;
        var wob = Math.sin(f * Math.PI * 4) * (pe / 20);
        var ppx = ix + f * iw, ppy = iy - ih / 2 - wob * (ih * 0.42);
        if (k === 0) ctx.moveTo(ppx, ppy); else ctx.lineTo(ppx, ppy);
      }
      ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('الخطأ الدوري والتصحيح', 'periodic error and correction'), ix + iw / 2, iy + 12,
        { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      mTrail.set(trail.toFixed(0));
      mPix.set((trail / pixel).toFixed(1));
      mRate.set(rate.toFixed(1));
      mVerdict.set(trail < 2 ? api.t('نقطة سليمة', 'point-like') : trail < 10 ? api.t('خط بسيط', 'slight trail') : api.t('خط واضح', 'clear trail'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التعريض الطويل يحتاج تتبعًا وتوجيهًا. قرب القطب يقلل المشكلة، لكنه لا يلغيها.', '<b>Takeaway:</b> Long exposures need tracking and guiding. Near the pole the problem shrinks but does not vanish.'));
  }
});
