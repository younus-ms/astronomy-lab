// المحطة ٩٥ — كتالوجا ميسييه وNGC
LAB.define({
  id: 'catalogues', num: 95, category: 'observing', icon: LAB.ICON.star,
  title: { ar: 'كتالوجا ميسييه وNGC', en: 'Messier and NGC catalogues' },
  subtitle: { ar: 'ممارسة الرصد', en: 'Observing practice' },
  card: { ar: 'ميسييه 110 أجرام مرتبة حسب موقعها في السماء، وNGC نحو 7840 جرمًا.', en: 'Messier lists 110 objects in sky order; the NGC lists about 7,840.' },
  fact: { ar: 'جمع شارل ميسييه قائمته بين 1758 و1782 ليستبعد ما يشبه المذنبات: سدم وعناقيد ومجرات. الرقم M هو ترتيب في السماء لا في النوع، لذلك M31 (مجرّة) وM42 (سديم) وM45 (عنقود) متجاورة في القائمة. أضاف NGC لاحقًا أجرامًا أقل سطوعًا، وفهرس ميسييه وحده يكفي لمبتدئ: كلها تُرى بمنظار أو تلسكوب صغير من سماء مظلمة.', en: 'Charles Messier compiled his list between 1758 and 1782 to rule out comet look-alikes: nebulae, clusters and galaxies. The M number is a sky order, not a type order, so M31 (a galaxy), M42 (a nebula) and M45 (a cluster) sit near each other. The NGC later added fainter objects; the Messier list alone is enough for a beginner: all of them show in binoculars or a small telescope under a dark sky.' },
  tryThis: { ar: '<b>جرّب:</b> اختر «مجرّة»: أكثر من 30 جرمًا. اختر «عنقود»: أكثر من 25.', en: '<b>Try this:</b> Pick "galaxy": more than 30 objects. Pick "cluster": more than 25.' },
  source: { label: 'Messier catalogue — 110 objects', url: 'https://en.wikipedia.org/wiki/Messier_object' },
  init: function (api) {
    // عيّنة من كتالوج ميسييه: الرقم، النوع، القدر، الكوكبة.
    var objs = [
      ['M31', 'gal', 3.4, 'And'], ['M32', 'gal', 8.1, 'And'], ['M33', 'gal', 5.7, 'Tri'],
      ['M42', 'neb', 4.0, 'Ori'], ['M43', 'neb', 9.0, 'Ori'], ['M8', 'neb', 6.0, 'Sgr'],
      ['M16', 'neb', 6.0, 'Ser'], ['M17', 'neb', 6.0, 'Sgr'], ['M20', 'neb', 6.3, 'Sgr'],
      ['M27', 'neb', 7.4, 'Vul'], ['M57', 'neb', 8.8, 'Lyr'], ['M1', 'neb', 8.4, 'Tau'],
      ['M13', 'clu', 5.8, 'Her'], ['M22', 'clu', 5.1, 'Sgr'], ['M3', 'clu', 6.2, 'CVn'],
      ['M5', 'clu', 5.6, 'Ser'], ['M11', 'clu', 5.8, 'Sct'], ['M45', 'clu', 1.6, 'Tau'],
      ['M44', 'clu', 3.7, 'Cnc'], ['M7', 'clu', 3.3, 'Sco'], ['M6', 'clu', 4.2, 'Sco'],
      ['M35', 'clu', 5.1, 'Gem'], ['M15', 'clu', 6.2, 'Peg'], ['M2', 'clu', 6.5, 'Aqr'],
      ['M51', 'gal', 8.4, 'CVn'], ['M81', 'gal', 6.9, 'UMa'], ['M82', 'gal', 8.4, 'UMa'],
      ['M101', 'gal', 7.9, 'UMa'], ['M104', 'gal', 8.0, 'Vir'], ['M87', 'gal', 8.6, 'Vir'],
      ['M65', 'gal', 9.3, 'Leo'], ['M66', 'gal', 8.9, 'Leo'], ['M64', 'gal', 8.5, 'Com'],
      ['M63', 'gal', 8.6, 'CVn'], ['M94', 'gal', 8.2, 'CVn'], ['M106', 'gal', 8.4, 'CVn'],
      ['M108', 'gal', 10.0, 'UMa'], ['M109', 'gal', 9.8, 'UMa'], ['M98', 'gal', 10.1, 'Com'],
      ['M99', 'gal', 9.9, 'Com'], ['M100', 'gal', 9.3, 'Com'], ['M85', 'gal', 9.1, 'Com'],
      ['M49', 'gal', 8.4, 'Vir'], ['M60', 'gal', 8.8, 'Vir'], ['M84', 'gal', 9.1, 'Vir'],
      ['M86', 'gal', 8.9, 'Vir'], ['M59', 'gal', 9.6, 'Vir'], ['M58', 'gal', 9.7, 'Vir'],
      ['M88', 'gal', 9.6, 'Com'], ['M90', 'gal', 9.5, 'Vir'], ['M91', 'gal', 10.2, 'Com'],
      ['M95', 'gal', 9.7, 'Leo'], ['M96', 'gal', 9.2, 'Leo'], ['M105', 'gal', 9.3, 'Leo'],
      ['M61', 'gal', 9.7, 'Vir'], ['M74', 'gal', 9.4, 'Psc'], ['M77', 'gal', 8.9, 'Cet'],
      ['M83', 'gal', 7.6, 'Hya'], ['M102', 'gal', 9.9, 'Dra'], ['M110', 'gal', 8.5, 'And'],
      ['M4', 'clu', 5.6, 'Sco'], ['M9', 'clu', 7.7, 'Oph'], ['M10', 'clu', 6.6, 'Oph'],
      ['M12', 'clu', 6.7, 'Oph'], ['M14', 'clu', 7.6, 'Oph'], ['M19', 'clu', 6.8, 'Oph'],
      ['M28', 'clu', 6.8, 'Sgr'], ['M30', 'clu', 7.2, 'Cap'], ['M34', 'clu', 5.2, 'Per'],
      ['M36', 'clu', 6.0, 'Aur'], ['M37', 'clu', 5.6, 'Aur'], ['M38', 'clu', 6.4, 'Aur'],
      ['M39', 'clu', 4.6, 'Cyg'], ['M41', 'clu', 4.5, 'CMa'], ['M46', 'clu', 6.1, 'Pup'],
      ['M47', 'clu', 4.4, 'Pup'], ['M48', 'clu', 5.5, 'Hya'], ['M50', 'clu', 5.9, 'Mon'],
      ['M52', 'clu', 6.9, 'Cas'], ['M53', 'clu', 7.6, 'Com'], ['M55', 'clu', 6.3, 'Sgr'],
      ['M56', 'clu', 8.3, 'Lyr'], ['M62', 'clu', 6.5, 'Oph'], ['M67', 'clu', 6.1, 'Cnc'],
      ['M68', 'clu', 7.8, 'Hya'], ['M69', 'clu', 7.6, 'Sgr'], ['M70', 'clu', 7.9, 'Sgr'],
      ['M71', 'clu', 8.2, 'Sge'], ['M72', 'clu', 9.3, 'Aqr'], ['M75', 'clu', 8.5, 'Sgr'],
      ['M79', 'clu', 7.7, 'Lep'], ['M80', 'clu', 7.3, 'Sco'], ['M92', 'clu', 6.4, 'Her'],
      ['M93', 'clu', 6.0, 'Pup'], ['M103', 'clu', 7.4, 'Cas'], ['M107', 'clu', 7.9, 'Oph']
    ];
    var seen = {}, list = [];
    objs.forEach(function (o) { if (!seen[o[0]]) { seen[o[0]] = 1; list.push(o); } });
    var types = { gal: { ar: 'مجرّة', en: 'galaxy', c: '#7aa8ff' }, neb: { ar: 'سديم', en: 'nebula', c: '#37d6c2' }, clu: { ar: 'عنقود', en: 'cluster', c: '#ffb84d' } };
    var order = ['gal', 'neb', 'clu'];
    var tf = 0, maxMag = 8;
    var mCount = api.metric({ label: { ar: 'الظاهر الآن', en: 'Visible now' } });
    var mBright = api.metric({ label: { ar: 'أسطع قدر', en: 'Brightest' }, unit: 'mag' });
    var mTotal = api.metric({ label: { ar: 'الكل في العيّنة', en: 'Sample total' } });
    api.ui.slider(api.panel, { label: { ar: 'النوع', en: 'Type' }, min: 0, max: 3, step: 1, value: tf,
      format: function (v) { return v === 0 ? api.t('الكل', 'all') : api.t(types[order[v - 1]].ar, types[order[v - 1]].en); }, oninput: function (v) { tf = v; draw(); } });
    api.ui.slider(api.panel, { label: { ar: 'أقصى قدر', en: 'Limiting magnitude' }, min: 4, max: 11, step: 0.5, value: maxMag,
      format: function (v) { return v.toFixed(1); }, oninput: function (v) { maxMag = v; draw(); } });
    var st = api.stage({ ratio: 0.54, onDraw: function () { draw(); } });
    function draw() {
      var ctx = api._st.ctx, W = api._st.w, H = api._st.h;
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var kind = tf === 0 ? null : order[tf - 1];
      var shown = list.filter(function (o) { return o[2] <= maxMag && (!kind || o[1] === kind); });
      var x0 = W * 0.16, x1 = W * 0.9, y0 = H * 0.2, y1 = H * 0.76;
      for (var m = 0; m <= 11; m++) {
        var px = x0 + (m / 11) * (x1 - x0);
        ctx.strokeStyle = 'rgba(240,246,255,.13)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, y0); ctx.lineTo(px, y1); ctx.stroke();
        LAB.ctext(ctx, String(m), px, y1 + 15, { align: 'center', dir: 'ltr', color: api.C.faint, font: '600 9.5px system-ui,sans-serif' });
      }
      var lanes = { gal: 0.2, neb: 0.5, clu: 0.8 };
      var lastLab = { gal: -99, neb: -99, clu: -99 };   // آخر موضع وُضع عليه اسم، لتفادي التكدس
      list.forEach(function (o, idx) {
        var vis = o[2] <= maxMag && (!kind || o[1] === kind);
        var px = x0 + (Math.min(o[2], 11) / 11) * (x1 - x0);
        var py = y0 + lanes[o[1]] * (y1 - y0) + (idx % 5 - 2) * 2.4;
        ctx.save();
        ctx.globalAlpha = vis ? 1 : 0.12;
        ctx.fillStyle = types[o[1]].c;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, 6.2832); ctx.fill();
        // نضع الاسم فقط إذا وُجد فراغ أفقي كافٍ في نفس الصف.
        if (vis && o[2] <= 6.5 && Math.abs(px - lastLab[o[1]]) > 34) {
          LAB.ctext(ctx, o[0], px, py - 8, { align: 'center', dir: 'ltr', color: '#e9f1ff', font: '700 9px system-ui,sans-serif' });
          lastLab[o[1]] = px;
        }
        ctx.restore();
      });
      order.forEach(function (k) {
        LAB.ctext(ctx, api.t(types[k].ar, types[k].en), x0 - 10, y0 + lanes[k] * (y1 - y0) + 3, { align: 'right', color: types[k].c, font: '700 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      });
      LAB.ctext(ctx, api.t('القدر الظاهري', 'apparent magnitude'), (x0 + x1) / 2, H - 8, { align: 'center', color: api.C.muted, font: '600 10px "Noto Kufi Arabic",system-ui,sans-serif' });
      mCount.set(String(shown.length));
      mBright.set(shown.length ? Math.min.apply(null, shown.map(function (o) { return o[2]; })).toFixed(1) : '—');
      mTotal.set(String(list.length));
    }
    draw();
    api.setTakeaway(api.t('<b>الخلاصة:</b> القائمة مرتبة بالسماء لا بالنوع. القدر هو المفتاح: من سماء المدينة يقل ما تراه إلى نحو الثلث.', '<b>Takeaway:</b> The list follows the sky, not the type. Magnitude is the key: city sky cuts what you can see to about a third.'));
  }
});
