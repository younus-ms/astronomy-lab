// المحطة ٤٦ — ثلاثية الأجسام: الحساسية للشروط الابتدائية
LAB.define({
  id: 'three-body', num: 46, category: 'gravity', icon: LAB.ICON.orbit,
  title: { ar: 'ثلاثة أجسام: الفوضى', en: 'Three bodies: chaos' },
  subtitle: { ar: 'الجاذبية والمدارات', en: 'Gravity and orbits' },
  card: { ar: 'جسمان لهما حل مغلق. ثلاثة أجسام لا. فرق واحد في المليون في البداية يعطي مسارًا مختلفًا تمامًا بعد فترة.', en: 'Two bodies have a closed solution. Three do not. A difference of one part in a million at the start gives a completely different path later.' },
  fact: { ar: 'مسألة الأجسام الثلاثة لا تُحل بصيغة مغلقة (أثبت بوانكاريه ذلك). السبب: النظام حساس للشروط الابتدائية — خطأ صغير ينمو أُسّيًا بمعامل ليابونوف. في المجموعة الشمسية هذا يظهر في مدارات الكويكبات والمذنبات، وفيه تفسير فوهات القمر وتوزيع حزام كايبر. الرسم يحسب مسارين بفارق 10⁻⁶ بينهما ويقيس تباعدهما.', en: 'The three-body problem has no closed solution (Poincaré proved it). The system is sensitive to initial conditions: a small error grows exponentially at the Lyapunov rate. In the solar system this shows in asteroid and comet orbits, and underlies cratering records and the Kuiper belt. The drawing integrates two paths separated by 10⁻⁶ and measures their divergence.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك الفارق الابتدائي: كل زيادة عشرية تقصّر زمن التباعد. عند صفر يبقى المساران متطابقين.', en: '<b>Try this:</b> Change the initial offset: each decade shortens the divergence time. At zero the paths stay identical.' },
  source: { label: 'Three-body problem — sensitive dependence on initial conditions', url: 'https://en.wikipedia.org/wiki/Three-body_problem' },
  init: function (api) {
    var eps = 1e-4, steps = 900;
    var mGap = api.metric({ label: { ar: 'التباعد النهائي', en: 'Final separation' }, unit: 'R' });
    var mRatio = api.metric({ label: { ar: 'التضخم', en: 'Amplification' } });
    var mTime = api.metric({ label: { ar: 'الخطوات', en: 'Steps' } });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'Regime' } });
    api.ui.slider(api.panel, { label: { ar: 'الفارق الابتدائي (log10)', en: 'Initial offset (log10)' }, min: -9, max: -1, step: 0.5, value: Math.log10(eps),
      format: function (v) { return '1e' + v.toFixed(1); }, oninput: function (v) { eps = Math.pow(10, v); draw(); } });
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    // تكامل لياب-فروغ بخطوة ثابتة: جسم خفيف في مجال جسمين ثقيلين ثابتين.
    function integrate(offset) {
      var x = 0.6 + offset, y = 0.35, vx = 0.0, vy = 0.55;
      var pts = [[x, y]];
      var dt = 0.012;
      for (var i = 0; i < steps; i++) {
        function acc(px, py) {
          var ax = 0, ay = 0;
          var bodies = [[-0.5, 0, 0.5], [0.5, 0, 0.5]];
          for (var k = 0; k < 2; k++) {
            var dx = bodies[k][0] - px, dy = bodies[k][1] - py;
            var d3 = Math.pow(dx * dx + dy * dy, 1.5) + 1e-6;
            ax += bodies[k][2] * dx / d3; ay += bodies[k][2] * dy / d3;
          }
          return [ax, ay];
        }
        var a1 = acc(x, y);
        var x2 = x + vx * dt / 2, y2 = y + vy * dt / 2;
        var a2 = acc(x2, y2);
        var x3 = x + vx * dt / 2, y3 = y + vy * dt / 2;
        var a3 = acc(x3 + a2[0] * dt * dt / 4, y3 + a2[1] * dt * dt / 4);
        var a4 = acc(x + vx * dt + a3[0] * dt * dt / 2, y + vy * dt + a3[1] * dt * dt / 2);
        vx += dt / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]);
        vy += dt / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
        x += vx * dt; y += vy * dt;
        pts.push([x, y]);
      }
      return pts;
    }
    function draw() {
      var a = integrate(0), b = integrate(eps);
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var S = Math.min(W, H) * 0.30;
      var cx = W * 0.5, cy = H * 0.5;
      function px(p) { return { x: cx + p[0] * S, y: cy - p[1] * S }; }
      // المدارات المرجعية للجسمين (دوائر حول بعضهما).
      ctx.save(); ctx.strokeStyle = 'rgba(120,160,200,.18)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(cx - 0.25 * S, cy, 0.25 * S, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 0.25 * S, cy, 0.25 * S, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      [[-0.5, '#4aa8e0'], [0.5, '#e07050']].forEach(function (bd) {
        ctx.save(); ctx.fillStyle = bd[1]; ctx.beginPath(); ctx.arc(cx + bd[0] * S, cy, 8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      // المساران.
      [[a, 'rgba(55,214,194,.9)'], [b, 'rgba(247,178,63,.9)']].forEach(function (set) {
        ctx.save(); ctx.beginPath(); ctx.strokeStyle = set[1]; ctx.lineWidth = 1.4;
        for (var i = 0; i < set[0].length; i++) {
          var q = px(set[0][i]);
          if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke(); ctx.restore();
      });
      var last = px(a[a.length - 1]), last2 = px(b[b.length - 1]);
      ctx.save(); ctx.fillStyle = api.C.teal; ctx.beginPath(); ctx.arc(last.x, last.y, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = api.C.amber; ctx.beginPath(); ctx.arc(last2.x, last2.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('مساران بفارق 10⁻⁶ في البداية', 'two paths differing by 10⁻⁶ at the start'),
        cx, H - 14, { align: 'center', color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      var gap = Math.hypot(a[a.length - 1][0] - b[b.length - 1][0], a[a.length - 1][1] - b[b.length - 1][1]);
      mGap.set(gap.toFixed(3));
      mRatio.set(eps > 0 ? (gap / eps).toExponential(1) : '—');
      mTime.set(String(steps));
      mState.set(gap > 0.3 ? api.t('متشعّب', 'diverged') : api.t('متقارب', 'together'));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> الفوضى ليست عشوائية: النظام حتمي تمامًا لكن لا يمكن التنبؤ به بعيدًا. هذا حدّ رياضي لا نقص في الحساب.', '<b>Takeaway:</b> Chaos is not randomness: the system is perfectly deterministic yet unpredictable far ahead. That is a mathematical limit, not a computational shortfall.'));
  }
});
