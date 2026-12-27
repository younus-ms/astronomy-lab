# مختبر الفلك — Astronomy Lab

**100 محطة تفاعلية تشرح السماء من المعادلات.** كل رقم على الشاشة محسوب من قانون فلكي حقيقي، وكل رسم يتغيّر عندما تحرّك المؤشر.

**100 interactive stations that explain the sky from the equations.** Every number on screen is computed from a real formula, and every drawing changes when you move a slider.

![مختبر الفلك](docs/img/station-96.png)

---

## ما هذا؟ · What this is

ملف HTML واحد يعمل بلا إنترنت وبلا تثبيت: افتحه في أي متصفح حديث. داخله 100 محطة مرتبة في تسعة أقسام، من الإحداثيات السماوية إلى التقويم الهجري. المحطات ثنائية اللغة: كل نص عربي وإنجليزي، واللغة الافتراضية قابلة للتبديل بزر واحد أو بمعامل `?lang=ar`.

A single HTML file that runs offline with no install: open it in any modern browser. Inside are 100 stations in nine sections, from celestial coordinates to the Hijri calendar. Every station is bilingual Arabic/English, and the default language switches with one button or with `?lang=ar`.

## كيف تستخدمه · How to use it

1. افتح `Astronomy-Lab.html` في المتصفح.
2. اختر محطة من الشريط العلوي أو من صفحة «كل المحطات».
3. حرّك المؤشرات: القيم في البطاقات أسفل اللوحة تتغيّر مع كل حركة.
4. اقرأ «جرّب» أسفل لوحة التحكم: كل اقتراح يغيّر النتيجة تغييرًا يمكنك التحقق منه.
5. زر `AR` / `EN` يبدّل اللغة ويحفظ اختيارك.

1. Open `Astronomy-Lab.html` in a browser.
2. Pick a station from the top bar or the "All stations" page.
3. Move the sliders: the metric tiles under the stage update with every move.
4. Read "Try this" under the controls: each suggestion changes the result in a way you can check.
5. The `AR` / `EN` button switches language and remembers your choice.

## البنية · Structure

| الملف | الوظيفة |
|---|---|
| `Astronomy-Lab.html` | الملف المبني الجاهز للتشغيل (يُبنى، لا يُحرَّر يدويًا) |
| `template.html` | القالب بثلاثة مواضع: `/*{{STYLES}}*/` و`/*{{CORE}}*/` و`/*{{STATIONS}}*/` |
| `build.mjs` | يدمج الأنماط والنواة والمحطات في ملف HTML واحد |
| `core.js` | محرّك المختبر: التسجيل، اللغة، التوجيه، المؤشرات، `LAB.plot` و`LAB.sky` و`LAB.sphere`، ثوابت `LAB.K`، كتالوجا `LAB.PLANETS` و`LAB.STARS` |
| `styles.css` | الأنماط المشتركة لكل مختبرات Instinct |
| `station-NNN-*.js` | محطة واحدة لكل ملف، بتعليقات عربية |
| `verify.mjs` | يفتح كل محطة في Chrome بلا واجهة ويتحقق من الرسم والأرقام والأخطاء |
| `shot.mjs` | لقطة شاشة لمحطة بلغة محددة |
| `SOURCES.md` | مرجع كل محطة وما تم تبسيطه |
| `docs/CODE-GUIDE.ar.md` · `docs/CODE-GUIDE.en.md` | دليل الكود بالعربية والإنجليزية |

| File | Purpose |
|---|---|
| `Astronomy-Lab.html` | The built, runnable file (generated, never edited by hand) |
| `template.html` | Template with three slots: `/*{{STYLES}}*/`, `/*{{CORE}}*/`, `/*{{STATIONS}}*/` |
| `build.mjs` | Bundles styles, core and stations into one HTML file |
| `core.js` | Engine: registry, language, routing, controls, `LAB.plot`, `LAB.sky`, `LAB.sphere`, `LAB.K` constants, `LAB.PLANETS` and `LAB.STARS` catalogues |
| `styles.css` | Shared styles for every Instinct lab |
| `station-NNN-*.js` | One station per file, with Arabic comments |
| `verify.mjs` | Opens every station in headless Chrome and checks canvas, metrics, takeaway and console errors |
| `shot.mjs` | Screenshot one station in one language |
| `SOURCES.md` | Reference for every station and what is simplified |
| `docs/CODE-GUIDE.ar.md` · `docs/CODE-GUIDE.en.md` | Code guide in Arabic and English |

