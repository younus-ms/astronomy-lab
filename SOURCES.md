# المصادر — Astronomy Lab · Sources

كل محطة تحسب كمياتها من المعادلات والثوابت في `core.js`، والجدول أدناه يذكر لكل محطة ما تحسبه والمرجع الذي تتبعه.

الثوابت المستخدمة: `LAB.K` (وحدات فلكية، نصف قطر الأرض والشمس والقمر، ثابت الجذب، سرعة الضوء، ثابت هابل، وحدات الكتلة واللمعان)، `LAB.PLANETS` (العناصر المدارية والكتل وأنصاف الأقطار للكواكب التسعة)، `LAB.STARS` (60 نجمًا لامعًا بالمطلع والميل والقدر واللون). القيم من مصادر IAU/CODATA المنشورة، وكل محطة تذكر مرجعها في سطر `source` أسفل اللوحة.

**ما تم تبسيطه:** الرسوم تخطيطية وليست صورًا فوتوغرافية أو محاكاة عددية كاملة؛ المدارات مرسومة في مستوى واحد؛ النجوم مرسومة كأقراص لا نقاط PSF؛ وحسابات المواقع تستخدم نماذج تحليلية مبسطة (دائرة البروج، معادلة كبلر بحل نيوتن، تحويلات إحداثيات كروية) لا نماذج فلكية دقيقة (VSOP/JPL). الأرقام المعروضة على الشاشة محسوبة من المعادلات فعلًا.


## الكرة السماوية والإحداثيات — Celestial sphere and coordinates

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 1 | الإحداثيات الأفقية: الارتفاع والسمت | Horizon coordinates: altitude and azimuth | الارتفاع درجة فوق الأفق (0 إلى 90)، والسمت درجة على الأفق من الشمال نحو الشرق. نفس النجم يغيّر ارتفاعه وسمته كل ساعة، لأن الأرض تدور تحته. | Horizontal coordinate system — altitude and azimuth — https://en.wikipedia.org/wiki/Horizontal_coordinate_system |
| 2 | المطلع والميل: شبكة السماء الثابتة | Right ascension and declination: the fixed grid | المطلع المستقيم يُقاس بالساعات (24 ساعة = 360°) من الاعتدال الربيعي، والميل بالدرجات من خط الاستواء السماوي. الاثنان لا يتغيّران بدوران الأرض. | Equatorial coordinate system — https://en.wikipedia.org/wiki/Equatorial_coordinate_system |
| 3 | دائرة البروج: مسار الشمس في سنة | The ecliptic: the Sun path over a year | الشمس تتحرك بين النجوم درجة واحدة تقريبًا كل يوم على دائرة عظمى مائلة 23.44°: دائرة البروج. هذه هي التي تصنع الفصول. | Ecliptic — obliquity and the solar declination — https://en.wikipedia.org/wiki/Ecliptic |
| 4 | اليوم النجمي واليوم الشمسي | The sidereal day and the solar day | اليوم النجمي 23 ساعة و56 دقيقة و4 ثوانٍ، واليوم الشمسي 24 ساعة. الفرق 3 دقائق و56 ثانية يتجمّع فيصل إلى ساعتين في شهر. | Sidereal time — the sidereal day is 23h 56m 04s — https://en.wikipedia.org/wiki/Sidereal_time |
| 5 | خطوط سير النجوم: التعريض وخط العرض | Star trails: exposure and latitude | صورة بتعريض طويل تسجّل دوران السماء: كل نجم يترك قوسًا حول القطب طوله 15° لكل ساعة، ويقصر القوس كلما اقترب النجم من القطب. | Star trail photography — 15°/hour around the pole — https://en.wikipedia.org/wiki/Star_trail |
| 6 | النجوم التي لا تغيب: حدود الدائرة القطبية | Circumpolar stars: the never-setting circle | كل نجم ميله أكبر من 90° ناقص خط عرضك لا يغيب أبدًا: يدور حول القطب كاملًا فوق الأفق. في القاهرة الحد 60°، وفي الإسكندرية 59°. | Circumpolar star — condition δ > 90° − φ — https://en.wikipedia.org/wiki/Circumpolar_star |
| 7 | التراوح: محور الأرض يدور كل 25,772 سنة | Precession: the axis turns every 25,772 years | محور الأرض يتراوح مثل البلبل: القطب السماوي يرسم دائرة نصف قطرها 23.44° في 25,772 سنة، فنجم القطب يتغيّر مع الزمن. | Axial precession — 25,772-year cycle, 50.29″/yr — https://en.wikipedia.org/wiki/Axial_precession |
| 8 | من الأفق إلى الكتالوج: التحويل العكسي | From the horizon to the catalogue: the inverse | تقيس بالعين ارتفاعًا وسمتًا، فتحصل على مطلع وميل يمكن البحث بهما في الكتالوج. هذا هو التحويل العكسي، وله معادلاته الخاصة. | Horizontal to equatorial conversion formulas — https://en.wikipedia.org/wiki/Astronomical_coordinate_systems |
| 9 | خط الزوال والعبور: متى يكون النجم في أعلى نقطة؟ | The meridian and transit: when a star is highest | النجم يعبر خط الزوال عندما تكون زاوية ساعته صفرًا، وارتفاعه حينها أقصى ارتفاع ممكن في تلك الليلة: 90° − |خط العرض − الميل|. | Meridian (astronomy) — transit altitude — https://en.wikipedia.org/wiki/Meridian_(astronomy) |
| 10 | خط عرضك من ارتفاع القطب | Your latitude from the pole altitude | ارتفاع القطب السماوي فوق أفقك يساوي خط عرضك بالضبط. قِس ارتفاع بولاريس فتعرف أين أنت على الأرض. | Latitude by meridian altitude of the pole — https://en.wikipedia.org/wiki/Celestial_pole |
| 11 | إحداثيات المجرة: نظام ثالث للسماء | Galactic coordinates: a third frame | للمجرة نظامها الخاص: خط عرض مجري b من مستوى درب التبانة، وخط طول مجري l من اتجاه مركز المجرة. مستوى المجرة مائل 62.87° عن الاستواء السماوي. | Galactic coordinate system — pole at RA 192.86°, Dec +27.13° — https://en.wikipedia.org/wiki/Galactic_coordinate_system |
| 12 | المسافة الزاوية بين نجمين | The angular distance between two stars | المسافة بين نجمين تُقاس بالدرجات لا بالسنين الضوئية: قانون جيب التمام الكروي يعطيها من المطلع والميل مباشرة. | Angular distance — spherical law of cosines — https://en.wikipedia.org/wiki/Angular_distance |

