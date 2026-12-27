// المحطة ٨٦ — مقاييس المجرات: من قزم إلى وحش
LAB.define({
  id: 'galaxy-scale', num: 86, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'مقاييس المجرات', en: 'Galaxy scales' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'من مجرة قزمة فيها مليون نجم إلى M87 فيها تريليون: الكتلة تتراوح مليار مرة، ونصف القطر ألف مرة.', en: 'From a dwarf with a million stars to M87 with a trillion: masses span a billionfold and radii a thousandfold.' },
  fact: { ar: 'المجرات القزمة كتلتها 10⁷–10⁹ كتلة شمسية ونصف قطرها 1–3 كيلوفرستك، ومجرتنا 10¹¹ كتلة شمسية و15 كيلوفرستك نصف قطر، والعمالقة البيضاوية 10¹³ كتلة شمسية و100 كيلوفرستك. عدد النجوم يُقدّر بقسمة الكتلة النجمية على متوسط كتلة نجم (0.5 شمس). لاحظ أن معظم الكتلة مظلمة: النجوم تمثل بضعة بالمئة فقط.', en: 'Dwarfs run 10⁷–10⁹ solar masses within 1–3 kpc; our Galaxy has 10¹¹ in 15 kpc; giant ellipticals reach 10¹³ in 100 kpc. Star counts come from dividing stellar mass by a mean stellar mass near 0.5 Sun. Note that most of the mass is dark: stars are only a few percent.' },
  tryThis: { ar: '<b>جرّب:</b> انتقل من القزمة إلى M87: الكتلة تكبر مليون مرة والقطر 30 مرة فقط، فالكثافة السطحية ترتفع.', en: '<b>Try this:</b> Move from a dwarf to M87: mass grows a millionfold while radius grows only 30 times, so surface density rises.' },
  source: { label: 'Galaxy — mass and size ranges', url: 'https://en.wikipedia.org/wiki/Galaxy' },
  init: function (api) {
    var i = 2;
    var gals = [
      { ar: 'قزمة الرامي', en: 'Sagittarius dwarf', M: 4e8, R: 2, type: 'dwarf' },
      { ar: 'سحابة ماجلان الكبرى', en: 'Large Magellanic Cloud', M: 1.4e10, R: 4.3, type: 'irregular' },
      { ar: 'درب التبانة', en: 'Milky Way', M: 1.0e11, R: 15, type: 'spiral' },
      { ar: 'أندروميدا', en: 'Andromeda', M: 1.5e11, R: 22, type: 'spiral' },
      { ar: 'M87', en: 'M87', M: 2.4e12, R: 65, type: 'elliptical' },
      { ar: 'IC 1101', en: 'IC 1101', M: 1e13, R: 200, type: 'elliptical' }
    ];
    var mStars = api.metric({ label: { ar: 'عدد النجوم', en: 'Stars' } });
    var mRho = api.metric({ label: { ar: 'الكتلة الحجمية', en: 'Mean density' }, unit: 'M☉/pc³' });
    var mEsc = api.metric({ label: { ar: 'سرعة الإفلات', en: 'Escape speed' }, unit: 'km/s' });
    var mType = api.metric({ label: { ar: 'النوع', en: 'Type' } });
    api.ui.slider(api.panel, { label: { ar: 'المجرة', en: 'Galaxy' }, min: 0, max: gals.length - 1, step: 1, value: i,
      format: function (v) { return api.lang === 'ar' ? gals[v].ar : gals[v].en; }, oninput: function (v) { i = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: 1, xhi: 300, ylo: 1e7, yhi: 1e14, xlog: true, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('نصف القطر (كيلوفرستك)', 'radius (kpc)'), ylab: api.t('الكتلة (شمس)', 'mass (Sun)') });
      for (var k = 0; k < gals.length; k++) {
        var g = gals[k];
        P.dot(g.R, g.M, { color: k === i ? api.C.amber : 'rgba(200,220,240,.6)', r: k === i ? 6 : 4 });
        if (k === i) P.label(api.lang === 'ar' ? g.ar : g.en, g.R, g.M, { align: 'center', dy: -12, color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      var g2 = gals[i];
      mStars.set(LAB.sci(g2.M * 0.05 / 0.5, 2));
      mRho.set((g2.M / (4 / 3 * Math.PI * Math.pow(g2.R, 3))).toFixed(1));
      // سرعة الإفلات عند نصف القطر: v = sqrt(2GM/R).
      mEsc.set((Math.sqrt(2 * 6.6743e-11 * g2.M * 1.98892e30 / (g2.R * 3.0857e19)) / 1000).toFixed(0));
      mType.set(g2.type === 'dwarf' ? api.t('قزمة', 'dwarf') : g2.type === 'spiral' ? api.t('حلزونية', 'spiral') : g2.type === 'irregular' ? api.t('غير منتظمة', 'irregular') : api.t('بيضاوية', 'elliptical'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المجرات تختلف في الحجم ألف مرة والكتلة مليون مرة، لكن كلها تخضع لقانون واحد للدوران.', '<b>Takeaway:</b> Galaxies differ a thousandfold in size and a millionfold in mass, yet all obey one law of rotation.'));
  }
});
