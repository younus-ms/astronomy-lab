// المحطة ٢٤ — الشفق: كم تبقى الشمس تحت الأفق؟
LAB.define({
  id: 'twilight', num: 24, category: 'sky', icon: LAB.ICON.sky,
  title: { ar: 'الشفق: ثلاث درجات قبل الظلام', en: 'Twilight: three grades before dark' },
  subtitle: { ar: 'السماء من الأرض', en: 'The sky from Earth' },
  card: { ar: 'الشفق المدني حتى −6°، والبحري حتى −12°، والفلكي حتى −18°. بعدها لا يبقى من ضوء الشمس شيء يُرى.', en: 'Civil twilight ends at −6°, nautical at −12°, astronomical at −18°. Past that no sunlight is left to see.' },
  fact: { ar: 'الشمس تحت الأفق لكن ضوءها لا يزال يضيء الطبقات العليا من الغلاف الجوي، فنرى تدرجًا برتقاليًا وأزرق. حدود الشفق اتفاق عملي على زاوية الشمس تحت الأفق: 6° كافية للقراءة في الخارج، و12° لتمييز الأفق في البحر، و18° لاختفاء كل أثر ضوئي في السماء. مدة كل درجة تعتمد على خط العرض والفصل: في خطوط العرض العالية قد لا تصل الشمس إلى −18° أصلًا في الصيف، فتسمى ليالي «الشفق الأبدي».', en: 'The Sun is below the horizon but its light still reaches the upper atmosphere, giving the orange and blue gradient. The twilight limits are practical agreements on the Sun depression: 6° still allows reading outdoors, 12° lets sailors see the horizon, 18° removes every trace of sunlight. The duration of each grade depends on latitude and season: at high latitudes the Sun may never reach −18° in summer, giving the famous white nights.' },
  tryThis: { ar: '<b>جرّب:</b> اختر خط عرض 60° في يونيو: الشمس لا تنزل تحت −18° أبدًا، فالليل ليس أسود.', en: '<b>Try this:</b> Choose latitude 60° in June: the Sun never drops to −18°, so the night is never truly dark.' },
  source: { label: 'Twilight — civil/nautical/astronomical −6°, −12°, −18°', url: 'https://en.wikipedia.org/wiki/Twilight' },
  init: function (api) {
    var day = 172, lat = 30;
    var mMin = api.metric({ label: { ar: 'أدنى ارتفاع للشمس', en: 'Lowest solar altitude' }, unit: '°' });
    var mCivil = api.metric({ label: { ar: 'نهاية الشفق المدني', en: 'Civil ends' } });
    var mNight = api.metric({ label: { ar: 'ليل مظلم؟', en: 'Dark night?' } });
    var mKind = api.metric({ label: { ar: 'نوع الليل', en: 'Night type' } });
    api.ui.slider(api.panel, { label: { ar: 'يوم السنة', en: 'Day of year' }, min: 1, max: 365, step: 1, value: day, oninput: function (v) { day = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -70, max: 78, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function jdOf(d) { return LAB.jd(2026, 1, 1) + (d - 1); }
    function draw() {
      var dec = LAB.sun(jdOf(day)).dec;
      // أدنى ارتفاع للشمس = 90 − |خط العرض + ميل الشمس| للطرف المقابل.
      var minAlt = lat + dec - 90;         // ارتفاع الشمس عند منتصف الليل
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      // شريط عمودي لدرجات الشفق مع موضع الشمس.
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0b1730'); g.addColorStop(0.55, '#1b2436'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var top = H * 0.12, bot = H * 0.88;
      function Y(alt) { return top + (0 - alt) / 90 * (bot - top) * 0.55; }
      // خطوط الحدود.
      var bands = [[0, api.t('الأفق', 'horizon'), '#f7b23f'], [-6, api.t('مدني −6°', 'civil −6°'), '#e08a4e'], [-12, api.t('بحري −12°', 'nautical −12°'), '#7a6ad0'], [-18, api.t('فلكي −18°', 'astronomical −18°'), '#3b5a80']];
      for (var i = 0; i < bands.length; i++) {
        var y = Y(bands[i][0]);
        ctx.save(); ctx.strokeStyle = bands[i][2]; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(W * 0.18, y); ctx.lineTo(W * 0.82, y); ctx.stroke(); ctx.restore();
        LAB.ctext(ctx, bands[i][1], W * 0.18 - 10, y + 4, { align: 'right', color: bands[i][2], font: '600 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // موضع الشمس (أدنى ارتفاع).
      var ys = Y(Math.max(-40, minAlt));
      ctx.save();
      ctx.fillStyle = minAlt > -18 ? '#ffd27a' : '#5a6a80';
      ctx.beginPath(); ctx.arc(W * 0.62, ys, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      LAB.ctext(ctx, LAB.n(minAlt.toFixed(1) + '°'), W * 0.62 + 18, ys + 5, { align: 'left', dir: 'ltr', color: api.C.ink, font: '700 12px system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('أدنى ارتفاع للشمس في منتصف الليل', 'the Sun lowest point at midnight'), W * 0.62, ys - 18,
        { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mMin.set(minAlt.toFixed(1));
      // زمن نهاية الشفق المدني: من زاوية الساعة عند −6°.
      var sinH = LAB.sind(-6), cosH = (sinH - LAB.sind(lat) * LAB.sind(dec)) / (LAB.cosd(lat) * LAB.cosd(dec));
      var civilHours = Math.abs(cosH) >= 1 ? (cosH < -1 ? 24 : 0) : 2 * Math.acos(cosH) * LAB.R2D / 15;
      mCivil.set(civilHours.toFixed(1) + 'h');
      mNight.set(minAlt < -18 ? api.t('نعم', 'yes') : api.t('لا', 'no'));
      mKind.set(minAlt < -18 ? api.t('ليل مظلم', 'dark night') : minAlt < -12 ? api.t('شفق فلكي', 'astronomical twilight') : minAlt < -6 ? api.t('شفق بحري', 'nautical twilight') : api.t('شفق مدني أو شمس', 'civil twilight or daylight'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> «الليل» ليس حالة واحدة: ثلاث عتبات زاوية (6°، 12°، 18°) تفصل بين الظلام والشفق، وخط العرض يحدد هل تصل الشمس إليها.', '<b>Takeaway:</b> Night is not one state: three angular thresholds (6°, 12°, 18°) separate twilight from darkness, and your latitude decides whether the Sun reaches them.'));
  }
});
