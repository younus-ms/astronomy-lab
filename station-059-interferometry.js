// المحطة ٥٩ — التداخل: تلسكوب بحجم المسافة بين مرآتين
LAB.define({
  id: 'interferometry', num: 59, category: 'light', icon: LAB.ICON.scope,
  title: { ar: 'التداخل: مسافة بدل قطر', en: 'Interferometry: distance instead of diameter' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'تلسكوبان متباعدان يفصلان تفصيلًا يعادل تلسكوبًا واحدًا قطره المسافة بينهما: θ = λ/B.', en: 'Two separated telescopes resolve detail like one mirror as wide as their separation: θ = λ/B.' },
  fact: { ar: 'التداخل يقيس طور الموجة الواصلة إلى موقعين، فيحصل على دقة تعادل قطر المسافة B. مصفوفة VLT في تشيلي تعطي خط أساس 200 متر، أي فصل 0.001″ عند 550 نانومتر — أفضل من أي تلسكوب مفرد. الثمن: تحتاج ضوءًا كافيًا من جسم لامع، ولا تعطي صورة كاملة بل هامش تداخل. هذا ما استُخدم لقياس أقطار النجوم أول مرة.', en: 'Interferometry compares the phase arriving at two sites, giving resolution set by the baseline B. The VLT array reaches a 200 m baseline, about 0.001″ at 550 nm, better than any single telescope. The price: it needs a bright source and yields fringes rather than a full image. This is how stellar diameters were first measured.' },
  tryThis: { ar: '<b>جرّب:</b> زد المسافة بين المرآتين: الفصل يتحسّن خطيًا. غيّر الطول الموجي: الأحمر يفصل أقل.', en: '<b>Try this:</b> Increase the separation: resolution improves linearly. Go red: worse resolution.' },
  source: { label: 'Astronomical interferometry — resolution λ/B', url: 'https://en.wikipedia.org/wiki/Astronomical_interferometer' },
  init: function (api) {
    var B = 100, lam = 550;
    var mTheta = api.metric({ label: { ar: 'زاوية الفصل', en: 'Resolution' }, unit: '″' });
    var mEquiv = api.metric({ label: { ar: 'يعادل تلسكوبًا بـ', en: 'Equivalent aperture' }, unit: 'm' });
    var mFringe = api.metric({ label: { ar: 'تباعد الهامش', en: 'Fringe spacing' }, unit: '″' });
    var mStar = api.metric({ label: { ar: 'يفصل نجمًا قطره', en: 'Resolves a star of' }, unit: 'R☉' });
    api.ui.slider(api.panel, { label: { ar: 'المسافة بين المرآتين (م)', en: 'Baseline (m)' }, min: 1, max: 400, step: 1, value: B,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { B = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الطول الموجي (نانومتر)', en: 'Wavelength (nm)' }, min: 400, max: 1000, step: 10, value: lam,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { lam = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var theta = lam * 1e-9 / B * 206265;      // ثانية قوسية
      // رسم هامش التداخل: شدة = cos²(π B θ / λ) — نرسمها كأشرطة أفقية.
      var y0 = H * 0.22, y1 = H * 0.62;
      var n = 400;
      for (var i = 0; i < n; i++) {
        var u = (i / n - 0.5) * 2;                       // -1..1 في وحدات λ/B
        var inten = Math.pow(Math.cos(Math.PI * u * 1), 2);
        ctx.save();
        ctx.fillStyle = 'rgba(240,246,255,' + (0.08 + 0.92 * inten) + ')';
        ctx.fillRect(W * 0.08 + i / n * W * 0.84, y0, W * 0.84 / n + 1, y1 - y0);
        ctx.restore();
      }
      // تلسكوبان.
      var ty = H * 0.80;
      ctx.save(); ctx.fillStyle = api.C.teal;
      ctx.beginPath(); ctx.arc(W * 0.30, ty, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(W * 0.70, ty, 9, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(247,178,63,.7)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(W * 0.30, ty); ctx.lineTo(W * 0.70, ty); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('خط الأساس B', 'baseline B'), W * 0.5, ty + 22, { align: 'center', color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('هامش التداخل: تباين الضوء بين المرآتين', 'interference fringes: the light varies between the two telescopes'),
        W * 0.5, y0 - 12, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mTheta.set(theta.toFixed(4));
      mEquiv.set(B.toFixed(0));
      mFringe.set(theta.toFixed(4));
      // قطر نجم يمكن فصله عند 10 فرستك: θ(rad) × d = 2R → R/R☉.
      var Rstar = theta / 206265 * 10 * 3.0857e16 / 6.957e8;
      mStar.set(Rstar.toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الدقة تأتي من المسافة بين المرايا لا من حجمها. لهذا تُدمج تلسكوبات متباعدة في مصفوفة واحدة.', '<b>Takeaway:</b> Resolution comes from the spacing of the mirrors, not their size. That is why distant telescopes are combined into one array.'));
  }
});
