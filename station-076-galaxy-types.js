// المحطة ٧٦ — أنواع المجرات: شوكة هابل
LAB.define({
  id: 'galaxy-types', num: 76, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'أنواع المجرات: شوكة هابل', en: 'Galaxy types: the Hubble fork' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'بيضاوية (E0–E7) وحلزونية (Sa–Sc) وحلزونية قضيبية (SBa–SBc) وغير منتظمة. هذا الترتيب شكلي لا تطوري.', en: 'Ellipticals (E0-E7), spirals (Sa-Sc), barred spirals (SBa-SBc) and irregulars. The sequence is a shape classification, not an evolutionary one.' },
  fact: { ar: 'هابل رتّب المجرات 1926 على «شوكة»: بيضاوية على اليسار، ثم تنقسم إلى حلزونية عادية وقضيبية. الرقم في E0–E7 يقيس التسطّح (10×(1−b/a))، والحرف a–c يقيس حجم الانتفاخ وشدّ الأذرع. هابل نفسه حذّر أن الترتيب ليس تطورًا، لكنه ظل يُفهم خطأً لعقود. المجرات الحلزونية فيها غاز ونجوم فتية، والبيضاوية فقيرة بالغاز ومعظم نجومها قديمة.', en: 'Hubble arranged galaxies in 1926 along a fork: ellipticals on the left, splitting into normal and barred spirals. The E0-E7 digit measures flattening (10×(1−b/a)); a-c measures bulge size and arm tightness. Hubble warned the sequence is not evolution, though it was misread that way for decades. Spirals are gas-rich with young stars; ellipticals are gas-poor with old populations.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك بين الأنواع: E0 كرة، E7 قرص مسطح. Sc أذرع مفتوحة، Sa ملتفة.', en: '<b>Try this:</b> Move through the types: E0 is a sphere, E7 a flat lens. Sc has open arms, Sa tight ones.' },
  source: { label: 'Galaxy morphological classification — Hubble sequence', url: 'https://en.wikipedia.org/wiki/Galaxy_morphological_classification' },
  init: function (api) {
    var i = 3;
    var types = [
      ['E0', api.t('بيضاوية كروية', 'spherical elliptical'), 0], ['E3', api.t('بيضاوية', 'elliptical'), 0.3],
      ['E7', api.t('بيضاوية مسطحة', 'flat elliptical'), 0.7], ['Sa', api.t('حلزونية ملتفة', 'tight spiral'), 1],
      ['Sb', api.t('حلزونية متوسطة', 'medium spiral'), 2], ['Sc', api.t('حلزونية مفتوحة', 'open spiral'), 3],
      ['SBa', api.t('قضيبية ملتفة', 'barred tight'), 4], ['SBc', api.t('قضيبية مفتوحة', 'barred open'), 5],
      ['Irr', api.t('غير منتظمة', 'irregular'), 6]
    ];
    var mType = api.metric({ label: { ar: 'النوع', en: 'Type' } });
    var mGas = api.metric({ label: { ar: 'الغاز', en: 'Gas' } });
    var mAge = api.metric({ label: { ar: 'أعمار النجوم', en: 'Star ages' } });
    var mForm = api.metric({ label: { ar: 'الشكل', en: 'Form' } });
    api.ui.slider(api.panel, { label: { ar: 'الموضع على الشوكة', en: 'Position on the fork' }, min: 0, max: types.length - 1, step: 1, value: i,
      format: function (v) { return types[v][0]; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.5, cy = H * 0.5, t = types[i], k = t[2];
      ctx.save();
      if (k < 1) {
        // بيضاوية: قطع ناقص بنسبة b/a من الرقم.
        var ba = 1 - (k * 10) / 10 * 0.7;
        var grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.34);
        grd.addColorStop(0, 'rgba(255,235,190,.95)'); grd.addColorStop(0.5, 'rgba(230,190,140,.4)'); grd.addColorStop(1, 'rgba(120,90,60,0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.min(W, H) * 0.34, Math.min(W, H) * 0.34 * ba, 0, 0, Math.PI * 2); ctx.fill();
      } else {
        // حلزونية: انتفاخ + أذرع، وقضيب إذا كان النوع SB.
        var barred = k >= 4;
        var open = (k === 3 || k === 5) ? 1.0 : 0.62;
        var bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.12);
        bg.addColorStop(0, 'rgba(255,235,190,.95)'); bg.addColorStop(1, 'rgba(200,160,110,0)');
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, Math.min(W, H) * 0.12, 0, Math.PI * 2); ctx.fill();
        if (barred) {
          ctx.save(); ctx.fillStyle = 'rgba(255,225,170,.65)';
          var bl = Math.min(W, H) * 0.20, bh = Math.min(W, H) * 0.045;
          ctx.beginPath(); ctx.ellipse(cx, cy, bl, bh, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        ctx.strokeStyle = 'rgba(180,210,245,.55)'; ctx.lineWidth = 2;
        for (var arm = 0; arm < 2; arm++) {
          ctx.beginPath();
          for (var s = 0; s < 40; s++) {
            var rr = Math.min(W, H) * (0.10 + s * 0.007);
            var th = s * 0.22 * open + arm * Math.PI;
            var x = cx + rr * Math.cos(th), y = cy + rr * Math.sin(th) * 0.8;
            if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        if (k === 6) {
          // غير منتظمة: بقع عشوائية ثابتة (بذرة رقمية).
          ctx.fillStyle = 'rgba(180,210,245,.35)';
          for (var q = 0; q < 40; q++) {
            var ang = q * 2.399, rad = Math.min(W, H) * 0.05 + (q % 7) * Math.min(W, H) * 0.035;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.8, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
      LAB.ctext(ctx, t[0] + ' — ' + t[1], cx, H * 0.88, { align: 'center', color: api.C.teal, font: '700 12px "Noto Kufi Arabic",system-ui,sans-serif' });
      mType.set(t[0]);
      mGas.set(k < 1 ? api.t('فقير جدًا', 'very poor') : k < 4 ? api.t('وفير', 'rich') : api.t('وفير', 'rich'));
      mAge.set(k < 1 ? api.t('قديمة فقط', 'old only') : api.t('قديمة وفتية', 'old and young'));
      mForm.set(k < 1 ? api.t('بيضاوي', 'ellipse') : k < 4 ? api.t('حلزوني', 'spiral') : k < 6 ? api.t('حلزوني قضيبي', 'barred spiral') : api.t('غير منتظم', 'irregular'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الشوكة تصنيف شكلي لا سلم تطور. الشكل يرتبط بالغاز ودوران القرص، لا بعمر المجرة وحده.', '<b>Takeaway:</b> The fork is a shape classification, not an evolutionary ladder. Form tracks gas content and disk rotation, not age alone.'));
  }
});
