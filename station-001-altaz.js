// ==========================================================================
// المحطة ١ — الإحداثيات الأفقية: الارتفاع والسمت
// نجم واحد ثابت في السماء، وثلاثة أرقام تتغيّر: الارتفاع والسمت والزمن النجمي.
// كل شيء محسوب من تحويل (المطلع، الميل) إلى (الارتفاع، السمت) عند خط العرض.
// ==========================================================================
LAB.define({
  id: 'altaz', num: 1, category: 'sphere', icon: LAB.ICON.sky,
  title: { ar: 'الإحداثيات الأفقية: الارتفاع والسمت', en: 'Horizon coordinates: altitude and azimuth' },
  subtitle: { ar: 'الكرة السماوية', en: 'The celestial sphere' },
  card: {
    ar: 'الارتفاع درجة فوق الأفق (0 إلى 90)، والسمت درجة على الأفق من الشمال نحو الشرق. نفس النجم يغيّر ارتفاعه وسمته كل ساعة، لأن الأرض تدور تحته.',
    en: 'Altitude is degrees above the horizon (0 to 90); azimuth is degrees along the horizon from north through east. The same star changes both every hour, because the ground turns beneath it.'
  },
  fact: {
    ar: 'الإحداثيات الأفقية محلية: تعتمد على مكان الراصد ولحظة الرصد. الارتفاع h والسمت A يُحسبان من المطلع المستقيم α والميل δ والزمن النجمي المحلي θ وخط العرض φ: sin h = sin φ sin δ + cos φ cos δ cos H، حيث H = θ − α هي زاوية الساعة. لذلك يبقى النجم نفسه في مكانه من السماء (α و δ ثابتان) بينما تتحرك الأفق تحته: هذه هي اللحظة التي يفهم فيها الطالب لماذا نحتاج نظامين للإحداثيات.',
    en: 'Horizon coordinates are local: they depend on where you stand and when you look. Altitude h and azimuth A follow from right ascension α, declination δ, local sidereal time θ and latitude φ: sin h = sin φ sin δ + cos φ cos δ cos H, with hour angle H = θ − α. So a star keeps its place in the sky (α and δ fixed) while the horizon moves under it. That is the moment the two coordinate systems stop being the same thing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الساعات. عند زاوية ساعة صفر يكون النجم في أعلى نقطة (عبور خط الزوال)، والسمت 180° إن كان جنوب خط العرض. غيّر خط العرض إلى 60° وشوف الجدي يقرب من السمت.',
    en: '<b>Try this:</b> move the hours. At hour angle zero the star is at its highest point on the meridian, with azimuth 180° when it is south of your latitude. Set the latitude to 60° and watch Polaris climb toward the zenith.'
  },
  source: { label: 'Horizontal coordinate system — altitude and azimuth', url: 'https://en.wikipedia.org/wiki/Horizontal_coordinate_system' },

  init: function (api) {
    var lat = 30, hours = 0;         // خط العرض وعدد الساعات بعد العبور
    var star = LAB.STARS[0];         // الشعرى اليمانية
    // الزمن النجمي الابتدائي: نبدأ من لحظة عبور النجم، ثم نزيد ساعات.
    var lst0 = star.ra;

    var mAlt = api.metric({ label: { ar: 'الارتفاع h', en: 'Altitude h' }, unit: '°' });
    var mAz = api.metric({ label: { ar: 'السمت A', en: 'Azimuth A' }, unit: '°' });
    var mH = api.metric({ label: { ar: 'زاوية الساعة H', en: 'Hour angle H' }, unit: 'h' });

    api.ui.slider(api.panel, {
      label: { ar: 'الساعات بعد العبور', en: 'Hours after transit' },
      min: -12, max: 12, step: 0.05, value: hours,
      format: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + 'h'; },
      oninput: function (v) { hours = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'خط العرض', en: 'Latitude' },
      min: -60, max: 70, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { lat = v; draw(); }
    });

    var st = api.stage({ ratio: 0.78, onDraw: function () { draw(); } });

    function draw() {
      var lst = LAB.wrap360(lst0 + hours * 15.0411);   // 15.041°/ساعة نجمية
      var q = LAB.eq2altaz(star.ra, star.dec, lat, lst);
      var S = api.sky({ centerAlt: 90, centerAz: 0, fov: 180 });
      S.bg();
      S.grid({ step: 30 });
      S.horizon({ fillGround: true });
      S.stars(lat, lst, { limit: 2.4, minAlt: 0 });
      // خط الأفق الجنوبي (خط الزوال) ليتضح مكان العبور.
      S.track(function (d) { return { alt: d, az: 180 }; }, { from: 0, to: 90, color: 'rgba(154,140,248,.5)', width: 1.2, dash: [4, 4] });
      S.track(function (d) { return { alt: d, az: 0 }; }, { from: 0, to: 90, color: 'rgba(154,140,248,.3)', width: 1.2, dash: [4, 4] });
      if (q.alt >= 0) {
        S.dot(q.alt, q.az, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.2)' });
        S.label(api.lang === 'ar' ? star.ar : star.n, q.alt, q.az, { align: 'center', dy: -12, color: api.C.amber, font: '700 11px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      // نص الحالة أسفل اللوحة.
      S.text(api.t('منظر كامل للسماء: الشمال أعلى الشاشة والشرق على اليسار',
        'All-sky view: north at the top, east on the left'), 10, api._st.h - 8, { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mAlt.set(q.alt.toFixed(2));
      mAz.set(q.az.toFixed(1));
      mH.set((LAB.wrap180(lst - star.ra) / 15.0411).toFixed(2));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> النجم لا يتحرك في نظام المطلع والميل، لكن ارتفاعه وسمته يتغيّران مع الزمن والموقع. لهذا يقول الفلكي «أين» بنظام، و«متى وأين أنا» بنظام آخر.',
      '<b>Takeaway:</b> The star does not move in right ascension and declination, yet its altitude and azimuth change with time and place. That is why an astronomer answers "where" in one system and "when and where I stand" in another.'));
  }
});
