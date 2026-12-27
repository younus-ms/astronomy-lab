// المحطة ٤٩ — الطيف الكهرومغناطيسي: مقياس واحد لكل الضوء
LAB.define({
  id: 'spectrum', num: 49, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'الطيف الكهرومغناطيسي', en: 'The electromagnetic spectrum' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'الضوء المرئي شريحة ضيقة بين 380 و750 نانومتر. كل ما نعرفه عن الكون يأتي عبر هذا الطيف الواسع: راديوهات وأشعة جاما.', en: 'Visible light is a narrow strip between 380 and 750 nanometres. Everything we know about the cosmos arrives through the far wider spectrum: radio to gamma rays.' },
  fact: { ar: 'العلاقة c = λν تحوّل الطول الموجي إلى تردد، وطاقة الفوتون E = hc/λ. لذلك كلما قصر الطول الموجي زادت الطاقة: فوتون جاما يحمل ملايين أضعاف فوتون الراديو. الغلاف الجوي يمنع معظم الطيف (أشعة إكس والجاما والأشعة تحت الحمراء البعيدة)، ولهذا نرسل تلسكوبات إلى الفضاء.', en: 'c = λν converts wavelength to frequency and E = hc/λ gives photon energy, so shorter wavelength means more energy: a gamma photon carries millions of times a radio photon. The atmosphere blocks most of the spectrum (X-rays, gamma rays, far infrared), which is why telescopes go to space.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 500 نانومتر: الضوء الأخضر، التردد 6×10¹⁴ هرتز. ضع 1 متر: موجة راديو بطاقة 10⁻⁶ إلكترون فولت.', en: '<b>Try this:</b> Set 500 nm: green light at 6×10¹⁴ Hz. Set 1 m: a radio wave at 10⁻⁶ eV.' },
  source: { label: 'Electromagnetic spectrum — c = λν and E = hc/λ', url: 'https://en.wikipedia.org/wiki/Electromagnetic_spectrum' },
  init: function (api) {
    var lam = 500;   // نانومتر
    var mF = api.metric({ label: { ar: 'التردد', en: 'Frequency' }, unit: 'Hz' });
    var mE = api.metric({ label: { ar: 'طاقة الفوتون', en: 'Photon energy' }, unit: 'eV' });
    var mBand = api.metric({ label: { ar: 'النطاق', en: 'Band' } });
    var mTemp = api.metric({ label: { ar: 'جسم يبلغ ذروته هنا', en: 'Body peaking here' }, unit: 'K' });
    api.ui.slider(api.panel, { label: { ar: 'الطول الموجي (نانومتر)', en: 'Wavelength (nm)' }, min: 0.1, max: 100000, step: 0.1, value: lam,
      format: function (v) { return v < 1000 ? v.toFixed(0) : LAB.sci(v, 0); }, oninput: function (v) { lam = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function band(l) {
      if (l < 0.01) return [api.t('أشعة جاما', 'gamma'), '#c58cf8'];
      if (l < 10) return [api.t('أشعة إكس', 'X-ray'), '#9a8cf8'];
      if (l < 380) return [api.t('فوق بنفسجي', 'ultraviolet'), '#7a6ad0'];
      if (l < 750) return [api.t('ضوء مرئي', 'visible'), '#5bd97a'];
      if (l < 1e6) return [api.t('تحت أحمر', 'infrared'), '#ef6472'];
      if (l < 1e9) return [api.t('ميكروويف', 'microwave'), '#f7b23f'];
      return [api.t('راديو', 'radio'), '#4aa8e0'];
    }
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // شريط طيفي لوغاريتمي من 0.01 نانومتر إلى 1 متر.
      var x0 = W * 0.08, x1 = W * 0.92, y = H * 0.45, hgt = H * 0.16;
      var lo = Math.log10(0.01), hi = Math.log10(1e9);
      function X(l) { return x0 + (Math.log10(l) - lo) / (hi - lo) * (x1 - x0); }
      var bands = [[0.01, 10, '#c58cf8'], [10, 380, '#9a8cf8'], [380, 750, '#5bd97a'], [750, 1e6, '#ef6472'], [1e6, 1e9, '#f7b23f']];
      // تدرج مرئي حقيقي داخل نطاق 380–750.
      for (var i = 0; i < bands.length; i++) {
        ctx.save();
        if (i === 2) {
          var grd = ctx.createLinearGradient(X(380), 0, X(750), 0);
          grd.addColorStop(0, '#6a4fbf'); grd.addColorStop(0.2, '#2a6ad0');
          grd.addColorStop(0.45, '#3fc46a'); grd.addColorStop(0.7, '#e8c93a'); grd.addColorStop(1, '#d8452c');
          ctx.fillStyle = grd;
        } else ctx.fillStyle = bands[i][2] + '55';
        ctx.fillRect(X(bands[i][0]), y, X(bands[i][1]) - X(bands[i][0]), hgt);
        ctx.restore();
        LAB.ctext(ctx, band((bands[i][0] + bands[i][1]) / 2)[0], (X(bands[i][0]) + X(bands[i][1])) / 2, y + hgt + 16,
          { align: 'center', color: 'rgba(200,220,240,.75)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // المؤشر.
      var mx = X(lam);
      ctx.save(); ctx.strokeStyle = api.C.amber; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(mx, y - 12); ctx.lineTo(mx, y + hgt + 6); ctx.stroke(); ctx.restore();
      // مقياس الأطوال أسفل الشريط.
      var ticks = [[0.01, '0.01 nm'], [1, '1 nm'], [100, '100 nm'], [1000, '1 µm'], [1e6, '1 mm'], [1e9, '1 m']];
      for (var k = 0; k < ticks.length; k++) {
        LAB.ctext(ctx, ticks[k][1], X(ticks[k][0]), y + hgt + 34, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9px system-ui,sans-serif' });
      }
      var f = 2.99792458e17 / lam;              // هرتز (λ بالنانومتر)
      var E = 1239.841984 / lam;                // eV
      var b = band(lam);
      mF.set(LAB.sci(f, 2));
      mE.set(E < 0.01 ? LAB.sci(E, 2) : E.toFixed(E < 1 ? 3 : 1));
      mBand.set(b[0]);
      mTemp.set(LAB.sci(2.897771955e6 / lam, 2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الضوء المرئي نافذة ضيقة في طيف واسع. كل نطاق يفتح نوعًا مختلفًا من الأجسام: الراديو للغاز البارد، جاما للعنيف.', '<b>Takeaway:</b> Visible light is a narrow window in a wide spectrum. Each band opens a different kind of object: radio for cold gas, gamma for violence.'));
  }
});
