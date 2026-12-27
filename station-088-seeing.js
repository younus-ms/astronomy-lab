// المحطة ٨٨ — الرؤية والشفافية: حالة السماء الليلة
LAB.define({
  id: 'seeing', num: 88, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'الرؤية والشفافية', en: 'Seeing and transparency' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'الرؤية هي حِدّة الصورة (1–3 ثانية قوسية عادة)، والشفافية هي نقاء الهواء. الأولى تحدد التفصيل، والثانية تحدد القدر المحدّ.', en: 'Seeing is image sharpness (typically 1–3 arcseconds); transparency is air clarity. The first limits detail, the second limits how faint you reach.' },
  fact: { ar: 'الرؤية تنتج عن خلايا الهواء المتحركة؛ تقاس بعرض نصف الحد الأقصى لصورة نجم (FWHM). 1″ ممتازة، 2″ متوسطة، 4″ سيئة. التلسكوب الأكبر من 15 سم نادرًا ما يستفيد من حدّه النظري بسبب الرؤية. الشفافية تعتمد على الرطوبة والغبار والدخان: تقلل القدر المحدّ بمقدار يصل إلى قدرين، ولا يظهر ذلك في حدّة الصورة.', en: 'Seeing comes from moving air cells and is measured as the full width at half maximum of a star image: 1″ excellent, 2″ average, 4″ poor. Telescopes larger than about 15 cm rarely reach their theoretical limit because of seeing. Transparency depends on humidity, dust and smoke: it can cost up to two magnitudes of limiting magnitude without touching sharpness.' },
  tryThis: { ar: '<b>جرّب:</b> رؤية 4″: التفصيل 4″ مهما كبرت الفتحة. شفافية 60%: القدر المحدّ ينخفض 1.1 قدر.', en: '<b>Try this:</b> Seeing 4″: detail stays at 4″ whatever the aperture. Transparency 60%: the limit drops 1.1 magnitudes.' },
  source: { label: 'Astronomical seeing — FWHM in arcseconds', url: 'https://en.wikipedia.org/wiki/Astronomical_seeing' },
  init: function (api) {
    var seeing = 2, trans = 90, D = 200;
    var mRes = api.metric({ label: { ar: 'التفصيل الفعلي', en: 'Actual detail' }, unit: '″' });
    var mLim = api.metric({ label: { ar: 'القدر المحدّ', en: 'Limiting magnitude' } });
    var mTheory = api.metric({ label: { ar: 'الحد النظري', en: 'Theoretical limit' }, unit: '″' });
    var mVerdict = api.metric({ label: { ar: 'الحكم', en: 'Verdict' } });
    api.ui.slider(api.panel, { label: { ar: 'الرؤية (ثانية قوسية)', en: 'Seeing (arcsec)' }, min: 0.5, max: 6, step: 0.1, value: seeing,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { seeing = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الشفافية (%)', en: 'Transparency (%)' }, min: 30, max: 100, step: 1, value: trans,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { trans = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الفتحة (مم)', en: 'Aperture (mm)' }, min: 50, max: 500, step: 10, value: D,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { D = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // صورة نجم: بقعة بحجم الرؤية، وفيها قرص إيري نظري.
      var cx = W * 0.5, cy = H * 0.5;
      var R = Math.min(W, H) * 0.08 * seeing;
      var grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(6, R * 2.4));
      grd.addColorStop(0, 'rgba(240,246,255,' + (0.35 + 0.6 * trans / 100) + ')');
      grd.addColorStop(0.4, 'rgba(160,200,240,.35)');
      grd.addColorStop(1, 'rgba(5,10,20,0)');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, cy, Math.max(6, R * 2.4), 0, Math.PI * 2); ctx.fill();
      // حلقة توضح حجم الرؤية.
      ctx.save(); ctx.strokeStyle = 'rgba(247,178,63,.55)'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(6, R), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('حجم الرؤية', 'seeing disc'), cx, cy + Math.max(6, R) + 18,
        { align: 'center', color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var theory = 116 / D;
      mRes.set(Math.max(seeing, theory).toFixed(2));
      mTheory.set(theory.toFixed(2));
      // القدر المحدّ: فتحة + شفافية.
      mLim.set((2.5 * Math.log10(D / 7) + 6.5 + 1.5 - (1 - trans / 100) * 3.5).toFixed(1));
      mVerdict.set(seeing < 1.5 ? api.t('ليلة ممتازة', 'excellent night') : seeing < 2.5 ? api.t('ليلة متوسطة', 'average night') : api.t('ليلة سيئة', 'poor night'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> السماء جزء من الجهاز البصري. لا فائدة من مرآة أكبر إذا كانت الرؤية 4″، ولا من سماء صافية إذا كان الهواء مغبرًا.', '<b>Takeaway:</b> The sky is part of the optics. A bigger mirror gains nothing at 4″ seeing, and clear air is worth nothing if it is dusty.'));
  }
});
