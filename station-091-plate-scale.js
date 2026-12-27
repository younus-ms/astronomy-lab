// المحطة ٩١ — المقياس اللوحي: كم ثانية قوسية في كل بكسل
LAB.define({
  id: 'plate-scale', num: 91, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'المقياس اللوحي: ثانية قوسية لكل بكسل', en: 'Plate scale: arcseconds per pixel' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'المقياس = 206265 × حجم البكسل ÷ البعد البؤري. بكسل 3.76 ميكرون على 1200 مم يعطي 0.65″/بكسل.', en: 'Scale = 206265 × pixel size ÷ focal length. A 3.76 µm pixel on 1200 mm gives 0.65″ per pixel.' },
  fact: { ar: 'المعامل 206265 هو عدد الثواني القوسية في الراديان. القاعدة العملية: المقياس المثالي نحو ثلث الرؤية، فإذا كانت الرؤية 2″ يكون 0.7″/بكسل مناسبًا. أقل من ذلك «تكبير مفرط» (oversampling) لا يضيف تفصيلًا بل يزيد الضجيج لكل بكسل، وأكثر منه «تكبير ناقص» يضيّع التفصيل.', en: 'The 206265 factor is arcseconds per radian. The working rule: sample about a third of the seeing, so 0.7″/px suits 2″ seeing. Finer is oversampling, which adds noise per pixel without detail; coarser is undersampling, which throws detail away.' },
  tryThis: { ar: '<b>جرّب:</b> 400 مم و3.76 ميكرون: 1.94″ (ناقص). 2000 مم: 0.39″ (مفرط مع رؤية 2″).', en: '<b>Try this:</b> 400 mm at 3.76 µm gives 1.94″ (undersampled). 2000 mm gives 0.39″ (oversampled at 2″ seeing).' },
  source: { label: 'Plate scale — 206265 × pixel / focal length', url: 'https://en.wikipedia.org/wiki/Plate_scale' },
  init: function (api) {
    var fl = 1200, px = 3.76, seeing = 2, w = 4144;
    var mScale = api.metric({ label: { ar: 'المقياس', en: 'Plate scale' }, unit: '″/بكسل' });
    var mFov = api.metric({ label: { ar: 'مجال الصورة', en: 'Image field' }, unit: '°' });
    var mVerdict = api.metric({ label: { ar: 'التقييم', en: 'Sampling' } });
    var mMoon = api.metric({ label: { ar: 'عرض القمر', en: 'Moon width' }, unit: 'بكسل' });
    api.ui.slider(api.panel, { label: { ar: 'البعد البؤري (مم)', en: 'Focal length (mm)' }, min: 200, max: 4000, step: 10, value: fl,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { fl = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'حجم البكسل (ميكرون)', en: 'Pixel size (µm)' }, min: 1.4, max: 9, step: 0.01, value: px,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { px = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الرؤية (ثانية قوسية)', en: 'Seeing (arcsec)' }, min: 0.8, max: 5, step: 0.1, value: seeing,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { seeing = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var scale = 206265 * (px * 1e-3) / fl;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // شبكة بكسلات صغيرة توضح أخذ العينات من صورة نجم بحجم الرؤية.
      var cx = W * 0.5, cy = H * 0.5;
      var pxSize = Math.max(6, Math.min(40, 26 * (2 / scale)));
      var n = 9;
      for (var i = -n; i <= n; i++) {
        for (var j = -n; j <= n; j++) {
          var x = cx + i * pxSize, y = cy + j * pxSize;
          if (x < 10 || x > W - 10 || y < 10 || y > H - 10) continue;
          var d = Math.hypot(i, j) * scale;
          var inten = Math.exp(-Math.pow(d / (seeing / 2), 2));
          ctx.save();
          ctx.fillStyle = 'rgba(180,215,255,' + (0.06 + 0.85 * inten) + ')';
          ctx.fillRect(x - pxSize / 2 + 1, y - pxSize / 2 + 1, pxSize - 2, pxSize - 2);
          ctx.restore();
        }
      }
      LAB.ctext(ctx, api.t('صورة نجم بحجم الرؤية مقسّمة على البكسلات', 'a star of seeing size sampled by pixels'),
        cx, H - 12, { align: 'center', color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mScale.set(scale.toFixed(2));
      mFov.set((scale * w / 3600).toFixed(2));
      mVerdict.set(scale < seeing / 4 ? api.t('تكبير مفرط', 'oversampled') : scale > seeing / 1.5 ? api.t('تكبير ناقص', 'undersampled') : api.t('مثالي', 'well sampled'));
      mMoon.set(LAB.fmt(1800 / scale, 0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المقياس يربط الفيزياء بالبكسلات. اختياره الخاطئ يضيّع تفصيلًا أو يزيد ضجيجًا بلا فائدة.', '<b>Takeaway:</b> Plate scale ties physics to pixels. Get it wrong and you either throw detail away or add noise for nothing.'));
  }
});
