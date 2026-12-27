// المحطة ٥٧ — الزيغ الكروي: المرآة الكروية لا تجمع الضوء في نقطة
LAB.define({
  id: 'aberrations', num: 57, category: 'light', icon: LAB.ICON.scope,
  title: { ar: 'الزيغ الكروي واللوني', en: 'Spherical and chromatic aberration' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'المرآة الكروية تجمع الأشعة الطرفية أقرب من المركزية، فتتكوّن بقعة بدل نقطة. المرآة القطعية تُصلح ذلك.', en: 'A spherical mirror focuses edge rays closer than central ones, making a blur instead of a point. A parabolic mirror fixes it.' },
  fact: { ar: 'الزيغ الكروي: البعد البؤري للأشعة عند ارتفاع h يساوي f − h²/(4f) تقريبًا، فيتوزع التركيز على طول f²/(4f). كلما كبرت الفتحة بالنسبة للبعد البؤري (f/D صغير) زادت البقعة. لهذا تُصنع المرايا الرئيسية قطعية، ولهذا كانت التلسكوبات القديمة طويلة البؤرة (f/15) لتقليل الزيغ. الزيغ اللوني مشكلة العدسات: معامل الانكسار يعتمد على الطول الموجي، فالأزرق يتركّز أقرب من الأحمر.', en: 'Spherical aberration: focal length for a ray at height h is about f − h²/(4f), so the focus spreads along that range. The faster the optics (small f/D), the larger the blur. That is why primary mirrors are parabolic and why old refractors were long (f/15). Chromatic aberration is the lens problem: the refractive index depends on wavelength, so blue focuses nearer than red.' },
  tryThis: { ar: '<b>جرّب:</b> غيّر f/D من 15 إلى 4: البقعة تتضخم بسرعة. أضف تصحيحًا: النقطة تعود.', en: '<b>Try this:</b> Change f/D from 15 to 4: the blur grows fast. Switch on correction: the point returns.' },
  source: { label: 'Spherical aberration — longitudinal focus shift', url: 'https://en.wikipedia.org/wiki/Spherical_aberration' },
  init: function (api) {
    var fr = 6, corr = false;
    var mBlur = api.metric({ label: { ar: 'قطر البقعة', en: 'Blur diameter' }, unit: 'mm' });
    var mSpot = api.metric({ label: { ar: 'على المستشعر', en: 'On the sensor' }, unit: 'µm' });
    var mF = api.metric({ label: { ar: 'البعد البؤري', en: 'Focal length' }, unit: 'mm' });
    var mState = api.metric({ label: { ar: 'التصحيح', en: 'Correction' } });
    api.ui.slider(api.panel, { label: { ar: 'الفتحة النسبية f/D', en: 'Focal ratio f/D' }, min: 3, max: 20, step: 0.1, value: fr,
      format: function (v) { return 'f/' + v.toFixed(1); }, oninput: function (v) { fr = v; draw(); } });
    api.ui.toggle(api.panel, { label: { ar: 'مرآة قطعية (تصحيح)', en: 'Parabolic mirror' }, value: false,
      onLabel: { ar: 'مصحّحة', en: 'corrected' }, offLabel: { ar: 'كروية', en: 'spherical' },
      onchange: function (v) { corr = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var D = 200, f = fr * D;       // مم
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.16, cy = H * 0.5;
      var Sx = (W * 0.78) / f, Sy = Math.min(H * 0.42, D * 0.5) / (D / 2);
      // المرآة.
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.7)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy - D / 2 * Sy); ctx.lineTo(cx, cy + D / 2 * Sy); ctx.stroke(); ctx.restore();
      // الأشعة المتوازية وتركيزها.
      var hs = [-1, -0.7, -0.35, 0, 0.35, 0.7, 1];
      var minF = Infinity, maxF = 0;
      for (var i = 0; i < hs.length; i++) {
        var h = hs[i] * D / 2;
        // موضع التركيز: كروية = f − h²/(4f)؛ قطعية = f.
        var fi = corr ? f : f - (h * h) / (4 * f);
        minF = Math.min(minF, fi); maxF = Math.max(maxF, fi);
        var y0 = cy + h * Sy;
        var x1 = cx + fi * Sx;
        ctx.save();
        ctx.strokeStyle = i % 2 ? 'rgba(55,214,194,.75)' : 'rgba(247,178,63,.75)';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(cx, y0); ctx.lineTo(x1, cy); ctx.stroke();
        // استمرار الشعاع بعد التركيز.
        ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(cx + f * Sx, cy - h * Sy * 0.8); ctx.stroke();
        ctx.restore();
      }
      // المستوى البؤري.
      var xf = cx + f * Sx;
      ctx.save(); ctx.strokeStyle = 'rgba(154,140,248,.6)'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(xf, cy - D / 2 * Sy); ctx.lineTo(xf, cy + D / 2 * Sy); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('المستوى البؤري', 'focal plane'), xf, cy - D / 2 * Sy - 8, { align: 'center', color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var blur = (maxF - minF) * (D / 2) / f;   // قطر البقعة تقريبًا (مم)
      mBlur.set(blur.toFixed(2));
      mSpot.set((blur * 1000 / 3).toFixed(0));
      mF.set(f.toFixed(0));
      mState.set(corr ? api.t('قطعية: بلا زيغ', 'parabolic: none') : api.t('كروية: زيغ', 'spherical: aberration'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> كلما كان التلسكوب أسرع (f صغير) كبر الزيغ الكروي. الشكل القطعي ليس تحسينًا تجميليًا بل شرط لجمع الضوء في نقطة.', '<b>Takeaway:</b> The faster the optics, the larger the spherical blur. A parabolic figure is not cosmetic but the condition for gathering light into a point.'));
  }
});
