// ==========================================================================
// المحطة ٧ — التراوح: محور الأرض يرسم دائرة كل 25,772 سنة
// القطب السماوي يتحرك حول قطب البروج (β = 66.56°) بزاوية 23.44°،
// والقطب الحالي قريب من الجدي ثم يبتعد.
// ==========================================================================
LAB.define({
  id: 'precession', num: 7, category: 'sphere', icon: LAB.ICON.orbit,
  title: { ar: 'التراوح: محور الأرض يدور كل 25,772 سنة', en: 'Precession: the axis turns every 25,772 years' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'محور الأرض يتراوح مثل البلبل: القطب السماوي يرسم دائرة نصف قطرها 23.44° في 25,772 سنة، فنجم القطب يتغيّر مع الزمن.',
    en: 'Earth axis wobbles like a top: the celestial pole traces a circle of radius 23.44° in 25,772 years, so the pole star changes with time.'
  },
  fact: {
    ar: 'الشمس والقمر يؤثران على انتفاخ الأرض الاستوائي فيجعلان المحور يتراوح، كما يتراوح البلبل قبل أن يستقر. النتيجة أن الاعتدال الربيعي يتحرك للخلف على دائرة البروج بمعدل 50.29 ثانية قوسية في السنة، والقطب السماوي يرسم دائرة نصف قطرها 23.44° حول قطب البروج. في سنة 2000 كان القطب على 0.7° من بولاريس، وفي سنة 13,700 سيقترب من النسر الواقع، وبعد 25,772 سنة يعود بولاريس. ولهذا تحتاج خرائط النجوم القديمة تصحيحًا بنحو درجة كل 72 سنة.',
    en: 'The Sun and Moon pull on Earth equatorial bulge and make the axis wobble, as a spinning top does before it settles. The vernal equinox slips backwards along the ecliptic by 50.29 arcseconds a year, and the celestial pole traces a circle of radius 23.44° about the ecliptic pole. In 2000 the pole sat 0.7° from Polaris; by about 13,700 CE it comes within a few degrees of Vega; after 25,772 years Polaris is back. That is why old star charts need correcting by about one degree every 72 years.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك السنة إلى 13,700: القطب يقترب من النسر الواقع. ارجع إلى 2000: بولاريس على 0.7° من القطب.',
    en: '<b>Try this:</b> Slide to year 13,700: the pole approaches Vega. Return to 2000: Polaris is 0.7° from the pole.'
  },
  source: { label: 'Axial precession — 25,772-year cycle, 50.29″/yr', url: 'https://en.wikipedia.org/wiki/Axial_precession' },

  init: function (api) {
    var year = 2000;
    var PERIOD = 25772, EPS = 23.4392911, BETA = 90 - 23.4392911;
    // القطب السماوي على مسافة 23.44° من قطب البروج، وطوله البروجي يزيد
    // 360° كل 25,772 سنة. التحويل من إحداثيات البروج إلى الاستوائية.
    function poleAt(t) {
      var lam = LAB.wrap360(90 + 360 * (t - 2000) / PERIOD);
      var b = BETA * LAB.D2R, e = EPS * LAB.D2R, l = lam * LAB.D2R;
      var dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)) * LAB.R2D;
      var ra = LAB.wrap360(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) * LAB.R2D);
      return { ra: ra, dec: dec, lam: lam };
    }
    var mDec = api.metric({ label: { ar: 'ميل القطب', en: 'Pole declination' }, unit: '°' });
    var mRA = api.metric({ label: { ar: 'مطلع القطب', en: 'Pole RA' } });
    var mPol = api.metric({ label: { ar: 'أقرب نجم لامع', en: 'Nearest bright star' } });
    var mDist = api.metric({ label: { ar: 'بعده عن القطب', en: 'Distance to pole' }, unit: '°' });

    api.ui.slider(api.panel, {
      label: { ar: 'السنة', en: 'Year' },
      min: -4000, max: 16000, step: 50, value: year,
      format: function (v) { return (v < 0 ? '−' + Math.abs(v) : String(v)); },
      oninput: function (v) { year = v; draw(); }
    });

    var st = api.stage({ ratio: 0.72, onDraw: function () { draw(); } });

    function draw() {
      var p = poleAt(year);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var S = api.sphere({ centerRA: p.ra, centerDec: p.dec, radius: Math.min(W, H) * 0.4 });
      // مسار القطب: نحسب مواضعه كل 250 سنة ونرسم الدائرة كاملة.
      ctx.save(); ctx.beginPath(); ctx.strokeStyle = 'rgba(247,178,63,.55)'; ctx.lineWidth = 1.6;
      for (var i = 0; i <= PERIOD / 250; i++) {
        var q = poleAt(2000 + i * 250);
        var s = S.pt(q.ra, q.dec);
        if (i === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y);
      }
      ctx.stroke(); ctx.restore();
      S.stars({ limit: 1.9, names: true, nameLimit: 0.9 });
      S.dot(p.ra, p.dec, { color: api.C.teal, r: 5.5 });
      S.label(api.t('القطب في هذه السنة', 'the pole that year'), p.ra, p.dec,
        { align: 'center', dy: -12, color: api.C.teal, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      var best = null;
      for (var k = 0; k < LAB.STARS.length; k++) {
        var d = LAB.gcDist(p.ra, p.dec, LAB.STARS[k].ra, LAB.STARS[k].dec);
        if (!best || d < best.d) best = { s: LAB.STARS[k], d: d };
      }
      S.dot(best.s.ra, best.s.dec, { color: api.C.amber, r: 4 });
      S.label(api.lang === 'ar' ? best.s.ar : best.s.n, best.s.ra, best.s.dec,
        { align: 'center', dy: 16, color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      S.text(api.t('الدائرة الذهبية: مسار القطب السماوي حول قطب البروج',
        'Gold circle: the celestial pole path about the ecliptic pole'), 10, H - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mDec.set(p.dec.toFixed(2));
      mRA.set(LAB.hms(p.ra));
      mPol.set(api.lang === 'ar' ? best.s.ar : best.s.n);
      mDist.set(best.d.toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> «النجم القطبي» وظيفة مؤقتة في وظيفة دائمة: المحور يرسم دائرة كاملة كل 25,772 سنة، وبولاريس مجرد نجم يمر قرب القطب في عصرنا.',
      '<b>Takeaway:</b> The pole star is a temporary post in a permanent job: the axis traces a full circle every 25,772 years, and Polaris merely happens to sit near the pole in our era.'));
  }
});
