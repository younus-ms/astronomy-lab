// المحطة ٢٩ — قانون كبلر الثالث: P² ∝ a³
LAB.define({
  id: 'kepler3', num: 29, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'قانون كبلر الثالث: P² ∝ a³', en: 'Kepler third law: P² ∝ a³' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'مربع الدورة يتناسب مع مكعب نصف المحور الأكبر. بالسنين والوحدات الفلكية يكون P² = a³ بلا أي ثابت.', en: 'The square of the period scales with the cube of the semi-major axis. In years and AU, P² = a³ with no constant at all.' },
  fact: { ar: 'على الرسم اللوغاريتمي تكون كل الكواكب على خط ميله 1.5 لأن log P = 1.5 log a. القانون يعمل للكواكب والأقمار والنجوم المزدوجة، والثابت يعتمد على الكتلة الكلية: P² = 4π²a³/(G(M+m)). لهذا يمكن قياس كتلة أي جسم مركزي من دورة جسم يدور حوله.', en: 'On a log-log plot every planet lies on a line of slope 1.5 because log P = 1.5 log a. The law holds for planets, moons and binary stars; the constant carries the total mass: P² = 4π²a³/(G(M+m)). That is how the mass of any central body is measured from a satellite orbit.' },
  tryThis: { ar: '<b>جرّب:</b> ضع مؤشرًا على نبتون: a = 30.07 و P = 164.8، و(30.07)^1.5 = 164.9. القاعدة تصدق على بعد 30 وحدة فلكية.', en: '<b>Try this:</b> Point at Neptune: a = 30.07, P = 164.8, and 30.07^1.5 = 164.9. The rule holds 30 AU out.' },
  source: { label: 'Kepler third law — P² = a³ in years and AU', url: 'https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion' },
  init: function (api) {
    var sel = 4;
    var mP = api.metric({ label: { ar: 'الدورة P', en: 'Period P' }, unit: 'سنة' });
    var mA = api.metric({ label: { ar: 'نصف المحور a', en: 'Semi-major a' }, unit: 'AU' });
    var mPred = api.metric({ label: { ar: 'a^1.5', en: 'a^1.5' }, unit: 'سنة' });
    var mErr = api.metric({ label: { ar: 'الخطأ', en: 'Error' }, unit: '%' });
    api.ui.slider(api.panel, { label: { ar: 'الكوكب', en: 'Planet' }, min: 0, max: LAB.PLANETS.length - 1, step: 1, value: sel,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; }, oninput: function (v) { sel = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 0.3, xhi: 60, ylo: 0.1, yhi: 400, xlog: true, ylog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('نصف المحور a (AU)', 'semi-major axis a (AU)'), ylab: api.t('الدورة P (سنة)', 'period P (years)') });
      // الخط النظري P = a^1.5
      P.curve(function (a) { return Math.pow(a, 1.5); }, { from: 0.3, to: 60, color: 'rgba(247,178,63,.8)', width: 1.8, dash: [6, 4] });
      for (var i = 0; i < LAB.PLANETS.length; i++) {
        var p = LAB.PLANETS[i];
        P.dot(p.a, p.P, { color: i === sel ? api.C.teal : 'rgba(200,220,240,.65)', r: i === sel ? 6 : 4 });
        if (i === sel) P.label(api.lang === 'ar' ? p.ar : p.en, p.a, p.P, { align: 'center', dy: -12, color: api.C.teal, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var s = LAB.PLANETS[sel];
      mP.set(s.P.toFixed(3)); mA.set(s.a.toFixed(3));
      mPred.set(Math.pow(s.a, 1.5).toFixed(3));
      mErr.set((Math.abs(Math.pow(s.a, 1.5) - s.P) / s.P * 100).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> البعد يحدد الزمن: مضاعفة نصف المحور تزيد الدورة 2.83 مرة. هذا القانون هو مسطرة الكتل في الفلك.', '<b>Takeaway:</b> Distance sets time: doubling the semi-major axis multiplies the period by 2.83. This law is astronomy mass ruler.'));
  }
});
