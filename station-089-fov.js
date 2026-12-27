// المحطة ٨٩ — مجال الرؤية والتكبير
LAB.define({
  id: 'fov', num: 89, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'مجال الرؤية والتكبير', en: 'Field of view and magnification' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'التكبير = البعد البؤري للتلسكوب ÷ البعد البؤري للعدسة. وحدقة الخروج = قطر المرآة ÷ التكبير، ويجب ألا تتجاوز 7 مم.', en: 'Magnification is telescope focal length divided by eyepiece focal length. Exit pupil is aperture over magnification and must not exceed about 7 mm.' },
  fact: { ar: 'التكبير ليس مقياسًا للجودة: الحد المفيد هو 2× قطر المرآة بالمليمتر لكل بوصة من الرؤية الجيدة، وأكثر من ذلك يعطي صورة أكبر لا أوضح. حدقة الخروج الصغيرة (أقل من 0.5 مم) تُظهر «الذباب الطائر» في عينك، والكبيرة (7 مم) تناسب الأجسام الخافتة الواسعة كالسدم. مجال الرؤية = مجال العدسة ÷ التكبير.', en: 'Magnification is not a quality measure: the useful ceiling is about twice the aperture in millimetres under good seeing, and beyond it the image grows without gaining detail. A very small exit pupil (under 0.5 mm) shows floaters in your eye, while a 7 mm pupil suits faint wide objects like nebulae. Field of view equals eyepiece field divided by magnification.' },
  tryThis: { ar: '<b>جرّب:</b> 1200 مم مع عدسة 25 مم = 48×. مع 6 مم = 200×. راقب حدقة الخروج: عند 200× تصبح 1 مم.', en: '<b>Try this:</b> 1200 mm with a 25 mm eyepiece gives 48×; with 6 mm, 200×. Watch the exit pupil drop to 1 mm.' },
  source: { label: 'Exit pupil and magnification — aperture over magnification', url: 'https://en.wikipedia.org/wiki/Exit_pupil' },
  init: function (api) {
    var fl = 1200, ep = 25, D = 200;
    var mMag = api.metric({ label: { ar: 'التكبير', en: 'Magnification' }, unit: '×' });
    var mPupil = api.metric({ label: { ar: 'حدقة الخروج', en: 'Exit pupil' }, unit: 'mm' });
    var mFov = api.metric({ label: { ar: 'مجال الرؤية', en: 'True field' }, unit: '°' });
    var mUse = api.metric({ label: { ar: 'الاستخدام', en: 'Best for' } });
    api.ui.slider(api.panel, { label: { ar: 'البعد البؤري للتلسكوب (مم)', en: 'Telescope focal length (mm)' }, min: 400, max: 3000, step: 10, value: fl,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { fl = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'بعد العدسة العينية (مم)', en: 'Eyepiece focal length (mm)' }, min: 3, max: 40, step: 0.5, value: ep,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { ep = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'قطر المرآة (مم)', en: 'Aperture (mm)' }, min: 60, max: 400, step: 5, value: D,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { D = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var mag = fl / ep, pupil = D / mag, fov = 50 / mag;   // مجال العدسة 50° افتراضيًا
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // دائرة مجال الرؤية مع القمر كمرجع (0.5°).
      var cx = W * 0.5, cy = H * 0.5, R = Math.min(W, H) * 0.30;
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.4)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, LAB.n(fov.toFixed(2) + '°'), cx, cy + R + 18, { align: 'center', dir: 'ltr', color: api.C.ink, font: '700 12px system-ui,sans-serif' });
      // القمر بمقياس المجال.
      var moonR = R * (0.5 / fov);
      if (moonR < R) {
        ctx.save(); ctx.fillStyle = 'rgba(220,215,200,.25)';
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(3, moonR), 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(220,215,200,.6)'; ctx.stroke(); ctx.restore();
        LAB.ctext(ctx, api.t('القمر (0.5°)', 'Moon (0.5°)'), cx, cy - Math.max(3, moonR) - 8,
          { align: 'center', color: 'rgba(220,215,200,.85)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      } else {
        LAB.ctext(ctx, api.t('القمر أكبر من المجال', 'the Moon overflows the field'), cx, cy, { align: 'center', color: 'rgba(220,215,200,.85)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      mMag.set(mag.toFixed(0));
      mPupil.set(pupil.toFixed(2));
      mFov.set(fov.toFixed(2));
      mUse.set(pupil > 4 ? api.t('أجسام خافتة واسعة', 'faint wide objects') : pupil > 1.5 ? api.t('رصد عام', 'general viewing') : pupil > 0.5 ? api.t('كواكب والقمر', 'planets and Moon') : api.t('مفرط: صورة أكبر لا أوضح', 'too much: bigger but not sharper'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التكبير يوزّع نفس الضوء على مساحة أكبر. ما يحدد ما تراه هو الفتحة والرؤية، لا الرقم المطبوع على العدسة.', '<b>Takeaway:</b> Magnification spreads the same light over a larger area. What you see is set by aperture and seeing, not the number printed on the eyepiece.'));
  }
});