## إعادة البناء · Rebuilding

```bash
node build.mjs     # يكتب Astronomy-Lab.html
node verify.mjs    # يفحص المحطات المئة كلها
node shot.mjs 96 ar /tmp/s96.png   # لقطة للمحطة 96 بالعربية
```

`shot.mjs` و`verify.mjs` يحتاجان Chrome مثبتًا و`puppeteer-core`.

## الأقسام التسعة · The nine sections

| القسم | المحطات | Section | Stations |
|---|---|---|---|
| الكرة السماوية والإحداثيات | 1–12 | Celestial sphere and coordinates | 1–12 |
| السماء من الأرض | 13–26 | The sky from Earth | 13–26 |
| المجموعة الشمسية | 27–38 | The solar system | 27–38 |
| الجاذبية والمدارات | 39–48 | Gravity and orbits | 39–48 |
| الضوء والتلسكوبات | 49–62 | Light and telescopes | 49–62 |
| النجوم | 63–74 | Stars | 63–74 |
| المجرات وعلم الكون | 75–86 | Galaxies and cosmology | 75–86 |
| ممارسة الرصد | 87–97 | Observing practice | 87–97 |
| الوقت والتقويم | 98–100 | Time and calendars | 98–100 |

## المحطات المئة · The 100 stations

