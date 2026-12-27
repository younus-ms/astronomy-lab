// المحطة ٦٤ — الأصناف الطيفية OBAFGKM
LAB.define({
  id: 'spectral-class', num: 64, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'الأصناف الطيفية: من O إلى M', en: 'Spectral classes: O to M' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'الترتيب OBAFGKM من الأسخن إلى الأبرد. كل صنف له درجة حرارة ولون وخطوط طيف مميّزة.', en: 'The order OBAFGKM runs from hottest to coolest. Each class has a temperature range, a colour and characteristic lines.' },
  fact: { ar: 'O أكبر من 30,000 كلفن وأزرق، B بين 10,000 و30,000، A بين 7500 و10,000 (خطوط هيدروجين قوية)، F بين 6000 و7500، G بين 5200 و6000 (الشمس G2)، K بين 3700 و5200، M أقل من 3700 وأحمر. الترتيب جاء تاريخيًا من قوة خطوط الهيدروجين ثم أُعيد ترتيبه بالحرارة، ولهذا ليس أبجديًا. الخطوط تختلف لأن الحرارة تحدد أي مستويات طاقة تكون مشغولة.', en: 'O is above 30,000 K and blue, B 10,000-30,000, A 7,500-10,000 (strong hydrogen), F 6,000-7,500, G 5,200-6,000 (the Sun is G2), K 3,700-5,200, M below 3,700 and red. The order came from hydrogen line strength and was later re-sorted by temperature, which is why it is not alphabetical. Lines differ because temperature decides which energy levels are populated.' },
  tryThis: { ar: '<b>جرّب:</b> ضع 5800: صنف G، والشمس هنا. ضع 25,000: صنف B وأزرق. ضع 3000: صنف M وأحمر.', en: '<b>Try this:</b> Set 5800: class G, where the Sun sits. Set 25,000: class B and blue. Set 3000: class M and red.' },
  source: { label: 'Stellar classification — OBAFGKM temperature ranges', url: 'https://en.wikipedia.org/wiki/Stellar_classification' },
  init: function (api) {
    var T = 5800;
    var mClass = api.metric({ label: { ar: 'الصنف', en: 'Class' } });
    var mRange = api.metric({ label: { ar: 'مدى الصنف', en: 'Class range' }, unit: 'K' });
    var mPeak = api.metric({ label: { ar: 'ذروة الطيف', en: 'Peak' }, unit: 'nm' });
    var mColor = api.metric({ label: { ar: 'اللون', en: 'Colour' } });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة (كلفن)', en: 'Temperature (K)' }, min: 2400, max: 45000, step: 50, value: T,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { T = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var classes = [
      ['O', 30000, 45000, '#9bb0ff'], ['B', 10000, 30000, '#aabfff'], ['A', 7500, 10000, '#cad7ff'],
      ['F', 6000, 7500, '#f8f7ff'], ['G', 5200, 6000, '#fff4ea'], ['K', 3700, 5200, '#ffd2a1'], ['M', 2400, 3700, '#ffcc6f']
    ];
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // سبعة أقراص بلون كل صنف.
      var n = classes.length, R = Math.min(W / (n * 2.6), H * 0.18);
      for (var i = 0; i < n; i++) {
        var cx = W * (0.5 + (i - (n - 1) / 2) * 0.115), cy = H * 0.38;
        var active = T >= classes[i][1] && T <= classes[i][2];
        ctx.save();
        var grd = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
        grd.addColorStop(0, classes[i][3]); grd.addColorStop(1, 'rgba(20,30,45,.9)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(cx, cy, active ? R * 1.15 : R, 0, Math.PI * 2); ctx.fill();
        if (active) { ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2; ctx.stroke(); }
        ctx.restore();
        LAB.ctext(ctx, classes[i][0], cx, cy + R * 1.9, { align: 'center', color: active ? api.C.teal : api.C.muted, font: '700 14px system-ui,sans-serif' });
        LAB.ctext(ctx, LAB.fmt(classes[i][1] / 1000, 1) + 'k', cx, cy + R * 1.9 + 16, { align: 'center', color: api.C.faint, font: '600 9px system-ui,sans-serif' });
      }
      var cls = classes.filter(function (c) { return T >= c[1] && T <= c[2]; })[0] || classes[0];
      LAB.ctext(ctx, api.t('الصنف الحالي: ' + cls[0], 'current class: ' + cls[0]), W * 0.5, H * 0.78,
        { align: 'center', color: api.C.amber, font: '700 13px "Noto Kufi Arabic",system-ui,sans-serif' });
      mClass.set(cls[0]);
      mRange.set(LAB.fmt(cls[1], 0) + '–' + LAB.fmt(cls[2], 0));
      mPeak.set((2.897771955e6 / T).toFixed(0));
      mColor.set(T < 3700 ? api.t('أحمر', 'red') : T < 5200 ? api.t('برتقالي', 'orange') : T < 6000 ? api.t('أصفر', 'yellow') : T < 7500 ? api.t('أبيض مصفر', 'yellow-white') : T < 10000 ? api.t('أبيض', 'white') : api.t('أزرق', 'blue'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الحرف ليس اعتباطيًا: وراءه حرارة ولون وخطوط. عندما تقول «الشمس G2» فقد قلت حرارتها ولونها تقريبًا.', '<b>Takeaway:</b> The letter is not arbitrary: it encodes temperature, colour and lines. Saying "the Sun is G2" already states its temperature and colour.'));
  }
});
