// المحطة ٩٣ — المرشّحات: نطاقات الضوء
LAB.define({
  id: 'filters', num: 93, category: 'observing', icon: LAB.ICON.wave,
  title: { ar: 'المرشّحات: أي ضوء تتركه يدخل', en: 'Filters: choosing which light gets in' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'نظام UBVRI يقيس الضوء في خمسة نطاقات: U 365 و B 445 و V 551 و R 658 و I 806 نانومتر.', en: 'The UBVRI system measures light in five bands: U 365, B 445, V 551, R 658 and I 806 nm.' },
  fact: { ar: 'المرشّح ليس زينة: به تُبنى الأقدار القياسية والتصنيف الطيفي، وبه تُعزل خطوط الإصدار (Hα عند 656 نانومتر مثلًا) فيظهر السديم ولا تظهر النجوم. المرشّح الضيّق (عرض 3 نانومتر) يقلل ضوء السماء كثيرًا فيصبح التصوير من المدينة ممكنًا للسدم، لكنه لا يفيد المجرات لأن طيفها متصل.', en: 'A filter is not decoration: standard magnitudes and spectral classification are built on them, and narrow bands isolate emission lines (Hα at 656 nm, for example) so nebulae appear while stars fade. A narrow filter (3 nm wide) cuts sky glow enough to image nebulae from a city, though it does not help galaxies, whose spectra are continuous.' },
  tryThis: { ar: '<b>جرّب:</b> اختر Hα: يظهر السديم ويختفي معظم ضوء السماء. اختر V: أقدار قياسية لكن سماء المدينة تبقى.', en: '<b>Try this:</b> Pick Hα: the nebula stays and most sky glow goes. Pick V: standard magnitudes, but city glow remains.' },
  source: { label: 'Photometric system — UBVRI effective wavelengths', url: 'https://en.wikipedia.org/wiki/Photometric_system' },
  init: function (api) {
    var i = 2;
    var bands = [
      { n: 'U', c: 365, w: 66, ar: 'فوق بنفسجي', en: 'ultraviolet' },
      { n: 'B', c: 445, w: 94, ar: 'أزرق', en: 'blue' },
      { n: 'V', c: 551, w: 88, ar: 'مرئي (أخضر)', en: 'visual (green)' },
      { n: 'R', c: 658, w: 138, ar: 'أحمر', en: 'red' },
      { n: 'I', c: 806, w: 149, ar: 'تحت أحمر قريب', en: 'near infrared' },
      { n: 'Hα', c: 656, w: 3, ar: 'خط الهيدروجين', en: 'hydrogen line' },
      { n: 'OIII', c: 501, w: 3, ar: 'خط الأكسجين', en: 'oxygen line' }
    ];
    var mUse = api.metric({ label: { ar: 'يفيد في', en: 'Best for' } });
    var mSky = api.metric({ label: { ar: 'خفض ضوء السماء', en: 'Sky cut' }, unit: '×' });
    var mWidth = api.metric({ label: { ar: 'عرض النطاق', en: 'Bandwidth' }, unit: 'nm' });
    var mColor = api.metric({ label: { ar: 'اللون', en: 'Colour' } });
    api.ui.slider(api.panel, { label: { ar: 'المرشّح', en: 'Filter' }, min: 0, max: bands.length - 1, step: 1, value: i,
      format: function (v) { return bands[v].n; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var x0 = W * 0.08, x1 = W * 0.92, y = H * 0.38, hgt = H * 0.22;
      function X(l) { return x0 + (l - 300) / (1000 - 300) * (x1 - x0); }
      var grd = ctx.createLinearGradient(x0, 0, x1, 0);
      [[0, '#3a2a80'], [0.15, '#4a3aa0'], [0.3, '#2a6ad0'], [0.45, '#3fc46a'], [0.62, '#e8c93a'], [0.8, '#d8452c'], [1, '#3a0f0a']].forEach(function (s) { grd.addColorStop(s[0], s[1]); });
      ctx.save(); ctx.fillStyle = grd; ctx.fillRect(x0, y, x1 - x0, hgt); ctx.restore();
      // نطاقات المرشّحات.
      for (var k = 0; k < bands.length; k++) {
        var b = bands[k], active = k === i;
        var bx0 = X(b.c - b.w / 2), bx1 = X(b.c + b.w / 2);
        ctx.save();
        ctx.fillStyle = active ? 'rgba(55,214,194,.30)' : 'rgba(240,246,255,.08)';
        ctx.fillRect(bx0, y - 6, Math.max(2, bx1 - bx0), hgt + 12);
        ctx.strokeStyle = active ? api.C.teal : 'rgba(240,246,255,.35)';
        ctx.lineWidth = active ? 2 : 1;
        ctx.strokeRect(bx0, y - 6, Math.max(2, bx1 - bx0), hgt + 12);
        ctx.restore();
        LAB.ctext(ctx, b.n, (bx0 + bx1) / 2, y - 14, { align: 'center', color: active ? api.C.teal : api.C.muted, font: '700 10px system-ui,sans-serif' });
      }
      [400, 500, 600, 700, 800, 900].forEach(function (l) {
        LAB.ctext(ctx, String(l), X(l), y + hgt + 16, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('نانومتر', 'nanometres'), x1, y + hgt + 32, { align: 'right', color: api.C.faint, font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      var b2 = bands[i];
      mUse.set(b2.n === 'Hα' ? api.t('السدم الانبعاثية من المدينة', 'emission nebulae from a city') : b2.n === 'OIII' ? api.t('الكواكب الكوكبية', 'planetary nebulae') : b2.n === 'U' ? api.t('النجوم الساخنة', 'hot stars') : api.t('أقدار قياسية', 'standard magnitudes'));
      mSky.set((120 / b2.w).toFixed(0));
      mWidth.set(String(b2.w));
      mColor.set(api.t(b2.ar, b2.en));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المرشّح يختار سؤالًا: الأقدار أم خط إصدار معيّن. المرشّح الضيّق يشتري التباين ويخسر الضوء.', '<b>Takeaway:</b> A filter picks the question: standard magnitudes or one emission line. Narrow filters buy contrast and lose light.'));
  }
});
