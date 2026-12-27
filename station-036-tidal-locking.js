// المحطة ٣٦ — الدوران المتزامن: وجه واحد للقمر
LAB.define({
  id: 'tidal-locking', num: 36, category: 'solar', icon: LAB.ICON.moon,
  title: { ar: 'الدوران المتزامن: لماذا نرى وجهًا واحدًا', en: 'Tidal locking: why one face only' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'القمر يدور حول نفسه في نفس زمن دورانه حول الأرض، فيُظهر وجهًا واحدًا. هذا ليس صدفة بل نتيجة كبح المد.', en: 'The Moon spins once per orbit, showing one face. That is not coincidence but the end state of tidal braking.' },
  fact: { ar: 'أي جسم غير متزامن يتعرض لعزم مدي من الجسم المركزي يبطئ دورانه حتى يتساوى مع دورته المدارية. زمن التزامن يتناسب مع المسافة⁶ وحجم الجسم، لذلك تُقفل الأقمار القريبة بسرعة والأرض ستُقفل في النهاية (بعد عشرات مليارات السنين). بلوتو وشارون مقفلان على بعضهما، والقمر مقفل على الأرض، ولهذا نرى 59% بفضل الترجرج فقط.', en: 'Any non-synchronous body feels a tidal torque from its primary that slows its spin until it matches the orbital period. The locking time scales as distance⁶ times body size, so close moons lock quickly and Earth will eventually lock too. Pluto and Charon are locked to each other, the Moon to Earth, which is why libration is the only way we see 59%.' },
  tryThis: { ar: '<b>جرّب:</b> غيّر زمن الدوران: عند 1.0 يبقى الوجه نفسه. عند 0.5 ترى كل السطح. القمر الحقيقي عند 1.0.', en: '<b>Try this:</b> Change the spin rate: at 1.0 the same face stays toward you; at 0.5 you see the whole surface. The real Moon is at 1.0.' },
  source: { label: 'Tidal locking — spin-orbit synchronisation', url: 'https://en.wikipedia.org/wiki/Tidal_locking' },
  init: function (api) {
    var spin = 1.0;    // نسبة زمن الدوران إلى الدورة المدارية
    var mFrac = api.metric({ label: { ar: 'نسبة السطح المرئي', en: 'Surface seen' }, unit: '%' });
    var mDays = api.metric({ label: { ar: 'طول اليوم على القمر', en: 'Day on the Moon' }, unit: 'd' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    var mCount = api.metric({ label: { ar: 'أوجه في الشهر', en: 'Faces per month' } });
    api.ui.slider(api.panel, { label: { ar: 'زمن الدوران (نسبة للدورة)', en: 'Spin period (fraction of orbit)' }, min: 0.25, max: 2.5, step: 0.01, value: spin,
      format: function (v) { return v.toFixed(2); }, oninput: function (v) { spin = v; draw(); } });
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.42, cy = H * 0.5, R = Math.min(W, H) * 0.30;
      // الأرض في المركز والقمر يدور.
      ctx.save(); ctx.fillStyle = '#4aa8e0'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('الأرض', 'Earth'), cx, cy + R * 0.28 + 14, { align: 'center', color: '#4aa8e0', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.25)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      // القمر في موضعه المداري، مع علامة على سطحه تدور بزمن الدوران.
      for (var k = 0; k < 8; k++) {
        var ang = k / 8 * 360;
        var mx = cx + R * LAB.cosd(ang), my = cy - R * LAB.sind(ang);
        var spinAng = ang / spin;      // الزاوية التي دارها القمر حول نفسه
        ctx.save();
        ctx.beginPath(); ctx.arc(mx, my, R * 0.13, 0, Math.PI * 2);
        ctx.fillStyle = k === 0 ? '#d8d2c4' : 'rgba(200,196,186,.28)'; ctx.fill();
        ctx.restore();
        // العلامة (فوهة) على وجه القمر.
        var px = mx + R * 0.07 * LAB.cosd(spinAng - 90), py = my - R * 0.07 * LAB.sind(spinAng - 90);
        ctx.save(); ctx.fillStyle = k === 0 ? '#8b8378' : 'rgba(139,131,120,.5)';
        ctx.beginPath(); ctx.arc(px, py, R * 0.025, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      LAB.ctext(ctx, api.t('كل قمر يُرسم 8 مرات خلال شهر، والعلامة تبيّن أي وجه يواجه الأرض',
        'the Moon drawn eight times through a month; the marker shows which face points at Earth'),
        10, H - 8, { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var visible = spin >= 1 ? 50 : Math.min(100, 50 * (1 / spin + 1) / 2 + 25);
      mFrac.set((spin === 1 ? 50 : Math.min(100, 100 * (spin < 1 ? Math.min(1, 1 / spin) : 1))).toFixed(0));
      mDays.set((spin * 27.32).toFixed(2));
      mState.set(Math.abs(spin - 1) < 0.02 ? api.t('مقفل مديًا', 'tidally locked') : api.t('غير مقفل', 'not locked'));
      mCount.set((1 / spin).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القفل المدّي حالة نهائية لا صدفة: أي جسم قريب بما يكفي ينتهي بدوران متزامن، ووجه واحد إلى الأبد.', '<b>Takeaway:</b> Tidal locking is an end state, not a coincidence: any body close enough ends up synchronous, one face forever.'));
  }
});