## السماء من الأرض — The sky from Earth

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 13 | الدوران اليومي: السماء تدور 15° في الساعة | Diurnal rotation: the sky turns 15° an hour | السماء كلها تدور حول القطب 15.04° كل ساعة نجمية، والنجوم تشرق من الشرق وتغرب في الغرب. | Diurnal motion — 15.04°/hour — https://en.wikipedia.org/wiki/Diurnal_motion |
| 14 | الفصول وميل المحور | Seasons and axial tilt | الفصول ليست بسبب البعد عن الشمس (الأرض أقرب في يناير) بل بسبب الميل: 23.44° تجعل زاوية سقوط الضوء تتغيّر. | Season — axial tilt and the subsolar point — https://en.wikipedia.org/wiki/Season |
| 15 | الأنالما: شكل ٨ في السماء | The analemma: a figure eight in the sky | لو صوّرت الشمس كل يوم في نفس الساعة من نفس المكان سنة كاملة تحصل على شكل ٨: بسبب ميل المحور واختلاف سرعة الأرض في مدارها. | Equation of time — components and range — https://en.wikipedia.org/wiki/Equation_of_time |
| 16 | أطوار القمر: الشكل من الهندسة | Moon phases: the shape from geometry | نصف القمر مضاء دائمًا، والذي يتغيّر هو الزاوية التي نراه منها. النسبة المضاءة = (1 − cos الاستطالة)/2. | Lunar phase — illuminated fraction (1 − cos E)/2 — https://en.wikipedia.org/wiki/Lunar_phase |
| 17 | الترجرج: القمر يهزّ رأسه | Libration: the Moon nods and sways | القمر يدور حول نفسه بنفس زمن دورانه حول الأرض، فيُظهر وجهًا واحدًا. لكن مداره شبه بيضاوي، فيظهر لنا 59% من سطحه لا 50%. | Lunar libration — 59% of the surface visible — https://en.wikipedia.org/wiki/Libration |
| 18 | كسوف الشمس: مخروط الظل | A solar eclipse: the shadow cone | القمر أصغر من الشمس 400 مرة وأقرب منها 400 مرة، لذلك يغطيها تمامًا. لكن ظله الكامل على الأرض لا يتجاوز 270 كم عرضًا. | Solar eclipse — umbra geometry and annular case — https://en.wikipedia.org/wiki/Solar_eclipse |
| 19 | خسوف القمر: ظل الأرض | A lunar eclipse: Earth shadow | خسوف القمر يحدث عندما يدخل القمر ظل الأرض. ظل الأرض أكبر من القمر، فالخسوف الكلي يستمر ساعة أو أكثر بخلاف كسوف الشمس. | Lunar eclipse — umbra radius at the Moon — https://en.wikipedia.org/wiki/Lunar_eclipse |
| 20 | لماذا لا يحدث الكسوف كل شهر؟ | Why is there not an eclipse every month? | مدار القمر مائل 5.145° عن مدار الأرض، فمعظم الأشهر يمر فوق ظل الأرض أو تحته. الكسوف يحدث فقط قرب العقدتين. | Eclipse season — lunar orbital inclination 5.145° — https://en.wikipedia.org/wiki/Eclipse_season |
| 21 | المد والجزر: قوة تفاضلية | Tides: a differential force | المد ليس جاذبية القمر وحدها، بل الفرق بين جاذبيته على الوجه القريب والبعيد: قوة تفاضلية تتناسب مع 1/المسافة³. | Tide — differential force ∝ 1/d³ — https://en.wikipedia.org/wiki/Tide |
| 22 | القمر يبتعد 3.8 سم كل سنة | The Moon recedes 3.8 cm a year | المد يجذب الأرض فيتقدّم دورانها على القمر، فيأخذ القمر طاقة ويبتعد 3.8 سم سنويًا، واليوم يطول 1.7 مللي ثانية كل قرن. | Lunar laser ranging — 3.8 cm/yr recession — https://en.wikipedia.org/wiki/Lunar_Laser_Ranging_experiment |
| 23 | طول النهار: زاوية ساعة الشروق | Day length: the sunrise hour angle | طول النهار = 2 × زاوية ساعة الشروق / 15، وزاوية الساعة تُحسب من cos H = −tan φ tan δ. لذلك يعتمد على خط العرض وميل الشمس معًا. | Sunrise equation — cos H₀ = −tan φ tan δ — https://en.wikipedia.org/wiki/Sunrise_equation |
| 24 | الشفق: ثلاث درجات قبل الظلام | Twilight: three grades before dark | الشفق المدني حتى −6°، والبحري حتى −12°، والفلكي حتى −18°. بعدها لا يبقى من ضوء الشمس شيء يُرى. | Twilight — civil/nautical/astronomical −6°, −12°, −18° — https://en.wikipedia.org/wiki/Twilight |
| 25 | الحجم الزاوي للقمر والقمر العملاق | The Moon angular size and the supermoon | القمر يبدو أكبر عند الحضيض (نحو 33′ قوسية) وأصغر عند الأوج (29′): فرق 14%، وهو ما يسمّى القمر العملاق. | Angular diameter — 2·arctan(R/d) — https://en.wikipedia.org/wiki/Angular_diameter |
| 26 | الشمس تشرق من مكان مختلف كل أسبوع | The Sun rises somewhere new every week | في الاعتدال تشرق الشمس من الشرق تمامًا (90°)، وفي يونيو تميل شمالًا (نحو 62° في القاهرة)، وفي ديسمبر جنوبًا (118°). | Sunrise azimuth — cos A = sin δ / cos φ — https://en.wikipedia.org/wiki/Sunrise_equation |

