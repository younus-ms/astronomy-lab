// المحطة ٤٧ — كرة هيل: حدود نفوذ القمر
LAB.define({
  id: 'hill-sphere', num: 47, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'كرة هيل: إلى أي مدى يحكم القمر؟', en: 'The Hill sphere: how far does a moon rule?' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'الجسم التابع يسيطر داخل كرة نصف قطرها r ≈ a(m/3M)^(1/3). كرة هيل للأرض 1.5 مليون كم، والقمر على 0.38 مليون: داخل الحد بأمان.', en: 'A satellite dominates inside a sphere of radius r ≈ a(m/3M)^(1/3). Earth Hill sphere is 1.5 million km; the Moon sits at 0.38, comfortably inside.' },
  fact: { ar: 'كرة هيل هي المنطقة التي تتغلب فيها جاذبية التابع على جاذبية الجسم الأكبر. القمر داخل كرة هيل الأرض (نحو 1.5 مليون كم)، لكنه قريب من حد الاستقرار الطويل: أكثر من نصف كرة هيل غير مستقر فعليًا. قمر الأرض لا يمكنه البقاء أبعد من نحو نصف كرة هيل، ولهذا لا توجد أقمار للأرض خارج القمر.', en: 'The Hill sphere is where a satellite gravity beats the larger body. The Moon is inside Earth Hill sphere (about 1.5 million km) but long-term stability only holds within about half of it, which is why Earth has no moons beyond the Moon.' },
  tryThis: { ar: '<b>جرّب:</b> اختر المشتري: كرة هيل 53 مليون كم، ولهذا يحتفظ بأقمار بعيدة. اختر عطارد: الحد ضيق جدًا فلا أقمار.', en: '<b>Try this:</b> Pick Jupiter: a 53-million-km Hill sphere, which is why it keeps distant moons. Pick Mercury: the limit is tiny, so it has none.' },
  source: { label: 'Hill sphere — r ≈ a(m/3M)^(1/3)', url: 'https://en.wikipedia.org/wiki/Hill_sphere' },
  init: function (api) {
    var i = 2;
    var mHill = api.metric({ label: { ar: 'نصف قطر كرة هيل', en: 'Hill radius' }, unit: 'ألف كم' });
    var mR = api.metric({ label: { ar: 'نسبة نصف القطر', en: 'In planet radii' }, unit: 'R' });
    var mStable = api.metric({ label: { ar: 'الحد المستقر', en: 'Stable limit' }, unit: 'ألف كم' });
    var mMoon = api.metric({ label: { ar: 'القمر الحقيقي', en: 'Actual moon' } });
    api.ui.slider(api.panel, { label: { ar: 'الكوكب', en: 'Planet' }, min: 0, max: 8, step: 1, value: i,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var p = LAB.PLANETS[i];
      var a = p.a * 1.496e8;                    // كم
      var rH = a * Math.pow(p.M / (3 * 1.98892e30), 1 / 3);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.22, cy = H * 0.5;
      var S = Math.min(W * 0.70, H * 0.9) / (rH * 2.2);
      // الشمس.
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('الشمس', 'Sun'), cx, cy + 24, { align: 'center', color: '#ffd27a', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مدار الكوكب وكرة هيل حوله.
      var px = cx + a * S;
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.25)'; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, a * S, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(px, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(px, cy, rH * S, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(55,214,194,.10)'; ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,.75)'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('كرة هيل', 'Hill sphere'), px, cy - rH * S - 8, { align: 'center', color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // الحد المستقر (نصف كرة هيل).
      ctx.save(); ctx.beginPath(); ctx.arc(px, cy, rH * S / 2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(247,178,63,.5)'; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.restore();
      mHill.set(rH.toFixed(0));
      mR.set((rH / p.R).toFixed(0));
      mStable.set((rH / 2).toFixed(0));
      mMoon.set(p.id === 'earth' ? api.t('القمر على 384 ألف كم', 'the Moon at 384 thousand km') : api.t('لا قمر', 'no moon'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> لكل جسم نطاق نفوذ محدود. القمر داخل نطاق الأرض، وحدود النطاق تفسّر أين توجد الأقمار وأين لا توجد.', '<b>Takeaway:</b> Every body has a limited sphere of influence. The Moon is inside Earth sphere, and that boundary explains where moons exist and where they cannot.'));
  }
});
