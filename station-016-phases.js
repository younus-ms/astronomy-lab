// المحطة ١٦ — أطوار القمر: النسبة المضاءة من الاستطالة
LAB.define({
  id: 'phases', num: 16, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'أطوار القمر: الشكل من الهندسة', en: 'Moon phases: the shape from geometry' },
  subtitle: { ar: 'القمر', en: 'The Moon' },
  card: { ar: 'نصف القمر مضاء دائمًا، والذي يتغيّر هو الزاوية التي نراه منها. النسبة المضاءة = (1 − cos الاستطالة)/2.', en: 'Half the Moon is always lit; what changes is the angle we see it from. Illuminated fraction = (1 − cos elongation)/2.' },
  fact: { ar: 'الاستطالة هي الزاوية بين الشمس والقمر كما نراها من الأرض. عند 0° (المحاق) يكون القمر بيننا وبين الشمس فالوجه المقابل لنا مظلم، وعند 180° (البدر) نرى الوجه المضاء كاملًا. الطور ليس ظل الأرض على القمر (ذلك هو الخسوف)، بل مجرد هندسة إضاءة. الدورة من محاق إلى محاق 29.53 يومًا (الشهر الاقتراني) أطول من الدورة النجمية 27.32 يومًا لأن الأرض تتحرك حول الشمس في الأثناء.', en: 'Elongation is the angle between Sun and Moon as seen from Earth. At 0° (new moon) the Moon is between us and the Sun, so the face toward us is dark; at 180° (full) we see the lit face entirely. A phase is not Earth shadow on the Moon (that is an eclipse) but simple illumination geometry. New moon to new moon is 29.53 days (the synodic month), longer than the 27.32-day sidereal month because Earth moves around the Sun meanwhile.' },
  tryThis: { ar: '<b>جرّب:</b> عند الاستطالة 90° يكون نصف القمر مضاء (التربيع). لاحظ أن القمر يشرق متأخرًا نحو 50 دقيقة كل يوم.', en: '<b>Try this:</b> At 90° elongation half the disc is lit (first quarter). Notice the Moon rises about 50 minutes later each day.' },
  source: { label: 'Lunar phase — illuminated fraction (1 − cos E)/2', url: 'https://en.wikipedia.org/wiki/Lunar_phase' },
  init: function (api) {
    var t = 7;    // أيام من المحاق
    var SYN = 29.53059;
    var mElong = api.metric({ label: { ar: 'الاستطالة', en: 'Elongation' }, unit: '°' });
    var mLit = api.metric({ label: { ar: 'النسبة المضاءة', en: 'Illuminated' }, unit: '%' });
    var mName = api.metric({ label: { ar: 'الطور', en: 'Phase' } });
    var mAge = api.metric({ label: { ar: 'عمر القمر', en: 'Moon age' }, unit: 'd' });
    api.ui.slider(api.panel, { label: { ar: 'أيام من المحاق', en: 'Days from new moon' }, min: 0, max: SYN, step: 0.1, value: t,
      format: function (v) { return v.toFixed(1) + 'd'; }, oninput: function (v) { t = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function draw() {
      var elong = 360 * t / SYN;
      var k = (1 - LAB.cosd(elong)) / 2;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var R = Math.min(W, H) * 0.30, cx = W * 0.5, cy = H * 0.5;
      // القرص: دائرة مظلمة ثم الجزء المضاء محسوبًا من الاستطالة.
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = '#0d1522'; ctx.fill();
      ctx.strokeStyle = 'rgba(140,175,215,.35)'; ctx.lineWidth = 1; ctx.stroke();
      // القوس المضاء: نصف دائرة + قوس القاطع (قطع ناقص نصف محوره الأفقي R·cos E).
      var waxing = (elong % 360) < 180;
      ctx.beginPath();
      ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2, waxing ? false : true);
      var ax = R * Math.abs(LAB.cosd(elong));
      ctx.ellipse(cx, cy, ax, R, 0, Math.PI / 2, -Math.PI / 2, waxing ? (k > 0.5) : (k <= 0.5));
      ctx.closePath();
      ctx.fillStyle = 'rgba(240,235,220,.92)'; ctx.fill();
      ctx.restore();
      // خطوط إرشادية: اتجاه الشمس.
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,.5)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - R * 1.6, cy); ctx.lineTo(cx + R * 1.6, cy); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('اتجاه الشمس', 'toward the Sun'), cx - R * 1.55, cy - 8,
        { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif', align: 'left' });
      var name = k < 0.02 ? api.t('محاق', 'new moon') : k > 0.98 ? api.t('بدر', 'full moon')
        : Math.abs(k - 0.5) < 0.03 ? (waxing ? api.t('تربيع أول', 'first quarter') : api.t('تربيع أخير', 'last quarter'))
        : (waxing ? (k < 0.5 ? api.t('هلال متزايد', 'waxing crescent') : api.t('أحدب متزايد', 'waxing gibbous'))
                  : (k < 0.5 ? api.t('هلال متناقص', 'waning crescent') : api.t('أحدب متناقص', 'waning gibbous')));
      mElong.set(elong.toFixed(1)); mLit.set((k * 100).toFixed(1)); mName.set(name); mAge.set(t.toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القمر لا يضيء ولا يظلم، ونحن نغيّر موقعنا منه. النسبة المضاءة دالة بسيطة في الاستطالة، والدورة 29.53 يومًا.', '<b>Takeaway:</b> The Moon neither lights up nor goes dark; we change our vantage. The illuminated fraction is a simple function of elongation, on a 29.53-day cycle.'));
  }
});
