// المحطة ٤٣ — الطاقة المدارية: متى يعود ومتى يهرب
LAB.define({
  id: 'orbital-energy', num: 43, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'الطاقة المدارية: دائرة أم قطع ناقص أم هروب', en: 'Orbital energy: circle, ellipse or escape' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'الطاقة الكلية تحدد شكل المدار: سالبة = مربوط (دائرة أو قطع ناقص)، صفر = قطع مكافئ، موجبة = قطع زائد ولا عودة.', en: 'Total energy fixes the orbit shape: negative is bound (circle or ellipse), zero is parabolic, positive is hyperbolic with no return.' },
  fact: { ar: 'E = ½v² − GM/r. إذا كانت E سالبة فالجسم مربوط، ونصف المحور a = −GM/(2E). وإذا كانت صفرًا فالسرعة هي سرعة الإفلات بالضبط ويصير المدار قطعًا مكافئًا. وإذا كانت موجبة فالسرعة أكبر من الإفلات والمسار قطع زائد. هذا هو الفرق بين مذنّب يعود كل 76 سنة ومذنّب يمر مرة واحدة.', en: 'E = ½v² − GM/r. Negative E means bound, with a = −GM/(2E). Zero means the speed is exactly escape speed and the path is a parabola. Positive means faster than escape and a hyperbola. That is the difference between a comet returning every 76 years and one that passes once.' },
  tryThis: { ar: '<b>جرّب:</b> عند 1 AU سرعة الأرض 29.8 كم/ث (مربوطة). ارفعها إلى 42.1 (الإفلات) يصبح المسار مكافئًا.', en: '<b>Try this:</b> At 1 AU Earth moves 29.8 km/s (bound). Raise it to 42.1 (escape) and the path becomes parabolic.' },
  source: { label: 'Specific orbital energy — E = v²/2 − μ/r', url: 'https://en.wikipedia.org/wiki/Specific_orbital_energy' },
  init: function (api) {
    var v = 29.8, r = 1.0;   // كم/ث، AU
    var mu = 1.32712440018e20, AU = 1.496e11;
    var mE = api.metric({ label: { ar: 'الطاقة النوعية', en: 'Specific energy' }, unit: 'MJ/kg' });
    var mA = api.metric({ label: { ar: 'نصف المحور', en: 'Semi-major axis' }, unit: 'AU' });
    var mKind = api.metric({ label: { ar: 'شكل المدار', en: 'Orbit type' } });
    var mEsc = api.metric({ label: { ar: 'سرعة الإفلات', en: 'Escape speed' }, unit: 'km/s' });
    api.ui.slider(api.panel, { label: { ar: 'السرعة (كم/ث)', en: 'Speed (km/s)' }, min: 10, max: 70, step: 0.1, value: v,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { v = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'البعد (AU)', en: 'Distance (AU)' }, min: 0.4, max: 5, step: 0.05, value: r,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { r = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var rr = r * AU, vv = v * 1000;
      var KE = 0.5 * vv * vv, PE = -mu / rr, E = KE + PE;
      var esc = Math.sqrt(2 * mu / rr) / 1000;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // أعمدة الطاقة: حركية وجهدية وكلية.
      var cx = W * 0.24, base = H * 0.78, unit = H * 0.55 / Math.max(KE, Math.abs(PE));
      function bar(x, val, color, label) {
        var hgt = Math.abs(val) * unit;
        var y = val >= 0 ? base - hgt : base;
        ctx.save(); ctx.fillStyle = color; ctx.fillRect(x, y, W * 0.10, Math.max(2, hgt)); ctx.restore();
        LAB.ctext(ctx, label, x + W * 0.05, base + 16, { align: 'center', color: api.C.muted, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
        LAB.ctext(ctx, LAB.n((val / 1e6).toFixed(1)), x + W * 0.05, val >= 0 ? y - 6 : y + hgt + 12,
          { align: 'center', dir: 'ltr', color: api.C.ink, font: '700 10px system-ui,sans-serif' });
      }
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.4)'; ctx.beginPath(); ctx.moveTo(20, base); ctx.lineTo(W * 0.44, base); ctx.stroke(); ctx.restore();
      bar(cx - W * 0.13, KE, 'rgba(55,214,194,.75)', api.t('حركية', 'kinetic'));
      bar(cx, PE, 'rgba(154,140,248,.7)', api.t('جهدية', 'potential'));
      bar(cx + W * 0.13, E, E >= 0 ? 'rgba(239,100,114,.8)' : 'rgba(247,178,63,.85)', api.t('كلية', 'total'));
      LAB.ctext(ctx, api.t('مليون جول/كجم', 'MJ/kg'), W * 0.24, H * 0.16, { align: 'center', color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // شكل المدار على اليمين.
      var ox = W * 0.72, oy = H * 0.5;
      var kind = E < -1e6 ? 'ellipse' : E > 1e6 ? 'hyperbola' : 'parabola';
      ctx.save(); ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (kind === 'ellipse') {
        var aAU = -mu / (2 * E) / AU;
        var e2 = Math.max(0, Math.min(0.95, 1 - rr / (aAU * AU)));
        var bAU = aAU * Math.sqrt(1 - e2 * e2);
        var S = Math.min(W * 0.2, H * 0.34) / Math.max(aAU, bAU);
        for (var i = 0; i <= 120; i++) {
          var t = i / 120 * Math.PI * 2;
          var px = ox + (aAU * Math.cos(t) - aAU * e2) * S, py = oy - bAU * Math.sin(t) * S;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
      } else {
        var S2 = Math.min(W * 0.2, H * 0.34) / (rr / AU);
        for (var k = -1; k <= 1; k += 0.02) {
          var xx = ox + S2 * (k * k - 1) * 0.8, yy = oy + S2 * 2 * k * 0.8;
          if (k === -1) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
      }
      ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(ox - Math.min(W * 0.2, H * 0.34) * 0.25, oy, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, kind === 'ellipse' ? api.t('مربوط: سيعود', 'bound: it returns') : kind === 'parabola' ? api.t('مكافئ: على الحد', 'parabolic: on the edge') : api.t('زائد: لن يعود', 'hyperbolic: gone'),
        ox, oy + H * 0.34, { align: 'center', color: kind === 'ellipse' ? api.C.teal : api.C.red, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      mE.set((E / 1e6).toFixed(2));
      mA.set(E < 0 ? (-mu / (2 * E) / AU).toFixed(3) : '—');
      mKind.set(kind === 'ellipse' ? api.t('قطع ناقص', 'ellipse') : kind === 'parabola' ? api.t('قطع مكافئ', 'parabola') : api.t('قطع زائد', 'hyperbola'));
      mEsc.set(esc.toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الطاقة الكلية هي بطاقة هوية المدار. سالبة تعني مربوط، وصفر تعني على الحد، وموجبة تعني هاربًا إلى الأبد.', '<b>Takeaway:</b> Total energy is the orbit identity card: negative means bound, zero is the edge, positive means gone forever.'));
  }
});
