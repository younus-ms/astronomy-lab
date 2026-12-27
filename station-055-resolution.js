// المحطة ٥٥ — حد دوز: أصغر تفصيل يراه تلسكوبك
LAB.define({
  id: 'dawes', num: 55, category: 'light', icon: LAB.ICON.scope,
  title: { ar: 'حد دوز: قدرة الفصل', en: 'The Dawes limit: resolving power' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'أصغر زاوية يفصلها تلسكوب = 116/D ثانية قوسية (D بالمليمتر). 100 مم تفصل 1.16″، و200 مم تفصل 0.58″.', en: 'The smallest angle a telescope separates is 116/D arcseconds (D in mm). A 100 mm scope resolves 1.16″; 200 mm resolves 0.58″.' },
  fact: { ar: 'حد دوز تقريب عملي مبني على تجربة، والأصل النظري هو حد ريليه 1.22λ/D. عند 550 نانومتر و100 مم: 1.38″ نظريًا و1.16″ بدوز. الفرق لأن دوز قاس على نجوم متساوية السطوع، والعين تفصلها قبل أن تتلامس تمامًا. لكن الفصل الحقيقي غالبًا محدود بالغلاف الجوي (1–2″) لا بالمرآة، ولهذا تُبنى التلسكوبات الكبيرة للضوء لا للتفصيل.', en: 'The Dawes limit is a practical rule from observation; the theoretical one is Rayleigh 1.22λ/D. At 550 nm and 100 mm that is 1.38″ against Dawes 1.16″. Dawes measured equal stars that the eye separates before the discs fully merge. Real resolution is usually set by the atmosphere (1–2″), not the mirror, which is why large telescopes are built for light rather than detail.' },
  tryThis: { ar: '<b>جرّب:</b> 60 مم: 1.9″، أصغر من ذلك لا يفصل. 400 مم: 0.29″، لكن الغلاف الجوي غالبًا لا يسمح.', en: '<b>Try this:</b> 60 mm: 1.9″. 400 mm: 0.29″, though the atmosphere rarely allows it.' },
  source: { label: 'Dawes limit — 116/D arcseconds', url: 'https://en.wikipedia.org/wiki/Dawes%27_limit' },
  init: function (api) {
    var D = 200;
    var mRes = api.metric({ label: { ar: 'حد دوز', en: 'Dawes limit' }, unit: '″' });
    var mRay = api.metric({ label: { ar: 'حد ريليه', en: 'Rayleigh limit' }, unit: '″' });
    var mMoon = api.metric({ label: { ar: 'أصغر فوهة على القمر', en: 'Smallest lunar crater' }, unit: 'km' });
    var mPlanet = api.metric({ label: { ar: 'المريخ عند التقارب', en: 'Mars at closest' }, unit: '″' });
    api.ui.slider(api.panel, { label: { ar: 'قطر المرآة (مم)', en: 'Aperture (mm)' }, min: 30, max: 1000, step: 5, value: D,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { D = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 30, xhi: 1000, ylo: 0, yhi: 4, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('قطر المرآة (مم)', 'aperture (mm)'), ylab: api.t('زاوية الفصل (ثانية قوسية)', 'resolution (arcsec)') });
      P.curve(function (d) { return 116 / d; }, { from: 30, to: 1000, samples: 240, color: api.C.teal, width: 2.4 });
      P.curve(function (d) { return 138 / d; }, { from: 30, to: 1000, samples: 240, color: 'rgba(154,140,248,.55)', width: 1.6, dash: [5, 4] });
      // حدود الغلاف الجوي.
      P.hline(1.0, { color: 'rgba(239,100,114,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('حد الغلاف الجوي ≈ 1″', 'atmosphere ≈ 1″'), P.gx0 + 8, P.Y(1) - 5, { color: api.C.red, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      P.dot(D, 116 / D, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mRes.set((116 / D).toFixed(2));
      mRay.set((138 / D).toFixed(2));
      // أصغر فوهة على القمر: 1″ يقابل 1.86 كم على سطح القمر (384,400 كم).
      mMoon.set((116 / D * 384400 / 206265).toFixed(1));
      mPlanet.set('25');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التفصيل يتناسب عكسيًا مع القطر، والغلاف الجوي يضع سقفًا عند 1″. لهذا تُرسل التلسكوبات إلى الفضاء أو تُجمع في مصفوفات.', '<b>Takeaway:</b> Detail scales inversely with aperture, and the atmosphere caps it near 1″. That is why telescopes go to space or combine into arrays.'));
  }
});
