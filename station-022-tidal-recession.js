// المحطة ٢٢ — القمر يبتعد: كبح المد
LAB.define({
  id: 'tidal-recession', num: 22, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'القمر يبتعد 3.8 سم كل سنة', en: 'The Moon recedes 3.8 cm a year' },
  subtitle: { ar: 'القمر والأرض', en: 'The Moon and Earth' },
  card: { ar: 'المد يجذب الأرض فيتقدّم دورانها على القمر، فيأخذ القمر طاقة ويبتعد 3.8 سم سنويًا، واليوم يطول 1.7 مللي ثانية كل قرن.', en: 'Tides drag Earth ahead of the Moon, handing it energy: it recedes 3.8 cm a year while our day lengthens by 1.7 ms per century.' },
  fact: { ar: 'الأرض تدور أسرع من دوران القمر حولها، فيكون انتفاخ المد متقدمًا على الخط الواصل. جاذبية القمر على هذا الانتفاخ المتقدم تعمل كفرملة على دوران الأرض وتسحب القمر للأمام في مداره. النتيجة: نقل زخم زاوي من الأرض إلى القمر، فيطول اليوم ويبتعد القمر. القياس بالليزر على مرايا المركبات على القمر يعطي 3.8 سم/سنة بدقة ملّيمترات، وهو ما يفسّر أن الشهر القمري كان أقصر في الماضي وأن كسوفات قديمة مسجّلة تُظهر إبطاءً.', en: 'Earth spins faster than the Moon orbits, so the tidal bulge leads the Earth-Moon line. The Moon pull on that leading bulge brakes Earth spin and pulls the Moon forward in its orbit: angular momentum moves from Earth to Moon, the day lengthens and the Moon recedes. Laser ranging to the retroreflectors left on the Moon gives 3.8 cm per year to millimetre precision, which explains why the month was shorter in the past and why ancient recorded eclipses show the slowdown.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الزمن ملايين السنين: القمر أبعد واليوم أطول. قبل 600 مليون سنة كان اليوم 22 ساعة.', en: '<b>Try this:</b> Slide millions of years: the Moon is farther and the day longer. Six hundred million years ago the day was about 22 hours.' },
  source: { label: 'Lunar laser ranging — 3.8 cm/yr recession', url: 'https://en.wikipedia.org/wiki/Lunar_Laser_Ranging_experiment' },
  init: function (api) {
    var myr = 0;      // ملايين السنين من الآن (سالب = ماضي)
    var mDist = api.metric({ label: { ar: 'بعد القمر', en: 'Moon distance' }, unit: 'ألف كم' });
    var mDay = api.metric({ label: { ar: 'طول اليوم', en: 'Day length' }, unit: 'h' });
    var mMonth = api.metric({ label: { ar: 'الشهر (كبلر)', en: 'Month (Kepler)' }, unit: 'd' });
    var mRate = api.metric({ label: { ar: 'معدل الابتعاد', en: 'Recession rate' }, unit: 'cm/yr' });
    api.ui.slider(api.panel, { label: { ar: 'ملايين السنين', en: 'Millions of years' }, min: -1500, max: 2000, step: 10, value: myr,
      format: function (v) { return (v < 0 ? '−' + Math.abs(v) : '+' + v); }, oninput: function (v) { myr = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var d0 = 384400;                                  // كم
      var dist = d0 + myr * 1e6 * 3.8e-5;               // 3.8 سم/سنة = 3.8e-5 كم/سنة
      var P = api.plot({ xlo: -1500, xhi: 2000, ylo: 300, yhi: 480, pad: { l: 48, r: 16, t: 18, b: 32 } });
      P.frame({ xlab: api.t('ملايين السنين', 'millions of years'), ylab: api.t('بعد القمر (ألف كم)', 'Moon distance (thousand km)') });
      P.curve(function (t) { return (d0 + t * 1e6 * 3.8e-5) / 1000; }, { from: -1500, to: 2000, color: api.C.teal, width: 2.4 });
      P.dot(myr, dist / 1000, { color: api.C.amber, r: 5, halo: 'rgba(247,178,63,.18)' });
      P.vline(0, { color: 'rgba(247,178,63,.35)', dash: [4, 4], width: 1.2 });
      P.text(api.t('الآن', 'today'), P.X(0) + 4, P.gy1 + 14, { color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // اليوم يطول بنفس نقل الزخم الزاوي (تقدير خطي حول القيمة الحالية).
      var day = 24 + myr * 1e6 * 1.7e-3 / 100;          // 1.7 مللي ثانية/قرن
      // الشهر من قانون كبلر الثالث: P ∝ d^1.5
      var month = 27.3217 * Math.pow(dist / d0, 1.5);
      mDist.set((dist / 1000).toFixed(1));
      mDay.set(day.toFixed(2));
      mMonth.set(month.toFixed(2));
      mRate.set('3.8');
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> المد ليس ثابتًا: ينقل زخمًا زاويًا من الأرض إلى القمر، فيطول اليوم ويبتعد القمر. المسافة تُقاس بالليزر لا بالتقدير.', '<b>Takeaway:</b> Tides are not static: they move angular momentum from Earth to Moon, so the day lengthens and the Moon recedes, measured by laser rather than estimated.'));
  }
});
