// المحطة ٣٢ — نقل هوهمان: أرخص طريق بين مدارين
LAB.define({
  id: 'hohmann', num: 32, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'نقل هوهمان وحساب Δv', en: 'Hohmann transfer and delta-v' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'أرخص انتقال بين مدارين دائريين هو قطع ناقص مماس لهما: حرفان فقط (Δv₁ ثم Δv₂) ونصف مدار زمنًا.', en: 'The cheapest transfer between two circular orbits is an ellipse tangent to both: two burns (Δv₁ then Δv₂) and half an orbit of time.' },
  fact: { ar: 'من مدار نصف قطره r₁ إلى r₂: Δv₁ = √(μ/r₁)(√(2r₂/(r₁+r₂)) − 1)، وΔv₂ = √(μ/r₂)(1 − √(2r₁/(r₁+r₂))). زمن النقل نصف دورة القطع الناقص: t = π√((r₁+r₂)³/(8μ)). هوهمان ليس الأسرع دائمًا: الانتقالات البعيدة جدًا قد تكون أرخص بمساعدة الجاذبية، ولهذا تستخدم البعثات الكبيرة مناورات متعددة.', en: 'From radius r₁ to r₂: Δv₁ = √(μ/r₁)(√(2r₂/(r₁+r₂)) − 1) and Δv₂ = √(μ/r₂)(1 − √(2r₁/(r₁+r₂))). Transfer time is half the ellipse period: t = π√((r₁+r₂)³/(8μ)). Hohmann is not always fastest: very distant targets can be cheaper with gravity assists, which is why big missions use multiple burns.' },
  tryThis: { ar: '<b>جرّب:</b> الأرض ← المريخ: نحو 3.6 كم/ث ثم 2.6 كم/ث، والرحلة 259 يومًا. الأرض ← عطارد تحتاج Δv أكبر لأنك تهبط نحو الشمس.', en: '<b>Try this:</b> Earth to Mars: about 3.6 then 2.6 km/s, 259 days. Earth to Mercury needs more delta-v because you fall inward.' },
  source: { label: 'Hohmann transfer orbit — delta-v and transfer time', url: 'https://en.wikipedia.org/wiki/Hohmann_transfer_orbit' },
  init: function (api) {
    var r1 = 1.0, r2 = 1.524;      // AU
    var muSun = 1.32712440018e20;  // m³/s²
    var AU = 1.495978707e11;
    var mDV1 = api.metric({ label: { ar: 'Δv₁ (الحرق الأول)', en: 'Δv₁ (first burn)' }, unit: 'km/s' });
    var mDV2 = api.metric({ label: { ar: 'Δv₂ (الحرق الثاني)', en: 'Δv₂ (second burn)' }, unit: 'km/s' });
    var mTot = api.metric({ label: { ar: 'المجموع', en: 'Total' }, unit: 'km/s' });
    var mTime = api.metric({ label: { ar: 'زمن الرحلة', en: 'Transfer time' }, unit: 'يوم' });
    api.ui.slider(api.panel, { label: { ar: 'نصف قطر المدار الأول (AU)', en: 'Start radius (AU)' }, min: 0.3, max: 6, step: 0.01, value: r1,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { r1 = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'نصف قطر المدار الثاني (AU)', en: 'Target radius (AU)' }, min: 0.3, max: 40, step: 0.01, value: r2,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { r2 = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function dv1(r1, r2) { var a = (r1 + r2) / 2; return Math.sqrt(muSun / (r1 * AU)) * (Math.sqrt(2 * r2 / (r1 + r2)) - 1) / 1000; }
    function dv2(r1, r2) { return Math.sqrt(muSun / (r2 * AU)) * (1 - Math.sqrt(2 * r1 / (r1 + r2))) / 1000; }
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var R = Math.min(W, H) * 0.42 / Math.max(r1, r2);
      var cx = W * 0.5, cy = H * 0.52;
      // المداران.
      ctx.save();
      ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r1 * R, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r2 * R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      // قطع النقل: نصف قطع ناقص من r1 إلى r2.
      var a = (r1 + r2) / 2, e = Math.abs(r2 - r1) / (r1 + r2);
      var b = a * Math.sqrt(1 - e * e);
      ctx.save(); ctx.beginPath();
      for (var i = 0; i <= 180; i++) {
        var th = Math.PI * i / 180;
        var x = a * Math.cos(th) - a * e, y = b * Math.sin(th);
        var px = cx + x * R, py = cy - y * R;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
      // الشمس والكواكب.
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = api.C.blue; ctx.beginPath(); ctx.arc(cx + r1 * R, cy, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = api.C.red; ctx.beginPath(); ctx.arc(cx + r2 * R, cy, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('المدار الأول', 'start orbit'), cx + r1 * R, cy + 16, { align: 'center', color: api.C.blue, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('المدار الهدف', 'target orbit'), cx + r2 * R, cy + 16, { align: 'center', color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الحرق الأول', 'burn 1'), cx + r1 * R + 8, cy - 8, { align: 'left', color: api.C.teal, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var t = Math.PI * Math.sqrt(Math.pow((r1 + r2) / 2 * AU, 3) / muSun) / 86400;
      mDV1.set(Math.abs(dv1(r1, r2)).toFixed(2));
      mDV2.set(Math.abs(dv2(r1, r2)).toFixed(2));
      mTot.set((Math.abs(dv1(r1, r2)) + Math.abs(dv2(r1, r2))).toFixed(2));
      mTime.set(t.toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> السفر بين المدارات ليس خطًّا مستقيمًا بل نصف قطع ناقص مماس. الأرقام هنا بالكيلومتر/الثانية، وهي التي تحدد كتلة الوقود.', '<b>Takeaway:</b> Travel between orbits is not a straight line but half a tangent ellipse. The numbers are km/s, and they set the fuel mass.'));
  }
});
