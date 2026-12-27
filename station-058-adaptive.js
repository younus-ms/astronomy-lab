// المحطة ٥٨ — البصريات المكيّفة: تصحيح الغلاف الجوي أثناء الرصد
LAB.define({
  id: 'adaptive-optics', num: 58, category: 'light', icon: LAB.ICON.scope,
  title: { ar: 'البصريات المكيّفة: تصحيح الهواء', en: 'Adaptive optics: correcting the air' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'الغلاف الجوي يشوّه مقدمة الموجة. مرآة مشوّهة آلاف المرات في الثانية تعيدها مستوية، فيقترب التلسكوب من حده النظري.', en: 'The atmosphere distorts the wavefront. A mirror deformed thousands of times a second flattens it again, bringing the telescope near its theoretical limit.' },
  fact: { ar: 'مقياس الاضطراب هو r₀ (طول التماسك): كلما كان r₀ أصغر كانت الرؤية أسوأ. عدد نقاط التصحيح المطلوبة يتناسب مع (D/r₀)². عند رؤية متوسطة r₀ = 10 سم، تلسكوب 10 أمتار يحتاج آلاف المحركات. التصحيح يقاس بنسبة شترهل: الطاقة في قلب قرص إيري مقارنة بالحالة المثالية.', en: 'Turbulence is described by r₀, the coherence length: smaller r₀ means worse seeing. The number of correction elements scales as (D/r₀)². With average seeing r₀ = 10 cm, a 10 m telescope needs thousands of actuators. Correction is measured by the Strehl ratio: peak energy in the Airy core compared with the ideal case.' },
  tryThis: { ar: '<b>جرّب:</b> شغّل التصحيح: النقطة تتجمّع. زد قطر المرآة: عدد نقاط التصحيح المطلوبة يقفز.', en: '<b>Try this:</b> Switch correction on: the spot tightens. Increase the aperture: the number of required actuators jumps.' },
  source: { label: 'Adaptive optics — Strehl ratio and r₀', url: 'https://en.wikipedia.org/wiki/Adaptive_optics' },
  init: function (api) {
    var D = 4000, r0 = 12, on = false;
    var mStrehl = api.metric({ label: { ar: 'نسبة شترهل', en: 'Strehl ratio' }, unit: '%' });
    var mRes = api.metric({ label: { ar: 'الفصل الفعلي', en: 'Actual resolution' }, unit: '″' });
    var mAct = api.metric({ label: { ar: 'نقاط التصحيح', en: 'Actuators needed' } });
    var mSee = api.metric({ label: { ar: 'الرؤية', en: 'Seeing' }, unit: '″' });
    api.ui.slider(api.panel, { label: { ar: 'قطر المرآة (مم)', en: 'Aperture (mm)' }, min: 200, max: 10000, step: 100, value: D,
      format: function (v) { return (v / 1000).toFixed(1) + ' m'; }, oninput: function (v) { D = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'طول التماسك r₀ (سم)', en: 'Coherence length r₀ (cm)' }, min: 4, max: 30, step: 0.5, value: r0,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { r0 = v; draw(); } });
    api.ui.toggle(api.panel, { label: { ar: 'البصريات المكيّفة', en: 'Adaptive optics' }, value: false,
      onLabel: { ar: 'شغّالة', en: 'on' }, offLabel: { ar: 'مطفية', en: 'off' },
      onchange: function (v) { on = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.5, cy = H * 0.5;
      // صورة النجم: بقعة مشوّهة أم قرص إيري.
      var seeing = 0.98 * 550e-9 / (r0 * 1e-2) * 206265;     // تقدير الرؤية بالثانية القوسية
      var diffraction = 1.22 * 550e-9 / (D * 1e-3) * 206265;
      var res = on ? Math.min(diffraction, seeing) : Math.max(seeing, diffraction);
      var R = Math.min(W, H) * 0.30 * (1 / Math.max(0.2, res));
      R = Math.min(R, Math.min(W, H) * 0.40);
      ctx.save();
      var grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.2);
      grd.addColorStop(0, 'rgba(240,246,255,.95)');
      grd.addColorStop(on ? 0.35 : 0.6, on ? 'rgba(120,190,230,.45)' : 'rgba(120,150,190,.25)');
      grd.addColorStop(1, 'rgba(5,10,20,0)');
      ctx.fillStyle = grd;
      if (on) {
        ctx.beginPath(); ctx.arc(cx, cy, R * 2.2, 0, Math.PI * 2); ctx.fill();
      } else {
        // بقعة مشوّهة: حلقات غير منتظمة (تمثيل بصري للاضطراب).
        for (var k = 0; k < 18; k++) {
          var ang = k / 18 * Math.PI * 2;
          var rr = R * (0.5 + 0.5 * Math.sin(k * 2.7));
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr * 0.5, cy + Math.sin(ang) * rr * 0.5, R * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(160,190,220,.07)'; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      LAB.ctext(ctx, on ? api.t('مصحّح: قرص إيري', 'corrected: Airy disc') : api.t('غير مصحّح: بقعة مشوّهة', 'uncorrected: blurred spot'),
        cx, cy + Math.min(W, H) * 0.40 + 20, { align: 'center', color: on ? api.C.teal : api.C.red, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      var strehl = on ? Math.pow(diffraction / Math.max(diffraction, seeing), 2) : Math.pow(diffraction / seeing, 2);
      mStrehl.set((Math.min(1, Math.max(0, on ? Math.min(0.95, Math.pow(seeing / Math.max(diffraction, seeing), 2) * 1.2) : strehl)) * 100).toFixed(0));
      mRes.set(res.toFixed(2));
      mAct.set(on ? LAB.fmt(Math.round(Math.pow(D / (r0 * 10), 2) * 1.3), 0) : '0');
      mSee.set(seeing.toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الغلاف الجوي يضع سقفًا للتفصيل، والبصريات المكيّفة ترفعه بآلاف المحركات. لكنها تحتاج نجمًا مرجعيًا أو ليزرًا.', '<b>Takeaway:</b> The atmosphere caps detail, and adaptive optics raises the cap with thousands of actuators, at the price of needing a reference star or a laser.'));
  }
});
