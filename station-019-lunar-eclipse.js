// المحطة ١٩ — خسوف القمر: ظل الأرض ومخروطه
LAB.define({
  id: 'lunar-eclipse', num: 19, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'خسوف القمر: ظل الأرض', en: 'A lunar eclipse: Earth shadow' },
  subtitle: { ar: 'الكسوف', en: 'Eclipses' },
  card: { ar: 'خسوف القمر يحدث عندما يدخل القمر ظل الأرض. ظل الأرض أكبر من القمر، فالخسوف الكلي يستمر ساعة أو أكثر بخلاف كسوف الشمس.', en: 'A lunar eclipse happens when the Moon enters Earth shadow. That shadow is much larger than the Moon, so totality lasts an hour or more, unlike a solar eclipse.' },
  fact: { ar: 'ظل الأرض مخروط طوله نحو 1.4 مليون كم، ونصف قطره عند بعد القمر نحو 9,200 كم: أي نحو 2.6 ضعف قطر القمر. لذلك يستغرق عبور القمر للظل ساعات، والكسوف الكلي يمكن أن يدوم 107 دقائق. لون القمر في الخسوف أحمر لأن ضوء الشمس ينكسر في غلاف الأرض الجوي ويتشتت الأزرق.', en: 'Earth shadow is a cone about 1.4 million km long, with a radius of roughly 9,200 km at the Moon distance: about 2.6 times the Moon diameter. Crossing it takes hours, and totality can last 107 minutes. The Moon turns red because sunlight refracts through Earth atmosphere and the blue is scattered out.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك موقع القمر في مساره: الخسوف الكلي يحدث فقط إذا مرّ داخل الظل الكامل (الأمبرا).', en: '<b>Try this:</b> Move the Moon along its path: a total eclipse only happens if it passes inside the umbra.' },
  source: { label: 'Lunar eclipse — umbra radius at the Moon', url: 'https://en.wikipedia.org/wiki/Lunar_eclipse' },
  init: function (api) {
    var off = 0.2;   // إزاحة مسار القمر عن مركز الظل بوحدات نصف قطر الظل
    var mR = api.metric({ label: { ar: 'نصف قطر الظل عند القمر', en: 'Umbra radius at the Moon' }, unit: 'km' });
    var mKind = api.metric({ label: { ar: 'نوع الخسوف', en: 'Eclipse type' } });
    var mDur = api.metric({ label: { ar: 'مدة الكلية (تقدير)', en: 'Totality (estimate)' }, unit: 'min' });
    var mSpeed = api.metric({ label: { ar: 'سرعة القمر', en: 'Moon speed' }, unit: 'km/s' });
    api.ui.slider(api.panel, { label: { ar: 'إزاحة المسار عن مركز الظل', en: 'Path offset from shadow centre' }, min: 0, max: 1.6, step: 0.01, value: off,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { off = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var Rs = 6371, Ds = 149600000, Rm = 1737, dMoon = 384400;
      // نصف قطر ظل الأرض عند بعد القمر: من هندسة المخروط المشابه،
      // r = Re − (d/Ds)·(Rsun − Re). النتيجة نحو 4,600 كم.
      var umbra = Rs - (dMoon / Ds) * (696000 - Rs);
      var Rmoon = Rm;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var scale = Math.min(W, H) * 0.36 / umbra;
      var cx = W * 0.5, cy = H * 0.5;
      // الظل الكامل والشبه ظل.
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, umbra * scale, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(40,30,45,.85)'; ctx.fill();
      ctx.strokeStyle = 'rgba(200,150,160,.5)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, (umbra + 1800) * scale, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(140,120,160,.3)'; ctx.setLineDash([4, 4]); ctx.stroke();
      ctx.restore();
      // مسار القمر: خط أفقي بإزاحة.
      var yOff = off * umbra * scale;
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.35)'; ctx.setLineDash([5, 5]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(20, cy + yOff); ctx.lineTo(W - 20, cy + yOff); ctx.stroke(); ctx.restore();
      // موضع القمر الحالي: نصف القطر إلى أقصى اليسار.
      var moonX = cx - umbra * scale * 1.15;
      ctx.save();
      ctx.beginPath(); ctx.arc(moonX, cy + yOff, Rmoon * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#cfc9bd'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('ظل الأرض (أمبرا)', 'Earth umbra'), cx, cy - umbra * scale - 8, { align: 'center', color: 'rgba(220,180,190,.85)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('القمر', 'Moon'), moonX, cy + yOff + Rmoon * scale + 14, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var inside = off < (umbra - Rmoon) / umbra;
      var partial = off < (umbra + Rmoon) / umbra;
      // مدة الكلية: المسافة التي يقطعها القمر داخل الظل ÷ سرعته المدارية.
      var chord = inside ? 2 * Math.sqrt(Math.max(0, (umbra - Rmoon) * (umbra - Rmoon) - Math.pow(off * umbra, 2))) : 0;
      var v = 2 * Math.PI * dMoon / (27.3217 * 86400);
      mR.set(umbra.toFixed(0));
      mKind.set(inside ? api.t('كلي', 'total') : partial ? api.t('جزئي', 'partial') : api.t('لا خسوف', 'no eclipse'));
      mDur.set((chord / v / 60).toFixed(0));
      mSpeed.set(v.toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> ظل الأرض عند القمر أوسع من القمر نفسه، فخسوفه بطيء وطويل ولونه أحمر من انكسار غلافنا الجوي.', '<b>Takeaway:</b> Earth shadow at the Moon is wider than the Moon itself, so its eclipse is slow and long, and the red comes from our own atmosphere.'));
  }
});
