// المحطة ٨٢ — الخلفية الكونية: ضوء أول لحظة مرئية
LAB.define({
  id: 'cmb', num: 82, category: 'galaxies', icon: LAB.ICON.wave,
  title: { ar: 'الخلفية الكونية: صورة الكون طفلًا', en: 'The cosmic microwave background: the infant universe' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'إشعاع منتظم من كل اتجاه بدرجة 2.725 كلفن وذروة 1.06 مم. هو ضوء الكون عند عمر 380,000 سنة، تمدّد فأصبح ميكروويفًا.', en: 'A glow from every direction at 2.725 K peaking at 1.06 mm. It is the light of the universe at 380,000 years, stretched into microwaves.' },
  fact: { ar: 'قبل 380,000 سنة كان الكون بلازما معتمة. عندما برد إلى نحو 3,000 كلفن اتحدت الإلكترونات بالبروتونات فصار الغاز شفافًا، وانطلق الضوء. اليوم، بعد تمدد بنحو 1,100 مرة، نراه عند 2.725 كلفن. تقلباته الصغيرة (جزء من 100,000) هي بذور المجرات، وهي التي قاستها COBE وWMAP وبلانك. اكتشافه 1965 (بنسياس وويلسون) كان بالخطأ: ضجيج لم يستطيعوا التخلص منه.', en: 'Before 380,000 years the universe was an opaque plasma. Cooling to about 3,000 K let electrons bind to protons, the gas turned transparent and light escaped. After roughly 1,100-fold expansion we see it at 2.725 K. Its tiny ripples, one part in 100,000, are the seeds of galaxies, mapped by COBE, WMAP and Planck. It was found by accident in 1965 by Penzias and Wilson, as noise they could not remove.' },
  tryThis: { ar: '<b>جرّب:</b> قارن ذروة 2.725 كلفن (1.06 مم) بذروة الشمس (502 نانومتر): الفرق 2,100 مرة، وهو مقدار التمدد.', en: '<b>Try this:</b> Compare the 2.725 K peak (1.06 mm) with the Sun peak (502 nm): a factor of 2,100, which is the expansion.' },
  source: { label: 'Cosmic microwave background — 2.725 K blackbody', url: 'https://en.wikipedia.org/wiki/Cosmic_microwave_background' },
  init: function (api) {
    var T = 2.725;
    var mPeak = api.metric({ label: { ar: 'ذروة الطول الموجي', en: 'Peak wavelength' }, unit: 'mm' });
    var mFreq = api.metric({ label: { ar: 'التردد', en: 'Frequency' }, unit: 'GHz' });
    var mDens = api.metric({ label: { ar: 'عدد الفوتونات', en: 'Photons' }, unit: '/سم³' });
    var mNow = api.metric({ label: { ar: 'حرارة الانبعاث', en: 'Emission temperature' }, unit: 'K' });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة اليوم (كلفن)', en: 'Temperature today (K)' }, min: 1, max: 3000, step: 0.001, value: T,
      format: function (v) { return v < 10 ? v.toFixed(3) : v.toFixed(0); }, oninput: function (v) { T = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function B(lamMM, T) {
      var h = 6.62607015e-34, c = 2.99792458e8, k = 1.380649e-23;
      var l = lamMM * 1e-3;
      return 2 * h * c * c / Math.pow(l, 5) / (Math.exp(h * c / (l * k * T)) - 1);
    }
    function draw() {
      var P = api.plot({ xlo: 0.05, xhi: 20, ylo: 0, yhi: 1.1, xlog: true, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('الطول الموجي (مم)', 'wavelength (mm)'), ylab: api.t('الشدة (نسبية)', 'intensity (relative)') });
      var peak = 2.897771955 / T;   // مم
      var norm = B(peak, T);
      P.curve(function (l) { return B(l, T) / norm; }, { from: 0.05, to: 20, samples: 400, color: api.C.teal, width: 2.6 });
      P.dot(peak, 1, { color: api.C.amber, r: 4.5 });
      // نطاقات: ميكروويف.
      P.rect(1, 10, 0, 1.1, { fill: 'rgba(247,178,63,.07)', stroke: null });
      P.text(api.t('ميكروويف', 'microwave'), P.X(3), P.gy1 + 14, { align: 'center', color: 'rgba(247,178,63,.85)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mPeak.set(peak.toFixed(3));
      mFreq.set((299.792458 / peak).toFixed(0));
      // كثافة الفوتونات: 411 لكل سم³ عند 2.725 كلفن، تتناسب مع T³.
      mDens.set(LAB.fmt(411 * Math.pow(T / 2.725, 3), 0));
      mNow.set((T * 1100).toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الخلفية الكونية طيف جسم أسود مثالي بدرجة 2.725 كلفن، وهو أقوى دليل على أن الكون كان حارًا وكثيفًا.', '<b>Takeaway:</b> The background is a nearly perfect blackbody at 2.725 K, the strongest evidence that the universe was once hot and dense.'));
  }
});
