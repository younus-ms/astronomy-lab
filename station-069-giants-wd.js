// المحطة ٦٩ — العمالقة والأقزام البيض: نفس الحرارة وحجم مختلف
LAB.define({
  id: 'giants-dwarfs', num: 69, category: 'stars', icon: LAB.ICON.star,
  title: { ar: 'العمالقة والأقزام البيض', en: 'Giants and white dwarfs' },
  subtitle: { ar: 'النجوم', en: 'Stars' },
  card: { ar: 'نجمان بنفس الحرارة قد يختلف لمعانهما ألف مرة لأن نصف قطرهما مختلف: L ∝ R²T⁴. هذا هو الفرق بين العملاق والقزم.', en: 'Two stars at the same temperature can differ a thousandfold in luminosity because their radii differ: L ∝ R²T⁴. That is a giant against a dwarf.' },
  fact: { ar: 'إذا ثبتت الحرارة فكل الفرق في اللمعان سببه المساحة. منكب الجوزاء (3600 كلفن) ألمع من قزم أحمر بنفس الحرارة 100,000 مرة، أي أن نصف قطره 316 ضعفًا. والقزم الأبيض (25,000 كلفن) أخفت من نجم B بنفس الحرارة 100,000 مرة، أي نصف قطره 0.003. الأقزام البيض بقايا نوى نجوم دفعت طبقاتها، وحجمها بحجم الأرض وكتلتها كالشمس.', en: 'At fixed temperature every difference in luminosity comes from area. Betelgeuse at 3600 K is 100,000 times brighter than a red dwarf of the same temperature, so its radius is 316 times larger. A white dwarf at 25,000 K is 100,000 times fainter than a B star at that temperature, a radius ratio of 0.003. White dwarfs are the exposed cores of stars that shed their envelopes, Earth-sized but Sun-massive.' },
  tryThis: { ar: '<b>جرّب:</b> ثبّت الحرارة على 4000 وغيّر نصف القطر من 0.1 إلى 300: اللمعان يتغيّر 9 ملايين مرة.', en: '<b>Try this:</b> Fix 4000 K and move the radius from 0.1 to 300: luminosity changes nine millionfold.' },
  source: { label: 'White dwarf — Earth-sized core of a Sun-mass star', url: 'https://en.wikipedia.org/wiki/White_dwarf' },
  init: function (api) {
    var T = 4000, R = 1;
    var mL = api.metric({ label: { ar: 'اللمعان', en: 'Luminosity' }, unit: 'شمس' });
    var mSize = api.metric({ label: { ar: 'الحجم النسبي', en: 'Relative volume' } });
    var mClass = api.metric({ label: { ar: 'التصنيف', en: 'Type' } });
    var mCmp = api.metric({ label: { ar: 'مقارنة', en: 'Compared with' } });
    api.ui.slider(api.panel, { label: { ar: 'الحرارة (كلفن)', en: 'Temperature (K)' }, min: 2500, max: 30000, step: 50, value: T,
      format: function (v) { return LAB.fmt(v, 0); }, oninput: function (v) { T = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'نصف القطر (شمس)', en: 'Radius (Sun = 1)' }, min: 0.005, max: 500, step: 0.005, value: R,
      format: function (v) { return v < 1 ? v.toFixed(3) : v.toFixed(0); }, oninput: function (v) { R = v; draw(); } });
    var st = api.stage({ ratio: 0.6, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // رسم ثلاثة أحجام على مقياس لوغاريتمي للمقارنة: الشمس مرجع.
      var cy = H * 0.5;
      var Rpx = function (r) { return Math.min(H * 0.42, H * 0.10 * (1 + Math.log10(Math.max(1e-3, r)) + 1.4)); };
      // الشمس.
      ctx.save(); ctx.fillStyle = 'rgba(247,178,63,.35)';
      ctx.beginPath(); ctx.arc(W * 0.24, cy, Rpx(1), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('الشمس', 'Sun'), W * 0.24, cy + Rpx(1) + 18, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // النجم الحالي بلونه من حرارته.
      var col = T < 3700 ? '#ff9b6a' : T < 5200 ? '#ffc07a' : T < 6000 ? '#fff0c8' : T < 10000 ? '#eef4ff' : '#b9ccff';
      ctx.save(); ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(W * 0.62, cy, Rpx(R), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, LAB.n('R = ' + (R < 1 ? R.toFixed(3) : R.toFixed(0))), W * 0.62, cy + Rpx(R) + 18,
        { align: 'center', dir: 'ltr', color: api.C.ink, font: '700 11px system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('المقياس لوغاريتمي', 'logarithmic scale'), W * 0.62, H - 12, { align: 'center', color: api.C.faint, font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
      var L = R * R * Math.pow(T / 5772, 4);
      mL.set(L < 0.01 ? LAB.sci(L, 2) : LAB.fmt(L, L < 10 ? 2 : 0));
      mSize.set(LAB.sci(R * R * R, 2));
      mClass.set(R > 30 ? api.t('عملاق/فائق', 'giant/supergiant') : R < 0.05 ? api.t('قزم أبيض', 'white dwarf') : api.t('نسق رئيسي', 'main sequence'));
      mCmp.set(R > 100 ? api.t('أكبر من مدار الأرض', 'bigger than Earth orbit') : R < 0.02 ? api.t('بحجم الأرض', 'Earth-sized') : api.t('مقارب للشمس', 'about solar size'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الحرارة تحدد اللون، والمساحة تحدد اللمعان. القزم الأبيض ساخن جدًا وخافت جدًا لأنه صغير جدًا.', '<b>Takeaway:</b> Temperature sets colour, area sets luminosity. A white dwarf is very hot and very faint because it is very small.'));
  }
});
