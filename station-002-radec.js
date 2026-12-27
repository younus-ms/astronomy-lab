// ==========================================================================
// المحطة ٢ — المطلع والميل: شبكة السماء الثابتة
// نفس النجم، لكن الرسم الآن في إحداثيات استوائية: خط الاستواء السماوي
// ودوائر الميل وخطوط الساعة. الأرقام الثابتة هي التي لا تتغيّر مع الزمن.
// ==========================================================================
LAB.define({
  id: 'radec', num: 2, category: 'sphere', icon: LAB.ICON.grid,
  title: { ar: 'المطلع والميل: شبكة السماء الثابتة', en: 'Right ascension and declination: the fixed grid' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'المطلع المستقيم يُقاس بالساعات (24 ساعة = 360°) من الاعتدال الربيعي، والميل بالدرجات من خط الاستواء السماوي. الاثنان لا يتغيّران بدوران الأرض.',
    en: 'Right ascension is measured in hours (24 h = 360°) from the vernal equinox, declination in degrees from the celestial equator. Neither changes as Earth turns.'
  },
  fact: {
    ar: 'المطلع والميل هما إحداثيات على كرة مثبتة في النجوم، لا في الأفق. المطلع يُقاس بالساعات والدقائق لأن السماء تدور 15° في الساعة، فيسهل تحويل الفرق في المطلع إلى فرق في الزمن: نجم يسبق آخر بساعة واحدة في المطلع يعبر خط الزوال بعده بساعة. الميل +90° هو القطب الشمالي السماوي، و−90° الجنوبي، والصفر خط الاستواء السماوي. لأن محور الأرض ثابت في هذه اللحظة الزمنية، فإن شبكة المطلع والميل ثابتة أيضًا، وهذا ما يجعل الكتالوجات ممكنة.',
    en: 'Right ascension and declination are coordinates on a sphere fixed to the stars, not to the horizon. RA is measured in hours and minutes because the sky turns 15° per hour, so a difference in RA converts directly into a difference in time: a star one hour east in RA crosses the meridian one hour later. Declination +90° is the north celestial pole, −90° the south, zero the celestial equator. Because Earth axis is fixed over the span of a night, the RA/Dec grid is fixed too, which is what makes catalogues possible.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الساعات: الشبكة تدور مع السماء بينما المطلع والميل لا يتغيّران. ثم غيّر خط العرض: الشبكة كلها تنزلق، والنجم يبقى عند نفس المطلع والميل.',
    en: '<b>Try this:</b> Move the hours: the grid turns with the sky while RA and Dec stay put. Then change the latitude: the whole grid slides, and the star keeps the same RA and Dec.'
  },
  source: { label: 'Equatorial coordinate system', url: 'https://en.wikipedia.org/wiki/Equatorial_coordinate_system' },

  init: function (api) {
    var lat = 30, hours = 3;
    var star = LAB.STARS[3];        // النسر الواقع
    var lst0 = star.ra - 45;        // نبدأ قبل العبور بثلاث ساعات

    var mRA = api.metric({ label: { ar: 'المطلع α', en: 'Right ascension α' } });
    var mDec = api.metric({ label: { ar: 'الميل δ', en: 'Declination δ' }, unit: '°' });
    var mAlt = api.metric({ label: { ar: 'الارتفاع الآن', en: 'Altitude now' }, unit: '°' });
    var mAz = api.metric({ label: { ar: 'السمت الآن', en: 'Azimuth now' }, unit: '°' });

    api.ui.slider(api.panel, {
      label: { ar: 'الزمن النجمي (ساعات)', en: 'Sidereal time (hours)' },
      min: 0, max: 24, step: 0.05, value: hours,
      format: function (v) { return v.toFixed(2) + 'h'; },
      oninput: function (v) { hours = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'خط العرض', en: 'Latitude' },
      min: -40, max: 65, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { lat = v; draw(); }
    });

    var st = api.stage({ ratio: 0.78, onDraw: function () { draw(); } });

    function draw() {
      var lst = LAB.wrap360(hours * 15.0411);
      var S = api.sky({ centerAlt: 90, centerAz: 0, fov: 180 });
      S.bg();
      // شبكة استوائية: خط الاستواء ودوائر ميل كل 30 درجة، وخطوط ساعة كل ساعتين.
      S.decCircle(0, lat, lst, { color: 'rgba(247,178,63,.55)', width: 1.8 });
      for (var d = -60; d <= 60; d += 30) {
        if (d === 0) continue;
        S.decCircle(d, lat, lst, { color: 'rgba(120,160,200,.22)', width: 1 });
      }
      for (var hh = 0; hh < 24; hh += 2) {
        S.hourCircle(hh * 15, lat, lst, { color: 'rgba(120,160,200,.16)', width: 1 });
      }
      S.horizon({ fillGround: true, labels: true });
      S.stars(lat, lst, { limit: 2.2, minAlt: 0 });
      var q = LAB.eq2altaz(star.ra, star.dec, lat, lst);
      if (q.alt > 0) {
        S.dot(q.alt, q.az, { color: api.C.teal, r: 5.5, halo: 'rgba(55,214,194,.2)' });
        S.label(api.lang === 'ar' ? star.ar : star.n, q.alt, q.az, { align: 'center', dy: -13, color: api.C.teal, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      S.text(api.t('الخط الذهبي: خط الاستواء السماوي · خطوط رقيقة: دوائر الميل وخطوط الساعة',
        'Gold line: the celestial equator · thin lines: declination and hour circles'), 10, api._st.h - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mRA.set(LAB.hms(star.ra));
      mDec.set(LAB.dms(star.dec));
      mAlt.set(q.alt.toFixed(1));
      mAz.set(q.az.toFixed(1));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المطلع 18h 37m والميل +38.8° لنجم النسر الواقع لا يتغيّران في كل ليلة. الذي يتغيّر هو مكانك أنت بالنسبة لهما.',
      '<b>Takeaway:</b> Vega sits at RA 18h 37m, Dec +38.8° every night of your life. What changes is where you stand relative to that grid.'));
  }
});
