// المحطة ٥٠ — إشعاع الجسم الأسود: قانون بلانك
LAB.define({
  id: 'planck', num: 50, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'الجسم الأسود: قانون بلانك', en: 'Blackbody radiation: the Planck law' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'كل جسم له طيف محدد الشكل يعتمد على درجة حرارته فقط. الشمس (5772 كلفن) تصدر ذروتها عند 502 نانومتر، أي أخضر في العين.', en: 'Every body has a spectrum whose shape depends only on its temperature. The Sun at 5772 K peaks at 502 nm, which the eye reads as green.' },
  fact: { ar: 'B_λ(T) = 2hc²/λ⁵ · 1/(e^(hc/λkT) − 1). القانون يجمع بين رايلي-جينز عند الأطوال الطويلة وقانون فين عند القصيرة، وحلّ «كارثة الأشعة فوق البنفسجية» التي حيّرت الفيزياء الكلاسيكية. المساحة تحت المنحنى هي الطاقة الكلية (شتيفان-بولتزمان)، والذروة تُعطي قانون فين. لاحظ أن الذروة الحقيقية للشمس عند 502 نانومتر لكنها تبدو بيضاء لأن العين تجمع كل الأطوال.', en: 'B_λ(T) = 2hc²/λ⁵ · 1/(e^(hc/λkT) − 1). It joins Rayleigh-Jeans at long wavelengths with Wien at short ones, resolving the ultraviolet catastrophe of classical physics. Area under the curve is total energy (Stefan-Boltzmann); the peak gives Wien law. The Sun peaks at 502 nm yet looks white because the eye sums all wavelengths.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الحرارة: 3000 كلفن نجم أحمر، 5772 الشمس، 30000 نجم أزرق. الذروة تتحرك عكسيًا مع الحرارة.', en: '<b>Try this:</b> Change the temperature: 3000 K a red star, 5772 the Sun, 30000 a blue star. The peak moves inversely with temperature.' },
  source: { label: 'Planck law — spectral radiance of a blackbody', url: 'https://en.wikipedia.org/wiki/Planck%27s_law' },
  init: function (api) {
    var T = 5772;
    var mPeak = api.metric({ label: { ar: 'ذروة الطول الموجي', en: 'Peak wavelength' }, unit: 'nm' });
    var mFlux = api.metric({ label: { ar: 'الطاقة الكلية', en: 'Total flux' }, unit: 'MW/m²' });
    var mColor = api.metric({ label: { ar: 'اللون', en: 'Colour' } });
    var mFrac = api.metric({ label: { ar: 'المرئي من الطاقة', en: 'Visible share' }, unit: '%' });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة (كلفن)', en: 'Temperature (K)' }, min: 1000, max: 40000, step: 50, value: T,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { T = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function B(l, T) {           // l بالميكرومتر، والنتيجة اعتباطية للرسم
      var h = 6.62607015e-34, c = 2.99792458e8, k = 1.380649e-23;
      var lm = l * 1e-6;
      return 2 * h * c * c / Math.pow(lm, 5) / (Math.exp(h * c / (lm * k * T)) - 1);
    }
    function draw() {
      var P = api.plot({ xlo: 0.05, xhi: 3, ylo: 0, yhi: 1.15, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الطول الموجي (ميكرومتر)', 'wavelength (µm)'), ylab: api.t('الشدة (نسبية)', 'intensity (relative)') });
      // ثلاث درجات حرارة للمقارنة، كل منحنى مُطبّع لأقصاه.
      var temps = [[3000, 'rgba(239,100,114,.55)'], [5772, 'rgba(247,178,63,.95)'], [12000, 'rgba(74,168,224,.6)']];
      for (var i = 0; i < temps.length; i++) {
        var tt = temps[i][0];
        var peak = B(2.897771955e3 / tt, tt);
        P.curve(function (l) { return B(l, tt) / peak; }, { from: 0.05, to: 3, samples: 300, color: temps[i][1], width: 2 });
      }
      var peak2 = B(2.897771955e3 / T, T);
      P.curve(function (l) { return B(l, T) / peak2; }, { from: 0.05, to: 3, samples: 300, color: api.C.teal, width: 2.6 });
      // نطاق الرؤية.
      P.rect(0.38, 0.75, 0, 1.15, { fill: 'rgba(90,217,122,.08)', stroke: null });
      P.text(api.t('المرئي', 'visible'), P.X(0.56), P.gy1 + 14, { align: 'center', color: 'rgba(90,217,122,.9)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var lamPeak = 2.897771955e3 / T;   // بالميكرومتر
      P.dot(lamPeak, 1, { color: api.C.amber, r: 4.5 });
      var flux = 5.670374419e-8 * Math.pow(T, 4) / 1e6;
      mPeak.set((lamPeak * 1000).toFixed(1));
      mFlux.set(flux.toFixed(1));
      mColor.set(T < 3500 ? api.t('أحمر', 'red') : T < 5000 ? api.t('برتقالي', 'orange') : T < 6500 ? api.t('أبيض مصفر', 'yellow-white') : T < 10000 ? api.t('أبيض', 'white') : api.t('أزرق', 'blue'));
      // نسبة الطاقة في النطاق المرئي (تكامل عددي).
      var tot = 0, vis = 0;
      for (var l = 0.05; l < 6; l += 0.005) {
        var v = B(l, T) * 0.005;
        tot += v;
        if (l >= 0.38 && l <= 0.75) vis += v;
      }
      mFrac.set((vis / tot * 100).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الحرارة وحدها تحدد شكل الطيف ولونه. من طيف نجم نقرأ درجة حرارته بلا أن نلمسه.', '<b>Takeaway:</b> Temperature alone sets the spectrum shape and colour. From a star spectrum we read its temperature without touching it.'));
  }
});