## المجموعة الشمسية — The solar system

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 27 | قانون كبلر الأول: المدار قطع ناقص | Kepler first law: orbits are ellipses | الكوكب يدور في قطع ناقص والشمس في إحدى بؤرتيه، لا في المركز. الشذوذ e يقيس كم يبتعد القطع عن الدائرة. | Kepler laws — ellipse with the Sun at a focus — https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion |
| 28 | قانون كبلر الثاني: مساحات متساوية في أزمنة متساوية | Kepler second law: equal areas in equal times | الكوكب يقطع مساحة متساوية في زمن متساوٍ، فيكون أسرع عند الحضيض وأبطأ عند الأوج: هذا هو حفظ الزخم الزاوي. | Kepler second law — equal areas, conservation of angular momentum — https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion |
| 29 | قانون كبلر الثالث: P² ∝ a³ | Kepler third law: P² ∝ a³ | مربع الدورة يتناسب مع مكعب نصف المحور الأكبر. بالسنين والوحدات الفلكية يكون P² = a³ بلا أي ثابت. | Kepler third law — P² = a³ in years and AU — https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion |
| 30 | العناصر المدارية الستة | The six orbital elements | ستة أرقام تصف أي مدار: a و e (الشكل والحجم)، i و Ω (ميل المستوى واتجاهه)، ω (اتجاه الحضيض)، و M (الموقع الآن). | Orbital elements — the six Keplerian parameters — https://en.wikipedia.org/wiki/Orbital_elements |
| 31 | معادلة كبلر: الحل بالتكرار | Kepler equation: the iterative solution | M = E − e sin E لا تُحل جبريًا. نيوتن يحلها في 3–5 تكرارات، وكل تكرار يقلل الخطأ تربيعيًا. | Kepler equation — Newton iteration — https://en.wikipedia.org/wiki/Kepler%27s_equation |
| 32 | نقل هوهمان وحساب Δv | Hohmann transfer and delta-v | أرخص انتقال بين مدارين دائريين هو قطع ناقص مماس لهما: حرفان فقط (Δv₁ ثم Δv₂) ونصف مدار زمنًا. | Hohmann transfer orbit — delta-v and transfer time — https://en.wikipedia.org/wiki/Hohmann_transfer_orbit |
| 33 | سرعة الإفلات | Escape velocity | سرعة الإفلات من جسم = √(2GM/R)، وهي أعلى من سرعة المدار الدائري بـ √2. للأرض 11.2 كم/ث، وللقمر 2.4، وللشمس 618. | Escape velocity — √(2GM/R) — https://en.wikipedia.org/wiki/Escape_velocity |
| 34 | التراجع: المريخ يمشي إلى الخلف | Retrograde motion: Mars walks backwards | المريخ لا يتراجع فعلًا: الأرض في مدار أسرع فتلحق به وتمرّه، فيبدو مساره في السماء حلقة صغيرة. | Apparent retrograde motion — geometric explanation — https://en.wikipedia.org/wiki/Apparent_retrograde_motion |
| 35 | حد روش: لماذا تتفكك المذنبات | The Roche limit: why comets fall apart | الجسم المتماسك بجاذبيته فقط يتفكك داخل حد روش: d = R(2ρM/ρm)^(1/3). أقل من ذلك، يغلب المد على تماسكه. | Roche limit — d = R(2ρM/ρm)^(1/3) — https://en.wikipedia.org/wiki/Roche_limit |
| 36 | الدوران المتزامن: لماذا نرى وجهًا واحدًا | Tidal locking: why one face only | القمر يدور حول نفسه في نفس زمن دورانه حول الأرض، فيُظهر وجهًا واحدًا. هذا ليس صدفة بل نتيجة كبح المد. | Tidal locking — spin-orbit synchronisation — https://en.wikipedia.org/wiki/Tidal_locking |
| 37 | نقاط لاغرانج الخمس | The five Lagrange points | خمس نقاط يدور فيها جسم صغير مع جسمين كبيرين بنفس الدورة. L1 و L2 على بعد نحو 1% من المسافة، و L4 و L5 يصنعان مثلثًا متساوي الأضلاع. | Lagrange point — L4/L5 stability for mass ratio > 24.96 — https://en.wikipedia.org/wiki/Lagrange_point |
| 38 | الشهر الاقتراني والنجمي | Synodic and sidereal month | القمر يكمل دورة بالنسبة للنجوم في 27.32 يومًا، وبالنسبة للشمس في 29.53 يومًا: الفرق لأن الأرض تحركت حول الشمس. | Synodic period — 1/S = 1/P − 1/E — https://en.wikipedia.org/wiki/Orbital_period |

