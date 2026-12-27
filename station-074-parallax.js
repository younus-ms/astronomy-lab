// المحطة ٧٤ — التزيح: أول مسطرة في الفلك
LAB.define({
  id: 'parallax', num: 74, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'التزيح: المسافة من حركة سنوية', en: 'Parallax: distance from an annual wobble' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'قِس إزاحة النجم على خلفية بعيدة عند طرفَي مدار الأرض، تحصل على المسافة: d = 1/p بالفرستك، حيث p بالثانية القوسية.', en: 'Measure a star shift against a far background at opposite ends of Earth orbit and you get the distance: d = 1/p parsecs, with p in arcseconds.' },
  fact: { ar: 'الفرستك اختير ليكون المسافة التي يظهر عندها تزيح قدره 1 ثانية قوسية، وهو 3.26 سنة ضوئية. أول قياس ناجح كان 61 Cygni عند 0.31″ (بيسل 1838). التزيح دقيق جدًا: عند 10 فرستك الإزاحة 0.1″، وعند 1000 فرستك 0.001″ — وهو حد التلسكوبات الأرضية. قمر Gaia يقيس بدقة 0.00002″ لأكثر من مليار نجم.', en: 'The parsec is defined as the distance at which the parallax is one arcsecond: 3.26 light years. Bessel measured the first, 61 Cygni at 0.31″ in 1838. Parallax angles are tiny: 0.1″ at 10 pc and 0.001″ at 1,000 pc, the ground-based limit. Gaia measures to 0.00002″ for more than a billion stars.' },
  tryThis: { ar: '<b>جرّب:</b> p = 1: 1 فرستك. p = 0.1: 10 فرستك (32.6 سنة ضوئية). p = 0.001: 1000 فرستك.', en: '<b>Try this:</b> p = 1: one parsec. p = 0.1: ten parsecs (32.6 light years). p = 0.001: 1,000 parsecs.' },
  source: { label: 'Stellar parallax — d = 1/p parsecs', url: 'https://en.wikipedia.org/wiki/Stellar_parallax' },
  init: function (api) {
    var p = 0.1;
    var mD = api.metric({ label: { ar: 'المسافة', en: 'Distance' }, unit: 'pc' });
    var mLy = api.metric({ label: { ar: 'بالسنة الضوئية', en: 'Light years' }, unit: 'ly' });
    var mShift = api.metric({ label: { ar: 'الإزاحة على السماء', en: 'Shift on the sky' }, unit: '″' });
    var mTool = api.metric({ label: { ar: 'الأداة اللازمة', en: 'Instrument needed' } });
    api.ui.slider(api.panel, { label: { ar: 'التزيح p (ثانية قوسية)', en: 'Parallax p (arcsec)' }, min: 0.00002, max: 1, step: 0.00002, value: p,
      format: function (v) { return v < 0.01 ? v.toFixed(5) : v.toFixed(3); }, oninput: function (v) { p = v; draw(); } });
    var st = api.stage({ ratio: 0.58, onDraw: function () { draw(); } });
    function draw() {
      var d = 1 / p;
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // مدار الأرض (مبالغ فيه) والنجم، مع خطوط النظر من الطرفين.
      var cx = W * 0.42, cy = H * 0.72, orb = Math.min(W, H) * 0.14;
      ctx.save(); ctx.strokeStyle = 'rgba(74,168,224,.45)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(cx, cy, orb, orb * 0.35, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // موضعا الأرض.
      var e1 = { x: cx - orb, y: cy }, e2 = { x: cx + orb, y: cy };
      ctx.save(); ctx.fillStyle = '#4aa8e0';
      ctx.beginPath(); ctx.arc(e1.x, e1.y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(e2.x, e2.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // النجم: موضعه الظاهر يتغيّر بمقدار الزاوية p مكبّرة.
      var starX = W * 0.80, starY = H * 0.28;
      var disp = Math.max(4, Math.min(H * 0.20, p * 900));
      ctx.save(); ctx.strokeStyle = 'rgba(247,178,63,.55)'; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(e1.x, e1.y); ctx.lineTo(starX, starY - disp); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(e2.x, e2.y); ctx.lineTo(starX, starY + disp); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.fillStyle = '#eaf1fa';
      ctx.beginPath(); ctx.arc(starX, starY, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('النجم', 'the star'), starX, starY - 14, { align: 'center', color: api.C.ink, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('مدار الأرض (مكبّر)', 'Earth orbit (exaggerated)'), cx, cy + orb * 0.35 + 22,
        { align: 'center', color: api.C.blue, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mD.set(d < 10 ? d.toFixed(2) : LAB.fmt(d, 0));
      mLy.set((d * 3.26156) < 10 ? (d * 3.26156).toFixed(2) : LAB.fmt(d * 3.26156, 0));
      mShift.set(p.toFixed(5));
      mTool.set(p > 0.05 ? api.t('تلسكوب صغير', 'small telescope') : p > 0.01 ? api.t('تلسكوب أرضي جيد', 'good ground telescope') : p > 0.001 ? api.t('تلسكوب كبير + CCD', 'large scope with CCD') : api.t('قمر Gaia', 'Gaia satellite'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> التزيح هندسة بحتة لا تحتاج أي افتراض عن النجم نفسه، ولهذا هو أساس سلم المسافات كله.', '<b>Takeaway:</b> Parallax is pure geometry needing no assumption about the star, which is why it anchors the whole distance ladder.'));
  }
});
