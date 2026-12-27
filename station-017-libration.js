// المحطة ١٧ — الترجرج: القمر يهزّ رأسه
LAB.define({
  id: 'libration', num: 17, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'الترجرج: القمر يهزّ رأسه', en: 'Libration: the Moon nods and sways' },
  subtitle: { ar: 'القمر', en: 'The Moon' },
  card: { ar: 'القمر يدور حول نفسه بنفس زمن دورانه حول الأرض، فيُظهر وجهًا واحدًا. لكن مداره شبه بيضاوي، فيظهر لنا 59% من سطحه لا 50%.', en: 'The Moon turns once per orbit, so it shows one face. But its orbit is elliptical, so we see 59% of its surface rather than 50%.' },
  fact: { ar: 'الدوران المتزامن يعني أن زمن الدوران حول المحور يساوي زمن الدورة المدارية. لكن السرعة المدارية تتغيّر (قانون كبلر الثاني: أسرع عند الحضيض)، بينما الدوران المحوري ثابت. النتيجة: نقطة تحت الأرض تتحرك شرقًا وغربًا بمقدار 2e راديان (نحو ±6.3°). أضف إليها ترجرج العرض من ميل المدار 5.145°، فترى أطرافًا لا تراها عادة.', en: 'Synchronous rotation means the spin period equals the orbital period. But the orbital speed varies (Kepler second law: faster at perigee) while the spin is constant. The sub-Earth point therefore swings east and west by 2e radians (about ±6.3°). Add the latitudinal libration from the 5.145° orbital inclination, and edges come into view that are normally hidden.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزاوية المدارية: العلامة تتحرك يمينًا ويسارًا. عند الحضيض تكون حركة القمر أسرع فتكسب الأرض.', en: '<b>Try this:</b> Move the orbital angle: the marker swings right and left. At perigee the Moon moves faster and gains on Earth.' },
  source: { label: 'Lunar libration — 59% of the surface visible', url: 'https://en.wikipedia.org/wiki/Libration' },
  init: function (api) {
    var M = 0;                     // الشذوذ المتوسط
    var e = 0.0549, inc = 5.145;
    var mLong = api.metric({ label: { ar: 'الترجرج الطولي', en: 'Libration in longitude' }, unit: '°' });
    var mLat = api.metric({ label: { ar: 'الترجرج العرضي', en: 'Libration in latitude' }, unit: '°' });
    var mVis = api.metric({ label: { ar: 'المساحة المرئية', en: 'Surface visible' }, unit: '%' });
    var mDist = api.metric({ label: { ar: 'البعد عن الأرض', en: 'Distance' }, unit: 'ألف كم' });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ المتوسط (موقع القمر في مداره)', en: 'Mean anomaly (place in orbit)' }, min: 0, max: 360, step: 1, value: M,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function draw() {
      // معادلة المركز: الفرق بين الموقع الحقيقي والمتوسط (تقريب).
      var C = (2 * e * LAB.sind(M) + 1.25 * e * e * LAB.sind(2 * M)) * LAB.R2D * 2;  // بالدرجات تقريبًا
      var libLong = -C;                       // الترجرج الطولي ≈ سالب معادلة المركز
      var libLat = inc * LAB.sind(M + 90);    // الترجرج العرضي من ميل المدار
      var r = 384400 * (1 - e * LAB.cosd(M)) / 1000;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var R = Math.min(W, H) * 0.33, cx = W * 0.42, cy = H * 0.5;
      // قرص القمر مع فوهات مرجعية تدور مع الترجرج.
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = '#cfc9bd'; ctx.fill();
      ctx.clip();
      var craters = [[-0.35, -0.3, 0.10], [0.25, -0.1, 0.14], [0.1, 0.35, 0.09], [-0.2, 0.2, 0.07], [0.42, 0.3, 0.06], [-0.5, 0.05, 0.05], [0.0, -0.55, 0.07]];
      for (var i = 0; i < craters.length; i++) {
        var a = (craters[i][0] + libLong / 90) * R, b = (craters[i][1] - libLat / 90) * R;
        ctx.beginPath(); ctx.arc(cx + a, cy + b, craters[i][2] * R, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(120,112,100,.35)'; ctx.fill();
      }
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(200,220,240,.35)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      // نقطة تحت الأرض: مركز الوجه الظاهر.
      ctx.save();
      ctx.fillStyle = api.C.amber;
      ctx.beginPath(); ctx.arc(cx + libLong / 90 * R, cy - libLat / 90 * R, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      LAB.ctext(ctx, api.t('النقطة تحت الأرض', 'sub-Earth point'), cx + libLong / 90 * R, cy - libLat / 90 * R - 10,
        { align: 'center', color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // مخطط صغير للزمن: المسافة تتغيّر مع الموقع في المدار.
      var px0 = W * 0.78;
      LAB.ctext(ctx, api.t('البعد', 'distance'), px0, H * 0.28, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, LAB.n(r.toFixed(0) + ' ' + api.t('ألف كم', 'thousand km')), px0, H * 0.34,
        { align: 'center', dir: 'ltr', color: api.C.teal, font: '700 13px system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الحضيض 363', 'perigee 363'), px0, H * 0.62, { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الأوج 405', 'apogee 405'), px0, H * 0.70, { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      mLong.set(libLong.toFixed(1)); mLat.set(libLat.toFixed(1));
      mVis.set((50 + 9).toFixed(0)); mDist.set(r.toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الدوران المتزامن لا يعني وجهًا ثابتًا تمامًا: المدار البيضاوي والميل يضيفان ترجرجًا يجعل 59% من القمر مرئيًا.', '<b>Takeaway:</b> Synchronous rotation is not a perfectly fixed face: the elliptical orbit and the inclination add libration, bringing 59% of the Moon into view.'));
  }
});