## الجاذبية والمدارات — Gravity and orbits

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 39 | قانون نيوتن: التفاحة والقمر | Newton law: the apple and the Moon | القوة تتناسب عكسيًا مع مربع المسافة. عند مدار القمر تكون الجاذبية أضعف 3600 مرة من سطح الأرض، وهو 60² — وهذا ما أثبت أن السبب واحد. | Newton law of universal gravitation — inverse square — https://en.wikipedia.org/wiki/Newton%27s_law_of_universal_gravitation |
| 40 | مركز الكتلة: لا يدور جسم حول جسم | The barycenter: nothing orbits nothing | الجسمان يدوران حول مركز كتلتهما المشترك. للأرض والقمر المركز داخل الأرض، ولبلوتو وشارون المركز في الفضاء بينهما. | Barycenter — mass ratio sets the radii — https://en.wikipedia.org/wiki/Barycenter_(astronomy) |
| 41 | vis-viva: السرعة في أي نقطة | Vis-viva: speed anywhere on an orbit | v² = GM(2/r − 1/a). معادلة واحدة تعطي السرعة عند أي بعد، دائريًا كان المدار أم قطعًا ناقصًا أم مذنّبًا هاربًا. | Vis-viva equation — v² = GM(2/r − 1/a) — https://en.wikipedia.org/wiki/Vis-viva_equation |
| 42 | المدار الدائري: السرعة والدورة | A circular orbit: speed and period | كل ارتفاع له سرعة واحدة فقط: v = √(GM/r). محطة الفضاء على 400 كم تحتاج 7.67 كم/ث، والمدار الجغرافي على 35,786 كم يحتاج 3.07 كم/ث و24 ساعة. | Circular orbit — v = √(GM/r), T = 2π√(r³/GM) — https://en.wikipedia.org/wiki/Circular_orbit |
| 43 | الطاقة المدارية: دائرة أم قطع ناقص أم هروب | Orbital energy: circle, ellipse or escape | الطاقة الكلية تحدد شكل المدار: سالبة = مربوط (دائرة أو قطع ناقص)، صفر = قطع مكافئ، موجبة = قطع زائد ولا عودة. | Specific orbital energy — E = v²/2 − μ/r — https://en.wikipedia.org/wiki/Specific_orbital_energy |
| 44 | الدورة مقابل نصف القطر | Period versus radius | من 400 كم (92 دقيقة) إلى القمر (27.3 يومًا): الدورة تزيد مع r^(3/2). كل مضاعفة للمسافة تعني 2.83 ضعفًا في الزمن. | Orbital period — T = 2π√(r³/μ) — https://en.wikipedia.org/wiki/Orbital_period |
| 45 | انتفاخ الأرض يلفّ المدار | Earth bulge twists the orbit | الأرض ليست كرة: انتفاخها الاستوائي (J₂) يسبب تراوحًا بطيئًا لمستوى المدار. عند الميل 98° يصبح التراوح درجة يوميًا: مدار متزامن مع الشمس. | Nodal precession — J₂ perturbation — https://en.wikipedia.org/wiki/Nodal_precession |
| 46 | ثلاثة أجسام: الفوضى | Three bodies: chaos | جسمان لهما حل مغلق. ثلاثة أجسام لا. فرق واحد في المليون في البداية يعطي مسارًا مختلفًا تمامًا بعد فترة. | Three-body problem — sensitive dependence on initial conditions — https://en.wikipedia.org/wiki/Three-body_problem |
| 47 | كرة هيل: إلى أي مدى يحكم القمر؟ | The Hill sphere: how far does a moon rule? | الجسم التابع يسيطر داخل كرة نصف قطرها r ≈ a(m/3M)^(1/3). كرة هيل للأرض 1.5 مليون كم، والقمر على 0.38 مليون: داخل الحد بأمان. | Hill sphere — r ≈ a(m/3M)^(1/3) — https://en.wikipedia.org/wiki/Hill_sphere |
| 48 | الخروج من المجموعة الشمسية | Leaving the solar system | من مدار الأرض تحتاج 42.1 كم/ث لمغادرة الشمس، ولديك 29.8 بالفعل: المطلوب 12.3 كم/ث إضافية بلا مساعدة الجاذبية. | Gravity assist — heliocentric speed change without fuel — https://en.wikipedia.org/wiki/Gravity_assist |

