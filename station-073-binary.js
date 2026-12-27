// المحطة ٧٣ — النجوم المزدوجة: الكتلة من المدار
LAB.define({
  id: 'binary', num: 73, category: 'stars', icon: LAB.ICON.orbit,
  title: { ar: 'النجوم المزدوجة: كيف نزن النجوم؟', en: 'Binary stars: how stars are weighed' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'قانون كبلر الثالث بصيغته الكاملة: M₁ + M₂ = a³/P² (بالشمس والسنة والوحدة الفلكية). كل كتلة نجمية في الفلك تقريبًا جاءت من مدار.', en: 'Kepler third law in full: M₁ + M₂ = a³/P² in solar masses, years and AU. Almost every stellar mass in astronomy comes from an orbit.' },
  fact: { ar: 'لأن الجاذبية متبادلة، يدور النجمان حول مركز كتلتهما بنفس الدورة، ونسبة نصفَي المحورين تعطي نسبة الكتلتين. القياس من منحنى السرعة الشعاعية: انزياح الخطوط يعطي السرعة، والسرعة والدورة يعطيان نصف المحور. بهذه الطريقة عرفنا أن النجوم تتراوح بين 0.08 و150 كتلة شمسية، وأن حدّ الاندماج 0.08.', en: 'Because gravity is mutual, both stars circle the barycentre with the same period and the ratio of their semi-major axes gives the mass ratio. Measurement comes from the radial velocity curve: line shifts give velocity, velocity and period give the semi-major axis. This is how we know stars run from 0.08 to about 150 solar masses, and that 0.08 is the fusion threshold.' },
  tryThis: { ar: '<b>جرّب:</b> ضع a = 1 و P = 1: الكتلة الكلية 1. ضاعف a إلى 2 مع نفس P: الكتلة تصبح 8.', en: '<b>Try this:</b> Set a = 1, P = 1: total mass 1. Double a to 2 at the same P: mass becomes 8.' },
  source: { label: 'Binary star — Kepler third law gives stellar masses', url: 'https://en.wikipedia.org/wiki/Binary_star' },
  init: function (api) {
    var a = 1, P = 1, q = 1;   // AU، سنة، نسبة الكتلة
    var mTot = api.metric({ label: { ar: 'الكتلة الكلية', en: 'Total mass' }, unit: 'شمس' });
    var m1 = api.metric({ label: { ar: 'النجم الأول', en: 'Star 1' }, unit: 'شمس' });
    var m2 = api.metric({ label: { ar: 'النجم الثاني', en: 'Star 2' }, unit: 'شمس' });
    var mV = api.metric({ label: { ar: 'سرعة مدارية', en: 'Orbital speed' }, unit: 'km/s' });
    api.ui.slider(api.panel, { label: { ar: 'نصف المحور a (AU)', en: 'Semi-major a (AU)' }, min: 0.05, max: 20, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { a = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الدورة P (سنة)', en: 'Period P (years)' }, min: 0.01, max: 50, step: 0.01, value: P,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { P = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'نسبة الكتلة m₂/m₁', en: 'Mass ratio m₂/m₁' }, min: 0.1, max: 10, step: 0.1, value: q,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { q = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var M = a * a * a / (P * P);
      var m2v = M * q / (1 + q), m1v = M / (1 + q);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // المدارات حول مركز الكتلة.
      var cx = W * 0.5, cy = H * 0.5, S = Math.min(W * 0.36, H * 0.40) / a;
      var r1 = a * q / (1 + q), r2 = a / (1 + q);
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.28)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(cx, cy, r1 * S, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r2 * S, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = api.C.amber;
      ctx.beginPath(); ctx.arc(cx - r1 * S, cy, Math.max(4, Math.min(18, 6 * Math.cbrt(m1v))), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = api.C.blue;
      ctx.beginPath(); ctx.arc(cx + r2 * S, cy, Math.max(4, Math.min(18, 6 * Math.cbrt(m2v))), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = api.C.teal; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx + 8, cy); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy + 8); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('مركز الكتلة', 'barycentre'), cx, cy - 14, { align: 'center', color: api.C.teal, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mTot.set(M.toFixed(2)); m1.set(m1v.toFixed(2)); m2.set(m2v.toFixed(2));
      // سرعة النجم الأول: محيط مداره ÷ الدورة.
      mV.set((2 * Math.PI * r1 * 1.496e8 / (P * 3.15576e7)).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> لا يمكن وزن نجم منفرد. الوزن يحتاج مدارًا: الدورة والمسافة يعطيان الكتلة الكلية، ونسبة السرعتين تعطي النسبة.', '<b>Takeaway:</b> A lone star cannot be weighed. Weighing needs an orbit: period and separation give total mass, and the speed ratio gives the split.'));
  }
});
