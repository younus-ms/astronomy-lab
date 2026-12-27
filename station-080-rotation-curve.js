// المحطة ٨٠ — منحنى الدوران: الدليل الأول على المادة المظلمة
LAB.define({
  id: 'rotation-curve', num: 80, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'منحنى الدوران: مادة مفقودة', en: 'The rotation curve: missing matter' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'سرعة النجوم في أطراف المجرة تبقى ثابتة، بينما يجب أن تنخفض. يعني ذلك كتلة لا نراها موزعة في هالة واسعة.', en: 'Star speeds stay flat at the edges of a galaxy where they should fall. That means unseen mass spread through a wide halo.' },
  fact: { ar: 'من v² = GM(r)/r نحصل على الكتلة الداخلية: M(r) = v²r/G. لو كانت الكتلة في النجوم والغاز فقط لانخفضت v بعد نهاية القرص. القياسات (فيرا روبين 1970) تُظهر v ثابتة عند 200 كم/ث إلى مسافات كبيرة، أي أن M(r) يزيد خطيًا مع r — كتلة هائلة في هالة لا تُرى. المادة المظلمة تشكل نحو 85% من كتلة المادة في الكون.', en: 'From v² = GM(r)/r the enclosed mass follows: M(r) = v²r/G. If the mass were only stars and gas, v would fall beyond the disk edge. Measurements (Vera Rubin, 1970) show v flat at about 200 km/s far out, so M(r) grows linearly with r: an enormous unseen halo. Dark matter is about 85% of the matter in the universe.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك نصف القطر: الكتلة المرئية تتوقف عن الزيادة، والكتلة المطلوبة تستمر في الزيادة.', en: '<b>Try this:</b> Move the radius: the visible mass stops growing while the required mass keeps climbing.' },
  source: { label: 'Galaxy rotation curve — flat curves imply dark matter', url: 'https://en.wikipedia.org/wiki/Galaxy_rotation_curve' },
  init: function (api) {
    var r = 10;   // كيلوفرستك
    var mObs = api.metric({ label: { ar: 'السرعة المرصودة', en: 'Observed speed' }, unit: 'km/s' });
    var mKep = api.metric({ label: { ar: 'المتوقعة من النجوم', en: 'Expected from stars' }, unit: 'km/s' });
    var mMvis = api.metric({ label: { ar: 'الكتلة المرئية', en: 'Visible mass' }, unit: '10⁹ شمس' });
    var mMtot = api.metric({ label: { ar: 'الكتلة المطلوبة', en: 'Required mass' }, unit: '10⁹ شمس' });
    api.ui.slider(api.panel, { label: { ar: 'نصف القطر (كيلوفرستك)', en: 'Radius (kpc)' }, min: 1, max: 40, step: 0.5, value: r,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { r = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    // نموذج تعليمي: قرص أسي بنصف قطر 3 kpc + هالة تعطي سرعة ثابتة 220 كم/ث.
    var vFlat = 220, rd = 3;
    function vVisible(x) {
      // منحنى نموذجي لقرص: يزيد ثم ينخفض كلوغاريتم تقريبًا.
      var m = 6e10 * (1 - Math.exp(-x / rd) * (1 + x / rd));
      return Math.sqrt(6.6743e-11 * m * 1.98892e30 / (x * 3.0857e19)) / 1000;
    }
    function vObserved(x) { return vFlat * (1 - Math.exp(-x / 1.2)) * (1 + 0.05 * Math.sin(x)); }
    function draw() {
      var P = api.plot({ xlo: 0.5, xhi: 40, ylo: 0, yhi: 300, pad: { l: 50, r: 18, t: 18, b: 34 } });
      P.frame({ xlab: api.t('نصف القطر (كيلوفرستك)', 'radius (kpc)'), ylab: api.t('السرعة (كم/ث)', 'speed (km/s)') });
      P.curve(function (x) { return vObserved(x); }, { from: 0.5, to: 40, samples: 240, color: api.C.teal, width: 2.6 });
      P.curve(function (x) { return vVisible(x); }, { from: 0.5, to: 40, samples: 240, color: 'rgba(247,178,63,.75)', width: 1.8, dash: [5, 4] });
      P.legend([{ c: api.C.teal, t: api.t('المرصود', 'observed') }, { c: 'rgba(247,178,63,.9)', t: api.t('من النجوم فقط', 'stars only') }], { pos: 'bl' });
      P.vline(r, { color: 'rgba(247,178,63,.25)', dash: [3, 3] });
      P.dot(r, vObserved(r), { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
      var v = vObserved(r), vk = vVisible(r);
      mObs.set(v.toFixed(0)); mKep.set(vk.toFixed(0));
      var Mvis = Math.pow(vk * 1000, 2) * (r * 3.0857e19) / 6.6743e-11 / 1.98892e30 / 1e9;
      var Mtot = Math.pow(v * 1000, 2) * (r * 3.0857e19) / 6.6743e-11 / 1.98892e30 / 1e9;
      mMvis.set(Mvis.toFixed(1)); mMtot.set(Mtot.toFixed(1));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الحركة تكشف ما لا يُرى: كتلة تُستنتج من السرعة، لا من الضوء. 85% من المادة صامتة ضوئيًا.', '<b>Takeaway:</b> Motion reveals the invisible: mass inferred from speed, not light. About 85% of matter is light-silent.'));
  }
});