| # | المحطة | Station | القسم |
|---|---|---|---|
| 1 | الإحداثيات الأفقية: الارتفاع والسمت | Horizon coordinates: altitude and azimuth | الكرة السماوية والإحداثيات |
| 2 | المطلع والميل: شبكة السماء الثابتة | Right ascension and declination: the fixed grid | الكرة السماوية والإحداثيات |
| 3 | دائرة البروج: مسار الشمس في سنة | The ecliptic: the Sun path over a year | الكرة السماوية والإحداثيات |
| 4 | اليوم النجمي واليوم الشمسي | The sidereal day and the solar day | الكرة السماوية والإحداثيات |
| 5 | خطوط سير النجوم: التعريض وخط العرض | Star trails: exposure and latitude | الكرة السماوية والإحداثيات |
| 6 | النجوم التي لا تغيب: حدود الدائرة القطبية | Circumpolar stars: the never-setting circle | الكرة السماوية والإحداثيات |
| 7 | التراوح: محور الأرض يدور كل 25,772 سنة | Precession: the axis turns every 25,772 years | الكرة السماوية والإحداثيات |
| 8 | من الأفق إلى الكتالوج: التحويل العكسي | From the horizon to the catalogue: the inverse | الكرة السماوية والإحداثيات |
| 9 | خط الزوال والعبور: متى يكون النجم في أعلى نقطة؟ | The meridian and transit: when a star is highest | الكرة السماوية والإحداثيات |
| 10 | خط عرضك من ارتفاع القطب | Your latitude from the pole altitude | الكرة السماوية والإحداثيات |
| 11 | إحداثيات المجرة: نظام ثالث للسماء | Galactic coordinates: a third frame | الكرة السماوية والإحداثيات |
| 12 | المسافة الزاوية بين نجمين | The angular distance between two stars | الكرة السماوية والإحداثيات |
| 13 | الدوران اليومي: السماء تدور 15° في الساعة | Diurnal rotation: the sky turns 15° an hour | السماء من الأرض |
| 14 | الفصول وميل المحور | Seasons and axial tilt | السماء من الأرض |
| 15 | الأنالما: شكل ٨ في السماء | The analemma: a figure eight in the sky | السماء من الأرض |
| 16 | أطوار القمر: الشكل من الهندسة | Moon phases: the shape from geometry | السماء من الأرض |
| 17 | الترجرج: القمر يهزّ رأسه | Libration: the Moon nods and sways | السماء من الأرض |
| 18 | كسوف الشمس: مخروط الظل | A solar eclipse: the shadow cone | السماء من الأرض |
| 19 | خسوف القمر: ظل الأرض | A lunar eclipse: Earth shadow | السماء من الأرض |
| 20 | لماذا لا يحدث الكسوف كل شهر؟ | Why is there not an eclipse every month? | السماء من الأرض |
| 21 | المد والجزر: قوة تفاضلية | Tides: a differential force | السماء من الأرض |
| 22 | القمر يبتعد 3.8 سم كل سنة | The Moon recedes 3.8 cm a year | السماء من الأرض |
| 23 | طول النهار: زاوية ساعة الشروق | Day length: the sunrise hour angle | السماء من الأرض |
| 24 | الشفق: ثلاث درجات قبل الظلام | Twilight: three grades before dark | السماء من الأرض |
| 25 | الحجم الزاوي للقمر والقمر العملاق | The Moon angular size and the supermoon | السماء من الأرض |
| 26 | الشمس تشرق من مكان مختلف كل أسبوع | The Sun rises somewhere new every week | السماء من الأرض |
| 27 | قانون كبلر الأول: المدار قطع ناقص | Kepler first law: orbits are ellipses | المجموعة الشمسية |
| 28 | قانون كبلر الثاني: مساحات متساوية في أزمنة متساوية | Kepler second law: equal areas in equal times | المجموعة الشمسية |
| 29 | قانون كبلر الثالث: P² ∝ a³ | Kepler third law: P² ∝ a³ | المجموعة الشمسية |
| 30 | العناصر المدارية الستة | The six orbital elements | المجموعة الشمسية |
| 31 | معادلة كبلر: الحل بالتكرار | Kepler equation: the iterative solution | المجموعة الشمسية |
| 32 | نقل هوهمان وحساب Δv | Hohmann transfer and delta-v | المجموعة الشمسية |
| 33 | سرعة الإفلات | Escape velocity | المجموعة الشمسية |
| 34 | التراجع: المريخ يمشي إلى الخلف | Retrograde motion: Mars walks backwards | المجموعة الشمسية |
| 35 | حد روش: لماذا تتفكك المذنبات | The Roche limit: why comets fall apart | المجموعة الشمسية |
| 36 | الدوران المتزامن: لماذا نرى وجهًا واحدًا | Tidal locking: why one face only | المجموعة الشمسية |
| 37 | نقاط لاغرانج الخمس | The five Lagrange points | المجموعة الشمسية |
| 38 | الشهر الاقتراني والنجمي | Synodic and sidereal month | المجموعة الشمسية |
| 39 | قانون نيوتن: التفاحة والقمر | Newton law: the apple and the Moon | الجاذبية والمدارات |
| 40 | مركز الكتلة: لا يدور جسم حول جسم | The barycenter: nothing orbits nothing | الجاذبية والمدارات |
| 41 | vis-viva: السرعة في أي نقطة | Vis-viva: speed anywhere on an orbit | الجاذبية والمدارات |
| 42 | المدار الدائري: السرعة والدورة | A circular orbit: speed and period | الجاذبية والمدارات |
| 43 | الطاقة المدارية: دائرة أم قطع ناقص أم هروب | Orbital energy: circle, ellipse or escape | الجاذبية والمدارات |
| 44 | الدورة مقابل نصف القطر | Period versus radius | الجاذبية والمدارات |
| 45 | انتفاخ الأرض يلفّ المدار | Earth bulge twists the orbit | الجاذبية والمدارات |
| 46 | ثلاثة أجسام: الفوضى | Three bodies: chaos | الجاذبية والمدارات |
| 47 | كرة هيل: إلى أي مدى يحكم القمر؟ | The Hill sphere: how far does a moon rule? | الجاذبية والمدارات |
| 48 | الخروج من المجموعة الشمسية | Leaving the solar system | الجاذبية والمدارات |
| 49 | الطيف الكهرومغناطيسي | The electromagnetic spectrum | الضوء والتلسكوبات |
| 50 | الجسم الأسود: قانون بلانك | Blackbody radiation: the Planck law | الضوء والتلسكوبات |
| 51 | قانون فين: الحرارة من اللون | Wien law: temperature from colour | الضوء والتلسكوبات |
| 52 | شتيفان-بولتزمان: اللمعان من الحرارة | Stefan-Boltzmann: luminosity from temperature | الضوء والتلسكوبات |
| 53 | مقياس القدر: كل 5 أقدار = 100 ضعف | The magnitude scale: five steps, 100 times | الضوء والتلسكوبات |
| 54 | التدفق واللمعان: التربيع العكسي | Flux and luminosity: the inverse square | الضوء والتلسكوبات |
| 55 | حد دوز: قدرة الفصل | The Dawes limit: resolving power | الضوء والتلسكوبات |
| 56 | قرص إيري: لماذا لا يكون النجم نقطة | The Airy disk: why a star is not a point | الضوء والتلسكوبات |
| 57 | الزيغ الكروي واللوني | Spherical and chromatic aberration | الضوء والتلسكوبات |
| 58 | البصريات المكيّفة: تصحيح الهواء | Adaptive optics: correcting the air | الضوء والتلسكوبات |
| 59 | التداخل: مسافة بدل قطر | Interferometry: distance instead of diameter | الضوء والتلسكوبات |
| 60 | خطوط الطيف: بصمة العنصر | Spectral lines: the fingerprint of an element | الضوء والتلسكوبات |
| 61 | الانزياح الأحمر: الحركة تُطيل الموجة | Redshift: motion stretches the wave | الضوء والتلسكوبات |
| 62 | القدر المحدّ لرصدك | Your limiting magnitude | الضوء والتلسكوبات |
| 63 | مخطط HR: خريطة النجوم | The HR diagram: a map of stars | النجوم |
| 64 | الأصناف الطيفية: من O إلى M | Spectral classes: O to M | النجوم |
| 65 | الكتلة تحدد كل شيء | Mass decides everything | النجوم |
| 66 | كم يعيش النجم؟ | How long does a star live? | النجوم |
| 67 | الاندماج: 0.7% تصبح ضوءًا | Fusion: 0.7% becomes light | النجوم |
| 68 | لماذا النسق الرئيسي خط واحد؟ | Why is the main sequence a line? | النجوم |
| 69 | العمالقة والأقزام البيض | Giants and white dwarfs | النجوم |
| 70 | المستعر الأعظم: شمعة قياسية | A supernova: a standard candle | النجوم |
| 71 | النجوم النابضة: منارة بحجم مدينة | Pulsars: a lighthouse the size of a city | النجوم |
| 72 | الثقب الأسود: أفق الحدث | A black hole: the event horizon | النجوم |
| 73 | النجوم المزدوجة: كيف نزن النجوم؟ | Binary stars: how stars are weighed | النجوم |
| 74 | التزيح: المسافة من حركة سنوية | Parallax: distance from an annual wobble | النجوم |
| 75 | بنية مجرتنا: قرص وأذرع ومركز | The Milky Way: disk, arms and centre | المجرات وعلم الكون |
| 76 | أنواع المجرات: شوكة هابل | Galaxy types: the Hubble fork | المجرات وعلم الكون |
| 77 | قانون هابل: التمدد | Hubble law: the expansion | المجرات وعلم الكون |
| 78 | سلم المسافات الكونية | The cosmic distance ladder | المجرات وعلم الكون |
| 79 | القيفاويات: ساعة وشمعة معًا | Cepheids: clock and candle at once | المجرات وعلم الكون |
| 80 | منحنى الدوران: مادة مفقودة | The rotation curve: missing matter | المجرات وعلم الكون |
| 81 | الطاقة المظلمة: التمدد يتسارع | Dark energy: the expansion accelerates | المجرات وعلم الكون |
| 82 | الخلفية الكونية: صورة الكون طفلًا | The cosmic microwave background: the infant universe | المجرات وعلم الكون |
| 83 | خط زمن الانفجار الكبير | The Big Bang timeline | المجرات وعلم الكون |
| 84 | مفارقة أولبرز: لماذا الليل مظلم؟ | Olbers paradox: why is the night dark? | المجرات وعلم الكون |
| 85 | زمن الرجوع: كل رصد ماضٍ | Lookback time: every observation is the past | المجرات وعلم الكون |
| 86 | مقاييس المجرات | Galaxy scales | المجرات وعلم الكون |
| 87 | سطوع السماء ومقياس بورتل | Sky brightness and the Bortle scale | ممارسة الرصد |
| 88 | الرؤية والشفافية | Seeing and transparency | ممارسة الرصد |
| 89 | مجال الرؤية والتكبير | Field of view and magnification | ممارسة الرصد |
| 90 | التعريض ونسبة الإشارة إلى الضجيج | Exposure and signal-to-noise | ممارسة الرصد |
| 91 | المقياس اللوحي: ثانية قوسية لكل بكسل | Plate scale: arcseconds per pixel | ممارسة الرصد |
| 92 | التتبع والتوجيه | Tracking and guiding | ممارسة الرصد |
| 93 | المرشّحات: أي ضوء تتركه يدخل | Filters: choosing which light gets in | ممارسة الرصد |
| 94 | أساسيات التصوير الفلكي | Astrophotography basics | ممارسة الرصد |
| 95 | كتالوجا ميسييه وNGC | Messier and NGC catalogues | ممارسة الرصد |
| 96 | تخطيط جلسة رصد | Planning an observing session | ممارسة الرصد |
| 97 | القفز بين النجوم | Star hopping | ممارسة الرصد |
| 98 | التاريخ اليولياني وUTC | Julian date and UTC | الوقت والتقويم |
| 99 | المناطق الزمنية والتوقيت المحلي | Time zones and local time | الوقت والتقويم |
| 100 | التقويم الهجري والأشهر القمرية | The Hijri calendar and lunar months | الوقت والتقويم |

