// المحطة ٥٦ — قرص إيري: الضوء لا يرسم نقطة
LAB.define({
  id: 'airy', num: 56, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'قرص إيري: لماذا لا يكون النجم نقطة', en: 'The Airy disk: why a star is not a point' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'الحيود يجعل كل نجم قرصًا صغيرًا محاطًا بحلقات. قطر أول حلقة مظلمة = 2.44λ/D راديان.', en: 'Diffraction turns every star into a small disc ringed by halos. The first dark ring has diameter 2.44λ/D radians.' },
  fact: { ar: 'الفتحة الدائرية تنتج نمط حيود شدته (2J₁(x)/x)² حيث x = πD sinθ/λ. أول صفر عند sinθ = 1.22λ/D. هذا يحدد حد الفصل، ويفسّر لماذا تظهر النجوم اللامعة في الصور حلقات، ولماذا تحتاج التلسكوبات الكبيرة إلى بصريات مكيّفة.', en: 'A circular aperture produces a diffraction pattern of intensity (2J₁(x)/x)² with x = πD sinθ/λ, first zero at sinθ = 1.22λ/D. That sets the resolution limit and explains the rings around bright stars in images and why large telescopes need adaptive optics.' },
  tryThis: { ar: '<b>جرّب:</b> صغّر الفتحة: القرص يتضخم. غيّر الطول الموجي إلى الأحمر: القرص يتضخم أيضًا.', en: '<b>Try this:</b> Shrink the aperture: the disc swells. Shift to red light: it swells too.' },
  source: { label: 'Airy disk — first minimum at 1.22λ/D', url: 'https://en.wikipedia.org/wiki/Airy_disk' },
  init: function (api) {
    var D = 100, lam = 550;
    var mTheta = api.metric({ label: { ar: 'نصف قطر أول حلقة', en: 'First minimum radius' }, unit: '″' });
    var mDiam = api.metric({ label: { ar: 'قطر القرص', en: 'Disc diameter' }, unit: '″' });
    var mPix = api.metric({ label: { ar: 'على مستشعر 3.76 ميكرون', en: 'On a 3.76 µm sensor' }, unit: 'px' });
    var mF = api.metric({ label: { ar: 'الطول الموجي', en: 'Wavelength' }, unit: 'nm' });
    api.ui.slider(api.panel, { label: { ar: 'الفتحة (مم)', en: 'Aperture (mm)' }, min: 20, max: 400, step: 5, value: D,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { D = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الطول الموجي (نانومتر)', en: 'Wavelength (nm)' }, min: 400, max: 700, step: 5, value: lam,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { lam = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function J1(x) {   // تقريب بيسل من الرتبة الأولى
      if (x === 0) return 0.5;
      var ax = Math.abs(x), y, ans1, ans2, ans;
      if (ax < 8) {
        y = x * x;
        ans1 = x * (72362614232 + y * (-7895059235 + y * (242396853.1 + y * (-2972611.439 + y * (15704.48260 + y * -30.16036606)))));
        ans2 = 144725228442 + y * (2300535178 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
        return ans1 / ans2;
      }
      var z = 8 / ax, y2 = z * z, xx = ax - 2.356194491;
      ans1 = 1 + y2 * (0.183105e-2 + y2 * (-0.3516396496e-4 + y2 * (0.2457520174e-5 + y2 * -0.240337019e-6)));
      ans2 = 0.04687499995 + y2 * (-0.2002690873e-3 + y2 * (0.8449199096e-5 + y2 * (-0.88228987e-6 + y2 * 0.105787412e-6)));
      ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * ans1 - z * Math.sin(xx) * ans2);
      return x < 0 ? -ans : ans;
    }
    function draw() {
      var P = api.plot({ xlo: -4, xhi: 4, ylo: 0, yhi: 1.05, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('المسافة الزاوية (بمضاعفات λ/D)', 'angular distance (in λ/D)'), ylab: api.t('الشدة (نسبية)', 'intensity (relative)') });
      // النمط محسوبًا من دالة بيسل: الشدة = (2J₁(x)/x)²، وx هنا بمضاعفات 1.22.
      P.curve(function (u) {
        var x = 1.22 * Math.PI * Math.abs(u);
        if (Math.abs(u) < 1e-4) return 1;
        var v = 2 * J1(x) / x;
        return v * v;
      }, { from: -4, to: 4, samples: 600, color: api.C.teal, width: 2.2 });
      // مواضع الحلقات المظلمة الأولى.
      [1, 1.635, 2.679].forEach(function (k, i) {
        P.vline(k, { color: 'rgba(247,178,63,.35)', dash: [3, 3], width: 1 });
        P.vline(-k, { color: 'rgba(247,178,63,.35)', dash: [3, 3], width: 1 });
      });
      P.text(api.t('أول صفر عند 1.22λ/D', 'first zero at 1.22λ/D'), P.X(1.1) + 4, P.gy1 + 14,
        { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var theta = 1.22 * lam * 1e-9 / (D * 1e-3) * 206265;   // ثانية قوسية
      mTheta.set(theta.toFixed(2));
      mDiam.set((2 * theta).toFixed(2));
      mPix.set((2 * theta / 206265 * 1200 / 3.76e-6).toFixed(1));
      mF.set(lam.toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الضوء لا يستطيع رسم نقطة مثالية. الحجم الأدنى للصورة يحدده الحيود، وهذا الحد لا يُصلح بعدسات أفضل.', '<b>Takeaway:</b> Light cannot draw a perfect point. Diffraction sets the smallest possible image, and no better lens fixes that.'));
  }
});
