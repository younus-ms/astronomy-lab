// ==========================================================================
// المحطة ٩ — خط الزوال وزاوية الساعة والعبور
// النجم يعبر خط الزوال عندما تكون زاوية ساعته صفرًا، وهو أعلى ارتفاع له.
// الارتفاع عند العبور = 90° − |φ − δ| (أو 90° + φ + δ للميل الجنوبي).
// ==========================================================================
LAB.define({
  id: 'meridian', num: 9, category: 'sphere', icon: LAB.ICON.clock,
  title: { ar: 'خط الزوال والعبور: متى يكون النجم في أعلى نقطة؟', en: 'The meridian and transit: when a star is highest' },
  subtitle: { ar: 'الزمن والسماء', en: 'Time and the sky' },
  card: {
    ar: 'النجم يعبر خط الزوال عندما تكون زاوية ساعته صفرًا، وارتفاعه حينها أقصى ارتفاع ممكن في تلك الليلة: 90° − |خط العرض − الميل|.',
    en: 'A star crosses the meridian when its hour angle is zero, and that is its highest point of the night: 90° − |latitude − declination|.'
  },
  fact: {
    ar: 'زاوية الساعة H هي الفرق بين الزمن النجمي المحلي والمطلع: H = θ − α. عند H = 0 يكون النجم على خط الزوال، وارتفاعه h = 90° − |φ − δ| إن كان جنوب السمت، أو 90° − (δ − φ) إن كان شماله. النجم الذي يعبر شمال السمت (δ > φ) لا يكون ارتفاعه الأقصى في الجنوب، وهذا يحدث في مصر لنجوم مثل الدب الأكبر. زمن العبور نفسه هو المطلوب في كل جدول رصد: عنده يكون النجم أعلى ما يكون، وأقل كتلة هواء، وأفضل صورة.',
    en: 'The hour angle H is local sidereal time minus right ascension: H = θ − α. At H = 0 the star is on the meridian, at altitude h = 90° − |φ − δ| when it transits south of the zenith, or 90° − (δ − φ) when it transits north of it. A star with δ > φ crosses north of the zenith, as Ursa Major does from Egypt. Transit time is what every observing table needs: the star is highest, the air mass is least, and the image is best.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك زاوية الساعة من −6 إلى +6 ساعات: الارتفاع يصل قمته عند الصفر ثم ينزل. غيّر الميل إلى 75° عند خط عرض 30° وشوف العبور شمال السمت.',
    en: '<b>Try this:</b> Sweep the hour angle from −6 to +6 hours: the altitude peaks at zero and falls either side. Set the declination to 75° at latitude 30° and watch the transit happen north of the zenith.'
  },
  source: { label: 'Meridian (astronomy) — transit altitude', url: 'https://en.wikipedia.org/wiki/Meridian_(astronomy)' },

  init: function (api) {
    var dec = 20, lat = 30, H = -4;
    var mAlt = api.metric({ label: { ar: 'الارتفاع الآن', en: 'Altitude now' }, unit: '°' });
    var mAz = api.metric({ label: { ar: 'السمت الآن', en: 'Azimuth now' }, unit: '°' });
    var mMax = api.metric({ label: { ar: 'أقصى ارتفاع', en: 'Transit altitude' }, unit: '°' });
    var mUp = api.metric({ label: { ar: 'مدة فوق الأفق', en: 'Hours above horizon' }, unit: 'h' });

    api.ui.slider(api.panel, { label: { ar: 'زاوية الساعة H', en: 'Hour angle H' }, min: -12, max: 12, step: 0.1, value: H,
      format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + 'h'; }, oninput: function (v) { H = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'الميل δ', en: 'Declination δ' }, min: -60, max: 80, step: 1, value: dec,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { dec = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض φ', en: 'Latitude φ' }, min: -60, max: 65, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });

    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });

    function draw() {
      // منحنى الارتفاع مقابل زاوية الساعة، محسوب من المعادلة.
      var P = api.plot({ xlo: -12, xhi: 12, ylo: -40, yhi: 90, pad: { l: 44, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('زاوية الساعة (ساعات)', 'hour angle (hours)'), ylab: api.t('الارتفاع (°)', 'altitude (°)') });
      P.hline(0, { color: 'rgba(90,190,170,.6)', width: 1.2 });
      P.curve(function (h) {
        var q = LAB.eq2altaz(0, dec, lat, h * 15);
        return q.alt;
      }, { from: -12, to: 12, color: api.C.teal, width: 2.4 });
      var q = LAB.eq2altaz(0, dec, lat, H * 15);
      P.vline(0, { color: 'rgba(247,178,63,.45)', dash: [4, 4], width: 1.2 });
      P.dot(H, q.alt, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      var maxAlt = 90 - Math.abs(lat - dec);
      if (maxAlt <= 90) {
        P.hline(maxAlt, { color: 'rgba(154,140,248,.4)', dash: [3, 5], width: 1 });
        P.text(api.t('أقصى ارتفاع ' + maxAlt.toFixed(1) + '°', 'transit altitude ' + maxAlt.toFixed(1) + '°'),
          P.gx0 + 8, P.Y(maxAlt) - 5, { color: api.C.violet, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      P.text(api.t('العبور: H = 0', 'transit: H = 0'), P.X(0) + 4, P.gy1 + 12,
        { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mAlt.set(q.alt.toFixed(1));
      mAz.set(q.az.toFixed(0));
      mMax.set(maxAlt.toFixed(1));
      // ساعات فوق الأفق: من جيب تمام زاوية الساعة عند الارتفاع صفر.
      var cosH0 = -Math.tan(lat * LAB.D2R) * Math.tan(dec * LAB.D2R);
      var hoursUp = Math.abs(cosH0) >= 1 ? (cosH0 < -1 ? 24 : 0) : 2 * Math.acos(cosH0) * LAB.R2D / 15;
      mUp.set(hoursUp.toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> العبور هو اللحظة التي تكون فيها زاوية الساعة صفرًا، وهي أعلى ارتفاع في الليلة وأفضل وقت للرصد. والارتفاع الأقصى يُحسب من خط العرض والميل بلا أي رصد.',
      '<b>Takeaway:</b> Transit is the moment the hour angle is zero: the highest altitude of the night and the best time to observe. And that altitude follows from latitude and declination alone, with no observation at all.'));
  }
});
