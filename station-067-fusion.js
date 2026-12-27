// المحطة ٦٧ — الاندماج النووي: الكتلة تتحول إلى طاقة
LAB.define({
  id: 'fusion', num: 67, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'الاندماج: 0.7% تصبح ضوءًا', en: 'Fusion: 0.7% becomes light' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'أربع ذرات هيدروجين تندمج في نواة هيليوم أخف بـ 0.7%. الفرق يخرج طاقة: 26.7 MeV لكل تفاعل، وتُحسب من E=mc².', en: 'Four hydrogens fuse into one helium nucleus 0.7% lighter. The difference leaves as energy: 26.7 MeV per reaction, straight from E=mc².' },
  fact: { ar: 'كتلة 4 بروتونات = 4×1.007276 = 4.029104 وحدة، وكتلة نواة الهيليوم 4.001506. الفرق 0.027598 وحدة = 0.685%، وطاقته 0.027598 × 931.5 MeV = 25.7 MeV، وبعد خصم طاقة النيوترينوات يبقى نحو 26.2 MeV متاحًا. الشمس تحوّل 600 مليون طن هيدروجين إلى هيليوم كل ثانية، وتفقد 4.3 مليون طن كتلة في الثانية، وهي التي تخرج ضوءًا.', en: 'Four protons weigh 4.029104 u and a helium nucleus 4.001506 u. The 0.027598 u difference is 0.685%, worth 0.027598 × 931.5 MeV = 25.7 MeV, and about 26 MeV after neutrinos. The Sun converts 600 million tonnes of hydrogen per second, losing 4.3 million tonnes of mass per second as light.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك كمية الهيدروجين: كل كيلوجرام يتحول إلى 6.3×10¹⁴ جول. الشمس تصرف 3.8×10²⁶ واط.', en: '<b>Try this:</b> Change the hydrogen mass: each kilogram yields 6.3×10¹⁴ joules. The Sun radiates 3.8×10²⁶ watts.' },
  source: { label: 'Proton-proton chain — 0.7% mass defect, 26.7 MeV', url: 'https://en.wikipedia.org/wiki/Proton%E2%80%93proton_chain' },
  init: function (api) {
    var kg = 1;
    var mE = api.metric({ label: { ar: 'الطاقة', en: 'Energy' }, unit: 'جول' });
    var mMeV = api.metric({ label: { ar: 'لكل تفاعل', en: 'Per reaction' }, unit: 'MeV' });
    var mDefect = api.metric({ label: { ar: 'نقص الكتلة', en: 'Mass defect' }, unit: '%' });
    var mSun = api.metric({ label: { ar: 'كتلة الشمس المفقودة/ث', en: 'Sun mass lost per second' }, unit: 'مليون طن' });
    api.ui.slider(api.panel, { label: { ar: 'كمية الهيدروجين (كجم)', en: 'Hydrogen mass (kg)' }, min: 1, max: 1000, step: 1, value: kg,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { kg = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // رسم تفاعل: 4 بروتونات → هيليوم + طاقة.
      var cy = H * 0.42;
      for (var i = 0; i < 4; i++) {
        var cx = W * (0.10 + i * 0.07);
        ctx.save(); ctx.fillStyle = 'rgba(247,178,63,.85)';
        ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        LAB.ctext(ctx, 'p', cx, cy + 4, { align: 'center', color: '#1a1206', font: '700 11px system-ui,sans-serif' });
      }
      // سهم.
      ctx.save(); ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W * 0.40, cy); ctx.lineTo(W * 0.52, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W * 0.52, cy); ctx.lineTo(W * 0.485, cy - 6); ctx.lineTo(W * 0.485, cy + 6); ctx.closePath();
      ctx.fillStyle = api.C.teal; ctx.fill(); ctx.restore();
      // الهيليوم.
      ctx.save(); ctx.fillStyle = 'rgba(55,214,194,.9)';
      ctx.beginPath(); ctx.arc(W * 0.60, cy, 17, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, 'He', W * 0.60, cy + 5, { align: 'center', color: '#04140f', font: '700 12px system-ui,sans-serif' });
      // الفوتونات.
      for (var k = 0; k < 3; k++) {
        ctx.save(); ctx.strokeStyle = 'rgba(255,235,160,' + (0.9 - k * 0.25) + ')'; ctx.lineWidth = 2;
        ctx.beginPath();
        var sx = W * 0.68, sy = cy - 18 + k * 18;
        for (var x = 0; x < 60; x += 2) {
          var yy = sy + Math.sin(x / 5) * 4;
          if (x === 0) ctx.moveTo(sx, yy); else ctx.lineTo(sx + x, yy);
        }
        ctx.stroke(); ctx.restore();
      }
      LAB.ctext(ctx, api.t('طاقة (فوتونات)', 'energy (photons)'), W * 0.82, cy + 34, { align: 'center', color: '#ffeb a0'.replace(' ', ''), font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('4 هيدروجين ← هيليوم + 26.7 MeV', '4 hydrogen → helium + 26.7 MeV'), W * 0.5, H * 0.72,
        { align: 'center', color: api.C.ink, font: '700 12px "Noto Kufi Arabic",system-ui,sans-serif' });
      var E = kg * 0.0067 * 8.98755179e16;
      mE.set(LAB.sci(E, 3));
      mMeV.set('26.7');
      mDefect.set('0.685');
      mSun.set((3.828e26 / (8.98755179e16) / 1e9).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> النجوم مصانع كتلة إلى طاقة بكفاءة 0.7%. كل ضوء وصل إليك من الشمس كان يومًا جزءًا من كتلة هيدروجين.', '<b>Takeaway:</b> Stars are factories turning mass into energy at 0.7% efficiency. Every photon from the Sun was once part of hydrogen mass.'));
  }
});
