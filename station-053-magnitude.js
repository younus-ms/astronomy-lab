// المحطة ٥٣ — مقياس القدر: لوغاريتم معكوس
LAB.define({
  id: 'magnitude', num: 53, category: 'light', icon: LAB.ICON.star,
  title: { ar: 'مقياس القدر: كل 5 أقدار = 100 ضعف', en: 'The magnitude scale: five steps, 100 times' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'الفرق 5 أقدار يعني فرق 100 ضعف في التدفق، والقدر الأصغر ألمع (بسبب ترتيب هيبارخوس القديم).', en: 'A difference of five magnitudes is a factor of 100 in flux, and the smaller magnitude is the brighter one, a legacy of Hipparchus ranking.' },
  fact: { ar: 'm₁ − m₂ = −2.5 log₁₀(F₁/F₂). الشمس −26.7، البدر −12.7، الشعرى اليمانية −1.46، أضعف نجم تراه العين 6، وتلسكوب هابل يصل إلى 31. الفرق بين الشمس وأضعف نجم مرئي بالعين نحو 33 قدرًا، أي 10¹³ ضعفًا في التدفق. المقياس نسبي ولوغاريتمي، ولهذا تُجمع الأقدار لا تُضرب.', en: 'm₁ − m₂ = −2.5 log₁₀(F₁/F₂). The Sun is −26.7, the full Moon −12.7, Sirius −1.46, the faintest naked-eye star about 6, and Hubble reaches 31. That span is roughly 33 magnitudes, a factor of 10¹³ in flux. The scale is relative and logarithmic, which is why magnitudes add rather than multiply.' },
  tryThis: { ar: '<b>جرّب:</b> الفرق 5 أقدار = 100 ضعف. الفرق 10 = 10,000. الفرق 2.5 = 10.', en: '<b>Try this:</b> Five magnitudes is 100×. Ten is 10,000×. Two and a half is 10×.' },
  source: { label: 'Magnitude (astronomy) — Pogson ratio 100^(1/5)', url: 'https://en.wikipedia.org/wiki/Magnitude_(astronomy)' },
  init: function (api) {
    var m1 = -1.46, m2 = 6;
    var mRatio = api.metric({ label: { ar: 'نسبة التدفق', en: 'Flux ratio' } });
    var mDiff = api.metric({ label: { ar: 'الفرق', en: 'Difference' }, unit: 'mag' });
    var mObj = api.metric({ label: { ar: 'مثال', en: 'Example' } });
    var mFaint = api.metric({ label: { ar: 'أضعف بـ100 مرة', en: '100× fainter' } });
    api.ui.slider(api.panel, { label: { ar: 'قدر النجم الأول', en: 'First magnitude' }, min: -27, max: 31, step: 0.1, value: m1,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { m1 = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'قدر النجم الثاني', en: 'Second magnitude' }, min: -27, max: 31, step: 0.1, value: m2,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { m2 = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var P = api.plot({ xlo: -27, xhi: 31, ylo: 0, yhi: 28, pad: { l: 48, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('القدر', 'magnitude'), ylab: api.t('log10(التدفق النسبي)', 'log10(relative flux)') });
      P.curve(function (m) { return (m + 27) / 2.5; }, { from: -27, to: 31, color: api.C.teal, width: 2.2 });
      var refs = [[-26.7, 'الشمس', 'Sun'], [-12.7, 'البدر', 'full Moon'], [-1.46, 'الشعرى', 'Sirius'], [6, 'حد العين', 'eye limit'], [31, 'هابل', 'Hubble']];
      for (var i = 0; i < refs.length; i++) {
        P.dot(refs[i][0], (refs[i][0] + 27) / 2.5, { color: 'rgba(247,178,63,.8)', r: 3.5 });
        P.text(api.t(refs[i][1], refs[i][2]), P.X(refs[i][0]), P.Y((refs[i][0] + 27) / 2.5) - 7,
          { align: 'center', color: 'rgba(247,178,63,.9)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      P.dot(m1, (m1 + 27) / 2.5, { color: api.C.teal, r: 4.5 });
      P.dot(m2, (m2 + 27) / 2.5, { color: api.C.violet, r: 4.5 });
      var ratio = Math.pow(10, (m2 - m1) / 2.5);
      mRatio.set(ratio > 1e6 ? LAB.sci(ratio, 2) : LAB.fmt(ratio, ratio < 10 ? 2 : 0));
      mDiff.set((m2 - m1).toFixed(2));
      mObj.set(m1 < -20 ? api.t('الشمس', 'the Sun') : m1 < -5 ? api.t('كوكب/بدر', 'planet or Moon') : m1 < 2 ? api.t('نجم لامع', 'bright star') : m1 < 6.5 ? api.t('نجم خافت', 'faint star') : api.t('جرم بعيد', 'distant object'));
      mFaint.set((m1 + 5).toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الأقدار لوغاريتم معكوس: الرقم الأصغر ألمع، وكل 5 خطوات تعني 100 ضعف. لهذا يُقاس سطوع السماء بأرقام صغيرة.', '<b>Takeaway:</b> Magnitudes are an inverted logarithm: smaller is brighter and five steps is 100×. That is why a dark sky is described by small numbers.'));
  }
});