## الضوء والتلسكوبات — Light and telescopes

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 49 | الطيف الكهرومغناطيسي | The electromagnetic spectrum | الضوء المرئي شريحة ضيقة بين 380 و750 نانومتر. كل ما نعرفه عن الكون يأتي عبر هذا الطيف الواسع: راديوهات وأشعة جاما. | Electromagnetic spectrum — c = λν and E = hc/λ — https://en.wikipedia.org/wiki/Electromagnetic_spectrum |
| 50 | الجسم الأسود: قانون بلانك | Blackbody radiation: the Planck law | كل جسم له طيف محدد الشكل يعتمد على درجة حرارته فقط. الشمس (5772 كلفن) تصدر ذروتها عند 502 نانومتر، أي أخضر في العين. | Planck law — spectral radiance of a blackbody — https://en.wikipedia.org/wiki/Planck%27s_law |
| 51 | قانون فين: الحرارة من اللون | Wien law: temperature from colour | ذروة الطيف تتناسب عكسيًا مع الحرارة: λ_max = 2.898×10⁶ / T نانومتر. نجم أزرق 30,000 كلفن، والشمس 5772. | Wien displacement law — λ_max·T = 2.898×10⁻³ m·K — https://en.wikipedia.org/wiki/Wien%27s_displacement_law |
| 52 | شتيفان-بولتزمان: اللمعان من الحرارة | Stefan-Boltzmann: luminosity from temperature | الطاقة المنبعثة تتناسب مع T⁴ والمساحة: L = 4πR²σT⁴. مضاعفة نصف القطر تضاعف اللمعان 4 مرات، ومضاعفة الحرارة 16 مرة. | Stefan-Boltzmann law — L = 4πR²σT⁴ — https://en.wikipedia.org/wiki/Stefan%E2%80%93Boltzmann_law |
| 53 | مقياس القدر: كل 5 أقدار = 100 ضعف | The magnitude scale: five steps, 100 times | الفرق 5 أقدار يعني فرق 100 ضعف في التدفق، والقدر الأصغر ألمع (بسبب ترتيب هيبارخوس القديم). | Magnitude (astronomy) — Pogson ratio 100^(1/5) — https://en.wikipedia.org/wiki/Magnitude_(astronomy) |
| 54 | التدفق واللمعان: التربيع العكسي | Flux and luminosity: the inverse square | اللمعان صفة النجم، والتدفق ما يصل إلينا: F = L/(4πd²). مضاعفة المسافة تعني ربع الضوء. | Flux — F = L/(4πd²) — https://en.wikipedia.org/wiki/Flux |
| 55 | حد دوز: قدرة الفصل | The Dawes limit: resolving power | أصغر زاوية يفصلها تلسكوب = 116/D ثانية قوسية (D بالمليمتر). 100 مم تفصل 1.16″، و200 مم تفصل 0.58″. | Dawes limit — 116/D arcseconds — https://en.wikipedia.org/wiki/Dawes%27_limit |
| 56 | قرص إيري: لماذا لا يكون النجم نقطة | The Airy disk: why a star is not a point | الحيود يجعل كل نجم قرصًا صغيرًا محاطًا بحلقات. قطر أول حلقة مظلمة = 2.44λ/D راديان. | Airy disk — first minimum at 1.22λ/D — https://en.wikipedia.org/wiki/Airy_disk |
| 57 | الزيغ الكروي واللوني | Spherical and chromatic aberration | المرآة الكروية تجمع الأشعة الطرفية أقرب من المركزية، فتتكوّن بقعة بدل نقطة. المرآة القطعية تُصلح ذلك. | Spherical aberration — longitudinal focus shift — https://en.wikipedia.org/wiki/Spherical_aberration |
| 58 | البصريات المكيّفة: تصحيح الهواء | Adaptive optics: correcting the air | الغلاف الجوي يشوّه مقدمة الموجة. مرآة مشوّهة آلاف المرات في الثانية تعيدها مستوية، فيقترب التلسكوب من حده النظري. | Adaptive optics — Strehl ratio and r₀ — https://en.wikipedia.org/wiki/Adaptive_optics |
| 59 | التداخل: مسافة بدل قطر | Interferometry: distance instead of diameter | تلسكوبان متباعدان يفصلان تفصيلًا يعادل تلسكوبًا واحدًا قطره المسافة بينهما: θ = λ/B. | Astronomical interferometry — resolution λ/B — https://en.wikipedia.org/wiki/Astronomical_interferometer |
| 60 | خطوط الطيف: بصمة العنصر | Spectral lines: the fingerprint of an element | كل عنصر يمتص ويصدر أطوالًا موجية محددة. سلسلة بالمر للهيدروجين: 656.3 و486.1 و434.0 و410.2 نانومتر. | Balmer series — Rydberg formula — https://en.wikipedia.org/wiki/Balmer_series |
| 61 | الانزياح الأحمر: الحركة تُطيل الموجة | Redshift: motion stretches the wave | z = Δλ/λ₀. كلما ابتعد الجسم طالت موجاته. مجرة بـ z = 0.1 تبتعد 30,000 كم/ث تقريبًا. | Redshift — z = Δλ/λ₀ and v = cz — https://en.wikipedia.org/wiki/Redshift |
| 62 | القدر المحدّ لرصدك | Your limiting magnitude | قاعدة تقريبية: كل مضاعفة في القطر تعطي 1.5 قدر، والسماء المظلمة تعطي قدرًا ونصفًا إضافيًا. | Limiting magnitude — aperture and sky brightness — https://en.wikipedia.org/wiki/Limiting_magnitude |

