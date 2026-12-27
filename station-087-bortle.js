// المحطة ٨٧ — سطوع السماء: مقياس بورتل
LAB.define({
  id: 'sky-brightness', num: 87, category: 'observing', icon: LAB.ICON.sky,
  title: { ar: 'سطوع السماء ومقياس بورتل', en: 'Sky brightness and the Bortle scale' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'من 22 قدر/ثانية قوسية² في الصحراء إلى 17 في وسط المدينة: 5 أقدار تعني 100 ضعف في سطوع السماء.', en: 'From 22 mag/arcsec² in a desert to 17 downtown: five magnitudes is a hundredfold in sky brightness.' },
  fact: { ar: 'مقياس بورتل من 1 (سماء مثالية) إلى 9 (وسط مدينة). الفرق ليس ذوقًا: كل قدر من سطوع السماء يخفض القدر المحدّ بنفس المقدار تقريبًا. في بورتل 1 ترى درب التبانة بوضوح وحد العين 7.6–8، وفي بورتل 9 ترى 3–4 نجوم فقط. ولأن ضوء المدن يشتّت في الغلاف الجوي، فإن الفلتر لا يحل المشكلة: الحل هو السفر.', en: 'The Bortle scale runs from 1 (pristine) to 9 (inner city). The difference is not taste: each magnitude of sky brightness lowers the limiting magnitude by about the same. At Bortle 1 the Milky Way is obvious and the naked-eye limit is 7.6–8; at Bortle 9 you see three or four stars. City light scatters in the atmosphere, so no filter fixes it: travel does.' },
  tryThis: { ar: '<b>جرّب:</b> انتقل من 9 إلى 1: القدر المحدّ يتحسن 4.5 قدر، أي 60 ضعفًا في الضوء المجموع.', en: '<b>Try this:</b> Move from 9 to 1: the limit improves 4.5 magnitudes, about 60 times more light collected.' },
  source: { label: 'Bortle scale — sky brightness classes 1 to 9', url: 'https://en.wikipedia.org/wiki/Bortle_scale' },
  init: function (api) {
    var b = 5;
    var mSB = api.metric({ label: { ar: 'سطوع السماء', en: 'Sky brightness' }, unit: 'mag/arcsec²' });
    var mLim = api.metric({ label: { ar: 'حد العين', en: 'Naked-eye limit' } });
    var mMW = api.metric({ label: { ar: 'درب التبانة', en: 'Milky Way' } });
    var mStars = api.metric({ label: { ar: 'نجوم مرئية تقريبًا', en: 'Stars visible' } });
    api.ui.slider(api.panel, { label: { ar: 'درجة بورتل', en: 'Bortle class' }, min: 1, max: 9, step: 1, value: b,
      format: function (v) { return String(v); }, oninput: function (v) { b = v; draw(); } });
    var st = api.stage({ ratio: 0.56, onDraw: function () { draw(); } });
    var table = [
      [1, 21.9, 7.8, 'ممتازة', 'excellent', 4000], [2, 21.7, 7.4, 'جيدة جدًا', 'very good', 2500],
      [3, 21.4, 7.0, 'جيدة', 'good', 1500], [4, 21.0, 6.6, 'مقبولة', 'fair', 800],
      [5, 20.5, 6.1, 'ضعيفة', 'poor', 400], [6, 19.7, 5.6, 'ضعيفة جدًا', 'very poor', 200],
      [7, 18.9, 5.1, 'سيئة', 'bad', 100], [8, 18.0, 4.6, 'سيئة جدًا', 'very bad', 40], [9, 17.5, 4.0, 'مدينة', 'city', 10]
    ];
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var row = table[b - 1];
      // تدرج خلفية من أسود إلى رمادي فاتح حسب السطوع.
      var bright = Math.max(0, Math.min(1, (21.9 - row[1]) / 4.5));
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, 'rgb(' + Math.round(6 + bright * 60) + ',' + Math.round(10 + bright * 62) + ',' + Math.round(20 + bright * 60) + ')');
      g.addColorStop(1, 'rgb(' + Math.round(3 + bright * 40) + ',' + Math.round(6 + bright * 42) + ',' + Math.round(12 + bright * 42) + ')');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // عدد النجوم المرئية كنقاط (من الكتالوج، محدودة بالقدر).
      var lim = row[2];
      for (var i = 0; i < LAB.STARS.length; i++) {
        var s = LAB.STARS[i];
        if (s.m > lim) continue;
        var x = (i * 137.5) % 1, y = (i * 73.3) % 1;
        var px = W * (0.05 + x * 0.9), py = H * (0.08 + y * 0.84);
        var r = Math.max(1.2, 3.4 - 0.4 * s.m);
        ctx.save(); ctx.globalAlpha = 0.95;
        ctx.fillStyle = LAB.starColor(s.bv);
        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      LAB.ctext(ctx, api.t('بورتل ' + b + ' — ' + row[3], 'Bortle ' + b + ' — ' + row[4]), W * 0.5, H * 0.94,
        { align: 'center', color: bright > 0.5 ? '#cfe0f5' : api.C.ink, font: '700 12px "Noto Kufi Arabic",system-ui,sans-serif' });
      mSB.set(row[1].toFixed(1));
      mLim.set(row[2].toFixed(1));
      mMW.set(row[0] <= 3 ? api.t('واضحة جدًا', 'very clear') : row[0] <= 5 ? api.t('باهتة', 'washed out') : api.t('غير مرئية', 'invisible'));
      mStars.set(LAB.fmt(row[5], 0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> سماء مظلمة تعطي أكثر مما تعطيه عدسة أكبر. الفرق بين بورتل 1 و9 يعادل تلسكوبًا أكبر 60 مرة.', '<b>Takeaway:</b> A dark sky gives more than a bigger lens. The gap between Bortle 1 and 9 equals a 60-fold larger telescope.'));
  }
});
