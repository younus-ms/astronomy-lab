// المحطة ٢٠ — لماذا لا يحدث الكسوف كل شهر؟
LAB.define({
  id: 'eclipse-months', num: 20, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'لماذا لا يحدث الكسوف كل شهر؟', en: 'Why is there not an eclipse every month?' },
  subtitle: { ar: 'الكسوف', en: 'Eclipses' },
  card: { ar: 'مدار القمر مائل 5.145° عن مدار الأرض، فمعظم الأشهر يمر فوق ظل الأرض أو تحته. الكسوف يحدث فقط قرب العقدتين.', en: 'The Moon orbit is tilted 5.145° to Earth orbit, so most months it passes above or below the shadow. Eclipses happen only near the nodes.' },
  fact: { ar: 'لو كان مدار القمر في نفس مستوى مدار الأرض لحدث كسوف وخسوف كل شهر. الميل 5.145° يعني أن القمر يبتعد عن مستوى البروج حتى 5.145°، وظل الأرض قطره الزاوي نحو 1.4° فقط عند بعد القمر، فمعظم الأشهر يفوّت. الكسوف ممكن عندما يكون القمر قريبًا من إحدى العقدتين (تقاطع المدارين) في نفس وقت المحاق أو البدر، ولذلك تأتي مواسم الكسوف كل 173 يومًا تقريبًا.', en: 'If the Moon orbit lay in Earth orbital plane there would be an eclipse every month. The 5.145° tilt takes the Moon up to that far from the ecliptic while Earth shadow subtends only about 1.4° at the Moon, so most months it misses. Eclipses need the Moon near a node at new or full moon, which is why eclipse seasons come about every 173 days.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الشهر: عند العقدة (0° أو 180°) يحدث الكسوف. في الأرباع (90°/270°) لا يحدث أبدًا.', en: '<b>Try this:</b> Sweep the month: at a node (0° or 180°) an eclipse can happen. At the quarters (90°/270°) it never does.' },
  source: { label: 'Eclipse season — lunar orbital inclination 5.145°', url: 'https://en.wikipedia.org/wiki/Eclipse_season' },
  init: function (api) {
    var day = 0;             // أيام من المحاق
    var SYN = 29.53059, inc = 5.145;
    var mLat = api.metric({ label: { ar: 'خط عرض القمر عن البروج', en: 'Moon latitude off the ecliptic' }, unit: '°' });
    var mNode = api.metric({ label: { ar: 'بعده عن العقدة', en: 'Distance from node' }, unit: '°' });
    var mChance = api.metric({ label: { ar: 'الكسوف ممكن؟', en: 'Eclipse possible?' } });
    var mSeas = api.metric({ label: { ar: 'موسم الكسوف', en: 'Eclipse season' }, unit: 'd' });
    api.ui.slider(api.panel, { label: { ar: 'أيام من المحاق', en: 'Days from new moon' }, min: 0, max: SYN, step: 0.1, value: day,
      format: function (v) { return v.toFixed(1) + 'd'; }, oninput: function (v) { day = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      // خط عرض القمر: جيب الميل × موقع العقدة (العقدة تتراجع دورة كاملة كل 18.6 سنة).
      var nodePhase = 360 * day / SYN;             // موضع نسبي مبسّط داخل الشهر
      var beta = inc * LAB.sind(nodePhase);
      var nodeDist = Math.min(Math.abs(LAB.wrap180(nodePhase)), Math.abs(LAB.wrap180(nodePhase - 180)));
      var P = api.plot({ xlo: 0, xhi: SYN, ylo: -6, yhi: 6, pad: { l: 44, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('أيام من المحاق', 'days from new moon'), ylab: api.t('خط عرض القمر (°)', 'Moon latitude (°)') });
      P.hline(0, { color: 'rgba(247,178,63,.4)', dash: [4, 4], width: 1 });
      P.curve(function (d) { return inc * LAB.sind(360 * d / SYN); }, { from: 0, to: SYN, color: api.C.teal, width: 2.4 });
      // حدود ظل الأرض (نحو ±0.7°) للمقارنة: منطقة الكسوف.
      P.rect(0, SYN, -0.7, 0.7, { fill: 'rgba(239,100,114,.10)', stroke: null });
      P.dot(day, beta, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(day, { color: 'rgba(247,178,63,.22)', dash: [3, 3] });
      P.text(api.t('شريط ظل الأرض: ±0.7°', 'Earth shadow band: ±0.7°'), P.gx0 + 8, P.gy1 + 14,
        { color: 'rgba(239,100,114,.9)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mLat.set(beta.toFixed(2));
      mNode.set(nodeDist.toFixed(0));
      var ok = Math.abs(beta) < 0.7 || Math.abs(beta) > 0 && nodeDist < 15;
      mChance.set(Math.abs(beta) < 1.2 ? api.t('نعم، قريب من العقدة', 'yes, near a node') : api.t('لا، بعيد', 'no, too far'));
      mSeas.set('173');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الكسوف ليس شهريًا لأن المدار مائل 5.145°، وظل الأرض رفيع (1.4°) عند بعد القمر. المواسم تأتي كل 173 يومًا.', '<b>Takeaway:</b> Eclipses are not monthly because the orbit is tilted 5.145° while Earth shadow is a thin 1.4° target at the Moon. Seasons come every 173 days.'));
  }
});