## النجوم — Stars

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 63 | مخطط HR: خريطة النجوم | The HR diagram: a map of stars | لو وضعنا كل نجم على رسم بين حرارته ولمعانه، تجمّع 90% منهم على خط واحد: النسق الرئيسي. | Hertzsprung-Russell diagram — https://en.wikipedia.org/wiki/Hertzsprung%E2%80%93Russell_diagram |
| 64 | الأصناف الطيفية: من O إلى M | Spectral classes: O to M | الترتيب OBAFGKM من الأسخن إلى الأبرد. كل صنف له درجة حرارة ولون وخطوط طيف مميّزة. | Stellar classification — OBAFGKM temperature ranges — https://en.wikipedia.org/wiki/Stellar_classification |
| 65 | الكتلة تحدد كل شيء | Mass decides everything | اللمعان يتناسب مع الكتلة أسّ 3.5 تقريبًا: نجمة كتلتها 10 أضعاف الشمس ألمع منها 3000 مرة. | Mass-luminosity relation — L ∝ M^3.5 — https://en.wikipedia.org/wiki/Mass%E2%80%93luminosity_relation |
| 66 | كم يعيش النجم؟ | How long does a star live? | العمر ≈ 10 مليارات سنة × (الكتلة)^−2.5. الشمس 10 مليارات، ونجم 10 كتل شمسية 30 مليونًا فقط. | Stellar evolution — main-sequence lifetime — https://en.wikipedia.org/wiki/Stellar_evolution |
| 67 | الاندماج: 0.7% تصبح ضوءًا | Fusion: 0.7% becomes light | أربع ذرات هيدروجين تندمج في نواة هيليوم أخف بـ 0.7%. الفرق يخرج طاقة: 26.7 MeV لكل تفاعل، وتُحسب من E=mc². | Proton-proton chain — 0.7% mass defect, 26.7 MeV — https://en.wikipedia.org/wiki/Proton%E2%80%93proton_chain |
| 68 | لماذا النسق الرئيسي خط واحد؟ | Why is the main sequence a line? | النجم في النسق الرئيسي يوازن بين جاذبيته وضغط إشعاعه. هذا التوازن يفرض علاقة واحدة بين الكتلة والحرارة واللمعان، فتقع كل النجوم على خط. | Hydrostatic equilibrium and the main sequence — https://en.wikipedia.org/wiki/Main_sequence |
| 69 | العمالقة والأقزام البيض | Giants and white dwarfs | نجمان بنفس الحرارة قد يختلف لمعانهما ألف مرة لأن نصف قطرهما مختلف: L ∝ R²T⁴. هذا هو الفرق بين العملاق والقزم. | White dwarf — Earth-sized core of a Sun-mass star — https://en.wikipedia.org/wiki/White_dwarf |
| 70 | المستعر الأعظم: شمعة قياسية | A supernova: a standard candle | المستعر من النوع Ia يبلغ قدرًا مطلقًا −19.3 دائمًا تقريبًا. لهذا يكشف مسافة أي مجرة يظهر فيها. | Type Ia supernova — standard candle at M ≈ −19.3 — https://en.wikipedia.org/wiki/Type_Ia_supernova |
| 71 | النجوم النابضة: منارة بحجم مدينة | Pulsars: a lighthouse the size of a city | نجم نيوتروني نصف قطره 10 كم وكتلته كالشمس، يدور في أجزاء من الثانية ويرسل نبضات منتظمة كالمنارة. | Pulsar — neutron star spin and light cylinder — https://en.wikipedia.org/wiki/Pulsar |
| 72 | الثقب الأسود: أفق الحدث | A black hole: the event horizon | نصف قطر شفارتزشيلد = 2GM/c². للأرض 9 مم، وللشمس 3 كم، ولثقب كتلته مليار شمس يساوي حجم النظام الشمسي. | Schwarzschild radius — r_s = 2GM/c² — https://en.wikipedia.org/wiki/Schwarzschild_radius |
| 73 | النجوم المزدوجة: كيف نزن النجوم؟ | Binary stars: how stars are weighed | قانون كبلر الثالث بصيغته الكاملة: M₁ + M₂ = a³/P² (بالشمس والسنة والوحدة الفلكية). كل كتلة نجمية في الفلك تقريبًا جاءت من مدار. | Binary star — Kepler third law gives stellar masses — https://en.wikipedia.org/wiki/Binary_star |
| 74 | التزيح: المسافة من حركة سنوية | Parallax: distance from an annual wobble | قِس إزاحة النجم على خلفية بعيدة عند طرفَي مدار الأرض، تحصل على المسافة: d = 1/p بالفرستك، حيث p بالثانية القوسية. | Stellar parallax — d = 1/p parsecs — https://en.wikipedia.org/wiki/Stellar_parallax |

