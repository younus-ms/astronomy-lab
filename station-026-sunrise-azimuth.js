// المحطة ٢٦ — الشمس تشرق من مكان مختلف كل أسبوع
LAB.define({
  id: 'sunrise-azimuth', num: 26, category: 'sky', icon: LAB.ICON.sky,
  title: { ar: 'الشمس تشرق من مكان مختلف كل أسبوع', en: 'The Sun rises somewhere new every week' },
  subtitle: { ar: 'الشمس والأرض', en: 'Sun and Earth' },
  card: { ar: 'في الاعتدال تشرق الشمس من الشرق تمامًا (90°)، وفي يونيو تميل شمالًا (نحو 62° في القاهرة)، وفي ديسمبر جنوبًا (118°).', en: 'At an equinox the Sun rises due east (90°); in June it rises north of east (about 62° at Cairo) and in December south of it (118°).' },
  fact: { ar: 'سمت الشروق يُحسب من نفس معادلة الارتفاع عند h = 0: cos A = sin δ / cos φ. عند δ = 0 يكون A = 90° بالضبط، وهذا هو معنى «الشرق» في أي مكان وفي أي زمن. أقصى انحراف يحدث عند الانقلاب: A = 90° ± arcsin(sin ε / cos φ). ولهذا تُبنى المعابد والمساجد على اتجاهات شروق محددة، ولهذا يتحرك موضع شروق الشمس على الأفق خلال السنة ذهابًا وإيابًا.', en: 'Sunrise azimuth comes from the altitude equation at h = 0: cos A = sin δ / cos φ. With δ = 0 it is exactly 90°, which is what "east" means anywhere at any time. The greatest deviation is at a solstice: A = 90° ± arcsin(sin ε / cos φ). That is why temples and mosques were aligned on particular sunrise directions, and why the sunrise point swings back and forth along the horizon through the year.' },
  tryThis: { ar: '<b>جرّب:</b> ضع خط العرض 60°: في يونيو تشرق الشمس من 37° تقريبًا (شمال شرق شديد).', en: '<b>Try this:</b> Set the latitude to 60°: in June the Sun rises near azimuth 37°, far to the north-east.' },
  source: { label: 'Sunrise azimuth — cos A = sin δ / cos φ', url: 'https://en.wikipedia.org/wiki/Sunrise_equation' },
  init: function (api) {
    var day = 80, lat = 30;
    var mAz = api.metric({ label: { ar: 'سمت الشروق', en: 'Sunrise azimuth' }, unit: '°' });
    var mDev = api.metric({ label: { ar: 'الانحراف عن الشرق', en: 'Deviation from east' }, unit: '°' });
    var mSet = api.metric({ label: { ar: 'سمت الغروب', en: 'Sunset azimuth' }, unit: '°' });
    var mRange = api.metric({ label: { ar: 'مدى الحركة السنوية', en: 'Annual swing' }, unit: '°' });
    api.ui.slider(api.panel, { label: { ar: 'يوم السنة', en: 'Day of year' }, min: 1, max: 365, step: 1, value: day, oninput: function (v) { day = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -60, max: 66, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    var st = api.stage({ ratio: 0.62, onDraw: function () { draw(); } });
    function jdOf(d) { return LAB.jd(2026, 1, 1) + (d - 1); }
    function azOf(dec, lat, rising) {
      var c = LAB.sind(dec) / LAB.cosd(lat);
      if (Math.abs(c) > 1) return NaN;
      var a = Math.acos(c) * LAB.R2D;
      return rising ? a : 360 - a;      // 90° شرقًا عند الصفر
    }
    function draw() {
      // منظر الأفق: نصف دائرة من الشمال إلى الجنوب عبر الشرق.
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.5, cy = H * 0.82, R = Math.min(W * 0.42, H * 0.66);
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 0); ctx.strokeStyle = 'rgba(90,190,170,.8)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
      // علامات الجهات: الشمال يسار، الشرق أعلى، الجنوب يمين.
      var marks = [[0, 'شمال', 'N'], [90, 'شرق', 'E'], [180, 'جنوب', 'S']];
      for (var i = 0; i < marks.length; i++) {
        var a = Math.PI - marks[i][0] * LAB.D2R;
        var x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
        LAB.ctext(ctx, api.t(marks[i][1], marks[i][2]), x, y + (marks[i][0] === 90 ? -10 : 16),
          { align: 'center', color: 'rgba(120,215,195,.9)', font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // مسار الشروق خلال السنة: نقطة لكل يوم.
      for (var d = 1; d <= 365; d += 3) {
        var az = azOf(LAB.sun(jdOf(d)).dec, lat, true);
        if (!isFinite(az)) continue;
        var ang = Math.PI - az * LAB.D2R;
        ctx.save(); ctx.fillStyle = 'rgba(247,178,63,.25)';
        ctx.beginPath(); ctx.arc(cx + R * Math.cos(ang), cy - R * Math.sin(ang), 1.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      var dec = LAB.sun(jdOf(day)).dec;
      var azNow = azOf(dec, lat, true), azSet = azOf(dec, lat, false);
      function put(az, color, label) {
        if (!isFinite(az)) return;
        var ang = Math.PI - az * LAB.D2R;
        var x = cx + R * Math.cos(ang), y = cy - R * Math.sin(ang);
        ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        LAB.ctext(ctx, label, x, y - 12, { align: 'center', color: color, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      put(azNow, '#ffd27a', api.t('الشروق', 'sunrise'));
      put(azSet, '#ef6472', api.t('الغروب', 'sunset'));
      mAz.set(isFinite(azNow) ? azNow.toFixed(1) : '—');
      mDev.set(isFinite(azNow) ? (azNow - 90).toFixed(1) : '—');
      mSet.set(isFinite(azSet) ? azSet.toFixed(1) : '—');
      // مدى الحركة: الفرق بين سمت شروق الانقلابين.
      var dJun = azOf(23.44, lat, true), dDec = azOf(-23.44, lat, true);
      mRange.set(isFinite(dJun) && isFinite(dDec) ? Math.abs(dJun - dDec).toFixed(0) : '—');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> «الشرق» نقطة واحدة، لكن الشمس تشرق حولها في قوس يبلغ 50° عند القاهرة. سمت الشروق تقويم شمسي بصري.', '<b>Takeaway:</b> East is one point, but the Sun rises across a 50° arc at Cairo. Sunrise azimuth is a visible solar calendar.'));
  }
});
