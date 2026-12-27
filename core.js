// ==========================================================================
// Astronomy Lab — المحرّك الأساسي (core)
// مسؤول عن خمسة أشياء فقط:
//   1) تسجيل المحطات المئة (كل محطة ملف مستقل يسجّل نفسه عبر LAB.define).
//   2) اللغة: عربي/إنجليزي مع حفظ اختيار المستخدم على جهازه.
//   3) التنقّل بين الصفحة الرئيسية والمحطات عبر الـ hash في العنوان (#/s7).
//   4) المكوّنات المشتركة: المنزلقات، بطاقات الأرقام، لوحة الرسم canvas،
//      وأداة رسم المنحنيات LAB.plot (إحداثيات رياضية → بكسل).
//   5) حِساب الفلك: تحويلات الإحداثيات، الزمن النجمي، تقويم جوليان،
//      إسقاط السماء (LAB.sky) والكرة السماوية ثلاثية الأبعاد (LAB.sphere).
// كل محطة تستقبل كائن api وتبني داخله واجهتها ورسمها بنفسها.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  // سجل المحطات: كل ملف محطة ينادي LAB.define({...}) وقت التحميل.
  LAB.define = function (s) { LAB.stations.push(s); };

  var LS_LANG = 'astro.lang';
  var DEFAULT_LANG = 'ar';
  // اللغة الحالية: ?lang=ar|en في العنوان (مفيدة للعرض على بروجكتور)،
  // وإلا آخر اختيار محفوظ، وإلا العربية. أي اختيار جديد يُحفظ كافتراضي.
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  // اختيار النص المناسب من كائن {ar, en}: كل نص في المحطات يُكتب بالشكل ده.
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  // تنسيق الأرقام: فاصلة آلاف (1,234) وعدد منازل عشرية محدد.
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v) || !isFinite(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  // عزل رقمي: نغلّف القيمة بمحرفَي LRE/PDF (U+202A/U+202C) لأنها مدعومة في
  // الكانفس أيضًا (محارف العزل U+2066/U+2069 لا يطبقها كانفس كروم).
  LAB.n = function (s) { return '\u202a' + s + '\u202c'; };
  // صيغة رقمية مختصرة للقيم الصغيرة جدًا أو الكبيرة جدًا (1.2×10⁻⁴).
  LAB.sci = function (v, d) {
    if (v == null || isNaN(v) || !isFinite(v)) return '—';
    var a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e5)) {
      var e = Math.floor(Math.log10(a));
      var m = v / Math.pow(10, e);
      return m.toFixed(d == null ? 2 : d) + '\u00d710' + String(e).replace('-', '\u207b')
        .replace(/[0-9]/g, function (c) { return '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+c]; });
    }
    return LAB.fmt(v, d);
  };
  // عزل المقاطع اللاتينية/الرياضية داخل النص العربي حتى لا يقلب محرك الاتجاه
  // ترتيب المعادلة أو يضع إشارة الطرح في الجهة الخطأ.
  var MATH_RUN = /[A-Za-z0-9\u00b2\u00b3\u00b9\u2070-\u209f\u03b1-\u03c9\u0391-\u03a9+\-\u2212*\/^=<>|()\[\]{}\u2032\u2033~\u2248\u2264\u2265\u2192\u2190\u221e\u00b7.,;:!?'"\u2066\u2069 ]+/g;
  LAB.rich = function (s) {
    if (s == null) return '';
    s = String(s);
    if (LAB.lang !== 'ar') return s;
    return s.split(/(<[^>]+>)/).map(function (part) {
      if (!part || part.charAt(0) === '<') return part;
      return part.replace(MATH_RUN, function (m) {
        // المسافات تبقى خارج العزل، وإلا التصقت الكلمة العربية بالمقطع الرياضي.
        var lead = /^\s*/.exec(m)[0], trail = /\s*$/.exec(m)[0];
        var body = m.slice(lead.length, m.length - trail.length);
        if (!/[A-Za-z0-9]/.test(body)) return m;
        return lead + '<span class="fx">' + body + '</span>' + trail;
      });
    }).join('');
  };

  // ألوان موحّدة لكل الرسومات (تُستخدم في المحطات بدل كتابة الأكواد).
  LAB.C = {
    teal: '#37d6c2', amber: '#f7b23f', violet: '#9a8cf8', red: '#ef6472',
    green: '#5bd97a', blue: '#4aa8e0', ink: '#eaf1fa', muted: 'rgba(147,166,192,.75)',
    grid: 'rgba(120,160,200,.12)', axis: 'rgba(140,175,215,.45)', faint: 'rgba(147,166,192,.35)'
  };

  // أيقونات SVG مضمّنة (بدون أي ملف خارجي).
  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    sky: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 16h18"/><path d="M12 3v3M6.5 5.5l1.6 2M17.5 5.5l-1.6 2"/><circle cx="12" cy="13" r="2.2"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z"/></svg>',
    orbit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="12" cy="12" rx="9" ry="4.6" transform="rotate(-24 12 12)"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><circle cx="19" cy="8.6" r="1.7"/></svg>',
    scope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20l7-7"/><path d="M9 9l8-5 3 3-5 8z"/><circle cx="15.5" cy="9.5" r="1.4"/></svg>',
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3-3 5 0"/></svg>',
    galaxy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 12c3-1 5-3.5 4-6-1.6 1-4 1-5.5 3"/><path d="M12 12c-3 1-5 3.5-4 6 1.6-1 4-1 5.5-3"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5z"/></svg>'
  };
  LAB.ICON = ICON;

  // تصنيفات المحطات التسعة: كل محطة تعلن تصنيفها في تعريفها (category)،
  // والفهرس يستخدم هذه القائمة للفلترة والعرض.
  LAB.CATS = [
    { id: 'sphere',    ar: 'الكرة السماوية والإحداثيات', en: 'Celestial sphere & coordinates', color: '#37d6c2' },
    { id: 'sky',       ar: 'السماء من الأرض',           en: 'The sky from Earth',             color: '#f7b23f' },
    { id: 'solar',     ar: 'المجموعة الشمسية',          en: 'The solar system',               color: '#5bd97a' },
    { id: 'gravity',   ar: 'الجاذبية والمدارات',        en: 'Gravity & orbits',               color: '#9a8cf8' },
    { id: 'light',     ar: 'الضوء والتلسكوبات',         en: 'Light & telescopes',             color: '#4aa8e0' },
    { id: 'stars',     ar: 'النجوم',                    en: 'Stars',                          color: '#ef6472' },
    { id: 'galaxies',  ar: 'المجرات وعلم الكون',        en: 'Galaxies & cosmology',           color: '#c58cf8' },
    { id: 'observing', ar: 'ممارسة الرصد',              en: 'Observing practice',             color: '#8ad4a0' },
    { id: 'time',      ar: 'الزمن والتقاويم',           en: 'Time & calendars',               color: '#e0b25c' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#93a6c0' };
  };

  var app = document.getElementById('app');
  var rafId = null;
  var cleanupFns = [];
  var stageRefs = [];

  // تنظيف كامل قبل الانتقال لمحطة أخرى: إيقاف حلقة الرسم وفصل ResizeObserver
  // وتنفيذ أي دالة تنظيف سجّلتها المحطة.
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  /* ---------------- controls ---------------- */
  function ctl(panel, label) {
    var d = document.createElement('div');
    d.className = 'ctl';
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + label + '</span><span class="ctl-val"></span></div>';
    panel.appendChild(d);
    return d;
  }

  var ui = {
    // منزلق (range input): عنوان + قيمة حالية + شريط سحب.
    // اتجاه الشريط LTR دائمًا حتى لا ينقلب سلوك السحب في الواجهة العربية.
    slider: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      d.appendChild(inp);
      var fmt = o.format || function (v) { return LAB.fmt(v, o.digits); };
      function show() { valEl.textContent = LAB.n(fmt(Number(inp.value))); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return { input: inp, set: function (v) { inp.value = v; show(); }, get value() { return Number(inp.value); } };
    },
    // أزرار اختيار (segmented): خيار واحد ظاهر كـ«مفعّل».
    segmented: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return {
        select: function (v) {
          btns.forEach(function (x) { x.classList.remove('on'); });
          var i = o.options.map(function (x) { return x.value; }).indexOf(v);
          if (i >= 0) btns[i].classList.add('on');
        }
      };
    },
    // مفتاح تشغيل/إيقاف بسيط فوق نفس نمط الأزرار، مع نص مختلف لكل حالة.
    toggle: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (o.value ? ' on' : '');
      var state = !!o.value;
      var onLabel = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var offLabel = LAB.pick(o.offLabel || { ar: 'متوقف', en: 'Off' });
      function paint() { b.textContent = state ? onLabel : offLabel; b.classList.toggle('on', state); }
      b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
      seg.appendChild(b);
      d.appendChild(seg);
      paint();
      return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
    },
    // حقل نص قصير (للمحطات التي تحتاج إدخالًا من الطالب).
    text: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 40;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    },
    // زر تنفيذ فعل. يُعيد مقبضًا لتغيير نص الزر لاحقًا (تشغيل/إيقاف مؤقت).
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (html) { b.innerHTML = html; } };
    },
    // سطر شرح صغير داخل لوحة التحكم (للتعريف بالثوابت أو التنبيه أن هذا نموذج).
    note: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'hint';
      d.innerHTML = LAB.rich(LAB.pick(o.text));
      panel.appendChild(d);
      return d;
    }
  };
  LAB.ui = ui;

  /* ---------------- stage ---------------- */
  // لوحة الرسم: canvas داخل الحاوية، أبعادها الفيزيائية مضروبة في
  // devicePixelRatio حتى لا تبدو ضبابية على شاشات retina، وتراقب تغيّر العرض
  // بـ ResizeObserver ثم تنادي onDraw. الارتفاع من النسبة o.ratio.
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.58;
    var api = { ctx: ctx, canvas: cv, get w() { return W; }, get h() { return H; }, fit: fit, redraw: fit };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(300, Math.round(r.width));
      H = Math.max(170, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.onResize) o.onResize(W, H);
      if (o.onDraw) o.onDraw(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  // ترجمة الوحدات العربية إلى الإنجليزية عند العرض بالإنجليزية. الوحدة تُكتب
  // مرة واحدة في المحطة، فلا يجوز أن تظهر عربية في واجهة إنجليزية.
  var UNIT_EN = {
    'ألف كم': 'thousand km', 'مليون سنة': 'Myr', 'مليار سنة': 'Gyr', 'ألف سنة': 'kyr',
    'سنة': 'yr', 'سنوات': 'yr', 'يوم': 'day', 'أيام': 'day', 'ساعة': 'h', 'ساعات': 'h',
    'دقيقة': 'min', 'ثانية': 's', 'كيلوفرستك': 'kpc', 'فرستك': 'pc', 'كجم': 'kg',
    'كلفن': 'K', 'واط': 'W', 'م/ث': 'm/s', 'كم/ث': 'km/s', 'درجة': '°',
    'وحدة فلكية': 'AU', 'نصف قطر شمسي': 'R☉', 'كتلة شمسية': 'M☉'
  };
  function unitText(u) {
    if (u == null) return '';
    var s = LAB.pick(u);
    if (LAB.lang === 'en' && UNIT_EN[s]) return UNIT_EN[s];
    return s;
  }

  // بطاقة رقم واحدة (metric): عنوان + قيمة + وحدة.
  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').innerHTML = LAB.rich(LAB.pick(o.label));
    if (o.unit) unitEl.textContent = unitText(o.unit);
    return {
      el: tile,
      // توحيد الصيغة: أي قيمة بين 0.001 و10000 تُعرض عشريًا عاديًا.
      set: function (v, unit) {
        var s = String(v);
        var m = /^(-?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/.exec(s);
        if (m) {
          var num = parseFloat(s);
          if (Math.abs(num) >= 1e-3 && Math.abs(num) < 1e4) {
            s = num.toFixed(Math.abs(num) < 0.01 ? 5 : 4).replace(/0+$/, '').replace(/\.$/, '');
          }
        }
        numEl.textContent = '\u2066' + s + '\u2069';
        if (unit != null) unitEl.textContent = unitText(unit);
      },
      tone: function (color) { numEl.style.color = color || ''; }
    };
  }

  /* ---------------- canvas text + plot helper ---------------- */
  // نص على الكانفس: اتجاه الفقرة يتبع لغة الواجهة حتى يترتب النص العربي
  // والأرقام صح (bidi). المحاذاة تُقاس على الصندوق.
  function ctext(ctx, str, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.direction = o.dir || (LAB.lang === 'ar' ? 'rtl' : 'ltr');
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    ctx.font = o.font || '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
    ctx.fillStyle = o.color || LAB.C.muted;
    // محرفا الشرطة العليا (′ ″) غير موجودين في خطوط الكانفس الافتراضية.
    ctx.fillText(String(str).replace(/\u2032/g, "'").replace(/\u2033/g, "''"), x, y);
    ctx.restore();
  }
  LAB.ctext = ctext;

  // خطوات "لطيفة" لمحاور الرسم (1، 2، 5 × 10^n) حتى تبقى الأرقام قابلة للقراءة.
  function niceStep(range, count) {
    var raw = range / Math.max(1, count);
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var m = raw / p;
    var s = m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10;
    return s * p;
  }

  // أداة الرسم الرياضي: تحوّل إحداثيات (x,y) إلى بكسل، وترسم شبكة ومحاور
  // ومنحنى/مستقيم/منطقة/نقاط. تدعم محورًا لوغاريتميًا (xlog/ylog) لأن محطات
  // النجوم والمجرات تُرسم على مقياس لوغاريتمي بحكم طبيعة أرقامها.
  LAB.plot = function (st, o) {
    o = o || {};
    var ctx = st.ctx, W = st.w, H = st.h;
    var pad = o.pad || { l: 48, r: 16, t: 16, b: 32 };
    var xlog = !!o.xlog, ylog = !!o.ylog;
    function tx(v) { return xlog ? Math.log10(Math.max(1e-30, v)) : v; }
    function ty(v) { return ylog ? Math.log10(Math.max(1e-30, v)) : v; }
    var xlo = tx(o.xlo), xhi = tx(o.xhi), ylo = ty(o.ylo), yhi = ty(o.yhi);
    var vx = o.view ? o.view.x : 0, vy = o.view ? o.view.y : 0;
    var vw = o.view ? o.view.w : W, vh = o.view ? o.view.h : H;
    var gx0 = vx + pad.l, gx1 = vx + vw - pad.r, gy0 = vy + vh - pad.b, gy1 = vy + pad.t;
    function X(v) { return gx0 + ((tx(v) - xlo) / (xhi - xlo)) * (gx1 - gx0); }
    function Y(v) { return gy0 - ((ty(v) - ylo) / (yhi - ylo)) * (gy0 - gy1); }
    function iX(px) { var t = xlo + ((px - gx0) / (gx1 - gx0)) * (xhi - xlo); return xlog ? Math.pow(10, t) : t; }
    function iY(py) { var t = ylo + ((gy0 - py) / (gy0 - gy1)) * (yhi - ylo); return ylog ? Math.pow(10, t) : t; }
    var P = {
      ctx: ctx, w: W, h: H, xlo: o.xlo, xhi: o.xhi, ylo: o.ylo, yhi: o.yhi, xlog: xlog, ylog: ylog,
      X: X, Y: Y, iX: iX, iY: iY, gx0: gx0, gx1: gx1, gy0: gy0, gy1: gy1,
      // خلفية متدرّجة + شبكة + محاور بأرقام
      frame: function (opts) {
        opts = opts || {};
        var bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#050a14'); bg.addColorStop(1, '#03060c');
        ctx.fillStyle = bg; ctx.fillRect(vx, vy, vw, vh);
        var sx = niceStep(xhi - xlo, Math.max(3, Math.round((gx1 - gx0) / 80)));
        var sy = niceStep(yhi - ylo, Math.max(2, Math.round((gy0 - gy1) / 54)));
        ctx.lineWidth = 1; ctx.strokeStyle = LAB.C.grid;
        var v, px, py;
        for (v = Math.ceil(xlo / sx) * sx; v <= xhi + 1e-9; v += sx) {
          px = Math.round(gx0 + ((v - xlo) / (xhi - xlo)) * (gx1 - gx0)) + 0.5;
          ctx.beginPath(); ctx.moveTo(px, gy1); ctx.lineTo(px, gy0); ctx.stroke();
        }
        for (v = Math.ceil(ylo / sy) * sy; v <= yhi + 1e-9; v += sy) {
          py = Math.round(gy0 - ((v - ylo) / (yhi - ylo)) * (gy0 - gy1)) + 0.5;
          ctx.beginPath(); ctx.moveTo(gx0, py); ctx.lineTo(gx1, py); ctx.stroke();
        }
        // المحاور: الصفر إن كان داخل المدى، وإلا حدود الإطار
        var ax = (ylo <= 0 && yhi >= 0) ? gy0 - ((0 - ylo) / (yhi - ylo)) * (gy0 - gy1) : gy0;
        var ay = (xlo <= 0 && xhi >= 0) ? gx0 + ((0 - xlo) / (xhi - xlo)) * (gx1 - gx0) : gx0;
        ctx.strokeStyle = LAB.C.axis; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(gx0, ax); ctx.lineTo(gx1, ax);
        ctx.moveTo(ay, gy0); ctx.lineTo(ay, gy1); ctx.stroke();
        var xf = opts.xfmt || function (val) {
          var d = xlog ? 0 : (Math.abs(sx) < 1 ? 2 : 0);
          return xlog ? LAB.sci(Math.pow(10, val), 0) : LAB.fmt(val, d);
        };
        var yf = opts.yfmt || function (val) {
          var d = ylog ? 0 : (Math.abs(sy) < 1 ? 2 : 0);
          return ylog ? LAB.sci(Math.pow(10, val), 0) : LAB.fmt(val, d);
        };
        ctx.direction = 'ltr';
        for (v = Math.ceil(xlo / sx) * sx; v <= xhi + 1e-9; v += sx) {
          if (Math.abs(v) < 1e-9) continue;
          ctext(ctx, xf(v), gx0 + ((v - xlo) / (xhi - xlo)) * (gx1 - gx0), Math.min(gy0 + 13, vy + vh - 4),
            { align: 'center', dir: 'ltr', color: LAB.C.faint, font: '600 9.5px system-ui,sans-serif' });
        }
        for (v = Math.ceil(ylo / sy) * sy; v <= yhi + 1e-9; v += sy) {
          if (Math.abs(v) < 1e-9) continue;
          ctext(ctx, yf(v), gx0 - 5, gy0 - ((v - ylo) / (yhi - ylo)) * (gy0 - gy1) + 3,
            { align: 'right', dir: 'ltr', color: LAB.C.faint, font: '600 9.5px system-ui,sans-serif' });
        }
        if (opts.xlab) ctext(ctx, opts.xlab, gx1 - 2, ax - 6, { align: 'right', color: LAB.C.muted });
        if (opts.ylab) ctext(ctx, opts.ylab, gx0 + 3, gy1 + 9, { align: 'left', color: LAB.C.muted });
        return P;
      },
      // منحنى دالة: أخذ عينات من from إلى to، مع قص القيم الخارجة عن المدى
      // حتى لا ترسم خطوطًا رأسية وهمية عند القفزات.
      curve: function (f, opts) {
        opts = opts || {};
        var a = opts.from == null ? o.xlo : opts.from;
        var b = opts.to == null ? o.xhi : opts.to;
        var n = opts.samples || 420;
        var yy = o.yhi + (o.yhi - o.ylo) * 2, yl = o.ylo - (o.yhi - o.ylo) * 2;
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = opts.color || LAB.C.teal;
        ctx.lineWidth = opts.width || 2.1;
        if (opts.dash) ctx.setLineDash(opts.dash);
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        var started = false;
        for (var i = 0; i <= n; i++) {
          var xv = a + (b - a) * i / n;
          var yv = f(xv);
          if (!isFinite(yv) || yv > yy || yv < yl) { started = false; continue; }
          var px = X(xv), py = Y(yv);
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
        return P;
      },
      // منطقة تحت المنحنى بين a وb.
      area: function (f, a, b, opts) {
        opts = opts || {};
        var n = opts.samples || 240;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(X(a), Y(opts.base == null ? 0 : opts.base));
        for (var i = 0; i <= n; i++) {
          var xv = a + (b - a) * i / n;
          var yv = f(xv);
          if (!isFinite(yv)) continue;
          ctx.lineTo(X(xv), Y(Math.max(o.ylo, Math.min(o.yhi, yv))));
        }
        ctx.lineTo(X(b), Y(opts.base == null ? 0 : opts.base));
        ctx.closePath();
        ctx.fillStyle = opts.fill || 'rgba(55,214,194,.16)';
        ctx.fill();
        if (opts.stroke) { ctx.strokeStyle = opts.stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
        ctx.restore();
        return P;
      },
      // مستطيل بإحداثيات رياضية.
      rect: function (x0, x1, y0, y1, opts) {
        opts = opts || {};
        ctx.save();
        var px = X(Math.min(x0, x1)), pw = Math.abs(X(x1) - X(x0));
        var py = Y(Math.max(y0, y1)), ph = Math.abs(Y(y1) - Y(y0));
        if (opts.fill) { ctx.fillStyle = opts.fill; ctx.fillRect(px, py, pw, ph); }
        if (opts.stroke !== null) {
          ctx.strokeStyle = opts.stroke || LAB.C.teal;
          ctx.lineWidth = opts.width || 1;
          ctx.strokeRect(px + 0.5, py + 0.5, Math.max(0.5, pw - 1), Math.max(0.5, ph - 1));
        }
        ctx.restore();
        return P;
      },
      // خط مستقيم بين نقطتين في إحداثيات الرياضيات.
      line: function (x0, y0, x1, y1, opts) {
        opts = opts || {};
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.amber;
        ctx.lineWidth = opts.width || 1.8;
        if (opts.dash) ctx.setLineDash(opts.dash);
        ctx.beginPath(); ctx.moveTo(X(x0), Y(y0)); ctx.lineTo(X(x1), Y(y1)); ctx.stroke();
        ctx.restore();
        return P;
      },
      // سهم (للمتجهات: السرعة، الاتجاه).
      arrow: function (x0, y0, x1, y1, opts) {
        opts = opts || {};
        var px0 = X(x0), py0 = Y(y0), px1 = X(x1), py1 = Y(y1);
        var ang = Math.atan2(py1 - py0, px1 - px0);
        var head = opts.head || 7;
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.violet;
        ctx.fillStyle = opts.color || LAB.C.violet;
        ctx.lineWidth = opts.width || 2;
        ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(px1, py1); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px1, py1);
        ctx.lineTo(px1 - head * Math.cos(ang - 0.4), py1 - head * Math.sin(ang - 0.4));
        ctx.lineTo(px1 - head * Math.cos(ang + 0.4), py1 - head * Math.sin(ang + 0.4));
        ctx.closePath(); ctx.fill();
        ctx.restore();
        return P;
      },
      // نقطة (مع هالة اختيارية).
      dot: function (x, y, opts) {
        opts = opts || {};
        var r = opts.r || 4;
        ctx.save();
        if (opts.halo) {
          ctx.fillStyle = opts.halo;
          ctx.beginPath(); ctx.arc(X(x), Y(y), r + 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = opts.color || LAB.C.amber;
        ctx.beginPath(); ctx.arc(X(x), Y(y), r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return P;
      },
      // نقاط كثيرة (سحابة نجوم/بيانات) بلا خط.
      pts: function (arr, opts) {
        opts = opts || {};
        ctx.save();
        ctx.fillStyle = opts.color || LAB.C.ink;
        for (var i = 0; i < arr.length; i++) {
          ctx.beginPath();
          ctx.arc(X(arr[i][0]), Y(arr[i][1]), opts.r || 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return P;
      },
      vline: function (x, opts) { opts = opts || {}; return P.line(x, opts.from == null ? o.ylo : opts.from, x, opts.to == null ? o.yhi : opts.to, opts); },
      hline: function (y, opts) { opts = opts || {}; return P.line(opts.from == null ? o.xlo : opts.from, y, opts.to == null ? o.xhi : opts.to, y, opts); },
      // صندوق خلفية شبه شفاف: يُرسم تحت أي نص فوق الرسم حتى يبقى مقروءًا.
      box: function (px, py, w, h) {
        ctx.save();
        var r = 6;
        ctx.beginPath();
        ctx.moveTo(px + r, py);
        ctx.arcTo(px + w, py, px + w, py + h, r);
        ctx.arcTo(px + w, py + h, px, py + h, r);
        ctx.arcTo(px, py + h, px, py, r);
        ctx.arcTo(px, py, px + w, py, r);
        ctx.closePath();
        ctx.fillStyle = 'rgba(4,8,16,.80)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(36,55,79,.85)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
        return P;
      },
      // مفتاح ألوان: مربّع صغير بلون العنصر + نصه.
      legend: function (items, opts) {
        opts = opts || {};
        ctx.save();
        ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        var wmax = 0, vmax = 0;
        items.forEach(function (it) {
          wmax = Math.max(wmax, ctx.measureText(it.t).width);
          if (it.v != null) vmax = Math.max(vmax, ctx.measureText(String(it.v)).width);
        });
        var lh = 18, padX = 10, padY = 8;
        var bw = wmax + vmax + (vmax ? 40 : 26), bh = items.length * lh + padY * 2 - 4;
        var pos = opts.pos || 'tl';
        var bx = opts.x != null ? opts.x : (pos === 'tr' || pos === 'br') ? gx1 - bw - 8
               : (pos === 'tc' || pos === 'bc') ? gx0 + (gx1 - gx0 - bw) / 2 : gx0 + 8;
        var by = opts.y != null ? opts.y : (pos === 'bl' || pos === 'br' || pos === 'bc') ? gy0 - bh - 10 : gy1 + 8;
        ctx.restore();
        P.box(bx, by, bw, bh);
        var rtl = LAB.lang === 'ar';
        items.forEach(function (it, i) {
          var y = by + padY + 9 + i * lh;
          ctx.save();
          ctx.fillStyle = it.c || LAB.C.teal;
          ctx.beginPath(); ctx.arc(rtl ? bx + bw - 12 : bx + 12, y - 3.5, 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctext(ctx, it.t, rtl ? bx + bw - 20 : bx + 20, y,
            { align: rtl ? 'right' : 'left', color: LAB.C.muted, font: '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif' });
          if (it.v != null) {
            ctext(ctx, String(it.v), rtl ? bx + 10 : bx + bw - 10, y,
              { align: rtl ? 'left' : 'right', dir: 'ltr', color: it.c || LAB.C.ink, font: '700 10.5px system-ui,sans-serif' });
          }
        });
        return P;
      },
      // نص بإحداثيات البكسل (لا الرياضيات).
      text: function (str, px, py, opts) { ctext(ctx, str, px, py, opts); return P; },
      // نص بإحداثيات الرياضيات، مع إزاحة بكسل اختيارية.
      label: function (str, x, y, opts) {
        opts = opts || {};
        ctext(ctx, str, X(x) + (opts.dx || 0), Y(y) + (opts.dy || 0), opts);
        return P;
      }
    };
    return P;
  };

  /* ================= الفلك: ثوابت وتحويلات ================= */
  // كل الأرقام هنا ثوابت فيزيائية منشورة (CODATA/IAU) وتُستخدم في المحطات
  // بدل كتابة الأرقام داخل كل محطة. المصادر مذكورة في SOURCES.md.
  LAB.K = {
    G: 6.67430e-11,            // ثابت الجذب العام، م³/(كجم·ث²)
    c: 2.99792458e8,           // سرعة الضوء، م/ث
    h: 6.62607015e-34,         // ثابت بلانك، جول·ث
    kB: 1.380649e-23,          // ثابت بولتزمان، جول/كلفن
    sigma: 5.670374419e-8,     // ثابت شتيفان-بولتزمان، واط/(م²·كلفن⁴)
    AU: 1.495978707e11,        // الوحدة الفلكية، م
    pc: 3.0856775814913673e16, // الفرستك (الفارسك)، م
    ly: 9.4607304725808e15,    // السنة الضوئية، م
    yr: 3.15576e7,             // السنة اليوليانية، ث
    day: 86400,
    Me: 5.9722e24, Re: 6.371e6,          // الأرض
    Msun: 1.98892e30, Rsun: 6.957e8, Lsun: 3.828e26,
    Mmoon: 7.342e22, Rmoon: 1.7374e6,
    Mjup: 1.8982e27, Rjup: 6.9911e7,
    H0: 67.4,                  // كم/ث/ميجا فرستك (بلانك 2018)
    Mpc: 3.0856775814913673e22,
    eps0: 23.4392911           // ميل محور الأرض عند J2000، درجة
  };
  // بيانات الكواكب: نصف المحور الأكبر (AU)، الشذوذ e، الدورة (سنة)،
  // نصف القطر (كم)، الكتلة (كجم)، الميل المداري (درجة)، ميل المحور (درجة).
  LAB.PLANETS = [
    { id: 'mercury', ar: 'عطارد', en: 'Mercury', a: 0.38710, e: 0.20563, P: 0.24085, R: 2439.7, M: 3.3011e23, inc: 7.00, tilt: 0.03, color: '#b9a89a' },
    { id: 'venus',   ar: 'الزهرة', en: 'Venus',   a: 0.72333, e: 0.00677, P: 0.61520, R: 6051.8, M: 4.8675e24, inc: 3.39, tilt: 177.4, color: '#e0c07a' },
    { id: 'earth',   ar: 'الأرض', en: 'Earth',    a: 1.00000, e: 0.01671, P: 1.00000, R: 6371.0, M: 5.9722e24, inc: 0.00, tilt: 23.44, color: '#4aa8e0' },
    { id: 'mars',    ar: 'المريخ', en: 'Mars',    a: 1.52371, e: 0.09339, P: 1.88082, R: 3389.5, M: 6.4171e23, inc: 1.85, tilt: 25.19, color: '#e07050' },
    { id: 'jupiter', ar: 'المشتري', en: 'Jupiter', a: 5.20260, e: 0.04839, P: 11.8620, R: 69911, M: 1.8982e27, inc: 1.30, tilt: 3.13, color: '#d8a878' },
    { id: 'saturn',  ar: 'زحل', en: 'Saturn',     a: 9.55491, e: 0.05386, P: 29.4571, R: 58232, M: 5.6834e26, inc: 2.49, tilt: 26.73, color: '#e6cf94' },
    { id: 'uranus',  ar: 'أورانوس', en: 'Uranus', a: 19.2184, e: 0.04726, P: 84.0205, R: 25362, M: 8.6810e25, inc: 0.77, tilt: 97.77, color: '#9fd8e0' },
    { id: 'neptune', ar: 'نبتون', en: 'Neptune', a: 30.1104, e: 0.00859, P: 164.770, R: 24622, M: 1.02413e26, inc: 1.77, tilt: 28.32, color: '#7a9ce0' },
    { id: 'pluto',   ar: 'بلوتو', en: 'Pluto',   a: 39.4821, e: 0.24883, P: 247.94, R: 1188.3, M: 1.303e22, inc: 17.16, tilt: 122.5, color: '#c0b0a0' }
  ];

  LAB.D2R = Math.PI / 180;
  LAB.R2D = 180 / Math.PI;
  var D2R = LAB.D2R, R2D = LAB.R2D;
  LAB.sind = function (d) { return Math.sin(d * D2R); };
  LAB.cosd = function (d) { return Math.cos(d * D2R); };
  LAB.tand = function (d) { return Math.tan(d * D2R); };
  LAB.asind = function (v) { return Math.asin(Math.max(-1, Math.min(1, v))) * R2D; };
  LAB.atan2d = function (y, x) { return Math.atan2(y, x) * R2D; };
  LAB.wrap360 = function (d) { d = d % 360; return d < 0 ? d + 360 : d; };
  LAB.wrap180 = function (d) { d = LAB.wrap360(d); return d > 180 ? d - 360 : d; };

  // المسافة الزاوية بين نقطتين على الكرة (صيغة هافرساين) بالدرجات.
  LAB.gcDist = function (ra1, dec1, ra2, dec2) {
    var d1 = dec1 * D2R, d2 = dec2 * D2R, da = (ra2 - ra1) * D2R;
    var h = Math.sin((d2 - d1) / 2) * Math.sin((d2 - d1) / 2)
      + Math.cos(d1) * Math.cos(d2) * Math.sin(da / 2) * Math.sin(da / 2);
    return 2 * Math.asin(Math.min(1, Math.sqrt(h))) * R2D;
  };
  // زاوية الوضع (الاتجاه) من نقطة 1 إلى نقطة 2، من الشمال نحو الشرق.
  LAB.posAngle = function (ra1, dec1, ra2, dec2) {
    var dRA = (ra2 - ra1) * D2R;
    var y = Math.sin(dRA) * LAB.cosd(dec2);
    var x = LAB.cosd(dec1) * LAB.sind(dec2) - LAB.sind(dec1) * LAB.cosd(dec2) * Math.cos(dRA);
    return LAB.wrap360(LAB.atan2d(y, x));
  };

  // تحويل (المطلع المستقيم، الميل) إلى (الارتفاع، السمت) لموقع على خط عرض
  // معيّن وزمن نجمي محلي. السمت يُقاس من الشمال نحو الشرق.
  LAB.eq2altaz = function (ra, dec, lat, lst) {
    var H = (lst - ra) * D2R;
    var sh = Math.sin(H), ch = Math.cos(H);
    var sp = LAB.sind(lat), cp = LAB.cosd(lat);
    var sd = LAB.sind(dec), cd = LAB.cosd(dec);
    var alt = LAB.asind(sp * sd + cp * cd * ch);
    var az = LAB.wrap360(LAB.atan2d(-cd * sh, sd * cp - cd * sp * ch));
    return { alt: alt, az: az, H: LAB.wrap360(lst - ra) };
  };
  // العكس: من (الارتفاع، السمت) إلى (المطلع المستقيم، الميل).
  LAB.altaz2eq = function (alt, az, lat, lst) {
    var sa = LAB.sind(alt), ca = LAB.cosd(alt), sA = LAB.sind(az), cA = LAB.cosd(az);
    var sp = LAB.sind(lat), cp = LAB.cosd(lat);
    var dec = LAB.asind(sp * sa + cp * ca * cA);
    var H = LAB.atan2d(-ca * sA, sa * cp - ca * sp * cA);
    return { ra: LAB.wrap360(lst - H), dec: dec, H: LAB.wrap360(H) };
  };

  // الزمن النجمي المحلي (بالدرجات) من تاريخ جوليان وخط الطول الشرقي.
  LAB.lst = function (jd, lonDeg) {
    var T = (jd - 2451545.0) / 36525;
    var gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0)
      + 0.000387933 * T * T - T * T * T / 38710000;
    return LAB.wrap360(gmst + (lonDeg || 0));
  };
  // تاريخ جوليان من تاريخ ميلادي (سنة، شهر، يوم كسري) — تقويم جريجوري.
  LAB.jd = function (y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  };
  // تاريخ جوليان لكائن Date بتوقيت UT.
  LAB.jdFromDate = function (dt) {
    return LAB.jd(dt.getUTCFullYear(), dt.getUTCMonth() + 1,
      dt.getUTCDate() + (dt.getUTCHours() + dt.getUTCMinutes() / 60 + dt.getUTCSeconds() / 3600) / 24);
  };
  // الميل الحقيقي لمحور الأرض (درجة) في تاريخ جوليان معيّن.
  LAB.obliquity = function (jd) {
    var T = (jd - 2451545.0) / 36525;
    return 23.43929111 - 0.0130042 * T - 1.64e-7 * T * T + 5.04e-7 * T * T * T;
  };
  // المطالع والميل للشمس (تقريب دقيق لدرجة 0.01° — نموذج دائري بميل).
  LAB.sun = function (jd) {
    var n = jd - 2451545.0;
    var L = LAB.wrap360(280.460 + 0.9856474 * n);      // متوسط الطول
    var g = LAB.wrap360(357.528 + 0.9856003 * n) * D2R; // الشذوذ المتوسط
    var lam = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * D2R;
    var eps = LAB.obliquity(jd) * D2R;
    var ra = LAB.wrap360(Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) * R2D);
    var dec = Math.asin(Math.sin(eps) * Math.sin(lam)) * R2D;
    return { ra: ra, dec: dec, lambda: LAB.wrap360(lam * R2D), L: L, g: LAB.wrap360(g * R2D) };
  };
  // طور القمر: الزاوية بين الشمس والقمر كما نراها، والنسبة المضاءة.
  LAB.moonPhase = function (jd) {
    var n = jd - 2451545.0;
    var Lm = LAB.wrap360(218.316 + 13.176396 * n);   // متوسط طول القمر
    var Mm = LAB.wrap360(134.963 + 13.064993 * n);   // شذوذ القمر
    var Fm = LAB.wrap360(93.272 + 13.229350 * n);    // العرض القمري
    var sun = LAB.sun(jd);
    var lamM = Lm + 6.289 * LAB.sind(Mm);            // طول القمر الحقيقي (تقريب)
    var betaM = 5.128 * LAB.sind(Fm);
    var elong = LAB.wrap360(lamM - sun.lambda);      // الاستطالة
    var phase = (1 - LAB.cosd(elong)) / 2;           // النسبة المضاءة
    return { elong: elong, phase: phase, lam: LAB.wrap360(lamM), beta: betaM };
  };
  // تنسيق المطلع المستقيم: 05h 55m
  LAB.hms = function (deg) {
    var h = LAB.wrap360(deg) / 15;
    var hh = Math.floor(h), mm = (h - hh) * 60;
    return (hh < 10 ? '0' : '') + hh + 'h ' + (mm < 10 ? '0' : '') + mm.toFixed(0) + 'm';
  };
  // تنسيق الميل: +07° 24′
  LAB.dms = function (deg, sec) {
    var s = deg < 0 ? '−' : '+', a = Math.abs(deg);
    var d = Math.floor(a), m = (a - d) * 60;
    return s + (d < 10 ? '0' : '') + d + '° ' + (m < 10 ? '0' : '') + m.toFixed(0) + '\u2032';
  };
  // لون النجم من مؤشر اللون B−V (تقريب للطيف المرئي).
  LAB.starColor = function (bv) {
    var t = Math.max(-0.4, Math.min(2.0, bv));
    var r, g, b;
    if (t < 0.4) { r = 155 + 100 * (t + 0.4) / 0.8; g = 176 + 60 * (t + 0.4) / 0.8; b = 255; }
    else if (t < 1.0) { r = 255; g = 236 - 60 * (t - 0.4) / 0.6; b = 255 - 110 * (t - 0.4) / 0.6; }
    else { r = 255; g = 176 - 90 * (t - 1.0); b = 145 - 90 * (t - 1.0); }
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
  };
  // كتالوج نجوم لامعة: المطلع (درجة)، الميل (درجة)، القدر الظاهري، B−V.
  // المواضع من كتالوجات منشورة مقرّبة إلى 0.1°، والقدر إلى 0.05.
  LAB.STARS = [
    { n: 'Sirius', ar: 'الشعرى اليمانية', ra: 101.29, dec: -16.72, m: -1.46, bv: 0.00 },
    { n: 'Canopus', ar: 'سهيل', ra: 95.99, dec: -52.70, m: -0.74, bv: 0.15 },
    { n: 'Arcturus', ar: 'السماك الرامح', ra: 213.92, dec: 19.18, m: -0.05, bv: 1.23 },
    { n: 'Vega', ar: 'النسر الواقع', ra: 279.23, dec: 38.78, m: 0.03, bv: 0.00 },
    { n: 'Capella', ar: 'العيوق', ra: 79.17, dec: 45.99, m: 0.08, bv: 0.80 },
    { n: 'Rigel', ar: 'رجل الجبار', ra: 78.63, dec: -8.20, m: 0.13, bv: -0.03 },
    { n: 'Procyon', ar: 'الشعرى الشامية', ra: 114.83, dec: 5.22, m: 0.34, bv: 0.42 },
    { n: 'Betelgeuse', ar: 'يد الجوزاء', ra: 88.79, dec: 7.41, m: 0.50, bv: 1.85 },
    { n: 'Achernar', ar: 'آخر النهر', ra: 24.43, dec: -57.24, m: 0.46, bv: -0.16 },
    { n: 'Hadar', ar: 'حدار', ra: 210.96, dec: -60.37, m: 0.61, bv: -0.23 },
    { n: 'Altair', ar: 'النسر الطائر', ra: 297.70, dec: 8.87, m: 0.77, bv: 0.22 },
    { n: 'Aldebaran', ar: 'الدبران', ra: 68.98, dec: 16.51, m: 0.85, bv: 1.54 },
    { n: 'Antares', ar: 'قلب العقرب', ra: 247.35, dec: -26.43, m: 1.09, bv: 1.83 },
    { n: 'Spica', ar: 'السماك الأعزل', ra: 201.30, dec: -11.16, m: 1.04, bv: -0.23 },
    { n: 'Pollux', ar: 'رأس التوأم المقدم', ra: 116.33, dec: 28.03, m: 1.14, bv: 1.00 },
    { n: 'Fomalhaut', ar: 'فم الحوت', ra: 344.41, dec: -29.62, m: 1.16, bv: 0.09 },
    { n: 'Deneb', ar: 'ذنب الدجاجة', ra: 310.36, dec: 45.28, m: 1.25, bv: 0.09 },
    { n: 'Mimosa', ar: 'ميموزا', ra: 191.93, dec: -59.69, m: 1.25, bv: -0.23 },
    { n: 'Regulus', ar: 'قلب الأسد', ra: 152.09, dec: 11.97, m: 1.35, bv: -0.11 },
    { n: 'Adhara', ar: 'عدارة', ra: 104.66, dec: -28.97, m: 1.50, bv: -0.21 },
    { n: 'Castor', ar: 'رأس التوأم المؤخر', ra: 113.65, dec: 31.89, m: 1.58, bv: 0.03 },
    { n: 'Shaula', ar: 'الشولة', ra: 263.40, dec: -37.10, m: 1.62, bv: -0.22 },
    { n: 'Gacrux', ar: 'غاما الصليب', ra: 187.79, dec: -57.11, m: 1.63, bv: 1.59 },
    { n: 'Bellatrix', ar: 'المرزم', ra: 81.28, dec: 6.35, m: 1.64, bv: -0.22 },
    { n: 'Elnath', ar: 'النطح', ra: 81.57, dec: 28.61, m: 1.65, bv: -0.13 },
    { n: 'Miaplacidus', ar: 'ميا بلاسيدوس', ra: 138.30, dec: -69.72, m: 1.67, bv: 0.00 },
    { n: 'Alnilam', ar: 'النظام', ra: 84.05, dec: -1.20, m: 1.69, bv: -0.18 },
    { n: 'Alnair', ar: 'النائر', ra: 332.06, dec: -46.96, m: 1.74, bv: -0.13 },
    { n: 'Alioth', ar: 'العناق', ra: 193.51, dec: 55.96, m: 1.77, bv: -0.02 },
    { n: 'Dubhe', ar: 'الدب الأكبر', ra: 165.93, dec: 61.75, m: 1.79, bv: 1.07 },
    { n: 'Mirfak', ar: 'ميرفاك', ra: 51.08, dec: 49.86, m: 1.79, bv: 0.48 },
    { n: 'Wezen', ar: 'وزن', ra: 107.10, dec: -26.39, m: 1.83, bv: 0.68 },
    { n: 'Sargas', ar: 'سرجس', ra: 264.33, dec: -42.99, m: 1.87, bv: 0.40 },
    { n: 'Kaus Australis', ar: 'القوس الجنوبي', ra: 276.04, dec: -34.38, m: 1.85, bv: -0.03 },
    { n: 'Avior', ar: 'أفيور', ra: 125.63, dec: -59.51, m: 1.86, bv: 1.28 },
    { n: 'Alkaid', ar: 'بنات نعش', ra: 206.89, dec: 49.31, m: 1.86, bv: -0.19 },
    { n: 'Menkalinan', ar: 'منكالبينان', ra: 89.88, dec: 44.95, m: 1.90, bv: 0.08 },
    { n: 'Atria', ar: 'أتريا', ra: 252.17, dec: -69.03, m: 1.91, bv: 1.44 },
    { n: 'Alhena', ar: 'الهناء', ra: 99.43, dec: 16.40, m: 1.93, bv: 0.00 },
    { n: 'Peacock', ar: 'الطاووس', ra: 306.41, dec: -56.74, m: 1.94, bv: -0.20 },
    { n: 'Polaris', ar: 'الجدي', ra: 37.95, dec: 89.26, m: 1.98, bv: 0.60 },
    { n: 'Mirzam', ar: 'مرزم', ra: 95.67, dec: -17.96, m: 1.98, bv: -0.23 },
    { n: 'Alphard', ar: 'الفرد', ra: 141.90, dec: -8.66, m: 1.98, bv: 1.44 },
    { n: 'Algieba', ar: 'الجبهة', ra: 154.99, dec: 19.84, m: 2.08, bv: 1.13 },
    { n: 'Hamal', ar: 'الحمل', ra: 31.79, dec: 23.46, m: 2.00, bv: 1.15 },
    { n: 'Diphda', ar: 'الضفدع', ra: 10.90, dec: -17.99, m: 2.04, bv: 0.88 },
    { n: 'Nunki', ar: 'ننكي', ra: 283.82, dec: -26.30, m: 2.05, bv: -0.13 },
    { n: 'Menkent', ar: 'منكنت', ra: 211.67, dec: -36.37, m: 2.06, bv: 1.01 },
    { n: 'Alpheratz', ar: 'الفرس الأعظم', ra: 2.10, dec: 29.09, m: 2.06, bv: -0.11 },
    { n: 'Kochab', ar: 'الكوكب', ra: 222.68, dec: 74.16, m: 2.08, bv: 1.47 },
    { n: 'Saiph', ar: 'سيف', ra: 86.94, dec: -9.67, m: 2.09, bv: -0.17 },
    { n: 'Denebola', ar: 'ذنب الأسد', ra: 177.26, dec: 14.57, m: 2.14, bv: 0.09 },
    { n: 'Algol', ar: 'الغول', ra: 47.04, dec: 40.96, m: 2.12, bv: -0.05 },
    { n: 'Mizar', ar: 'المئزر', ra: 200.98, dec: 54.93, m: 2.23, bv: 0.02 },
    { n: 'Alphecca', ar: 'النعش', ra: 233.67, dec: 26.71, m: 2.22, bv: -0.02 },
    { n: 'Suhail', ar: 'السهيل الوزن', ra: 136.99, dec: -43.43, m: 2.21, bv: 1.66 },
    { n: 'Sadr', ar: 'صدر الدجاجة', ra: 305.56, dec: 40.26, m: 2.23, bv: 0.68 },
    { n: 'Mintaka', ar: 'منطقة', ra: 83.00, dec: -0.30, m: 2.23, bv: -0.22 },
    { n: 'Eltanin', ar: 'التنين', ra: 269.15, dec: 51.49, m: 2.23, bv: 1.52 },
    { n: 'Schedar', ar: 'صدر', ra: 10.13, dec: 56.54, m: 2.24, bv: 1.17 }
  ];

  /* ================= إسقاط السماء (منظر أفقي) ================= */
  // LAB.sky: إسقاط متساوي المسافة (azimuthal equidistant) حول نقطة في السماء.
  // الشمال أعلى الشاشة والشرق على اليسار — نفس اتجاه خرائط السماء، لأنك
  // تنظر إلى السماء من تحت. هذا هو الاتجاه المستخدم في كل محطات السماء.
  LAB.sky = function (st, o) {
    o = o || {};
    var ctx = st.ctx, W = st.w, H = st.h;
    var cAlt = o.centerAlt == null ? 90 : o.centerAlt;
    var cAz = o.centerAz == null ? 0 : o.centerAz;
    var fov = o.fov || 180;
    var cx = o.cx == null ? W / 2 : o.cx;
    var cy = o.cy == null ? H / 2 : o.cy;
    var scale = (Math.min(W, H) / 2 * 0.94) / (fov / 2);
    // إسقاط في إطار مماس محلي: نحوّل (ارتفاع، سمت) إلى متجه وحدة في إطار
    // (شرق، شمال، سمت الرأس)، ثم نأخذ مركبتَي المتجه في اتجاهَي «أعلى الشاشة»
    // و«يمين الشاشة». هذا يتجنّب انقلاب الاتجاه عند السمت، ويجعل الشرق يسارًا
    // كما في خرائط السماء (لأن الراصد ينظر إلى السماء من تحت).
    var _s0 = LAB.sind(cAlt), _c0 = LAB.cosd(cAlt), _sa = LAB.sind(cAz), _ca = LAB.cosd(cAz);
    var Vv = [_c0 * _sa, _c0 * _ca, _s0];             // اتجاه مركز المنظر
    var Uu = [-_s0 * _sa, -_s0 * _ca, _c0];           // أعلى الشاشة (نحو السمت)
    // عند مركز السماء (السمت) لا معنى لاتجاه السمت، فنثبّت الشمال أعلى الشاشة
    // كما في خرائط السماء المعتادة.
    if (cAlt > 89.5) Uu = [0, 1, 0];
    var Rr = [Uu[1] * Vv[2] - Uu[2] * Vv[1], Uu[2] * Vv[0] - Uu[0] * Vv[2], Uu[0] * Vv[1] - Uu[1] * Vv[0]];
    Rr = [-Rr[0], -Rr[1], -Rr[2]];                    // عكس الاتجاه: الشرق يسار
    function px(alt, az) {
      var ca2 = LAB.cosd(alt), sa2 = LAB.sind(alt);
      var p = [ca2 * LAB.sind(az), ca2 * LAB.cosd(az), sa2];
      var dot = p[0] * Vv[0] + p[1] * Vv[1] + p[2] * Vv[2];
      var d = Math.acos(Math.max(-1, Math.min(1, dot))) * R2D;
      var pu = p[0] * Uu[0] + p[1] * Uu[1] + p[2] * Uu[2];
      var pr = p[0] * Rr[0] + p[1] * Rr[1] + p[2] * Rr[2];
      var k = d < 1e-6 ? 1 : d / Math.sin(d * D2R);
      return { x: cx + scale * k * pr, y: cy - scale * k * pu, r: d * scale, d: d };
    }
    var S = {
      ctx: ctx, w: W, h: H, cx: cx, cy: cy, scale: scale, fov: fov,
      px: px,
      // خلفية السماء + هالة الأفق
      bg: function () {
        var g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#050a16'); g.addColorStop(1, '#03060c');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        return S;
      },
      // الأفق: الخط + تظليل الأرض تحته + الجهات الأربع.
      horizon: function (opts) {
        opts = opts || {};
        ctx.save();
        ctx.beginPath();
        var started = false;
        for (var a = 0; a <= 360; a += 2) {
          var p = px(0, a);
          if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = opts.color || 'rgba(90,190,170,.85)';
        ctx.lineWidth = 1.6; ctx.stroke();
        if (opts.fillGround) { ctx.fillStyle = 'rgba(10,26,34,.55)'; ctx.fill(); }
        ctx.restore();
        if (opts.labels !== false) {
          var dirs = [[0, 'N', 'ش'], [90, 'E', 'ق'], [180, 'S', 'ج'], [270, 'W', 'غ']];
          for (var i = 0; i < 4; i++) {
            var q = px(0, dirs[i][0]);
            ctext(ctx, LAB.t(dirs[i][2], dirs[i][1]), q.x, q.y + (q.y < cy ? -6 : 14),
              { align: 'center', color: opts.color || 'rgba(120,215,195,.9)', font: '700 11px system-ui,sans-serif' });
          }
        }
        return S;
      },
      // شبكة الارتفاع/السمت: دوائر ارتفاع كل step درجة، وخطوط سمت.
      grid: function (opts) {
        opts = opts || {};
        var step = opts.step || 30;
        ctx.save();
        ctx.strokeStyle = opts.color || 'rgba(120,160,200,.13)';
        ctx.lineWidth = 1;
        for (var alt = step; alt < 90; alt += step) {
          ctx.beginPath();
          var started = false;
          for (var a = 0; a <= 360; a += 3) {
            var p = px(alt, a);
            if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (var az = 0; az < 360; az += step) {
          ctx.beginPath();
          ctx.moveTo(px(0, az).x, px(0, az).y);
          ctx.lineTo(px(90, az).x, px(90, az).y);
          ctx.stroke();
        }
        ctx.restore();
        return S;
      },
      // مسار: دالة تُعطى زمنًا وتُرجع {alt, az} — ترسم خطًا متصلًا.
      track: function (f, opts) {
        opts = opts || {};
        var n = opts.samples || 240, a = opts.from == null ? 0 : opts.from, b = opts.to == null ? 1 : opts.to;
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = opts.color || LAB.C.teal;
        ctx.lineWidth = opts.width || 2;
        if (opts.dash) ctx.setLineDash(opts.dash);
        var started = false;
        for (var i = 0; i <= n; i++) {
          var q = f(a + (b - a) * i / n);
          if (!q || !isFinite(q.alt)) { started = false; continue; }
          // قصّ المسار عند الأفق إن طُلب: ما تحت الأفق لا يُرسم فوق قرص السماء.
          if (opts.clipAlt != null && q.alt < opts.clipAlt) { started = false; continue; }
          var p = px(q.alt, q.az);
          if (p.d > fov * 0.72 && !opts.clip) { started = false; continue; }
          if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.restore();
        return S;
      },
      // دائرة ميل (خط متوازٍ) في إحداثيات استوائية: تُرسم بنقاط سمت/ارتفاع.
      decCircle: function (dec, lat, lst, opts) {
        opts = opts || {};
        return S.track(function (ra) { return LAB.eq2altaz(ra, dec, lat, lst); },
          { from: 0, to: 360, samples: opts.samples || 240, color: opts.color, width: opts.width, dash: opts.dash,
            clipAlt: opts.clipAlt === undefined ? 0 : opts.clipAlt });
      },
      // خط ساعة (نصف قطر ثابت المطلع) — قوس من القطب إلى القطب.
      hourCircle: function (ra, lat, lst, opts) {
        opts = opts || {};
        return S.track(function (dec) { return LAB.eq2altaz(ra, dec, lat, lst); },
          { from: -90, to: 90, samples: opts.samples || 160, color: opts.color, width: opts.width, dash: opts.dash,
            clipAlt: opts.clipAlt === undefined ? 0 : opts.clipAlt });
      },
      // نجوم الكتالوج فوق الأفق.
      stars: function (lat, lst, opts) {
        opts = opts || {};
        var lim = opts.limit == null ? 6.5 : opts.limit;
        for (var i = 0; i < LAB.STARS.length; i++) {
          var s = LAB.STARS[i];
          if (s.m > lim) continue;
          var q = LAB.eq2altaz(s.ra, s.dec, lat, lst);
          if (q.alt < (opts.minAlt == null ? 0 : opts.minAlt)) continue;
          var p = px(q.alt, q.az);
          if (p.d > fov * 0.72) continue;
          var r = Math.max(1.1, 3.4 - 0.42 * s.m);
          ctx.save();
          ctx.fillStyle = opts.mono || LAB.starColor(s.bv);
          ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          if (opts.names && s.m < (opts.nameLimit || 1.6)) {
            ctext(ctx, LAB.lang === 'ar' ? s.ar : s.n, p.x, p.y - r - 4,
              { align: 'center', color: 'rgba(200,220,240,.72)', font: '600 9.5px "Noto Kufi Arabic",system-ui,sans-serif' });
          }
        }
        return S;
      },
      dot: function (alt, az, opts) {
        opts = opts || {};
        var p = px(alt, az);
        ctx.save();
        if (opts.halo) { ctx.fillStyle = opts.halo; ctx.beginPath(); ctx.arc(p.x, p.y, (opts.r || 4) + 5, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = opts.color || LAB.C.amber;
        ctx.beginPath(); ctx.arc(p.x, p.y, opts.r || 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return p;
      },
      label: function (str, alt, az, opts) {
        opts = opts || {};
        var p = px(alt, az);
        ctext(ctx, str, p.x + (opts.dx || 0), p.y + (opts.dy || 0), opts);
        return S;
      },
      text: function (str, x, y, opts) { ctext(ctx, str, x, y, opts); return S; },
      // دائرة حول نقطة (قرص الشمس/القمر أو حقل رؤية تلسكوب) بزاوية نصف قطر.
      disc: function (alt, az, radiusDeg, opts) {
        opts = opts || {};
        var p = px(alt, az);
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.6, radiusDeg * scale), 0, Math.PI * 2);
        if (opts.fill) { ctx.fillStyle = opts.fill; ctx.fill(); }
        if (opts.stroke !== null) { ctx.strokeStyle = opts.stroke || LAB.C.amber; ctx.lineWidth = opts.width || 1.4; ctx.stroke(); }
        ctx.restore();
        return S;
      },
      line: function (alt1, az1, alt2, az2, opts) {
        opts = opts || {};
        var a = px(alt1, az1), b = px(alt2, az2);
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.violet; ctx.lineWidth = opts.width || 1.6;
        if (opts.dash) ctx.setLineDash(opts.dash);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.restore();
        return S;
      }
    };
    return S;
  };

  /* ================= الكرة السماوية ثلاثية الأبعاد ================= */
  // LAB.sphere: إسقاط متعامد لكرة في إحداثيات استوائية. الكاميرا تنظر إلى
  // النقطة (centerRA, centerDec) — ولرؤية الكرة كما تُرى من خط عرض معيّن،
  // ضع centerRA = الزمن النجمي المحلي و centerDec = خط العرض: عندها يكون
  // مركز الشاشة هو السمت، و«الأفق» هو الدائرة العظمى المحيطة به.
  LAB.sphere = function (st, o) {
    o = o || {};
    var ctx = st.ctx, W = st.w, H = st.h;
    var a0 = (o.centerRA || 0) * D2R, d0 = (o.centerDec || 0) * D2R;
    var cx = o.cx == null ? W / 2 : o.cx;
    var cy = o.cy == null ? H / 2 : o.cy;
    var R = o.radius || Math.min(W, H) * 0.42;
    var mirror = o.mirror ? -1 : 1;
    var V = [Math.cos(d0) * Math.cos(a0), Math.cos(d0) * Math.sin(a0), Math.sin(d0)];
    var U = [-Math.sin(d0) * Math.cos(a0), -Math.sin(d0) * Math.sin(a0), Math.cos(d0)];
    var Rv = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]];
    function unit(ra, dec) {
      var r = ra * D2R, d = dec * D2R;
      return [Math.cos(d) * Math.cos(r), Math.cos(d) * Math.sin(r), Math.sin(d)];
    }
    function proj(v) {
      var sx = (v[0] * Rv[0] + v[1] * Rv[1] + v[2] * Rv[2]);
      var sy = (v[0] * U[0] + v[1] * U[1] + v[2] * U[2]);
      var sz = (v[0] * V[0] + v[1] * V[1] + v[2] * V[2]);
      return { x: cx + mirror * sx * R, y: cy - sy * R, z: sz, vis: sz >= -0.02 };
    }
    var S = {
      ctx: ctx, w: W, h: H, cx: cx, cy: cy, R: R,
      pt: function (ra, dec) { return proj(unit(ra, dec)); },
      // دائرة عظمى حول قطب معيّن (استواء: قطب شمالي 0,90).
      greatCircle: function (poleRA, poleDec, opts) {
        opts = opts || {};
        var a1 = unit(poleRA + 90, 0), a2 = unit(poleRA, poleDec);
        var p1 = Math.cos(poleDec * D2R), p2 = Math.sin(poleDec * D2R);
        ctx.save(); ctx.beginPath();
        ctx.strokeStyle = opts.color || LAB.C.teal; ctx.lineWidth = opts.width || 1.6;
        if (opts.dash) ctx.setLineDash(opts.dash);
        var started = false, prevZ = 0;
        for (var i = 0; i <= 240; i++) {
          var th = i / 240 * Math.PI * 2;
          // متجه عمودي على قطب الدائرة
          var ux = Math.cos(th) * p1 - Math.sin(th) * p2 * Math.cos((poleRA + 90) * D2R) * 0;
          // بناء مباشر: نقطة على مسافة 90° من القطب
          var e1 = [Math.cos((poleRA) * D2R) * Math.cos(poleDec * D2R), Math.sin(poleRA * D2R) * Math.cos(poleDec * D2R), Math.sin(poleDec * D2R)];
          var tmp = Math.abs(e1[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
          var t1 = [e1[1] * tmp[2] - e1[2] * tmp[1], e1[2] * tmp[0] - e1[0] * tmp[2], e1[0] * tmp[1] - e1[1] * tmp[0]];
          var n1 = Math.hypot(t1[0], t1[1], t1[2]); t1 = [t1[0] / n1, t1[1] / n1, t1[2] / n1];
          var t2 = [e1[1] * t1[2] - e1[2] * t1[1], e1[2] * t1[0] - e1[0] * t1[2], e1[0] * t1[1] - e1[1] * t1[0]];
          var v = [Math.cos(th) * t1[0] + Math.sin(th) * t2[0],
                   Math.cos(th) * t1[1] + Math.sin(th) * t2[1],
                   Math.cos(th) * t1[2] + Math.sin(th) * t2[2]];
          var p = proj(v);
          if (!started) { ctx.moveTo(p.x, p.y); started = true; } else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke(); ctx.restore();
        return S;
      },
      decCircle: function (dec, opts) { return S.greatCircle(0, 90 - dec, opts); },
      hourCircle: function (ra, opts) { return S.greatCircle(ra, 0, opts); },
      // خط بين نقطتين في إحداثيات استوائية (قوس عظيم، مقسّم على خطوات).
      arc: function (ra1, dec1, ra2, dec2, opts) {
        opts = opts || {};
        var n = opts.samples || 40;
        ctx.save(); ctx.beginPath();
        ctx.strokeStyle = opts.color || LAB.C.amber; ctx.lineWidth = opts.width || 1.8;
        if (opts.dash) ctx.setLineDash(opts.dash);
        for (var i = 0; i <= n; i++) {
          var t = i / n;
          var v1 = unit(ra1, dec1), v2 = unit(ra2, dec2);
          var v = [v1[0] * (1 - t) + v2[0] * t, v1[1] * (1 - t) + v2[1] * t, v1[2] * (1 - t) + v2[2] * t];
          var nn = Math.hypot(v[0], v[1], v[2]); v = [v[0] / nn, v[1] / nn, v[2] / nn];
          var p = proj(v);
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke(); ctx.restore();
        return S;
      },
      dot: function (ra, dec, opts) {
        opts = opts || {};
        var p = proj(unit(ra, dec));
        if (!p.vis && !opts.force) return p;
        ctx.save();
        ctx.globalAlpha = p.vis ? 1 : 0.28;
        ctx.fillStyle = opts.color || LAB.C.amber;
        ctx.beginPath(); ctx.arc(p.x, p.y, opts.r || 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return p;
      },
      label: function (str, ra, dec, opts) {
        opts = opts || {};
        var p = proj(unit(ra, dec));
        if (!p.vis) return S;
        ctext(ctx, str, p.x + (opts.dx || 0), p.y + (opts.dy || 0), opts);
        return S;
      },
      stars: function (opts) {
        opts = opts || {};
        var lim = opts.limit == null ? 3.0 : opts.limit;
        for (var i = 0; i < LAB.STARS.length; i++) {
          var s = LAB.STARS[i];
          if (s.m > lim) continue;
          var p = proj(unit(s.ra, s.dec));
          if (!p.vis) continue;
          ctx.save();
          ctx.fillStyle = opts.mono || LAB.starColor(s.bv);
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.1, 3.2 - 0.45 * s.m), 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          if (opts.names && s.m < (opts.nameLimit || 1.2)) {
            ctext(ctx, LAB.lang === 'ar' ? s.ar : s.n, p.x, p.y - 6, { align: 'center', color: 'rgba(200,220,240,.72)', font: '600 9px "Noto Kufi Arabic",system-ui,sans-serif' });
          }
        }
        return S;
      },
      // محيط الكرة (حدود القرص).
      rim: function (opts) {
        opts = opts || {};
        ctx.save();
        ctx.strokeStyle = opts.color || 'rgba(120,160,200,.25)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        return S;
      },
      // متجه من المركز إلى نقطة، مع رأس سهم.
      vector: function (ra, dec, opts) {
        opts = opts || {};
        var p = proj(unit(ra, dec));
        ctx.save();
        ctx.strokeStyle = opts.color || LAB.C.violet; ctx.fillStyle = opts.color || LAB.C.violet;
        ctx.lineWidth = opts.width || 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
        var ang = Math.atan2(p.y - cy, p.x - cx), head = 7;
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - head * Math.cos(ang - 0.4), p.y - head * Math.sin(ang - 0.4));
        ctx.lineTo(p.x - head * Math.cos(ang + 0.4), p.y - head * Math.sin(ang + 0.4));
        ctx.closePath(); ctx.fill();
        ctx.restore();
        return S;
      },
      text: function (str, x, y, opts) { ctext(ctx, str, x, y, opts); return S; }
    };
    return S;
  };

  /* ---------------- chrome ---------------- */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر الفلك', 'Astronomy Lab') + '</span>' +
      '<span class="bs">' + LAB.t('١٠٠ محطة · محسوبة من المعادلات', '100 STATIONS · COMPUTED FROM THE EQUATIONS') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch">' +
      '<button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button>' +
      '</div></div></header>';
  }

  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" href="#/s' + s.num + '" data-cat="' + (s.category || '') + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.star) + '</span></div>' +
      '<h3>' + LAB.rich(LAB.pick(s.title)) + '</h3>' +
      '<p>' + LAB.rich(LAB.pick(s.card)) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ' ' + ICON.next + '</span></a>';
  }

  // الفلترة تتحكم في إظهار البطاقات عبر data-cat ونص البحث — بدون أي رسم
  // أو تهيئة لمحطة غير مفتوحة (مئة محطة تعني أن التهيئة الكسولة ضرورة).
  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '')).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');

    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' +
      LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' +
          LAB.pick(c) + '</button>';
      }).join('');

    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · سماء محسوبة لا مرسومة', '100 STATIONS · A COMPUTED SKY') + '</span>' +
      '<h1>' + LAB.t('الفلك… <em>بالحساب والحركة</em>', 'Astronomy… <em>by calculation and motion</em>') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'مئة محطة، كل واحدة فكرة واحدة: تحرّك خط العرض فيتغيّر ما لا يغيب من النجوم، تحرّك الزمن فتدور السماء ويظهر خط سير النجم، تُغيّر درجة حرارة النجم فينزاح لونه وقمّة طيفه. كل رقم على الشاشة محسوب من المعادلة نفسها، ولا صورة محفوظة في أي محطة.',
        'A hundred stations, one idea each: change the latitude and different stars stop setting, advance the time and the sky turns while a star draws its trail, change a star temperature and its colour and spectrum peak move. Every number on screen is computed from the equation itself; no station shows a stored picture.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div>' +
      '</section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده. جرّب كلمة تانية.', 'No station matches that. Try another word.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر الفلك', 'Astronomy Lab') + '</b> — ' +
      LAB.t('أداة تدريس، مش بديل عن كتاب.', 'a teaching tool, not a textbook.') + '</span>' +
      '<span>' + LAB.t('كل قيمة محسوبة من المعادلة · الرسومات محسوبة وليست صورًا', 'every value computed from the equation · drawings are computed, not images') + '</span></div></footer>' +
      '</main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  // بناء صفحة المحطة: الترقيم، العنوان، الجملة العلمية، لوحة الرسم،
  // بطاقات الأرقام، لوحة التحكم، «الخلاصة»، سطر المصدر، وأزرار التنقل.
  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');
    var cc = LAB.cat(s.category);
    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + cc.color + '18;border-color:' + cc.color + '55;color:' + cc.color + '">' + LAB.pick(cc) + '</span>' +
      (s.model ? '<span class="pill">' + LAB.t('نموذج مبسّط', 'simplified model') + '</span>' : '') +
      '<span>' + LAB.pick(s.subtitle || { ar: '', en: '' }) + '</span></div>' +
      '<h1>' + LAB.rich(LAB.pick(s.title)) + '</h1>' +
      '<p class="fact">' + LAB.rich(LAB.pick(s.fact)) + '</p>' +
      '<div class="station-grid">' +
      '<section class="card stage-card"><div class="stage"></div>' +
      '<div class="stage-note"><span>' + LAB.t('حرّك المتغيّر وشوف السماء تتغيّر', 'Move the control and watch the sky change') + '</span>' +
      '<span class="badge">' + LAB.t('محسوب من المعادلة', 'computed from the equations') + '</span></div>' +
      '<div class="metrics"></div></section>' +
      '<aside class="card controls"><h2>' + LAB.t('لوحة التحكم', 'CONTROLS') + '</h2><div class="panel"></div>' +
      '<div class="hint">' + LAB.rich(LAB.pick(s.tryThis || { ar: '', en: '' })) + '</div></aside>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      '<div class="station-foot">' +
      '<span>' + LAB.t('المصدر', 'Source') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.t('القيم محسوبة · الرسم مبسّط', 'values computed · drawing is a simplified schematic') + '</span>' +
      '</div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('المحطة السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('المحطة التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تشغيل المحطة: تجهيز كائن api الذي تستخدمه المحطة للوصول إلى لوحة الرسم
  // والتحكم والبطاقات وحلقة الرسم، ثم نداء s.init(api). أي خطأ داخل محطة
  // لا يُسقط التطبيق كله، بل يظهر مكان اللوحة فقط.
  function initStation(num) {
    var s = byNum(num);
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, n: LAB.n, sci: LAB.sci, C: LAB.C, lang: LAB.lang,
      num: num, station: s, ui: ui, K: LAB.K, planets: LAB.PLANETS, stars: LAB.STARS,
      panel: panelEl,
      stage: function (o) { return makeStage(stageEl, o); },
      metric: function (o) { return makeMetric(metricsEl, o); },
      plot: function (o) { return LAB.plot(api._st, o); },
      sky: function (o) { return LAB.sky(api._st, o); },
      sphere: function (o) { return LAB.sphere(api._st, o); },
      setTakeaway: function (html) { takeEl.innerHTML = LAB.rich(html); },
      // حلقة الرسم: requestAnimationFrame مع فرق زمن dt بالثواني (محدود بـ0.05
      // حتى لا تقفز الحركة بعد تجميد التبويب).
      anim: function (fn) {
        if (rafId) cancelAnimationFrame(rafId);
        var last = 0;
        function step(ts) {
          var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          try { fn(dt, ts / 1000); } catch (e) { console.error(e); cancelAnimationFrame(rafId); return; }
          rafId = requestAnimationFrame(step);
        }
        rafId = requestAnimationFrame(step);
      },
      onCleanup: function (fn) { cleanupFns.push(fn); }
    };
    // كل محطة تنشئ لوحتها مرة واحدة؛ api._st يحتفظ بها لأدوات الرسم.
    // أول رسم يُؤجَّل لما بعد انتهاء init، لأن المحطة تُنشئ بطاقات الأرقام
    // والمنزلقات بعد اللوحة، والرسم الأول يحتاجها موجودة.
    var origStage = api.stage;
    api.stage = function (o) {
      var opts = o || {};
      var userDraw = opts.onDraw;
      opts.onDraw = function (ctx, W, H) { if (api._st && userDraw) userDraw(ctx, W, H); };
      api._st = origStage(opts);
      if (userDraw) setTimeout(function () { try { userDraw(api._st.ctx, api._st.w, api._st.h); } catch (e) { console.error(e); } }, 0);
      return api._st;
    };
    try {
      s.init(api);
    } catch (err) {
      console.error('station init failed', err);
      stageEl.innerHTML = '<div style="padding:32px;color:#ef6472;font-size:14px">' +
        LAB.t('المحطة لم تُحمّل. افتح الـ console.', 'Station failed to load. Check the console.') + '</div>';
    }
  }

  // التوجيه: يقرأ العنوان (#/s3 مثلًا)، يعيد بناء الصفحة، يضبط اتجاه المستند
  // (rtl/ltr)، ويربط أزرار اللغة والتنقل. يُنادى عند كل تغيير في الـ hash.
  function render() {
    stopAll();
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    var num = m ? Number(m[1]) : 0;
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    app.innerHTML = headerHTML() + (num ? stationHTML(num) : homeHTML());

    app.querySelectorAll('.langswitch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === LAB.lang) return;
        LAB.lang = l;
        try { localStorage.setItem(LS_LANG, l); } catch (e) {}
        render();
      });
    });

    if (num) {
      var s = byNum(num);
      document.title = (s ? LAB.pick(s.title) : '') + ' · ' + LAB.t('مختبر الفلك', 'Astronomy Lab');
      initStation(num);
      var railEl = app.querySelector('.rail');
      var onEl = app.querySelector('.rail a.on');
      if (railEl && onEl) { try { onEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
      var prev = document.getElementById('prevBtn');
      var next = document.getElementById('nextBtn');
      var all = document.getElementById('allBtn');
      if (prev) prev.addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
      if (next) next.addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
      if (all) all.addEventListener('click', function () { location.hash = '#/'; });
    } else {
      document.title = LAB.t('مختبر الفلك', 'Astronomy Lab');
      bindIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  // اختصار لوحة المفاتيح: يمين/شمال للتنقل، مع تجاهله أثناء الكتابة في حقل.
  window.addEventListener('keydown', function (e) {
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    if (!m) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var n = Number(m[1]);
    if (e.key === 'ArrowRight' && n < LAB.stations.length) location.hash = '#/s' + (n + 1);
    if (e.key === 'ArrowLeft' && n > 1) location.hash = '#/s' + (n - 1);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
