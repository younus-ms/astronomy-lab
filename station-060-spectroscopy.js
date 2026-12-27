// المحطة ٦٠ — خطوط الطيف: بصمة العناصر
LAB.define({
  id: 'spectroscopy', num: 60, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'خطوط الطيف: بصمة العنصر', en: 'Spectral lines: the fingerprint of an element' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'كل عنصر يمتص ويصدر أطوالًا موجية محددة. سلسلة بالمر للهيدروجين: 656.3 و486.1 و434.0 و410.2 نانومتر.', en: 'Every element absorbs and emits specific wavelengths. The hydrogen Balmer series: 656.3, 486.1, 434.0 and 410.2 nm.' },
  fact: { ar: 'أطوال بالمر تُحسب من صيغة ريدبرغ: 1/λ = R(1/2² − 1/n²) حيث R = 1.09678×10⁷ م⁻¹ وn = 3، 4، 5، 6. لهذا تظهر نفس الخطوط في طيف أي جسم فيه هيدروجين، من مصباح في المعمل إلى مجرة على بعد مليارات السنين. هذه هي الطريقة التي عرفنا بها مما تتكوّن النجوم بلا أن نصل إليها.', en: 'The Balmer wavelengths follow the Rydberg formula: 1/λ = R(1/2² − 1/n²) with R = 1.09678×10⁷ m⁻¹ and n = 3, 4, 5, 6. So the same lines appear in any object containing hydrogen, from a lab lamp to a galaxy billions of light years away. This is how we know what stars are made of without reaching them.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك سلسلة n: الخطوط تقترب من 364.6 نانومتر (حد السلسلة). الخط الأحمر Hα هو أول ما يُرى.', en: '<b>Try this:</b> Step n: the lines crowd toward 364.6 nm, the series limit. Hα in the red is the first seen.' },
  source: { label: 'Balmer series — Rydberg formula', url: 'https://en.wikipedia.org/wiki/Balmer_series' },
  init: function (api) {
    var n = 3;
    var mLam = api.metric({ label: { ar: 'الطول الموجي', en: 'Wavelength' }, unit: 'nm' });
    var mName = api.metric({ label: { ar: 'الخط', en: 'Line' } });
    var mE = api.metric({ label: { ar: 'فرق الطاقة', en: 'Energy gap' }, unit: 'eV' });
    var mLimit = api.metric({ label: { ar: 'حد السلسلة', en: 'Series limit' }, unit: 'nm' });
    api.ui.slider(api.panel, { label: { ar: 'المستوى n', en: 'Level n' }, min: 3, max: 12, step: 1, value: n,
      format: function (v) { return 'n=' + v.toFixed(0); }, oninput: function (v) { n = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var R = 1.09677583e7;
    function lamOf(n) { return 1 / (R * (1 / 4 - 1 / (n * n))) * 1e9; }
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // شريط الطيف المرئي من 380 إلى 780 نانومتر بتدرج لوني حقيقي.
      var x0 = W * 0.08, x1 = W * 0.92, y = H * 0.34, hgt = H * 0.26;
      function X(l) { return x0 + (l - 380) / (780 - 380) * (x1 - x0); }
      var grd = ctx.createLinearGradient(x0, 0, x1, 0);
      [[0, '#6a4fbf'], [0.15, '#2a6ad0'], [0.35, '#3fc46a'], [0.6, '#e8c93a'], [0.85, '#d8452c'], [1, '#7a1a10']].forEach(function (s) {
        grd.addColorStop(s[0], s[1]);
      });
      ctx.save(); ctx.fillStyle = grd; ctx.fillRect(x0, y, x1 - x0, hgt); ctx.restore();
      // خطوط الامتصاص لسلسلة بالمر حتى n = 12.
      for (var k = 3; k <= 12; k++) {
        var l = lamOf(k);
        if (l < 380 || l > 780) continue;
        ctx.save();
        ctx.strokeStyle = 'rgba(6,10,18,' + (k === n ? 0.95 : 0.55) + ')';
        ctx.lineWidth = k === n ? 3 : 1.6;
        ctx.beginPath(); ctx.moveTo(X(l), y); ctx.lineTo(X(l), y + hgt); ctx.stroke();
        ctx.restore();
        LAB.ctext(ctx, k === n ? 'H' + ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ'][k - 3] : '', X(l), y - 8,
          { align: 'center', color: k === n ? api.C.amber : api.C.faint, font: '700 11px system-ui,sans-serif' });
      }
      // مقياس الطول الموجي.
      [400, 500, 600, 700].forEach(function (l) {
        LAB.ctext(ctx, String(l), X(l), y + hgt + 16, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('نانومتر', 'nanometres'), x1, y + hgt + 34, { align: 'right', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      var l0 = lamOf(n);
      mLam.set(l0.toFixed(1));
      mName.set('H' + ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ'][n - 3]);
      mE.set((1239.84 / l0).toFixed(2));
      mLimit.set((1 / (R * 0.25) * 1e9).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الخطوط ليست عشوائية بل محسوبة من مستويات الطاقة. هذا يجعل الطيف شهادة تركيب لا تحتاج وصولًا.', '<b>Takeaway:</b> Lines are not arbitrary but computed from energy levels, which makes a spectrum a composition certificate that needs no access.'));
  }
});
