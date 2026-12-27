// المحطة ٩٤ — أساسيات التصوير الفلكي: الضجيج والتجميع
LAB.define({
  id: 'astrophoto', num: 94, category: 'observing', icon: LAB.ICON.scope,
  title: { ar: 'أساسيات التصوير الفلكي', en: 'Astrophotography basics' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'نسبة الإشارة إلى الضجيج تتناسب مع √(عدد الإطارات): 100 إطار تعطي عشرة أضعاف نسبة إطار واحد.', en: 'Signal-to-noise grows with √(number of frames): 100 frames give ten times the SNR of one.' },
  fact: { ar: 'الإطار الواحد يحمل إشارة الهدف، وضجيج قراءة الكاشف، وضجيج الفوتونات (√S)، وضجيج السماء. تجميع N إطارًا يضرب الإشارة في N والضجيج العشوائي في √N، فترتفع النسبة √N. لذلك يستخدم المصوّرون إطارات كثيرة قصيرة مع محاذاة (stacking) بدل تعريض واحد طويل، وتُطرح إطارات معتمة (darks) لتُزال البقع الثابتة.', en: 'One frame holds target signal, detector read noise, photon noise (√S) and sky noise. Stacking N frames multiplies signal by N and random noise by √N, so the ratio climbs by √N. That is why imagers take many short frames and align them instead of one long exposure, and subtract dark frames to remove fixed patterns.' },
  tryThis: { ar: '<b>جرّب:</b> من إطار واحد إلى 400 إطار: النسبة ترتفع عشرين ضعفًا بلا تغيير في التعريض الكلي.', en: '<b>Try this:</b> From one frame to 400: SNR rises twentyfold with no change in total exposure.' },
  source: { label: 'Signal-to-noise ratio — stacking and √N', url: 'https://en.wikipedia.org/wiki/Signal-to-noise_ratio' },
  init: function (api) {
    var exp = 20, n = 10, readN = 5;
    var mSNR = api.metric({ label: { ar: 'نسبة الإشارة/الضجيج', en: 'SNR' } });
    var mTotal = api.metric({ label: { ar: 'التعريض الكلي', en: 'Total exposure' }, unit: 'د' });
    var mGain = api.metric({ label: { ar: 'التحسن عن إطار', en: 'Gain over 1 frame' }, unit: '×' });
    api.ui.slider(api.panel, { label: { ar: 'تعريض الإطار (ث)', en: 'Frame exposure (s)' }, min: 1, max: 300, step: 1, value: exp,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { exp = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'عدد الإطارات', en: 'Frames' }, min: 1, max: 500, step: 1, value: n,
      format: function (v) { return v.toFixed(0); }, oninput: function (v) { n = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'ضجيج القراءة', en: 'Read noise' }, min: 1, max: 20, step: 0.5, value: readN,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { readN = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var signalRate = 2.0, skyRate = 1.0;
      var s = signalRate * exp, sky = skyRate * exp;
      var snrN = s * n / Math.sqrt((s + sky) * n + readN * readN * n);
      var maxSNR = 40;
      var x0 = W * 0.16, x1 = W * 0.9, y0 = H * 0.2, y1 = H * 0.78;
      ctx.strokeStyle = 'rgba(240,246,255,.25)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.save(); ctx.strokeStyle = api.C.teal; ctx.lineWidth = 2; ctx.beginPath();
      for (var k = 1; k <= 500; k++) {
        var v = s * k / Math.sqrt((s + sky) * k + readN * readN * k);
        var px = x0 + (k / 500) * (x1 - x0), py = y1 - Math.min(1, v / maxSNR) * (y1 - y0);
        if (k === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.restore();
      var cx = x0 + (n / 500) * (x1 - x0), cy = y1 - Math.min(1, snrN / maxSNR) * (y1 - y0);
      ctx.fillStyle = api.C.amber; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 6.2832); ctx.fill();
      [1, 100, 200, 300, 400, 500].forEach(function (k) {
        LAB.ctext(ctx, String(k), x0 + (k / 500) * (x1 - x0), y1 + 14, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('عدد الإطارات', 'frames'), (x0 + x1) / 2, H - 8, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('نسبة الإشارة/الضجيج', 'SNR'), x0 - 6, y0 - 8, { align: 'left', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mSNR.set(snrN.toFixed(1));
      mTotal.set((exp * n / 60).toFixed(1));
      mGain.set(Math.sqrt(n).toFixed(2));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الإطارات الكثيرة تشتري النقاء ببطء: أربعة أضعاف الإطارات تعني ضعف النسبة فقط.', '<b>Takeaway:</b> Many frames buy cleanliness slowly: four times the frames only doubles the SNR.'));
  }
});