## المجرات وعلم الكون — Galaxies and cosmology

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 75 | بنية مجرتنا: قرص وأذرع ومركز | The Milky Way: disk, arms and centre | الشمس على بعد 8 كيلوفرستك من المركز، وتدور حوله في 225 مليون سنة. القرص قطره 30 كيلوفرستك وسمكه 300 فرستك فقط. | Milky Way — 8 kpc to the centre, 225 Myr orbit — https://en.wikipedia.org/wiki/Milky_Way |
| 76 | أنواع المجرات: شوكة هابل | Galaxy types: the Hubble fork | بيضاوية (E0–E7) وحلزونية (Sa–Sc) وحلزونية قضيبية (SBa–SBc) وغير منتظمة. هذا الترتيب شكلي لا تطوري. | Galaxy morphological classification — Hubble sequence — https://en.wikipedia.org/wiki/Galaxy_morphological_classification |
| 77 | قانون هابل: التمدد | Hubble law: the expansion | v = H₀·d. المجرة على بعد 100 ميجا فرستك تبتعد 6,740 كم/ث عند H₀ = 67.4. | Hubble law — v = H₀d — https://en.wikipedia.org/wiki/Hubble%27s_law |
| 78 | سلم المسافات الكونية | The cosmic distance ladder | التزيح للقريب، القيفاويات للبعيد، المستعرات Ia للأبعد، الانزياح الأحمر للأقصى. كل درجة تُعاير بالتي تحتها. | Cosmic distance ladder — overlapping methods — https://en.wikipedia.org/wiki/Cosmic_distance_ladder |
| 79 | القيفاويات: ساعة وشمعة معًا | Cepheids: clock and candle at once | نجم نابض دورته تحدد لمعانه: M = −2.81 log₁₀P − 1.43. قِس الدورة تعرف اللمعان، قِس السطوع تعرف المسافة. | Cepheid variable — Leavitt law period-luminosity relation — https://en.wikipedia.org/wiki/Cepheid_variable |
| 80 | منحنى الدوران: مادة مفقودة | The rotation curve: missing matter | سرعة النجوم في أطراف المجرة تبقى ثابتة، بينما يجب أن تنخفض. يعني ذلك كتلة لا نراها موزعة في هالة واسعة. | Galaxy rotation curve — flat curves imply dark matter — https://en.wikipedia.org/wiki/Galaxy_rotation_curve |
| 81 | الطاقة المظلمة: التمدد يتسارع | Dark energy: the expansion accelerates | المجرات البعيدة تبتعد أبطأ مما تتوقع من المسافة: التمدد كان أبطأ في الماضي ثم تسارع. السبب طاقة مظلمة تشكل 68%. | Dark energy — accelerating expansion, ΛCDM budget — https://en.wikipedia.org/wiki/Dark_energy |
| 82 | الخلفية الكونية: صورة الكون طفلًا | The cosmic microwave background: the infant universe | إشعاع منتظم من كل اتجاه بدرجة 2.725 كلفن وذروة 1.06 مم. هو ضوء الكون عند عمر 380,000 سنة، تمدّد فأصبح ميكروويفًا. | Cosmic microwave background — 2.725 K blackbody — https://en.wikipedia.org/wiki/Cosmic_microwave_background |
| 83 | خط زمن الانفجار الكبير | The Big Bang timeline | من زمن بلانك (10⁻⁴³ ثانية) إلى اليوم (13.8 مليار سنة) على محور لوغاريتمي: كل حدث مهم له لحظته. | Chronology of the universe — temperature versus time — https://en.wikipedia.org/wiki/Chronology_of_the_universe |
| 84 | مفارقة أولبرز: لماذا الليل مظلم؟ | Olbers paradox: why is the night dark? | في كون لا نهائي وقديم وثابت، كل خط نظر ينتهي عند سطح نجم، فيجب أن تكون السماء لامعة كسطح الشمس. ليست كذلك لأن الكون له عمر محدود ويتمدد. | Olbers paradox — finite age and expansion — https://en.wikipedia.org/wiki/Olbers%27s_paradox |
| 85 | زمن الرجوع: كل رصد ماضٍ | Lookback time: every observation is the past | مجرة على z = 1 تُرى كما كانت قبل 7.9 مليار سنة، والضوء قطع مسافة 11 مليار سنة ضوئية في كون يتمدد. | Lookback time — cosmological integral — https://en.wikipedia.org/wiki/Lookback_time |
| 86 | مقاييس المجرات | Galaxy scales | من مجرة قزمة فيها مليون نجم إلى M87 فيها تريليون: الكتلة تتراوح مليار مرة، ونصف القطر ألف مرة. | Galaxy — mass and size ranges — https://en.wikipedia.org/wiki/Galaxy |

