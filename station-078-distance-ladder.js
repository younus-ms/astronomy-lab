// المحطة ٧٨ — سلم المسافات: كل درجة تعتمد على ما قبلها
LAB.define({
  id: 'distance-ladder', num: 78, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'سلم المسافات الكونية', en: 'The cosmic distance ladder' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'التزيح للقريب، القيفاويات للبعيد، المستعرات Ia للأبعد، الانزياح الأحمر للأقصى. كل درجة تُعاير بالتي تحتها.', en: 'Parallax nearby, Cepheids farther, Type Ia supernovae beyond that, redshift at the edge. Each rung is calibrated by the one below.' },
  fact: { ar: 'لا توجد طريقة واحدة تقيس كل المسافات: كل طريقة تعمل في مدى محدود. التزيح حتى بضعة آلاف فرستك، القيفاويات حتى 40 ميجا فرستك، المستعرات Ia حتى مئات الميجا فرستك، ثم الانزياح الأحمر. الخطر أن خطأً في درجة أولى ينتقل إلى كل ما فوقها — وهذا سبب أهمية Gaia: أعاد معايرة الدرجات الأساسية بدقة غير مسبوقة.', en: 'No single method spans all distances: each works over a limited range. Parallax to a few thousand parsecs, Cepheids to about 40 Mpc, Type Ia supernovae to hundreds of Mpc, then redshift. The danger is that an error in the first rung propagates upward, which is why Gaia matters: it recalibrated the base rungs with unprecedented precision.' },
  tryThis: { ar: '<b>جرّب:</b> اختر مسافة: البرنامج يقول أي درجة تُستخدم. عند 10 فرستك التزيح، وعند 100 ميجا فرستك المستعرات.', en: '<b>Try this:</b> Pick a distance: the app names the rung in use. 10 pc uses parallax; 100 Mpc uses supernovae.' },
  source: { label: 'Cosmic distance ladder — overlapping methods', url: 'https://en.wikipedia.org/wiki/Cosmic_distance_ladder' },
  init: function (api) {
    var d = 100;   // فرستك
    var mRung = api.metric({ label: { ar: 'الدرجة المستخدمة', en: 'Rung in use' } });
    var mMly = api.metric({ label: { ar: 'المسافة', en: 'Distance' }, unit: 'Mly' });
    var mErr = api.metric({ label: { ar: 'الخطأ النموذجي', en: 'Typical error' }, unit: '%' });
    var mNote = api.metric({ label: { ar: 'ملاحظة', en: 'Note' } });
    api.ui.slider(api.panel, { label: { ar: 'المسافة (فرستك)', en: 'Distance (pc)' }, min: 1, max: 1e9, step: 1, value: d,
      format: function (v) { return LAB.sci(v, 1); }, oninput: function (v) { d = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    var rungs = [
      { lo: 1, hi: 1e4, ar: 'التزيح', en: 'parallax', err: 1, color: '#37d6c2' },
      { lo: 1e3, hi: 4e7, ar: 'القيفاويات', en: 'Cepheids', err: 5, color: '#f7b23f' },
      { lo: 1e6, hi: 3e8, ar: 'مستعرات Ia', en: 'Type Ia SNe', err: 7, color: '#ef6472' },
      { lo: 1e7, hi: 1e9, ar: 'الانزياح الأحمر', en: 'redshift', err: 10, color: '#9a8cf8' }
    ];
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var x0 = W * 0.10, x1 = W * 0.92;
      function X(v) { return x0 + (Math.log10(v) - 0) / 9 * (x1 - x0); }
      // درجات السلم كأشرطة متداخلة.
      for (var i = 0; i < rungs.length; i++) {
        var r = rungs[i], y = H * (0.22 + i * 0.15);
        var active = d >= r.lo && d <= r.hi;
        ctx.save();
        ctx.fillStyle = r.color + (active ? 'cc' : '33');
        ctx.fillRect(X(r.lo), y, X(r.hi) - X(r.lo), H * 0.07);
        ctx.restore();
        LAB.ctext(ctx, api.t(r.ar, r.en), X(r.lo) + 6, y - 6, { align: 'left', color: active ? r.color : api.C.muted, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // محور المسافة.
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.35)';
      ctx.beginPath(); ctx.moveTo(x0, H * 0.86); ctx.lineTo(x1, H * 0.86); ctx.stroke(); ctx.restore();
      [1, 1e2, 1e4, 1e6, 1e8, 1e9].forEach(function (t) {
        LAB.ctext(ctx, LAB.sci(t, 0), X(t), H * 0.86 + 16, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9px system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('فرستك', 'parsecs'), x1, H * 0.86 + 32, { align: 'right', color: api.C.faint, font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      // المؤشر.
      var mx = X(d);
      ctx.save(); ctx.strokeStyle = api.C.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(mx, H * 0.14); ctx.lineTo(mx, H * 0.82); ctx.stroke(); ctx.restore();
      var cur = rungs.filter(function (r) { return d >= r.lo && d <= r.hi; })[0];
      mRung.set(cur ? api.t(cur.ar, cur.en) : api.t('خارج المدى', 'out of range'));
      mMly.set((d * 3.26156 / 1e6).toFixed(2));
      mErr.set(cur ? String(cur.err) : '—');
      mNote.set(d < 1e4 ? api.t('هندسة بحتة', 'pure geometry') : d < 4e7 ? api.t('شمعة معايرة', 'calibrated candle') : api.t('يعتمد على H₀', 'depends on H₀'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المسافات تُبنى بالتراكم لا بقياس واحد. كل درجة تُصحّح التي تحتها، وخطأ صغير في الأساس يكبر في القمة.', '<b>Takeaway:</b> Distances are built by accumulation, not one measurement. Each rung corrects the one below, and a small base error grows at the top.'));
  }
});
