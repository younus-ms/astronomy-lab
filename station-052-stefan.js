// المحطة ٥٢ — شتيفان-بولتزمان: اللمعان من الحرارة والمساحة
LAB.define({
  id: 'stefan', num: 52, category: 'light', icon: LAB.ICON.star,
  title: { ar: 'شتيفان-بولتزمان: اللمعان من الحرارة', en: 'Stefan-Boltzmann: luminosity from temperature' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'الطاقة المنبعثة تتناسب مع T⁴ والمساحة: L = 4πR²σT⁴. مضاعفة نصف القطر تضاعف اللمعان 4 مرات، ومضاعفة الحرارة 16 مرة.', en: 'Emitted power scales with T⁴ and area: L = 4πR²σT⁴. Doubling the radius quadruples luminosity; doubling temperature multiplies it by 16.' },
  fact: { ar: 'هذه المعادلة هي التي تحوّل نصف قطر نجم وحرارته إلى لمعانه. العملاق الأحمر نصف قطره 100 ضعف الشمس وحرارته نصفها: لمعانه = 100² × (0.5)⁴ = 625 ضعفًا. والقزم الأبيض نصف قطره 0.01 من الشمس وحرارته ضعفها: لمعانه 0.0001 × 16 = 0.0016. هذا التناقض بين الحرارة والحجم هو ما يفسّر وجود نجوم شديدة السخونة لكنها خفيفة جدًا.', en: 'This equation turns a star radius and temperature into its luminosity. A red giant 100 times the Sun radius at half its temperature: 100² × (0.5)⁴ = 625 times the luminosity. A white dwarf at 0.01 radius and twice the temperature: 0.0001 × 16 = 0.0016. That tension between heat and size is what explains stars that are very hot yet very faint.' },
  tryThis: { ar: '<b>جرّب:</b> ضع R = 100 و T = 2900: لمعان 625 شمس. ضع R = 0.01 و T = 11000: لمعان 0.0016.', en: '<b>Try this:</b> Set R = 100, T = 2900: 625 solar luminosities. Set R = 0.01, T = 11000: 0.0016.' },
  source: { label: 'Stefan-Boltzmann law — L = 4πR²σT⁴', url: 'https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law' },
  init: function (api) {
    var R = 1, T = 5772;
    var mL = api.metric({ label: { ar: 'اللمعان (بالشمس)', en: 'Luminosity (Sun = 1)' } });
    var mKind = api.metric({ label: { ar: 'نوع النجم', en: 'Star type' } });
    var mArea = api.metric({ label: { ar: 'المساحة النسبية', en: 'Relative area' } });
    var mFlux = api.metric({ label: { ar: 'التدفق السطحي', en: 'Surface flux' }, unit: 'MW/m²' });
    api.ui.slider(api.panel, { label: { ar: 'نصف القطر (بالشمس)', en: 'Radius (Sun = 1)' }, min: 0.005, max: 300, step: 0.005, value: R,
      format: function (v) { return v < 1 ? v.toFixed(3) : v.toFixed(1); }, oninput: function (v) { R = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة (كلفن)', en: 'Temperature (K)' }, min: 2000, max: 40000, step: 50, value: T,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { T = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var L = R * R * Math.pow(T / 5772, 4);
      var P = api.plot({ xlo: 2000, xhi: 40000, ylo: 1e-6, yhi: 1e7, xlog: true, ylog: true, pad: { l: 56, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الحرارة (كلفن)', 'temperature (K)'), ylab: api.t('اللمعان (شمس = 1)', 'luminosity (Sun = 1)') });
      // خطوط ثابتة لنصف القطر: 0.01، 1، 100.
      var radii = [[0.01, 'rgba(154,140,248,.55)', '0.01 R'], [1, 'rgba(247,178,63,.8)', '1 R'], [100, 'rgba(239,100,114,.55)', '100 R']];
      for (var i = 0; i < radii.length; i++) {
        var rr = radii[i][0];
        P.curve(function (t) { return rr * rr * Math.pow(t / 5772, 4); }, { from: 2000, to: 40000, samples: 240, color: radii[i][1], width: 1.8 });
        P.text(radii[i][2], P.X(36000), P.Y(rr * rr * Math.pow(36000 / 5772, 4)) - 6, { align: 'right', dir: 'ltr', color: radii[i][1], font: '600 9.5px system-ui,sans-serif' });
      }
      P.dot(T, Math.max(1e-6, L), { color: api.C.teal, r: 6, halo: 'rgba(55,214,194,.22)' });
      mL.set(L < 0.01 ? LAB.sci(L, 2) : L.toFixed(2));
      mKind.set(L > 1000 ? api.t('عملاق', 'giant') : L < 0.01 ? api.t('قزم', 'dwarf') : api.t('نسق رئيسي', 'main sequence'));
      mArea.set((R * R).toPrecision(3));
      mFlux.set((5.670374419e-8 * Math.pow(T, 4) / 1e6).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> اللمعان يعتمد على الحرارة أسّ 4 وعلى المساحة. لهذا يكون العملاق الأحمر ألمع من نجم ساخن صغير.', '<b>Takeaway:</b> Luminosity goes as the fourth power of temperature and as area. That is why a cool red giant outshines a hot small star.'));
  }
});
