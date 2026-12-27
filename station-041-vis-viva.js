// المحطة ٤١ — معادلة الحياة (vis-viva): السرعة في أي نقطة من المدار
LAB.define({
  id: 'vis-viva', num: 41, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'vis-viva: السرعة في أي نقطة', en: 'Vis-viva: speed anywhere on an orbit' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'v² = GM(2/r − 1/a). معادلة واحدة تعطي السرعة عند أي بعد، دائريًا كان المدار أم قطعًا ناقصًا أم مذنّبًا هاربًا.', en: 'v² = GM(2/r − 1/a). One equation gives speed at any distance, whether circular, elliptical or a comet leaving for good.' },
  fact: { ar: 'المعادلة تجمع الطاقة الحركية والجهدية في صيغة واحدة: ½v² − GM/r = −GM/2a. لاحظ أن نصف المحور a وحده يحدد الطاقة الكلية، وأن r يحدد توزيعها بين حركة وجهد. عند r = a تكون السرعة مساوية للسرعة الدائرية، وعند الحضيض أكبر ما يمكن.', en: 'The equation packs kinetic and potential energy together: ½v² − GM/r = −GM/2a. Only a sets the total energy; r sets how it is split between motion and position. At r = a the speed equals the circular speed; at pericentre it is greatest.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزاوية الحقيقية: عند الحضيض السرعة أعلى، وعند الأوج أقل. القيمة عند r = a تساوي السرعة الدائرية.', en: '<b>Try this:</b> Move the true anomaly: fastest at pericentre, slowest at apocentre, and at r = a the speed equals the circular one.' },
  source: { label: 'Vis-viva equation — v² = GM(2/r − 1/a)', url: 'https://en.wikipedia.org/wiki/Vis-viva_equation' },
  init: function (api) {
    var nu = 40, e = 0.5, a = 1.2;   // درجة، شذوذ، AU
    var mAU = 1.496e11, mu = 1.32712440018e20;
    var mV = api.metric({ label: { ar: 'السرعة', en: 'Speed' }, unit: 'km/s' });
    var mR = api.metric({ label: { ar: 'البعد', en: 'Distance' }, unit: 'AU' });
    var mVp = api.metric({ label: { ar: 'سرعة الحضيض', en: 'Pericentre speed' }, unit: 'km/s' });
    var mVa = api.metric({ label: { ar: 'سرعة الأوج', en: 'Apocentre speed' }, unit: 'km/s' });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ الحقيقي ν', en: 'True anomaly ν' }, min: 0, max: 359, step: 1, value: nu,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { nu = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ e', en: 'Eccentricity e' }, min: 0, max: 0.9, step: 0.01, value: e,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { e = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'نصف المحور a (AU)', en: 'Semi-major a (AU)' }, min: 0.4, max: 5, step: 0.05, value: a,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { a = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function rOf(nu, a, e) { return a * (1 - e * e) / (1 + e * LAB.cosd(nu)); }
    function vOf(rAU, a) { return Math.sqrt(mu * (2 / (rAU * mAU) - 1 / (a * mAU))) / 1000; }
    function draw() {
      var r = rOf(nu, a, e);
      var v = vOf(r, a);
      var P = api.plot({ xlo: 0, xhi: 360, ylo: 0, yhi: 70, pad: { l: 48, r: 18, t: 18, b: 32 } });
      P.frame({ xlab: api.t('الشذوذ الحقيقي (°)', 'true anomaly (°)'), ylab: api.t('السرعة (كم/ث)', 'speed (km/s)') });
      P.curve(function (n) { return vOf(rOf(n, a, e), a); }, { from: 0, to: 360, color: api.C.teal, width: 2.4 });
      P.dot(nu, v, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(nu, { color: 'rgba(247,178,63,.22)', dash: [3, 3] });
      // السرعة الدائرية عند r = a.
      var vc = Math.sqrt(mu / (a * mAU)) / 1000;
      P.hline(vc, { color: 'rgba(154,140,248,.5)', dash: [4, 4], width: 1.2 });
      P.text(api.t('السرعة الدائرية', 'circular speed'), P.gx1 - 6, P.Y(vc) - 5,
        { align: 'right', color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mV.set(v.toFixed(2)); mR.set(r.toFixed(3));
      mVp.set(vOf(a * (1 - e), a).toFixed(2));
      mVa.set(vOf(a * (1 + e), a).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> السرعة ليست ثابتة ولا عشوائية: معادلة واحدة تحكمها من البعد ونصف المحور. هذه هي الأداة التي تُحسب بها أي مناورة.', '<b>Takeaway:</b> Speed is neither constant nor random: one equation fixes it from distance and semi-major axis. This is the tool behind every manoeuvre calculation.'));
  }
});