## ممارسة الرصد — Observing practice

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 87 | سطوع السماء ومقياس بورتل | Sky brightness and the Bortle scale | من 22 قدر/ثانية قوسية² في الصحراء إلى 17 في وسط المدينة: 5 أقدار تعني 100 ضعف في سطوع السماء. | Bortle scale — sky brightness classes 1 to 9 — https://en.wikipedia.org/wiki/Bortle_scale |
| 88 | الرؤية والشفافية | Seeing and transparency | الرؤية هي حِدّة الصورة (1–3 ثانية قوسية عادة)، والشفافية هي نقاء الهواء. الأولى تحدد التفصيل، والثانية تحدد القدر المحدّ. | Astronomical seeing — FWHM in arcseconds — https://en.wikipedia.org/wiki/Astronomical_seeing |
| 89 | مجال الرؤية والتكبير | Field of view and magnification | التكبير = البعد البؤري للتلسكوب ÷ البعد البؤري للعدسة. وحدقة الخروج = قطر المرآة ÷ التكبير، ويجب ألا تتجاوز 7 مم. | Exit pupil and magnification — aperture over magnification — https://en.wikipedia.org/wiki/Exit_pupil |
| 90 | التعريض ونسبة الإشارة إلى الضجيج | Exposure and signal-to-noise | الإشارة تزيد خطيًا مع الزمن، والضجيج الجذري يزيد بجذر الزمن. لذلك SNR ∝ √t: أربعة أضعاف الزمن تعطي ضعف النقاء فقط. | Signal-to-noise ratio — Poisson noise and stacking — https://en.wikipedia.org/wiki/Signal-to-noise_ratio |
| 91 | المقياس اللوحي: ثانية قوسية لكل بكسل | Plate scale: arcseconds per pixel | المقياس = 206265 × حجم البكسل ÷ البعد البؤري. بكسل 3.76 ميكرون على 1200 مم يعطي 0.65″/بكسل. | Plate scale — 206265 × pixel / focal length — https://en.wikipedia.org/wiki/Plate_scale |
| 92 | التتبع والتوجيه | Tracking and guiding | السماء تدور 15 ثانية قوسية في الثانية عند خط الاستواء السماوي، فتعريض 30 ثانية بلا تتبع يعطي خطًا بطول 451 ثانية قوسية. | Astrophotography — sidereal tracking rate 15″/s — https://en.wikipedia.org/wiki/Astrophotography |
| 93 | المرشّحات: أي ضوء تتركه يدخل | Filters: choosing which light gets in | نظام UBVRI يقيس الضوء في خمسة نطاقات: U 365 و B 445 و V 551 و R 658 و I 806 نانومتر. | Photometric system — UBVRI effective wavelengths — https://en.wikipedia.org/wiki/Photometric_system |
| 94 | أساسيات التصوير الفلكي | Astrophotography basics | نسبة الإشارة إلى الضجيج تتناسب مع √(عدد الإطارات): 100 إطار تعطي عشرة أضعاف نسبة إطار واحد. | Signal-to-noise ratio — stacking and √N — https://en.wikipedia.org/wiki/Signal-to-noise_ratio |
| 95 | كتالوجا ميسييه وNGC | Messier and NGC catalogues | ميسييه 110 أجرام مرتبة حسب موقعها في السماء، وNGC نحو 7840 جرمًا. | Messier catalogue — 110 objects — https://en.wikipedia.org/wiki/Messier_object |
| 96 | تخطيط جلسة رصد | Planning an observing session | ساعات الجرم فوق الأفق = 2 × arccos(−tan φ · tan δ) ÷ 15، وهذه الساعات تحدد ما يمكنك رصده فعلًا في ليلتك. | Circumpolar star — hour angle and visibility — https://en.wikipedia.org/wiki/Circumpolar_star |
| 97 | القفز بين النجوم | Star hopping | مجال الرؤية في المنظار 5°، وفي التلسكوب 1°. القفز يعني عبور هذه الحقول واحدًا بعد واحد. | Star hopping — star atlas technique — https://en.wikipedia.org/wiki/Star_hopping |

## الوقت والتقويم — Time and calendars

| # | المحطة | Station | ما تحسبه | المرجع |
|---|---|---|---|---|
| 98 | التاريخ اليولياني وUTC | Julian date and UTC | التاريخ اليولياني عدّاد أيام متصل: JD 2460000.5 يوافق منتصف ليل 23 فبراير 2023. | Julian day — continuous day count — https://en.wikipedia.org/wiki/Julian_day |
| 99 | المناطق الزمنية والتوقيت المحلي | Time zones and local time | كل 15 درجة طول تعني ساعة. القاهرة على 31° شرقًا تعني أن شمسها تسبق غرينتش بساعتين و4 دقائق بالتوقيت الشمسي. | Local mean time — longitude to hour angle — https://en.wikipedia.org/wiki/Local_mean_time |
| 100 | التقويم الهجري والأشهر القمرية | The Hijri calendar and lunar months | الشهر القمري 29.53059 يومًا، والسنة الهجرية 354.37 يومًا، أي أقصر من الشمسية بنحو 10.9 يوم. | Islamic calendar — synodic month and 30-year cycle — https://en.wikipedia.org/wiki/Islamic_calendar |
