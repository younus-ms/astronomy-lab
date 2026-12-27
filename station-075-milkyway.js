// المحطة ٧٥ — بنية مجرتنا
LAB.define({
  id: 'milky-way', num: 75, category: 'galaxies', icon: LAB.ICON.galaxy,
  title: { ar: 'بنية مجرتنا: قرص وأذرع ومركز', en: 'The Milky Way: disk, arms and centre' },
  subtitle: { ar: 'المجرات وعلم الكون', en: 'Galaxies and cosmology' },
  card: { ar: 'الشمس على بعد 8 كيلوفرستك من المركز، وتدور حوله في 225 مليون سنة. القرص قطره 30 كيلوفرستك وسمكه 300 فرستك فقط.', en: 'The Sun sits 8 kpc from the centre and takes 225 million years per orbit. The disk is 30 kpc across and only 300 pc thick.' },
  fact: { ar: 'المجرة قرص رقيق من النجوم والغاز مع انتفاخ مركزي وحوصلة (هالة) من العناقيد الكروية والمادة المظلمة. الأذرع الحلزونية ليست أجسامًا صلبة بل موجات كثافة تدور بسرعة مختلفة عن النجوم. الشمس في ذراع الجبار بين ذراعي حامل رأس الغول والقاعدة. لأننا داخل القرص نرى شريطًا من النجوم والغبار على طول مستوى المجرة.', en: 'The Galaxy is a thin disk of stars and gas with a central bulge and a halo of globular clusters and dark matter. The spiral arms are not solid objects but density waves turning at their own speed. The Sun lies in the Orion arm between Perseus and Sagittarius. Because we are inside the disk we see a band of stars and dust along the galactic plane.' },
  tryThis: { ar: '<b>جرّب:</b> حرّك موقع الشمس: عند 8 كيلوفرستك الدورة 225 مليون سنة. قرب المركز تكون أسرع بكثير.', en: '<b>Try this:</b> Move the Sun: at 8 kpc the orbital period is 225 million years. Near the centre it is far faster.' },
  source: { label: 'Milky Way — 8 kpc to the centre, 225 Myr orbit', url: 'https://en.wikipedia.org/wiki/Milky_Way' },
  init: function (api) {
    var R = 8;
    var mR = api.metric({ label: { ar: 'البعد عن المركز', en: 'Distance from centre' }, unit: 'kpc' });
    var mP = api.metric({ label: { ar: 'الدورة', en: 'Orbital period' }, unit: 'مليون سنة' });
    var mV = api.metric({ label: { ar: 'السرعة المدارية', en: 'Orbital speed' }, unit: 'km/s' });
    var mN = api.metric({ label: { ar: 'دورات منذ تكوّن الأرض', en: 'Orbits since Earth formed' } });
    api.ui.slider(api.panel, { label: { ar: 'بعد الشمس عن المركز (kpc)', en: 'Distance from centre (kpc)' }, min: 1, max: 15, step: 0.1, value: R,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { R = v; draw(); } });
    var st = api.stage({ ratio: 0.66, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var cx = W * 0.5, cy = H * 0.5, S = Math.min(W, H) * 0.44 / 15;
      // الانتفاخ المركزي.
      ctx.save();
      var bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 3 * S);
      bg.addColorStop(0, 'rgba(255,225,170,.9)'); bg.addColorStop(0.4, 'rgba(240,180,110,.35)'); bg.addColorStop(1, 'rgba(120,90,60,0)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, 3 * S, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // القرص مع أذرع حلزونية مرسومة من معادلة لولب.
      ctx.save();
      ctx.strokeStyle = 'rgba(160,190,230,.22)'; ctx.lineWidth = 1;
      for (var arm = 0; arm < 4; arm++) {
        ctx.beginPath();
        for (var t = 0; t < 14; t += 0.1) {
          var r = 1.5 + t * 0.95;
          var th = t * 0.9 + arm * Math.PI / 2;
          var x = cx + r * S * Math.cos(th), y = cy + r * S * Math.sin(th) * 0.75;
          if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
      // دائرة مدار الشمس.
      ctx.save(); ctx.strokeStyle = 'rgba(55,214,194,.35)'; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.ellipse(cx, cy, R * S, R * S * 0.75, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      // موقع الشمس.
      var sx = cx + R * S * Math.cos(-0.4), sy = cy + R * S * 0.75 * Math.sin(-0.4);
      ctx.save(); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      LAB.ctext(ctx, api.t('الشمس', 'the Sun'), sx, sy - 12, { align: 'center', color: '#ffd27a', font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('المركز (القوس A*)', 'centre (Sgr A*)'), cx, cy + 6, { align: 'center', color: '#1a1206', font: '700 9px "Noto Kufi Arabic",system-ui,sans-serif' });
      LAB.ctext(ctx, api.t('مقياس: القرص قطره 30 كيلوفرستك', 'scale: the disk is 30 kpc across'), 10, H - 8,
        { color: api.C.faint, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      // منحنى الدوران: سرعة ثابتة تقريبًا 220 كم/ث.
      var v = R < 2 ? 220 * R / 2 : 220;
      var P = 2 * Math.PI * R * LAB.K.pc * 1000 / (v * 1000) / LAB.K.yr / 1e6;   // R بالكيلوفرستك: pc×1000
      mR.set(R.toFixed(1));
      mP.set(P.toFixed(0));
      mV.set(v.toFixed(0));
      mN.set((4600 / P).toFixed(0));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> نحن داخل القرص لا فوقه، ولهذا يظهر شريطًا. موقعنا 8 كيلوفرستك من المركز يحدد كل ما نراه من بنية المجرة.', '<b>Takeaway:</b> We are inside the disk, not above it, which is why it looks like a band. Our 8 kpc position shapes everything we can see of the structure.'));
  }
});
