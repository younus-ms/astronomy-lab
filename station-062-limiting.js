// المحطة ٦٢ — القدر المحدّ: أضعف نجم يراه تلسكوبك
LAB.define({
  id: 'limiting-mag', num: 62, category: 'light', icon: LAB.ICON.scope,
  title: { ar: 'القدر المحدّ لرصدك', en: 'Your limiting magnitude' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'قاعدة تقريبية: كل مضاعفة في القطر تعطي 1.5 قدر، والسماء المظلمة تعطي قدرًا ونصفًا إضافيًا.', en: 'A working rule: each doubling of aperture gains 1.5 magnitudes, and a dark sky adds another magnitude and a half.' },
  fact: { ar: 'التدفق المجموع يتناسب مع مساحة الفتحة (D²)، وكل 2.5 قدر = 10 أضعاف. لذلك القدر المحدّ ≈ 2.5 log₁₀(D/D_eye) + m_eye مع تصحيح لسطوع السماء. العين بحدقة 7 مم ترى 6.5 في سماء مظلمة، والتلسكوب 200 مم يصل إلى 14 تقريبًا في نفس السماء، وأقل في مدينة مضيئة. القاعدة تقريبية وتُذكر كذلك في SOURCES.', en: 'Collected flux scales with aperture area (D²) and every 2.5 magnitudes is a factor of ten, so m_lim ≈ 2.5 log₁₀(D/D_eye) + m_eye with a sky-brightness correction. A 7 mm pupil reaches 6.5 under a dark sky; a 200 mm telescope reaches about 14 under the same sky, less in a city. The rule is approximate and is marked as such in SOURCES.' },
  tryThis: { ar: '<b>جرّب:</b> 200 مم في سماء مظلمة: 13.9. نفس التلسكوب في مدينة: 11.5 تقريبًا.', en: '<b>Try this:</b> 200 mm under a dark sky: 13.9. The same scope in a city: about 11.5.' },
  source: { label: 'Limiting magnitude — aperture and sky brightness', url: 'https://en.wikipedia.org/wiki/Limiting_magnitude' },
  init: function (api) {
    var D = 200, sky = 21.5;    // مم، قدر/ثانية قوسية²
    var mRes = api.metric({ label: { ar: 'القدر المحدّ', en: 'Limiting magnitude' } });
    var mGain = api.metric({ label: { ar: 'مقارنة بالعين', en: 'Gain over eye' }, unit: 'mag' });
    var mObjs = api.metric({ label: { ar: 'ماذا ترى', en: 'What you can see' } });
    var mFov = api.metric({ label: { ar: 'سطوع السماء', en: 'Sky brightness' }, unit: 'mag/arcsec²' });
    api.ui.slider(api.panel, { label: { ar: 'الفتحة (مم)', en: 'Aperture (mm)' }, min: 5, max: 1000, step: 5, value: D,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { D = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'سطوع السماء', en: 'Sky brightness' }, min: 17, max: 22, step: 0.1, value: sky,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { sky = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 5, xhi: 1000, ylo: 6, yhi: 17, xlog: true, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الفتحة (مم)', 'aperture (mm)'), ylab: api.t('القدر المحدّ', 'limiting magnitude') });
      // ثلاثة خطوط لثلاث سماوات.
      [[22, api.t('سماء مظلمة', 'dark sky'), 'rgba(55,214,194,.85)'],
       [19, api.t('ضوء مدينة', 'city glow'), 'rgba(247,178,63,.7)'],
       [17.5, api.t('مدينة كبيرة', 'big city'), 'rgba(239,100,114,.6)']].forEach(function (s) {
        P.curve(function (d) { return 2.5 * Math.log10(d / 7) + (s[0] - 21.5) + 6.5 + 1.5; },
          { from: 5, to: 1000, samples: 200, color: s[2], width: 2 });
      });
      var lim = 2.5 * Math.log10(D / 7) + (sky - 21.5) + 6.5 + 1.5;
      P.dot(D, Math.min(17, Math.max(6, lim)), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      mRes.set(lim.toFixed(1));
      mGain.set((lim - 6.5).toFixed(1));
      mObjs.set(lim > 13 ? api.t('مجرات وسدم بعيدة', 'distant galaxies and nebulae') : lim > 11 ? api.t('عناقيد ونجوم خافتة', 'clusters and faint stars') : lim > 8 ? api.t('أقمار وكويكبات', 'moons and asteroids') : api.t('النجوم اللامعة فقط', 'only bright stars'));
      mFov.set(sky.toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الضوء يُجمع بالمساحة، والقدر يزيد باللوغاريتم: مضاعفة القطر تعطي 1.5 قدر. لكن سماء مظلمة تساوي أكبر من عدسة أفضل.', '<b>Takeaway:</b> Light scales with area and magnitude with a logarithm: doubling the aperture gains 1.5 magnitudes. But a dark sky beats a better lens.'));
  }
});
