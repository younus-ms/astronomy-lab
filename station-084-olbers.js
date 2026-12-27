// المحطة ٨٤ — مفارقة أولبرز: لماذا الليل مظلم؟
LAB.define({
  id: 'olbers', num: 84, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'مفارقة أولبرز: لماذا الليل مظلم؟', en: 'Olbers paradox: why is the night dark?' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'في كون لا نهائي وقديم وثابت، كل خط نظر ينتهي عند سطح نجم، فيجب أن تكون السماء لامعة كسطح الشمس. ليست كذلك لأن الكون له عمر محدود ويتمدد.', en: 'In an infinite, eternal, static universe every line of sight ends on a star surface, so the sky should shine like the Sun. It does not, because the universe has a finite age and expands.' },
  fact: { ar: 'قشرة كروية نصف قطرها r وسمكها dr فيها نجوم بعدد ∝ r²dr، وكل نجم يصل ضوؤه بمعامل 1/r². النتيجة: كل قشرة تعطي نفس القدر من الضوء، ومجموعها يتباعد. الحل: الضوء من مسافة أكبر من عمر الكون لم يصل بعد (أفق كوني)، وتمدده يقلل طاقة كل فوتون (انزياح أحمر) ويقلل معدل وصولها. الحساب هنا: النسبة بين سطوع السماء وسطح الشمس من عدد الأصداف المرئية.', en: 'A spherical shell of radius r and thickness dr holds stars in number ∝ r²dr, and each star contributes as 1/r², so every shell adds the same light and the sum diverges. The escape: light from beyond the horizon has not arrived yet, and expansion both reduces each photon energy (redshift) and its arrival rate. The calculation here is the ratio of sky brightness to the solar surface from the number of visible shells.' },
  tryThis: { ar: '<b>جرّب:</b> زد نصف قطر الكون المرئي: السطوع يقترب من سطح الشمس. قلّصه: السماء مظلمة.', en: '<b>Try this:</b> Grow the visible radius: brightness approaches the solar surface. Shrink it: the sky goes dark.' },
  source: { label: 'Olbers paradox — finite age and expansion', url: 'https://en.wikipedia.org/wiki/Olbers%27s_paradox' },
  init: function (api) {
    var shells = 3;   // عدد الأصداف المرئية (مقياس تعليمي)
    var mRatio = api.metric({ label: { ar: 'سطوع السماء / سطح الشمس', en: 'Sky / solar surface' } });
    var mCount = api.metric({ label: { ar: 'عدد النجوم في المدى', en: 'Stars in range' }, unit: '×10¹²' });
    var mNote = api.metric({ label: { ar: 'التفسير', en: 'Explanation' } });
    var mFrac = api.metric({ label: { ar: 'السماء مضاءة بنسبة', en: 'Sky lit' }, unit: '%' });
    api.ui.slider(api.panel, { label: { ar: 'عدد الأصداف المرئية', en: 'Visible shells' }, min: 0.1, max: 40, step: 0.1, value: shells,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { shells = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      // كل صدفة تساهم بنفس القدر؛ السطوع = مجموع مساهمات الأصداف.
      var P = api.plot({ xlo: 0, xhi: 40, ylo: 0, yhi: 1.1, pad: { l: 50, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('عدد الأصداف', 'number of shells'), ylab: api.t('السطوع النسبي', 'relative brightness') });
      P.curve(function (n) { return 1 - Math.exp(-n / 12); }, { from: 0, to: 40, samples: 240, color: api.C.teal, width: 2.4 });
      P.hline(1, { color: 'rgba(247,178,63,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('سطح الشمس', 'solar surface'), P.gx1 - 6, P.Y(1) - 5, { align: 'right', color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(shells, 1 - Math.exp(-shells / 12), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var ratio = 1 - Math.exp(-shells / 12);
      mRatio.set(ratio.toFixed(4));
      mCount.set((shells * shells * 0.6).toFixed(0));
      mFrac.set((ratio * 100).toFixed(2));
      mNote.set(ratio > 0.9 ? api.t('كون لانهائي قديم: سماء نهارية', 'infinite old universe: daylight sky') : ratio > 0.5 ? api.t('سطوع عالٍ', 'very bright') : api.t('سماء مظلمة كما نراها', 'dark sky, as we see it'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> ظلام الليل دليل كوني: عمر محدود وأفق محدود وتمدد. لو كان الكون أزليًا لاحترق كل شيء.', '<b>Takeaway:</b> The dark night is cosmological evidence: finite age, finite horizon, expansion. An eternal universe would have burned everything.'));
  }
});