## الدقة وما تم تبسيطه · Accuracy and simplifications

- كل قيمة معروضة محسوبة في وقت التشغيل من المعادلات والثوابت في `core.js`، لا صورة ولا رقم مكتوب يدويًا.
- الثوابت من القيم المنشورة (IAU/CODATA): الوحدة الفلكية، ثابت الجذب، سرعة الضوء، ثابت هابل، أنصاف الأقطار والكتل، العناصر المدارية.
- ما تم تبسيطه: الرسوم تخطيطية، والمدارات في مستوى واحد، والنجوم أقراص لا نقاط PSF، والمواقع تُحسب بنماذج تحليلية (دائرة البروج، معادلة كبلر بحل نيوتن) لا بنماذج VSOP/JPL. التفاصيل محطة بمحطة في `SOURCES.md`.

- Every value shown is computed at run time from the equations and constants in `core.js`, never a canned picture or a hand-typed number.
- Constants are the published values (IAU/CODATA): astronomical unit, gravitational constant, speed of light, Hubble constant, radii and masses, orbital elements.
- What is simplified: the drawings are schematic, orbits lie in one plane, stars are drawn as discs rather than PSF points, and positions use analytic models (ecliptic circle, Kepler's equation solved by Newton's method) rather than VSOP/JPL. Per-station detail is in `SOURCES.md`.

## لقطات · Screenshots

| المحطة 95 | المحطة 96 | المحطة 100 |
|---|---|---|
| ![95](docs/img/station-95.png) | ![96](docs/img/station-96.png) | ![100](docs/img/station-100.png) |

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `Astronomy-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
