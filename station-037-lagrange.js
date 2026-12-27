// المحطة ٣٧ — نقاط لاغرانج: أماكن تتوازن فيها الجاذبية
LAB.define({
  id: 'lagrange', num: 37, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'نقاط لاغرانج الخمس', en: 'The five Lagrange points' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'خمس نقاط يدور فيها جسم صغير مع جسمين كبيرين بنفس الدورة. L1 و L2 على بعد نحو 1% من المسافة، و L4 و L5 يصنعان مثلثًا متساوي الأضلاع.', en: 'Five points where a small body orbits with two large ones at the same period. L1 and L2 sit about 1% of the separation away; L4 and L5 form equilateral triangles.' },
  fact: { ar: 'L1 بين الجسمين، وL2 خلف الأصغر، وL3 خلف الأكبر، وهذه الثلاثة على الخط الواصل وهي غير مستقرة (تحتاج تصحيحًا). L4 و L5 على رأسَي مثلثين متساويَي الأضلاع مع الجسمين، وهما مستقرتان إذا كانت نسبة الكتلة أكبر من 24.96 — لذلك تتجمع فيهما الكويكبات (طروادات المشتري) ويُوضع فيهما تلسكوب جيمس ويب عند L2 للأرض-الشمس.', en: 'L1 lies between the bodies, L2 behind the smaller, L3 behind the larger; all three are on the line and unstable, needing station-keeping. L4 and L5 form equilateral triangles with the two bodies and are stable when the mass ratio exceeds 24.96, which is why asteroids collect there (Jupiter trojans) and why the James Webb telescope sits at Sun-Earth L2.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك نسبة الكتلة: عند نسبة أقل من 24.96 تفقد L4 و L5 استقرارهما.', en: '<b>Try this:</b> Change the mass ratio: below 24.96, L4 and L5 lose stability.' },
  source: { label: 'Lagrange point — L4/L5 stability for mass ratio > 24.96', url: 'https://en.wikipedia.org/wiki/Lagrange_point' },
  init: function (api) {
    var mu = 0.01215;     // نسبة كتلة الأرض إلى كتلة الشمس والأرض (0.01215 لزحل-شمس؟) — هنا الأرض/الشمس
    mu = 3.0035e-6;
    var ratio = 333000;   // كتلة الشمس / كتلة الأرض
    var mR = api.metric({ label: { ar: 'بعد L1', en: 'L1 distance' }, unit: 'ألف كم' });
    var mR2 = api.metric({ label: { ar: 'بعد L2', en: 'L2 distance' }, unit: 'ألف كم' });
    var mStable = api.metric({ label: { ar: 'استقرار L4/L5', en: 'L4/L5 stability' } });
    var mNeed = api.metric({ label: { ar: 'الحد الأدنى للنسبة', en: 'Minimum ratio' } });
    api.ui.slider(api.panel, { label: { ar: 'نسبة الكتلة (الأكبر/الأصغر)', en: 'Mass ratio (larger/smaller)' }, min: 3, max: 400000, step: 100, value: ratio,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { ratio = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var mu2 = 1 / (1 + ratio);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // نرسم في إطار يدور مع الجسمين: الشمس يسارًا، الكوكب يمينًا.
      var x1 = W * 0.30, x2 = W * 0.72, cy = H * 0.55, S = x2 - x1;
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(x1, cy, 12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#4aa8e0'; ctx.beginPath(); ctx.arc(x2, cy, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // تقدير L1 و L2: نصف قطر كرة هيل × 0.6 تقريبًا.
      var rH = S * Math.pow(mu2 / 3, 1 / 3);
      var L1 = x2 - rH, L2 = x2 + rH, L3 = x1 - S * (1 + 5 * mu2 / 12);
      var pts = [[L1, api.t('L1', 'L1')], [L2, api.t('L2', 'L2')], [L3, api.t('L3', 'L3')]];
      for (var i = 0; i < pts.length; i++) {
        ctx.save(); ctx.fillStyle = api.C.red; ctx.beginPath(); ctx.arc(pts[i][0], cy, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        LAB.ctext(ctx, pts[i][1], pts[i][0], cy - 10, { align: 'center', color: api.C.red, font: '700 10px system-ui,sans-serif' });
      }
      // L4 و L5: مثلث متساوي الأضلاع.
      var h = S * Math.sqrt(3) / 2;
      var l4 = { x: x1 + S / 2, y: cy - h }, l5 = { x: x1 + S / 2, y: cy + h };
      ctx.save(); ctx.strokeStyle = 'rgba(90,217,122,.45)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(l4.x, l4.y); ctx.lineTo(x2, cy); ctx.lineTo(l5.x, l5.y); ctx.closePath(); ctx.stroke(); ctx.restore();
      [[l4, 'L4'], [l5, 'L5']].forEach(function (p) {
        ctx.save(); ctx.fillStyle = api.C.green; ctx.beginPath(); ctx.arc(p[0].x, p[0].y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        LAB.ctext(ctx, p[1], p[0].x, p[0].y + 14, { align: 'center', color: api.C.green, font: '700 10px system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('الشمس', 'Sun'), x1, cy + 24, { align: 'center', color: '#ffd27a', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الكوكب', 'planet'), x2, cy + 20, { align: 'center', color: '#4aa8e0', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // المسافة الحقيقية: rH × AU بالكيلومتر.
      mR.set((rH / S * 149.6e6).toFixed(2));
      mR2.set((rH / S * 149.6e6).toFixed(2));
      mStable.set(ratio > 24.96 ? api.t('مستقرة', 'stable') : api.t('غير مستقرة', 'unstable'));
      mNeed.set('24.96');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> لاغرانج ليس سحرًا بل توازن بين جاذبية وجذب مركزي. L4 و L5 مستقرتان وتجمعان الكويكبات، وL2 مكان التلسكوبات.', '<b>Takeaway:</b> Lagrange points are not magic but a balance of gravity and centripetal pull. L4 and L5 are stable and collect asteroids; L2 hosts telescopes.'));
  }
});
