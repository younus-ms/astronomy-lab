// المحطة ٢٥ — الحجم الزاوي للقمر: القمر العملاق
LAB.define({
  id: 'moon-size', num: 25, category: 'sky', icon: LAB.ICON.moon,
  title: { ar: 'الحجم الزاوي للقمر والقمر العملاق', en: 'The Moon angular size and the supermoon' },
  subtitle: { ar: 'القمر', en: 'The Moon' },
  card: { ar: 'القمر يبدو أكبر عند الحضيض (نحو 33′ قوسية) وأصغر عند الأوج (29′): فرق 14%، وهو ما يسمّى القمر العملاق.', en: 'The Moon looks bigger at perigee (about 33′) than at apogee (29′): a 14% difference, which is what a supermoon is.' },
  fact: { ar: 'الحجم الزاوي = 2·arctan(R/d). مدار القمر شبه بيضاوي فالمسافة تتغيّر بين 356,500 و406,700 كم، والحجم الزاوي بين 29.4′ و33.5′. المساحة الظاهـرية تتغيّر بنسبة مربع النسبة، أي نحو 30%. لاحظ أن «القمر أكبر عند الأفق» وهم بصري: الحجم الزاوي عند الأفق أقل قليلًا من أعلى السماء لأن المسافة تزيد بمقدار نصف قطر الأرض.', en: 'Angular size = 2·arctan(R/d). The Moon orbit is elliptical, so distance ranges from 356,500 to 406,700 km and angular size from 29.4′ to 33.5′. Apparent area changes as the square, about 30%. Note that the "big Moon at the horizon" is an illusion: its angular size is actually slightly smaller there, because the observer is one Earth radius farther away.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك المسافة: عند 356 ألف كم يكون القمر أكبر. استخدم إصبعك الصغير: هو نحو 1° = 60′، فالقمر نصف إصبع.', en: '<b>Try this:</b> Change the distance: at 356,000 km the Moon is largest. Your little finger spans about 1° = 60′, so the Moon is half a finger.' },
  source: { label: 'Angular diameter — 2·arctan(R/d)', url: 'https://en.wikipedia.org/wiki/Angular_diameter' },
  init: function (api) {
    var d = 384400;
    var mAng = api.metric({ label: { ar: 'الحجم الزاوي', en: 'Angular size' }, unit: '′' });
    var mArea = api.metric({ label: { ar: 'المساحة النسبية', en: 'Relative area' }, unit: '%' });
    var mComp = api.metric({ label: { ar: 'مقارنة بالشمس', en: 'Compared with the Sun' }, unit: '%' });
    var mKind = api.metric({ label: { ar: 'الوصف', en: 'Label' } });
    api.ui.slider(api.panel, { label: { ar: 'بعد القمر (كم)', en: 'Moon distance (km)' }, min: 356500, max: 406700, step: 100, value: d,
      format: function (v) { return (v / 1000).toFixed(0) + 'k'; }, oninput: function (v) { d = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    function draw() {
      var Rm = 1737.4, Rs = 696000, Ds = 1.496e8;
      var angM = 2 * Math.atan(Rm / d) * LAB.R2D * 60;             // دقائق قوسية
      var angS = 2 * Math.atan(Rs / Ds) * LAB.R2D * 60;            // الشمس ~32′
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // قرص القمر بمقياس ثابت (بكسلات لكل دقيقة قوسية) لتُرى المقارنة.
      var scale = Math.min(W, H) * 0.40 / 34;
      var cx = W * 0.36, cy = H * 0.5;
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, angM / 2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#d8d2c4'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke();
      ctx.restore();
      // قرص الشمس للمقارنة (خط متقطع) على اليمين.
      var sx = W * 0.74;
      ctx.save();
      ctx.beginPath(); ctx.arc(sx, cy, angS / 2 * scale, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(247,178,63,.75)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('القمر', 'Moon'), cx, cy + angM / 2 * scale + 18, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('الشمس (نفس المقياس)', 'Sun (same scale)'), sx, cy + angS / 2 * scale + 18, { align: 'center', color: api.C.amber, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, LAB.n(angM.toFixed(1) + '′'), cx, cy - angM / 2 * scale - 10, { align: 'center', dir: 'ltr', color: api.C.ink, font: '700 12px system-ui,sans-serif' });
      LAB.ctext(ctx, LAB.n(angS.toFixed(1) + '′'), sx, cy - angS / 2 * scale - 10, { align: 'center', dir: 'ltr', color: api.C.amber, font: '700 12px system-ui,sans-serif' });
      var base = 2 * Math.atan(Rm / 384400) * LAB.R2D * 60;
      mAng.set(angM.toFixed(1));
      mArea.set((Math.pow(angM / base, 2) * 100).toFixed(0));
      mComp.set((angM / angS * 100).toFixed(1));
      mKind.set(angM > 32.9 ? api.t('قمر عملاق', 'supermoon') : angM < 30.5 ? api.t('قمر صغير (أوج)', 'micromoon (apogee)') : api.t('عادي', 'average'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القمر يكبّر ويصغّر فعليًا 14% في الحجم الزاوي بين الحضيض والأوج، وأكبر «قمر عملاق» ليس أسطوريًا لكنه مجرد أقرب نقطة في المدار.', '<b>Takeaway:</b> The Moon genuinely changes angular size by 14% between perigee and apogee; a supermoon is not folklore, just the nearest point of the orbit.'));
  }
});
