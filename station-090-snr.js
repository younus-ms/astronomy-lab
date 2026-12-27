// المحطة ٩٠ — زمن التعريض ونسبة الإشارة إلى الضجيج
LAB.define({
  id: 'snr', num: 90, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'التعريض ونسبة الإشارة إلى الضجيج', en: 'Exposure and signal-to-noise' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'الإشارة تزيد خطيًا مع الزمن، والضجيج الجذري يزيد بجذر الزمن. لذلك SNR ∝ √t: أربعة أضعاف الزمن تعطي ضعف النقاء فقط.', en: 'Signal grows linearly with time while photon noise grows as its square root, so SNR ∝ √t: four times the exposure buys only twice the quality.' },
  fact: { ar: 'SNR = S/√(S + B + R²) حيث S عدد الفوتونات من الجرم، B من السماء، R ضجيج القراءة. عند التعريضات الطويلة يغلب ضجيج السماء، وتصبح الحصيلة SNR ∝ √t فقط. هذا هو السبب الحقيقي الذي يجعل التصوير الفلكي يتراكم عشرات الصور بدل صورة واحدة طويلة: التكديس (stacking) يقلل الضجيج بنفس القانون.', en: 'SNR = S/√(S + B + R²) with S photons from the object, B from the sky and R the read noise. In long exposures sky noise dominates and SNR grows only as √t. That is the real reason astrophotography stacks dozens of frames instead of taking one long one: stacking follows the same law.' },
  tryThis: { ar: '<b>جرّب:</b> ضاعف الزمن: SNR يزيد 1.41 مرة. لتحسينه 10 أضعاف تحتاج 100 ضعف الزمن.', en: '<b>Try this:</b> Double the exposure: SNR rises 1.41 times. Ten times the SNR needs 100 times the time.' },
  source: { label: 'Signal-to-noise ratio — Poisson noise and stacking', url: 'https://en.wikipedia.org/wiki/Signal-to-noise_ratio' },
  init: function (api) {
    var t = 60, sky = 20, rn = 3;
    var mSNR = api.metric({ label: { ar: 'نسبة الإشارة/الضجيج', en: 'SNR' } });
    var mFrames = api.metric({ label: { ar: 'صور لازمة لـ10', en: 'Frames for SNR 10' } });
    var mVis = api.metric({ label: { ar: 'الجرم يُرى؟', en: 'Object visible?' } });
    var mSky = api.metric({ label: { ar: 'ضجيج السماء/ث', en: 'Sky counts/s' }, unit: 'e⁻' });
    api.ui.slider(api.panel, { label: { ar: 'زمن التعريض (ثانية)', en: 'Exposure (s)' }, min: 1, max: 3600, step: 1, value: t,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { t = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'سطوع السماء (e⁻/ث)', en: 'Sky brightness (e⁻/s)' }, min: 1, max: 200, step: 1, value: sky,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { sky = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'ضجيج القراءة (e⁻)', en: 'Read noise (e⁻)' }, min: 0.5, max: 20, step: 0.5, value: rn,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { rn = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var srcRate = 8;   // إلكترون/ث من الجرم
    function snr(tt) { var S = srcRate * tt, B = sky * tt; return S / Math.sqrt(S + B + rn * rn); }
    function draw() {
      var P = api.plot({ xlo: 1, xhi: 3600, ylo: 0, yhi: 120, xlog: true, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('زمن التعريض (ثانية)', 'exposure (s)'), ylab: api.t('SNR', 'SNR') });
      P.curve(function (x) { return snr(x); }, { from: 1, to: 3600, samples: 300, color: api.C.teal, width: 2.4 });
      P.hline(5, { color: 'rgba(239,100,114,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('حد الكشف 5', 'detection 5'), P.gx0 + 8, P.Y(5) - 5, { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.hline(10, { color: 'rgba(90,217,122,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('جيد 10', 'good 10'), P.gx0 + 8, P.Y(10) - 5, { color: api.C.green, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(t, snr(t), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var s = snr(t);
      mSNR.set(s.toFixed(1));
      // عدد الصور للوصول إلى SNR 10 بنفس زمن التعريض.
      mFrames.set(s > 0 ? Math.ceil(Math.pow(10 / s, 2)) : '—');
      mVis.set(s > 10 ? api.t('واضح', 'clear') : s > 5 ? api.t('بالكاد', 'marginal') : api.t('غير مرئي', 'not visible'));
      mSky.set(String(sky));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الضجيج يتبع الجذر التربيعي، فيصبح الزمن الطويل مكلفًا. التكديس والسماء المظلمة أرخص من مضاعفة التعريض.', '<b>Takeaway:</b> Noise follows a square root, so long exposures get expensive. Stacking and a darker sky are cheaper than doubling the exposure.'));
  }
});
