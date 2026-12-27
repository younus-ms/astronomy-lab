// المحطة ٧١ — النجوم النابضة: منارة بحجم مدينة
LAB.define({
  id: 'pulsar', num: 71, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'النجوم النابضة: منارة بحجم مدينة', en: 'Pulsars: a lighthouse the size of a city' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'نجم نيوتروني نصف قطره 10 كم وكتلته كالشمس، يدور في أجزاء من الثانية ويرسل نبضات منتظمة كالمنارة.', en: 'A neutron star is 10 km across with the Sun mass, spinning in fractions of a second and sweeping pulses like a lighthouse.' },
  fact: { ar: 'النجم النيوتروني كثافته نحو 10¹⁷ كجم/م³: ملعقة صغيرة تزن مليار طن. حفظ الزخم الزاوي يجعل انكماش نجم بحجم الشمس إلى 10 كم يرفع دورانه من شهر إلى أجزاء من الثانية. النبضات ليست صوتًا بل شعاع إشعاع مائل عن المحور يدور مع النجم. أول نبضة اكتُشفت 1967 بفترة 1.337 ثانية، ونجوم ملي ثانية تدور 700 مرة في الثانية.', en: 'A neutron star has a density near 10¹⁷ kg/m³: a teaspoon weighs a billion tonnes. Conservation of angular momentum turns the collapse of a Sun-sized core to 10 km into a spin of fractions of a second. The pulses are not sound but a beam tilted from the axis, sweeping as the star turns. The first pulsar, found in 1967, had a period of 1.337 s; millisecond pulsars turn 700 times a second.' },
  tryThis: { ar: '<b>جرّب:</b> غيّر فترة الدوران: عند 0.001 ثانية يدور 1000 مرة/ثانية. اسطوانة الضوء تبلغ 477 كم.', en: '<b>Try this:</b> Change the period: at 0.001 s it spins 1,000 times a second and the light cylinder is 477 km.' },
  source: { label: 'Pulsar — neutron star spin and light cylinder', url: 'https://en.wikipedia.org/wiki/Pulsar' },
  init: function (api) {
    var P = 1.337;
    var mF = api.metric({ label: { ar: 'التردد', en: 'Frequency' }, unit: 'Hz' });
    var mRho = api.metric({ label: { ar: 'الكثافة', en: 'Density' }, unit: '×10¹⁷' });
    var mCyl = api.metric({ label: { ar: 'اسطوانة الضوء', en: 'Light cylinder' }, unit: 'km' });
    var mAge = api.metric({ label: { ar: 'العمر (تقدير)', en: 'Age (estimate)' }, unit: 'سنة' });
    api.ui.slider(api.panel, { label: { ar: 'فترة الدوران (ثانية)', en: 'Spin period (s)' }, min: 0.001, max: 5, step: 0.001, value: P,
      format: function (v) { return v < 0.01 ? v.toFixed(4) : v.toFixed(3); }, oninput: function (v) { P = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    var t0 = 0;
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.30, cy = H * 0.5, R = Math.min(W, H) * 0.10;
      // النجم النيوتروني.
      ctx.save();
      var grd = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
      grd.addColorStop(0, '#dff2ff'); grd.addColorStop(1, 'rgba(80,130,190,.85)');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // محور الدوران والشعاع.
      var ang = (t0 % 1) * Math.PI * 2;
      var beam = 22 * LAB.D2R;
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(-beam) * R * 5, Math.sin(-beam) * R * 5);
      ctx.lineTo(Math.cos(beam) * R * 5, Math.sin(beam) * R * 5);
      ctx.closePath();
      var bg = ctx.createLinearGradient(0, 0, R * 5, 0);
      bg.addColorStop(0, 'rgba(247,178,63,.55)'); bg.addColorStop(1, 'rgba(247,178,63,0)');
      ctx.fillStyle = bg; ctx.fill();
      ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.5)'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.8); ctx.lineTo(cx, cy + R * 1.8); ctx.stroke(); ctx.restore();
      // منحنى النبضات على اليمين.
      var px0 = W * 0.52, px1 = W * 0.95, py = H * 0.5, amp = H * 0.22;
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.25)';
      ctx.beginPath(); ctx.moveTo(px0, py); ctx.lineTo(px1, py); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2;
      for (var i = 0; i <= 300; i++) {
        var x = px0 + (px1 - px0) * i / 300;
        var phase = (i / 300 * 8) % 1;
        var y = py - amp * Math.exp(-Math.pow((phase - 0.5) / 0.06, 2));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
      LAB.ctext(ctx, api.t('الإشارة المرصودة', 'the observed signal'), (px0 + px1) / 2, py + amp + 18,
        { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var rho = 1.98892e30 / (4 / 3 * Math.PI * Math.pow(1e4, 3)) / 1e17;
      mF.set((1 / P).toFixed(3));
      mRho.set(rho.toFixed(2));
      mCyl.set((2.99792458e8 * P / 1000).toFixed(0));
      mAge.set(LAB.sci(P * P / (2 * 1e-15) / 3.15576e7, 2));
    }
    api.anim(function (dt) { t0 += dt / Math.max(0.05, P) * 0.6; draw(); });
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> النجم النيوتروني يجمع كتلة شمس في حجم مدينة، فيدور بسرعة هائلة ويصبح ساعة كونية دقيقة.', '<b>Takeaway:</b> A neutron star packs a solar mass into a city, so it spins enormously fast and becomes a precise cosmic clock.'));
  }
});
