// المحطة ٩٧ — القفز بين النجوم: الوصول إلى جرم خفي من نجم تعرفه
LAB.define({
  id: 'starhop', num: 97, category: 'observing', icon: LAB.ICON.star,
  title: { ar: 'القفز بين النجوم', en: 'Star hopping' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'مجال الرؤية في المنظار 5°، وفي التلسكوب 1°. القفز يعني عبور هذه الحقول واحدًا بعد واحد.', en: 'Binocular field is about 5°, a telescope about 1°. Hopping means crossing these fields one after another.' },
  fact: { ar: 'لا يمكنك رؤية الهدف في باحث التلسكوب، لكنك ترى النجوم اللامعة حوله. تبدأ من نجم تعرفه، ثم تقفز بمقدار معلوم في الميل والمطلع (عادة 2–5 درجات لكل قفزة) مستعينًا بشكل مثلث أو خط من نجوم. القاعدة: كل قفزة يجب أن تنتهي عند نجم تراه فعلًا، وإلا ضعت في السماء.', en: 'You cannot see the target in the finder, but you can see the bright stars around it. Start from a star you know, then hop a known amount in declination and right ascension, usually 2–5° per hop, using a triangle or line of stars. The rule: every hop must end on a star you can actually see, or you lose the sky.' },
  tryThis: { ar: '<b>جرّب:</b> قلّل عدد القفزات إلى 2: تصبح كل قفزة 7 درجات، أكبر من مجال الباحث.', en: '<b>Try this:</b> Cut the hops to 2: each becomes 7°, larger than the finder field.' },
  source: { label: 'Star hopping — star atlas technique', url: 'https://en.wikipedia.org/wiki/Star_hopping' },
  init: function (api) {
    // مسار قفز من نجم البداية إلى الهدف، في إحداثيات درجة.
    var start = { ra: 5.9, dec: 7.4, name: 'Bellatrix' };
    var target = { ra: 5.58, dec: -5.39, name: 'M42' };
    var hops = 4, fov = 5;
    var mStep = api.metric({ label: { ar: 'طول القفزة', en: 'Hop length' }, unit: '°' });
    var mFields = api.metric({ label: { ar: 'حقول في الطريق', en: 'Fields crossed' } });
    var mFit = api.metric({ label: { ar: 'القفزة داخل المجال؟', en: 'Hop fits field?' } });
    var mTotal = api.metric({ label: { ar: 'المسافة الكلية', en: 'Total distance' }, unit: '°' });
    api.ui.slider(api.panel, { label: { ar: 'عدد القفزات', en: 'Hops' }, min: 1, max: 10, step: 1, value: hops,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { hops = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'مجال الرؤية', en: 'Field of view' }, min: 0.5, max: 10, step: 0.5, value: fov,
      format: function (v) { return v.toFixed(1) + '°'; }, oninput: function (v) { fov = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // نرسم منطقة السماء بين البداية والهدف: محور المطلع إلى اليمين والميل إلى أعلى.
      var dRA = (target.ra - start.ra) * 15, dDec = target.dec - start.dec;
      var dist = Math.hypot(dRA, dDec);
      var pad = 1.5;
      var x0 = W * 0.12, x1 = W * 0.88, y0 = H * 0.18, y1 = H * 0.8;
      var spanX = Math.abs(dRA) + 2 * pad, spanY = Math.abs(dDec) + 2 * pad;
      function X(ra) { return x0 + ((ra - start.ra) * 15 + pad) / spanX * (x1 - x0); }
      function Y(dec) { return y1 - ((dec - start.dec) + pad) / spanY * (y1 - y0); }
      // نجوم خلفية ثابتة (مواقع اعتباطية لكنها ثابتة) لإعطاء إحساس بالميدان.
      var bg = [[0.4, 1.2], [-1.1, 0.6], [1.8, -0.4], [-0.6, -1.6], [2.6, 1.9], [-2.2, 2.3], [0.9, -2.8], [3.4, -1.2], [-3.1, -0.9], [1.2, 3.2], [-1.6, 3.6], [3.9, 2.9]];
      bg.forEach(function (b) {
        var px = X(start.ra + b[0] / 15), py = Y(start.dec + b[1]);
        ctx.fillStyle = 'rgba(230,240,255,.55)';
        ctx.beginPath(); ctx.arc(px, py, 1.8, 0, 6.2832); ctx.fill();
      });
      // دوائر الحقول.
      var fovPx = fov / spanX * (x1 - x0);
      for (var i = 0; i <= hops; i++) {
        var f = i / hops;
        var ra = start.ra + (target.ra - start.ra) * f, dec = start.dec + (target.dec - start.dec) * f;
        var px = X(ra), py = Y(dec);
        ctx.save();
        ctx.strokeStyle = i === 0 ? 'rgba(255,184,77,.8)' : i === hops ? 'rgba(55,214,194,.85)' : 'rgba(240,246,255,.28)';
        ctx.lineWidth = i === 0 || i === hops ? 1.8 : 1;
        ctx.setLineDash(i === 0 || i === hops ? [] : [3, 3]);
        ctx.beginPath(); ctx.arc(px, py, Math.max(6, fovPx / 2), 0, 6.2832); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = i === 0 ? api.C.amber : i === hops ? api.C.teal : 'rgba(240,246,255,.7)';
        ctx.beginPath(); ctx.arc(px, py, i === 0 || i === hops ? 3.6 : 2.2, 0, 6.2832); ctx.fill();
      }
      // المسار.
      ctx.save(); ctx.strokeStyle = 'rgba(240,246,255,.5)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(start.ra), Y(start.dec)); ctx.lineTo(X(target.ra), Y(target.dec)); ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, start.name, X(start.ra), Y(start.dec) - 12, { align: 'center', dir: 'ltr', color: api.C.amber, font: '700 10.5px system-ui,sans-serif' });
      LAB.ctext(ctx, target.name, X(target.ra), Y(target.dec) - 12, { align: 'center', dir: 'ltr', color: api.C.teal, font: '700 10.5px system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('المطلع ←', 'RA →'), x1, y1 + 14, { align: 'right', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الميل ↑', 'Dec ↑'), x0 - 6, y0 - 6, { align: 'left', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      var step = dist / hops;
      mStep.set(step.toFixed(2));
      mFields.set(String(hops));
      mFit.set(step <= fov ? api.t('نعم', 'yes') : api.t('لا — قصّر القفزة', 'no, shorten it'));
      mTotal.set(dist.toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القفزة الناجحة تنتهي عند نجم تراه. القفزة الأطول من مجال الباحث تعني ضياعًا.', '<b>Takeaway:</b> A successful hop ends on a star you can see. A hop longer than the finder field means getting lost.'));
  }
});
