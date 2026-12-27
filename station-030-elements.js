// المحطة ٣٠ — العناصر المدارية الستة
LAB.define({
  id: 'elements', num: 30, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'العناصر المدارية الستة', en: 'The six orbital elements' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'ستة أرقام تصف أي مدار: a و e (الشكل والحجم)، i و Ω (ميل المستوى واتجاهه)، ω (اتجاه الحضيض)، و M (الموقع الآن).', en: 'Six numbers describe any orbit: a and e (size and shape), i and Ω (plane tilt and direction), ω (pericentre direction), and M (position now).' },
  fact: { ar: 'العناصر هي الحد الأدنى من المعلومات لتحديد موقع جسم في مداره: a نصف المحور الأكبر، e الشذوذ، i الميل عن مستوى مرجعي، Ω طول العقدة الصاعدة، ω حجة الحضيض، M الشذوذ المتوسط. أي تعديل في واحد منها يغيّر المدار كله، ولهذا تُنشر العناصر مع تاريخ مرجعي (Epoch) لأن الجاذبية تغيّرها ببطء.', en: 'The elements are the minimum information that fixes a body on its orbit: a, e, i, Ω, ω and M. Change any one and the whole orbit changes, which is why elements are published with an epoch: perturbations shift them slowly.' },
  tryThis: { ar: '<b>جرّب:</b> غيّر i من 0 إلى 30: المدار يميل ويخرج من مستوى المرجع. غيّر Ω: مستوى المدار يدور كله.', en: '<b>Try this:</b> Change i from 0 to 30: the orbit tilts out of the reference plane. Change Ω: the whole orbital plane turns.' },
  source: { label: 'Orbital elements — the six Keplerian parameters', url: 'https://en.wikipedia.org/wiki/Orbital_elements' },
  init: function (api) {
    var a = 1.6, e = 0.35, inc = 15, Om = 40, w = 60, M = 30;
    var mR = api.metric({ label: { ar: 'البعد الآن', en: 'Radius now' }, unit: 'AU' });
    var mZ = api.metric({ label: { ar: 'الارتفاع عن المستوى', en: 'Height off plane' }, unit: 'AU' });
    var mE = api.metric({ label: { ar: 'الشذوذ e', en: 'e' } });
    var mI = api.metric({ label: { ar: 'الميل i', en: 'i' }, unit: '°' });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ e', en: 'Eccentricity e' }, min: 0, max: 0.8, step: 0.01, value: e,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { e = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الميل i', en: 'Inclination i' }, min: 0, max: 60, step: 1, value: inc,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { inc = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'طول العقدة Ω', en: 'Longitude of node Ω' }, min: 0, max: 359, step: 1, value: Om,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { Om = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'حجة الحضيض ω', en: 'Argument of pericentre ω' }, min: 0, max: 359, step: 1, value: w,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { w = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الشذوذ المتوسط M', en: 'Mean anomaly M' }, min: 0, max: 359, step: 1, value: M,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { M = v; draw(); } });
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    function eccAnom(Md, ee) {
      var Mr = Md * LAB.D2R, E = Mr;
      for (var i = 0; i < 10; i++) E -= (E - ee * Math.sin(E) - Mr) / (1 - ee * Math.cos(E));
      return E;
    }
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // إسقاط مائل بسيط: نضرب المحور y بـ sin(الميل) لإظهار الخروج من المستوى.
      var cx = W * 0.5, cy = H * 0.55, S = Math.min(W, H) * 0.36 / (a * (1 + e));
      var tilt = Math.max(0.12, LAB.sind(inc));
      function proj(x, y, z) {
        var xr = x * LAB.cosd(Om) - y * LAB.sind(Om);
        var yr = x * LAB.sind(Om) + y * LAB.cosd(Om);
        return { x: cx + xr * S, y: cy - (yr * tilt - (z || 0)) * S };
      }
      // مستوى المرجع: شبكة دائرية.
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.16)'; ctx.lineWidth = 1;
      for (var rr = 0.5; rr <= 2.6; rr += 0.5) {
        ctx.beginPath();
        for (var t = 0; t <= 64; t++) {
          var ang = t / 64 * Math.PI * 2;
          var p = proj(rr * Math.cos(ang), rr * Math.sin(ang), 0);
          if (t === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.restore();
      // المدار في مستوى مداره ثم نديره بالميل.
      var b = a * Math.sqrt(1 - e * e);
      var pts = [];
      for (var i = 0; i <= 180; i++) {
        var th = i / 180 * Math.PI * 2;
        var xo = a * Math.cos(th) - a * e, yo = b * Math.sin(th);
        // دوران بحجة الحضيض.
        var xr = xo * LAB.cosd(w) - yo * LAB.sind(w);
        var yr = xo * LAB.sind(w) + yo * LAB.cosd(w);
        // دوران بالميل حول خط العقدة.
        var z = yr * LAB.sind(inc);
        var y2 = yr * LAB.cosd(inc);
        pts.push(proj(xr, y2, z));
      }
      ctx.save(); ctx.beginPath();
      for (var k = 0; k < pts.length; k++) { if (k === 0) ctx.moveTo(pts[k].x, pts[k].y); else ctx.lineTo(pts[k].x, pts[k].y); }
      ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      // الموضع الحالي.
      var E = eccAnom(M, e);
      var xo2 = a * (Math.cos(E) - e), yo2 = b * Math.sin(E);
      var xr2 = xo2 * LAB.cosd(w) - yo2 * LAB.sind(w);
      var yr2 = xo2 * LAB.sind(w) + yo2 * LAB.cosd(w);
      var z2 = yr2 * LAB.sind(inc), y3 = yr2 * LAB.cosd(inc);
      var pc = proj(xr2, y3, z2);
      ctx.save(); ctx.fillStyle = api.C.amber; ctx.beginPath(); ctx.arc(pc.x, pc.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // الشمس في البؤرة.
      var ps = proj(0, 0, 0);
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(ps.x, ps.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('الشمس', 'Sun'), ps.x, ps.y - 10, { align: 'center', color: '#ffd27a', font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('مستوى المرجع', 'reference plane'), cx, H - 14, { align: 'center', color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mR.set(Math.hypot(xr2, yr2).toFixed(2));
      mZ.set(z2.toFixed(2));
      mE.set(e.toFixed(2)); mI.set(inc.toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المدار كائن من ستة أرقام: الحجم والشكل والميل والاتجاه والموقع. أي تغيير في أحدها يعني مدارًا آخر.', '<b>Takeaway:</b> An orbit is six numbers: size, shape, tilt, orientation, pericentre direction and position. Change one and it is another orbit.'));
  }
});
