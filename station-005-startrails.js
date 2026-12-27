// ==========================================================================
// المحطة ٥ — خطوط سير النجوم: مدة التعريض وخط العرض
// كل نجم يرسم قوسًا حول القطب بزاوية 15.04° × ساعات التعريض، وطول القوس
// الظاهر على الكرة = 15.04° × cos(الميل) × الساعات. محسوب لكل نجم.
// ==========================================================================
LAB.define({
  id: 'star-trails', num: 5, category: 'sphere', icon: LAB.ICON.star,
  title: { ar: 'خطوط سير النجوم: التعريض وخط العرض', en: 'Star trails: exposure and latitude' },
  subtitle: { ar: 'دوران الأرض', en: 'Earth rotation' },
  card: {
    ar: 'صورة بتعريض طويل تسجّل دوران السماء: كل نجم يترك قوسًا حول القطب طوله 15° لكل ساعة، ويقصر القوس كلما اقترب النجم من القطب.',
    en: 'A long exposure records the sky turning: every star leaves an arc about the pole, 15° per hour of exposure, shorter the closer the star is to the pole.'
  },
  fact: {
    ar: 'الأرض تدور 15.041° في الساعة النجمية، فكل نجم يتحرك على دائرة صغيرة حول القطب. زاوية القوس تساوي 15.041° × مدة التعريض، لكن طول القوس على الكرة يساوي 15.041° × cos δ × المدة، لأن دائرة الميل الصغيرة نصف قطرها cos δ. لهذا نجوم الدب الأصغر ترسم أقواسًا قصيرة، ونجوم خط الاستواء السماوي ترسم أطول الأقواس. وارتفاع القطب فوق الأفق يساوي خط عرض الراصد، فكلما ارتفع القطب ظهرت الدائرة حوله أكبر وأكثر استدارة.',
    en: 'Earth turns 15.041° per sidereal hour, so every star moves on a small circle about the pole. The arc angle is 15.041° × exposure, but the arc length on the sphere is 15.041° × cos δ × exposure, because a declination circle has radius cos δ. That is why the stars of Ursa Minor draw short arcs and stars near the celestial equator draw the longest. The pole stands above the horizon at your latitude, so a higher pole shows a larger, rounder circle.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضع خط العرض 90° (القطب الشمالي): النجوم تدور حول السمت في دوائر كاملة. ضعه 0° (خط الاستواء): الأقواس شبه مستقيمة وتغرب عموديًا.',
    en: '<b>Try this:</b> Set the latitude to 90° (north pole): stars circle the zenith. Set it to 0° (equator): the arcs are nearly straight and stars set vertically.'
  },
  source: { label: 'Star trail photography — 15°/hour around the pole', url: 'https://en.wikipedia.org/wiki/Star_trail' },

  init: function (api) {
    var lat = 30, exposure = 2;      // ساعات التعريض
    var mPole = api.metric({ label: { ar: 'ارتفاع القطب', en: 'Pole altitude' }, unit: '°' });
    var mArc = api.metric({ label: { ar: 'زاوية القوس', en: 'Arc angle' }, unit: '°' });
    var mLong = api.metric({ label: { ar: 'أطول قوس (خط الاستواء)', en: 'Longest arc (equator)' }, unit: '°' });
    var mCount = api.metric({ label: { ar: 'نجوم فوق الأفق', en: 'Stars above horizon' } });

    api.ui.slider(api.panel, {
      label: { ar: 'مدة التعريض (ساعات)', en: 'Exposure (hours)' },
      min: 0.1, max: 8, step: 0.1, value: exposure,
      format: function (v) { return v.toFixed(1) + 'h'; },
      oninput: function (v) { exposure = v; draw(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'خط العرض', en: 'Latitude' },
      min: -70, max: 90, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; },
      oninput: function (v) { lat = v; draw(); }
    });

    var st = api.stage({ ratio: 0.8, onDraw: function () { draw(); } });

    function draw() {
      // المنظر مركّز على القطب: القطب في منتصف الشاشة ليكون الدوران واضحًا.
      var poleAz = lat >= 0 ? 0 : 180;
      var S = api.sky({ centerAlt: Math.max(1, Math.abs(lat)), centerAz: poleAz, fov: 150 });
      S.bg();
      S.horizon({ fillGround: true });
      var lst0 = 60;
      var n = 0;
      for (var i = 0; i < LAB.STARS.length; i++) {
        var s = LAB.STARS[i];
        var q0 = LAB.eq2altaz(s.ra, s.dec, lat, lst0);
        if (q0.alt < 0) continue;
        n++;
        // قوس التعريض: من الزمن الحالي إلى الزمن + المدة، بنقاط متصلة.
        S.track(function (t) {
          return LAB.eq2altaz(s.ra, s.dec, lat, lst0 + t * 15.0411);
        }, { from: 0, to: exposure, samples: Math.max(8, Math.round(exposure * 12)),
             color: LAB.starColor(s.bv), width: Math.max(1, 3.4 - 0.5 * s.m) });
        // موضع البداية كنقطة.
        S.dot(q0.alt, q0.az, { color: LAB.starColor(s.bv), r: 1.6 });
      }
      // دائرة القطب (دائرة 24 ساعة لنجم قطبي) للمقارنة.
      if (Math.abs(lat) > 3) {
        var decPole = lat >= 0 ? 88 : -88;
        S.decCircle(decPole, lat, lst0, { color: 'rgba(247,178,63,.35)', width: 1, dash: [3, 4] });
      }
      S.text(api.t('منظر حول القطب · الشمال أعلى · الشرق يسار', 'View about the pole · north up · east left'),
        10, api._st.h - 8, { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mPole.set(Math.abs(lat).toFixed(0));
      mArc.set((exposure * 15.0411).toFixed(1));
      mLong.set((exposure * 15.0411).toFixed(1));
      mCount.set(String(n));
    }
    draw();

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القوس نفسه زاوية واحدة لكل النجوم (15° في الساعة)، والذي يتغيّر هو طوله على الكرة بحسب الميل، وشكله بحسب ارتفاع القطب أي خط عرضك.',
      '<b>Takeaway:</b> The arc angle is the same for every star (15° per hour). What changes is its length on the sphere with declination, and its shape with the pole altitude, which is your latitude.'));
  }
});
