// المحطة ٦٣ — مخطط هرتزسبرونغ-راسل: خريطة النجوم
LAB.define({
  id: 'hr-diagram', num: 63, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'مخطط HR: خريطة النجوم', en: 'The HR diagram: a map of stars' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'لو وضعنا كل نجم على رسم بين حرارته ولمعانه، تجمّع 90% منهم على خط واحد: النسق الرئيسي.', en: 'Plot every star by temperature and luminosity and 90% of them fall on one line: the main sequence.' },
  fact: { ar: 'المخطط (1911 هرتزسبرونغ، 1913 راسل) هو أهم رسم في الفلك النجمي. المحور الأفقي الحرارة (من اليسار الساخن إلى اليمين البارد)، والرأسي اللمعان لوغاريتميًا. المناطق الثلاث: النسق الرئيسي (اندماج الهيدروجين)، العمالقة والأعمالقة (وقود متقدم، حجم كبير)، والأقمار البيض (بقايا كثيفة صغيرة). موقع النجم على المخطط يحدد عمره ومصيره.', en: 'The diagram (Hertzsprung 1911, Russell 1913) is the most important plot in stellar astronomy: temperature across, luminosity up a logarithmic axis. Three regions: the main sequence (hydrogen fusion), giants and supergiants (advanced burning, large size) and white dwarfs (dense small remnants). A star position fixes its age and fate.' },
  tryThis: { ar: '<b>جرّب:</b> الشعرى اليمانية فوق النسق بقليل، ومنكب الجوزاء عملاق أحمر. ضع مؤشرك على نجم وشوف نصف قطره.', en: '<b>Try this:</b> Sirius sits just above the main sequence; Betelgeuse is a red supergiant. Point at a star to read its radius.' },
  source: { label: 'Hertzsprung-Russell diagram', url: 'https://en.wikipedia.org/wiki/Hertzsprung%E2%80%93Russell_diagram' },
  init: function (api) {
    // نجوم حقيقية: الحرارة (كلفن)، اللمعان (شمس = 1)، الاسم.
    var stars = [
      [9940, 25.4, 'الشعرى اليمانية', 'Sirius A'], [5772, 1, 'الشمس', 'Sun'], [3600, 100000, 'منكب الجوزاء', 'Betelgeuse'],
      [12100, 120000, 'رجل الجبار', 'Rigel'], [9602, 40, 'النسر الواقع', 'Vega'], [6530, 6.9, 'الشعرى الشامية', 'Procyon A'],
      [4286, 170, 'السماك الرامح', 'Arcturus'], [3910, 439, 'الدبران', 'Aldebaran'], [22400, 20500, 'السماك الأعزل', 'Spica'],
      [6015, 1260, 'الجدي', 'Polaris'], [4970, 79, 'العيوق', 'Capella'], [7550, 10.6, 'النسر الطائر', 'Altair'],
      [8525, 196000, 'ذنب الدجاجة', 'Deneb'], [3042, 0.0017, 'القنطور الأقرب', 'Proxima Cen'], [25200, 0.026, 'الشعرى ب', 'Sirius B'],
      [16500, 0.013, '40 إيريداني ب', '40 Eri B']
    ];
    var sel = 1;
    var mL = api.metric({ label: { ar: 'اللمعان', en: 'Luminosity' }, unit: 'شمس' });
    var mR = api.metric({ label: { ar: 'نصف القطر', en: 'Radius' }, unit: 'شمس' });
    var mClass = api.metric({ label: { ar: 'المنطقة', en: 'Region' } });
    var mT = api.metric({ label: { ar: 'الحرارة', en: 'Temperature' }, unit: 'K' });
    api.ui.slider(api.panel, { label: { ar: 'النجم', en: 'Star' }, min: 0, max: stars.length - 1, step: 1, value: sel,
      format: function (v) { return api.lang === 'ar' ? stars[v][2] : stars[v][3]; }, oninput: function (v) { sel = v; draw(); } });
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    function draw() {
      // المحور الأفقي معكوس: الحرارة تنقص إلى اليمين.
      var P = api.plot({ xlo: 45000, xhi: 2500, ylo: 1e-4, yhi: 1e6, ylog: true, pad: { l: 52, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الحرارة (كلفن) ←', 'temperature (K) →'), ylab: api.t('اللمعان (شمس)', 'luminosity (Sun)') });
      // النسق الرئيسي كمنحنى نظري: L ≈ (T/5772)^5 تقريبًا.
      P.curve(function (t) { return Math.pow(t / 5772, 5); }, { from: 2600, to: 40000, samples: 300, color: 'rgba(55,214,194,.35)', width: 6 });
      P.text(api.t('النسق الرئيسي', 'main sequence'), P.X(9000), P.Y(3), { align: 'center', color: 'rgba(55,214,194,.8)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.text(api.t('عمالقة', 'giants'), P.X(4000), P.Y(2000), { align: 'center', color: 'rgba(247,178,63,.8)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.text(api.t('أقزام بيض', 'white dwarfs'), P.X(20000), P.Y(0.005), { align: 'center', color: 'rgba(154,140,248,.8)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var col = i === sel ? api.C.amber : LAB.starColor(0.5 - (s[0] - 3000) / 20000);
        P.dot(s[0], s[1], { color: i === sel ? api.C.amber : 'rgba(230,240,255,.85)', r: i === sel ? 7 : 4 });
        if (i === sel) P.label(api.lang === 'ar' ? s[2] : s[3], s[0], s[1], { align: 'center', dy: -12, color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var st2 = stars[sel];
      mL.set(st2[1] < 0.01 ? LAB.sci(st2[1], 2) : LAB.fmt(st2[1], st2[1] < 10 ? 2 : 0));
      // نصف القطر من L = R²(T/5772)⁴.
      mR.set(Math.sqrt(st2[1] / Math.pow(st2[0] / 5772, 4)).toFixed(2));
      mT.set(LAB.fmt(st2[0], 0));
      mClass.set(st2[1] > 1000 ? api.t('عملاق/فائق', 'giant/supergiant') : st2[1] < 0.01 ? api.t('قزم أبيض', 'white dwarf') : api.t('نسق رئيسي', 'main sequence'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المخطط ليس رسمًا للناس بل للنجوم: تجمّعها على خط واحد يعني أن الحرارة واللمعان مرتبطان بقانون واحد هو الكتلة.', '<b>Takeaway:</b> The diagram is a portrait not of people but of stars: their clustering on one line means temperature and luminosity are tied by a single law, mass.'));
  }
});
