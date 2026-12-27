// المحطة ٦١ — الانزياح الأحمر: السرعة من إزاحة الخط
LAB.define({
  id: 'redshift', num: 61, category: 'light', icon: LAB.ICON.wave,
  title: { ar: 'الانزياح الأحمر: الحركة تُطيل الموجة', en: 'Redshift: motion stretches the wave' },
  subtitle: { ar: 'الضوء والتلسكوبات', en: 'Light and telescopes' },
  card: { ar: 'z = Δλ/λ₀. كلما ابتعد الجسم طالت موجاته. مجرة بـ z = 0.1 تبتعد 30,000 كم/ث تقريبًا.', en: 'z = Δλ/λ₀. The faster a body recedes, the longer its waves. A galaxy at z = 0.1 recedes at about 30,000 km/s.' },
  fact: { ar: 'للأجسام القريبة v = cz يعطي السرعة، وللبعيدة تُستخدم الصيغة النسبية. الخط المعروف (مثل Hα عند 656.3 نانومتر) يظهر مُزاحًا إلى طول أكبر، ومقدار الإزاحة يعطي السرعة بلا أي قياس آخر. هذا ما قاس به هابل تمدد الكون: كلما كانت المجرة أبعد كان انزياحها أكبر.', en: 'For nearby objects v = cz gives the speed; distant ones need the relativistic form. A known line (Hα at 656.3 nm) appears shifted to a longer wavelength and the shift gives the velocity with no other measurement. That is how Hubble measured cosmic expansion: the farther the galaxy, the larger the shift.' },
  tryThis: { ar: '<b>جرّب:</b> ضع z = 0.05: الإزاحة 33 نانومتر والسرعة 15,000 كم/ث. ضع z = 1: الموجة تتضاعف.', en: '<b>Try this:</b> Set z = 0.05: a 33 nm shift and 15,000 km/s. Set z = 1: the wavelength doubles.' },
  source: { label: 'Redshift — z = Δλ/λ₀ and v = cz', url: 'https://en.wikipedia.org/wiki/Redshift' },
  init: function (api) {
    var z = 0.05;
    var mLam = api.metric({ label: { ar: 'الموجة المرصودة', en: 'Observed wavelength' }, unit: 'nm' });
    var mV = api.metric({ label: { ar: 'السرعة', en: 'Velocity' }, unit: 'كم/ث' });
    var mD = api.metric({ label: { ar: 'المسافة (هابل)', en: 'Distance (Hubble)' }, unit: 'Mpc' });
    var mKind = api.metric({ label: { ar: 'الاتجاه', en: 'Direction' } });
    api.ui.slider(api.panel, { label: { ar: 'الانزياح z', en: 'Redshift z' }, min: -0.002, max: 1.5, step: 0.001, value: z,
      format: function (v) { return v.toFixed(3); }, oninput: function (v) { z = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var L0 = 656.3;   // Hα
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var x0 = W * 0.08, x1 = W * 0.92, y = H * 0.36, hgt = H * 0.24;
      function X(l) { return x0 + (l - 350) / (1700 - 350) * (x1 - x0); }
      var grd = ctx.createLinearGradient(x0, 0, x1, 0);
      grd.addColorStop(0, '#5a3fa0'); grd.addColorStop(0.25, '#2a6ad0'); grd.addColorStop(0.45, '#3fc46a');
      grd.addColorStop(0.6, '#e8c93a'); grd.addColorStop(0.75, '#d8452c'); grd.addColorStop(1, '#3a0f0a');
      ctx.save(); ctx.fillStyle = grd; ctx.fillRect(x0, y, x1 - x0, hgt); ctx.restore();
      // الخط في وضع الراحة والخط المرصود.
      var lObs = L0 * (1 + z);
      ctx.save();
      ctx.strokeStyle = 'rgba(6,10,18,.75)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(X(L0), y); ctx.lineTo(X(L0), y + hgt); ctx.stroke();
      ctx.strokeStyle = api.C.amber; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(X(lObs), y); ctx.lineTo(X(lObs), y + hgt); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('خط في الراحة', 'rest line'), X(L0), y - 8, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الخط المرصود', 'observed'), X(lObs), y - 26, { align: 'center', color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // سهم الإزاحة.
      ctx.save(); ctx.strokeStyle = 'rgba(247,178,63,.6)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(X(L0), y + hgt + 12); ctx.lineTo(X(lObs), y + hgt + 12); ctx.stroke(); ctx.restore();
      [400, 656, 900, 1200, 1600].forEach(function (l) {
        LAB.ctext(ctx, String(l), X(l), y + hgt + 34, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      });
      var c = 299792.458;
      var vRel = c * ((1 + z) * (1 + z) - 1) / ((1 + z) * (1 + z) + 1);
      var vSimple = c * z;
      mLam.set(lObs.toFixed(1));
      mV.set((Math.abs(z) < 0.1 ? vSimple : vRel).toFixed(0));
      // المسافة من قانون هابل مع H0 = 67.4 (لكن في z الكبير هذا تقريب).
      mD.set((Math.abs(z) < 0.3 ? (vSimple / 67.4) : (vRel / 67.4)).toFixed(0));
      mKind.set(z > 0.001 ? api.t('انزياح أحمر: تبتعد', 'redshift: receding') : z < -0.001 ? api.t('انزياح أزرق: تقترب', 'blueshift: approaching') : api.t('في الراحة', 'at rest'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الخط الطيفي ساعة سرعة: إزاحته تعطي السرعة، والسرعة مع هابل تعطي المسافة. بهذا عرفنا أن الكون يتمدد.', '<b>Takeaway:</b> A spectral line is a speedometer: its shift gives velocity and velocity with Hubble gives distance. That is how we learned the universe expands.'));
  }
});
