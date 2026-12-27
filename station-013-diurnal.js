// المحطة ١٣ — الدوران اليومي: السماء تدور 15 درجة في الساعة
LAB.define({
  id: 'diurnal', num: 13, category: 'sky', icon: LAB.ICON.sky,
  title: { ar: 'الدوران اليومي: السماء تدور 15° في الساعة', en: 'Diurnal rotation: the sky turns 15° an hour' },
  subtitle: { ar: 'السماء من الأرض', en: 'The sky from Earth' },
  card: { ar: 'السماء كلها تدور حول القطب 15.04° كل ساعة نجمية، والنجوم تشرق من الشرق وتغرب في الغرب.', en: 'The whole sky turns about the pole by 15.04° per sidereal hour; stars rise in the east and set in the west.' },
  fact: { ar: 'دوران الأرض حول نفسها يجعل الكرة السماوية تبدو دورة كاملة كل 23h56m. لا يتحرك نجم واحد: الكرة كلها تدور، والأفق ثابت. لذلك يشرق كل نجم من الشرق ويغرب في الغرب، وارتفاعه يزيد حتى العبور ثم ينقص. حرّك الساعات وشاهد السماء تعبر خط الزوال.', en: 'Earth rotation makes the celestial sphere appear to turn once every 23h56m. No single star moves: the whole sphere turns while the horizon stays fixed. So every star rises in the east, climbs to its transit and falls to the west. Move the hours and watch the sky cross the meridian.' },
  tryThis: { ar: '<b>جرّب:</b> اضغط تشغيل وشاهد النجوم تخرج من الشرق. عند الزمن النجمي 0 يكون الاعتدال الربيعي على خط الزوال.', en: '<b>Try this:</b> Press play and watch stars come up in the east. At sidereal time 0 the vernal equinox is on the meridian.' },
  source: { label: 'Diurnal motion — 15.04°/hour', url: 'https://en.wikipedia.org/wiki/Diurnal_motion' },
  init: function (api) {
    var lst = 0, lat = 30, playing = true, speed = 1.2;
    var mLST = api.metric({ label: { ar: 'الزمن النجمي', en: 'Sidereal time' } });
    var mHour = api.metric({ label: { ar: 'ساعات من الآن', en: 'Hours elapsed' }, unit: 'h' });
    var mUp = api.metric({ label: { ar: 'نجوم فوق الأفق', en: 'Stars above horizon' } });
    api.ui.slider(api.panel, { label: { ar: 'الزمن النجمي', en: 'Sidereal time' }, min: 0, max: 360, step: 0.5, value: lst,
      format: function (v) { return LAB.hms(v); }, oninput: function (v) { lst = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'خط العرض', en: 'Latitude' }, min: -60, max: 65, step: 1, value: lat,
      format: function (v) { return v.toFixed(0) + '°'; }, oninput: function (v) { lat = v; draw(); } });
    api.ui.toggle(api.panel, { label: { ar: 'الحركة', en: 'Motion' }, value: true,
      onLabel: { ar: 'شغّالة', en: 'Running' }, offLabel: { ar: 'موقوفة', en: 'Paused' },
      onchange: function (v) { playing = v; } });
    var st = api.stage({ ratio: 0.78, onDraw: function () { draw(); } });
    var t0 = 0;
    function draw() {
      var S = api.sky({ centerAlt: 90, centerAz: 0, fov: 180 });
      S.bg(); S.grid({ step: 30 }); S.horizon({ fillGround: true });
      // مسارات النجوم على مدى الليلة (خطوط رقيقة).
      for (var i = 0; i < LAB.STARS.length; i += 3) {
        S.track(function (t) { return LAB.eq2altaz(LAB.STARS[i].ra, LAB.STARS[i].dec, lat, t); },
          { from: lst - 60, to: lst + 360, samples: 120, color: 'rgba(120,160,200,.10)', width: 1 });
      }
      S.stars(lat, lst, { limit: 2.4, minAlt: 0 });
      var n = 0;
      for (var k = 0; k < LAB.STARS.length; k++) if (LAB.eq2altaz(LAB.STARS[k].ra, LAB.STARS[k].dec, lat, lst).alt > 0) n++;
      // الاعتدال الربيعي (مطلع 0) كنقطة مرجعية.
      var ve = LAB.eq2altaz(0, 0, lat, lst);
      if (ve.alt > 0) {
        S.dot(ve.alt, ve.az, { color: api.C.amber, r: 4 });
        S.label(api.t('الاعتدال الربيعي', 'vernal equinox'), ve.alt, ve.az, { align: 'center', dy: -11, color: api.C.amber, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      }
      S.text(api.t('شمال أعلى · شرق يسار · خطوط رقيقة: مسار النجوم خلال الليلة', 'north up · east left · thin lines: star paths through the night'),
        10, api._st.h - 8, { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mLST.set(LAB.hms(lst)); mHour.set((lst / 15.0411).toFixed(2)); mUp.set(String(n));
    }
    api.anim(function (dt) {
      if (!playing) return;
      t0 += dt * speed * 15;           // 15°/ثانية من وقت الحائط
      lst = LAB.wrap360(lst + dt * speed * 15);
      draw();
    });
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> السماء لا تتحرك نجمة نجمة، بل كرة واحدة تدور حول قطب ثابت. 15.04° كل ساعة، و360° كل 23h56m.', '<b>Takeaway:</b> The sky does not move star by star: one sphere turns about a fixed pole, 15.04° an hour and 360° every 23h56m.'));
  }
});
