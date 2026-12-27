// ==========================================================================
// المحطة ٦ — النجوم التي لا تغيب
// نجم لا يغيب إذا كان ميله أكبر من 90° − خط العرض. الرسم يظلّل المنطقة
// القطبية المحيطة بالقطب ويعدّ النجوم التي تبقى فوق الأفق 24 ساعة.
// ==========================================================================
LAB.define({
  id: 'circumpolar', num: 6, category: 'sphere', icon: LAB.ICON.star,
  title: { ar: 'النجوم التي لا تغيب: حدود الدائرة القطبية', en: 'Circumpolar stars: the never-setting circle' },
  subtitle: { ar: 'خط العرض يحدد السماء', en: 'Latitude defines your sky' },
  card: {
    ar: 'كل نجم ميله أكبر من 90° ناقص خط عرضك لا يغيب أبدًا: يدور حول القطب كاملًا فوق الأفق. في القاهرة الحد 60°، وفي الإسكندرية 59°.',
    en: 'Any star with declination greater than 90° minus your latitude never sets: it circles the pole entirely above the horizon. At Cairo the limit is 60°, at Alexandria 59°.'
  },
  fact: {
    ar: 'ارتفاع القطب فوق الأفق يساوي خط العرض φ. النجم الذي يظل فوق الأفق طوال دورانه يجب أن تكون أدنى مسافة له عن القطب أقل من ارتفاع القطب: 90° − δ < φ، أي δ > 90° − φ. في القاهرة (φ = 30°) كل نجم ميله أكبر من 60° لا يغيب (الدب الأكبر وبولاريس)، وكل نجم ميله أقل من −60° لا يُرى أبدًا. النسبة المئوية من السماء التي لا تغيب تُحسب من مساحة القبة القطبية: (1 − cos φ)/2 من الكرة كلها. وعند القطب الشمالي (φ = 90°) نصف السماء لا يغيب أبدًا والنصف الآخر لا يُرى.',
    en: 'The pole stands at altitude φ, your latitude. A star stays above the horizon for the whole turn only if its closest approach to the pole is less than the pole altitude: 90° − δ < φ, that is δ > 90° − φ. At Cairo (φ = 30°) every star with declination above 60° never sets (Ursa Major, Polaris), and every star below −60° is never seen. The fraction of sky that never sets follows from the polar cap area: (1 − cos φ)/2 of the whole sphere. At the north pole (φ = 90°) half the sky never sets and the other half is never visible.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند خط العرض 30° الحد 60°: عدّ النجوم التي لا تغيب. انزل إلى 10° (خط الاستواء تقريبًا) وشوف الحد يصل 80° فلا يبقى إلا القليل.',
    en: '<b>Try this:</b> At latitude 30° the limit is 60°: count the stars that never set. Drop to 10° and watch the limit climb to 80°, leaving very few.'
  },
  source: { label: 'Circumpolar star — condition δ > 90° − φ', url: 'https://en.wikipedia.org/wiki/Circumpolar_star' },

  init: function (api) {
    var lat = 30;
    var mLimit = api.metric({ label: { ar: 'حد الميل', en: 'Declination limit' }, unit: '°' });
    var mNever = api.metric({ label: { ar: 'لا تغيب (من الكتالوج)', en: 'Never setting (catalogue)' } });
    var mNever2 = api.metric({ label: { ar: 'لا تُرى أبدًا', en: 'Never visible' } });
    var mFrac = api.metric({ label: { ar: 'نسبة السماء', en: 'Fraction of sky' }, unit: '%' });

    api.ui.slider(api.panel, {
      label: { ar: 'خط العرض', en: 'Latitude' },
      min: -75, max: 85, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { lat = v; draw(); }
    });

    var st = api.stage({ ratio: 0.8, onDraw: function () { draw(); } });

    function draw() {
      var poleAz = lat >= 0 ? 0 : 180;
      var S = api.sky({ centerAlt: Math.max(2, Math.abs(lat)), centerAz: poleAz, fov: 160 });
      S.bg();
      S.grid({ step: 30 });
      S.horizon({ fillGround: true });
      var limit = 90 - Math.abs(lat);          // حد الميل
      var sign = lat >= 0 ? 1 : -1;
      // دائرة الحد: دائرة الميل التي تمس الأفق من الشمال (أو الجنوب).
      S.decCircle(sign * limit, lat, 0, { color: 'rgba(247,178,63,.75)', width: 1.8, dash: [6, 4] });
      var never = 0, unseen = 0;
      for (var i = 0; i < LAB.STARS.length; i++) {
        var s = LAB.STARS[i];
        var cp = sign * s.dec > limit;
        var q = LAB.eq2altaz(s.ra, s.dec, lat, 0);
        if (cp) {
          never++;
          S.dot(q.alt, q.az, { color: api.C.teal, r: 3.2 });
        } else if (sign * s.dec < -limit) {
          unseen++;
        } else if (q.alt > 0) {
          S.dot(q.alt, q.az, { color: 'rgba(200,220,240,.5)', r: 2 });
        }
      }
      S.text(api.t('الخط الذهبي: دائرة الحد · النقاط الخضراء: نجوم لا تغيب أبدًا',
        'Gold line: the limit circle · green: stars that never set'), 10, api._st.h - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mLimit.set(limit.toFixed(0));
      mNever.set(String(never));
      mNever2.set(String(unseen));
      mFrac.set(((1 - LAB.cosd(lat)) / 2 * 100).toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> خط عرضك يحدد سقف سمائك: نجوم فوق الحد لا تغيب، ونجوم تحت الحد المقابل لا تشرق أبدًا. هذا هو سبب اختلاف «سماء» كل بلد.',
      '<b>Takeaway:</b> Your latitude sets the ceiling of your sky: stars above the limit never set, and stars below the opposite limit never rise. That is why each country has its own sky.'));
  }
});
