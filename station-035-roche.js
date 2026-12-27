// المحطة ٣٥ — حد روش: أقرب مسافة يمكن أن يقتربها قمر
LAB.define({
  id: 'roche', num: 35, category: 'solar', icon: LAB.ICON.orbit,
  title: { ar: 'حد روش: لماذا تتفكك المذنبات', en: 'The Roche limit: why comets fall apart' },
  subtitle: { ar: 'المجموعة الشمسية', en: 'The solar system' },
  card: { ar: 'الجسم المتماسك بجاذبيته فقط يتفكك داخل حد روش: d = R(2ρM/ρm)^(1/3). أقل من ذلك، يغلب المد على تماسكه.', en: 'A body held together only by gravity falls apart inside the Roche limit: d = R(2ρM/ρm)^(1/3). Closer than that, tides beat self-gravity.' },
  fact: { ar: 'قوة المد التي تسحب طرفي الجسم تتناسب مع 1/d³، بينما جاذبية الجسم لنفسه ثابتة. عند مسافة معيّنة يتساوى الاثنان فيتفكك الجسم أو يتشكل حلقة. زحل حلقاته داخل حد روش (لذلك هي حبيبات لا قمر)، والقمر عندنا بعيد جدًا عن الحد. الصيغة الكاملة تعتمد على صلابة الجسم: الصخور المتماسكة تصمد أقرب من الكتل الرخوة، ولهذا تفكك مذنب شوميكر-لڤي 9 عند اقترابه من المشتري.', en: 'The tidal pull on a body two ends scales as 1/d³ while its self-gravity is fixed, so at some distance they are equal and the body breaks up or forms a ring. Saturn rings lie inside its Roche limit (which is why they are grains, not a moon); our Moon is far outside. The full formula depends on material strength: solid rock survives closer than a rubble pile, which is why comet Shoemaker-Levy 9 broke up at Jupiter.' },
  tryThis: { ar: '<b>جرّب:</b> اختر زحل: الحد نحو 2.4 نصف قطر كوكبي، وحلقاته عند 1.1–2.3. اختر الأرض: الحد نحو 18,000 كم، والقمر على 384,000.', en: '<b>Try this:</b> Pick Saturn: the limit is about 2.4 planetary radii and its rings sit at 1.1–2.3. Pick Earth: the limit is about 18,000 km while the Moon is at 384,000.' },
  source: { label: 'Roche limit — d = R(2ρM/ρm)^(1/3)', url: 'https://en.wikipedia.org/wiki/Roche_limit' },
  init: function (api) {
    var i = 5, dens = 1.0;    // زحل، وكثافة القمر 1 جم/سم³
    var mD = api.metric({ label: { ar: 'حد روش', en: 'Roche limit' }, unit: 'ألف كم' });
    var mR = api.metric({ label: { ar: 'بوحدات نصف القطر', en: 'In planetary radii' }, unit: 'R' });
    var mRing = api.metric({ label: { ar: 'الحلقات/القمر', en: 'Rings / moon' }, unit: 'ألف كم' });
    var mSafe = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    api.ui.slider(api.panel, { label: { ar: 'الكوكب', en: 'Planet' }, min: 0, max: 8, step: 1, value: i,
      format: function (v) { var p = LAB.PLANETS[v]; return LAB.lang === 'ar' ? p.ar : p.en; }, oninput: function (v) { i = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'كثافة الجسم (جم/سم³)', en: 'Body density (g/cm³)' }, min: 0.3, max: 5, step: 0.1, value: dens,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { dens = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var p = LAB.PLANETS[i];
      var Rp = p.R;                                  // كم
      var Mkg = p.M;
      var vol = 4 / 3 * Math.PI * Math.pow(Rp * 1e5, 3);   // سم³ (1 كم = 1e5 سم)
      var rhoP = Mkg * 1000 / vol;                   // جم/سم³
      var d = Rp * Math.pow(2 * rhoP / dens, 1 / 3);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.30, cy = H * 0.5, Rk = Math.min(W, H) * 0.17;
      // الكوكب.
      ctx.save();
      var grd = ctx.createRadialGradient(cx - Rk * 0.3, cy - Rk * 0.3, Rk * 0.2, cx, cy, Rk);
      grd.addColorStop(0, p.color); grd.addColorStop(1, 'rgba(30,40,60,.9)');
      ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, cy, Rk, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // حد روش: دائرة متقطعة.
      var dr = Rk * d / Rp;
      ctx.save();
      ctx.setLineDash([6, 5]); ctx.strokeStyle = 'rgba(239,100,114,.85)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, dr, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, api.t('حد روش', 'Roche limit'), cx + dr * 0.72, cy - dr * 0.72,
        { align: 'center', color: 'rgba(239,100,114,.95)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // الحلقات أو القمر عند مسافته الحقيقية (بمقياس مضغوط إذا لزم).
      var moonD = p.id === 'saturn' ? Rp * 1.6 : p.id === 'earth' ? 384400 : d * 1.6;
      var shown = Math.min(moonD, d * 2.2);
      ctx.save();
      ctx.strokeStyle = 'rgba(230,207,148,.75)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cx, cy, Rk * shown / Rp, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      LAB.ctext(ctx, p.id === 'saturn' ? api.t('الحلقات', 'rings') : api.t('القمر', 'moon'),
        cx, cy + Rk * shown / Rp + 14, { align: 'center', color: 'rgba(230,207,148,.9)', font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mD.set((d / 1000).toFixed(0));
      mR.set((d / Rp).toFixed(2));
      mRing.set((moonD / 1000).toFixed(0));
      mSafe.set(moonD > d ? api.t('خارج الحد: متماسك', 'outside: stable') : api.t('داخل الحد: يتفكك', 'inside: breaks up'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الحد ليس خطًّا سحريًا بل تساوي قوة المد مع تماسك الجسم. حلقات زحل دليل حي على ما يحدث داخل الحد.', '<b>Takeaway:</b> The limit is not magic: it is where tidal pull equals self-gravity. Saturn rings are live evidence of what happens inside it.'));
  }
});
