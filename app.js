if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

const arabCountries = [
  { name: "مصر 🇪🇬", currency: "جنيه مصري", info: "تُلقب بأم الدنيا وتضم ثلث آثار العالم ونهر النيل العظيم." },
  { name: "السعودية 🇸🇦", currency: "ريال سعودي", info: "أرض الحرمين الشريفين وأكبر دولة عربية من حيث المساحة في آسيا." },
  { name: "الإمارات 🇦🇪", currency: "درهم إماراتي", info: "تشتهر بنهضتها العمرانية الحديثة وبرج خليفة أطول برج في العالم." },
  { name: "الكويت 🇰🇼", currency: "دينار كويتي", info: "تتميز بأبراجها الشهيرة وتاريخها البحري والتجاري العريق في الخليج." },
  { name: "قطر 🇶🇦", currency: "ريال قطري", info: "تشتهر بمتاحفها العالمية ومكتبة قطر الوطنية ونهضتها الثقافية." },
  { name: "الأردن 🇯🇴", currency: "دينار أردني", info: "تضم مدينة البتراء الوردية إحدى عجائب الدنيا السبع والبحر الميت." },
  { name: "المغرب 🇲🇦", currency: "درهم مغربي", info: "بلد الحضارة الأندلسية والأمازيغية وملتقى المحيط الأطلسي بالبحر المتوسط." },
  { name: "الجزائر 🇩🇿", currency: "دينار جزائري", info: "أكبر دولة عربية وإفريقية مساحةً وتُلقب ببلد المليون ونصف المليون شهيد." },
  { name: "تونس 🇹🇳", currency: "دينار تونسي", info: "تشتهر بمدينة القيروان التاريخية وجمال سواحلها على البحر المتوسط." },
  { name: "العراق 🇮🇶", currency: "دينار عراقي", info: "بلاد الرافدين ومهد أقدم الحضارات الإنسانية في التاريخ." },
  { name: "عُمان 🇴🇲", currency: "ريال عماني", info: "تتميز بطبيعتها الجبلية الساحرة وقلاعها التاريخية وكرم ضيافتها." },
  { name: "البحرين 🇧🇭", currency: "دينار بحريني", info: "لؤلؤة الخليج العربي وتشتهر بتاريخ صيد اللؤلؤ الطبيعي." },
  { name: "لبنان 🇱🇧", currency: "ليرة / دولار", info: "يُلقب بسويسرا الشرق ويشتهر بأشجار الأرز المعمرة وطبيعته الجبلية." },
  { name: "فلسطين 🇵🇸", currency: "دينار / شيكل", info: "أرض الرسالات وموطن المسجد الأقصى المبارك وأشجار الزيتون المباركة." },
  { name: "السودان 🇸🇩", currency: "جنيه سوداني", info: "ملتقى النيلين الأزرق والأبيض ويشتهر بكرم أهله وأهرامات البجراوية." },
  { name: "اليمن 🇾🇪", currency: "ريال يمني", info: "أصل العرب وتشتهر بأجود أنواع البن والعسل اليمني الأصيل." },
  { name: "ليبيا 🇱🇾", currency: "دينار ليبي", info: "تملك أطول ساحل عربي على البحر المتوسط وتضم آثار لبدة الكبرى." },
  { name: "سوريا 🇸🇾", currency: "ليرة سورية", info: "دمشق أقدم عاصمة مأهولة في التاريخ وتشتهر بالياسمين الدمشقي." }
];

const headerEl = document.querySelector('header');
if (headerEl && !document.getElementById('countryWelcome')) {
  const countryBar = document.createElement('div');
  countryBar.style.cssText = "margin-top:12px; display:flex; justify-content:center; align-items:center; gap:8px; flex-wrap:wrap;";
  const lbl = document.createElement('span');
  lbl.style.fontSize = '0.9rem';
  lbl.innerText = "🌍 اختر دولتك العربية:";
  countryBar.appendChild(lbl);
  const countrySelect = document.createElement('select');
  countrySelect.style.cssText = "padding:6px 12px; border-radius:20px; border:none; font-weight:bold; color:#0d7377; cursor:pointer;";
  arabCountries.forEach((c, index) => {
    const opt = document.createElement('option');
    opt.value = index;
    opt.innerText = c.name;
    countrySelect.appendChild(opt);
  });
  countrySelect.onchange = function() {
    const selected = arabCountries[this.value];
    localStorage.setItem('selectedCountryIdx', this.value);
    const curInput = document.getElementById('currencySelect');
    if (curInput) curInput.value = selected.currency;
    const welcomeEl = document.getElementById('countryWelcome');
    if (welcomeEl) welcomeEl.innerText = "أهلاً بأهلنا في " + selected.name + " — معلومة عن بلدك: " + selected.info;
  };
  countryBar.appendChild(countrySelect);
  const welcomeBanner = document.createElement('div');
  welcomeBanner.id = 'countryWelcome';
  welcomeBanner.style.cssText = "font-size:0.85rem; margin-top:8px; background:rgba(0,0,0,0.15); padding:6px 12px; border-radius:12px; display:inline-block;";
  headerEl.appendChild(countryBar);
  headerEl.appendChild(welcomeBanner);

  const savedCountry = localStorage.getItem('selectedCountryIdx') || 0;
  countrySelect.value = savedCountry;
  setTimeout(() => countrySelect.onchange(), 50);
}

const today = new Date();
const dateEl = document.getElementById('todayDate');
if (dateEl) {
  dateEl.innerText = today.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');
  if (btn) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function getUniqueItem(key, list) {
  if (!list || list.length === 0) return null;
  let seen = JSON.parse(localStorage.getItem('seen_' + key) || '[]');
  if (seen.length >= list.length) seen = [];
  let available = [];
  for (let i = 0; i < list.length; i++) {
    if (!seen.includes(i)) available.push(i);
  }
  const chosenIdx = available[Math.floor(Math.random() * available.length)];
  seen.push(chosenIdx);
  localStorage.setItem('seen_' + key, JSON.stringify(seen));
  return { item: list[chosenIdx], index: seen.length, total: list.length };
}

const refreshBtn = document.querySelector('#daily button.btn:not(.btn-outline)');
if (refreshBtn) refreshBtn.innerText = "✨ جرعة معرفة وبركة جديدة";

function refreshDailyCard() {
  if (typeof FAMILY_DB === 'undefined') return;
  const d = getUniqueItem('duas', FAMILY_DB.duas);
  const w = getUniqueItem('wisdoms', FAMILY_DB.wisdoms);
  const f = getUniqueItem('facts', FAMILY_DB.facts);
  const r = getUniqueItem('riddles', FAMILY_DB.riddles);

  if (d) document.getElementById('dailyDua').innerText = d.item + " (" + d.index + "/" + d.total + ")";
  if (w) document.getElementById('dailyWisdom').innerText = w.item;
  if (f) document.getElementById('dailyFact').innerText = f.item;
  if (r) {
    document.getElementById('dailyRiddle').innerText = r.item.q;
    const ansEl = document.getElementById('dailyRiddleAns');
    ansEl.innerText = "الإجابة: " + r.item.a;
    ansEl.style.display = 'none';
  }
}
refreshDailyCard();

function toggleRiddle() {
  const el = document.getElementById('dailyRiddleAns');
  if (el) el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function generateInfiniteQuiz() {
  const fb = document.getElementById('quizFeedback');
  const box = document.getElementById('quizOptions');
  if (!fb || !box) return;
  fb.innerText = "";
  box.innerHTML = "";
  let item;
  let badge = "";

  if (typeof FAMILY_DB !== 'undefined' && Math.random() < 0.65) {
    const res = getUniqueItem('quizzes', FAMILY_DB.quizzes);
    item = res.item;
    badge = " [سؤال " + res.index + " من " + res.total + "]";
  } else {
    const a = Math.floor(Math.random() * 35) + 5;
    const b = Math.floor(Math.random() * 25) + 3;
    const c = Math.floor(Math.random() * 9) + 2;
    const ans = (a + b) * c;
    const opts = [ans, ans + c + 2, ans - b + 1].sort(() => Math.random() - 0.5);
    item = {
      q: "تحدي الحساب السريع (توليد ذكي): ما ناتج (" + a + " + " + b + ") × " + c + " ؟",
      opts: opts.map(String),
      correct: opts.indexOf(ans)
    };
  }
  document.getElementById('quizQuestion').innerText = item.q + badge;
  item.opts.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'kid-option';
    b.innerText = opt;
    b.onclick = () => {
      fb.innerText = i === item.correct ? "🎉 أحسنت يا بطل! إجابة صحيحة وممتازة!" : "💡 حاول مرة أخرى يا بطل!";
      fb.style.color = i === item.correct ? "green" : "#d35400";
    };
    box.appendChild(b);
  });
}
generateInfiniteQuiz();

function nextStory() {
  if (typeof FAMILY_DB === 'undefined') return;
  const st = getUniqueItem('stories', FAMILY_DB.stories);
  if (st) {
    document.getElementById('storyTitle').innerText = st.item.t + " (" + st.index + "/" + st.total + ")";
    document.getElementById('storyBody').innerText = st.item.b;
  }
}
nextStory();

const kidTasks = ["حافظت على صلواتي", "رتبت غرفتي وألعابي", "قرأت قصة أو ذاكرت دروسي", "ساعدت أمي أو أبي في المنزل"];
let stars = 0;
const tasksBox = document.getElementById('kidTasksList');
if (tasksBox) {
  tasksBox.innerHTML = "";
  kidTasks.forEach(t => {
    const div = document.createElement('div');
    div.className = 'task-item';
    const span = document.createElement('span');
    span.innerText = t;
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline';
    btn.style.cssText = 'padding:4px 10px; font-size:0.85rem;';
    btn.innerText = 'أنجزتها ⭐';
    btn.onclick = function() {
      if (!this.disabled) {
        this.disabled = true;
        this.innerText = "رائع! +1 ⭐";
        this.style.background = "#f39c12";
        this.style.color = "#fff";
        stars++;
        document.getElementById('starsTotal').innerText = stars;
      }
    };
    div.appendChild(span);
    div.appendChild(btn);
    tasksBox.appendChild(div);
  });
}
const azkarCategories = {
  morning: {
    label: "🌅 أذكار الصباح (كاملة)",
    items: [
      { title: "آية الكرسي", text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.", target: 1 },
      { title: "سورة الإخلاص", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ هُوَ اللَّهُ أَحَدٌ ۞ اللَّهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", target: 3 },
      { title: "سورة الفلق", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", target: 3 },
      { title: "سورة الناس", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَٰهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ.", target: 3 },
      { title: "أصبحنا وأصبح الملك لله", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", target: 1 },
      { title: "اللهم بك أصبحنا", text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.", target: 1 },
      { title: "سيد الاستغفار", text: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.", target: 1 },
      { title: "اللهم إني أصبحت أشهدك", text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ.", target: 4 },
      { title: "اللهم ما أصبح بي من نعمة", text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", target: 1 },
      { title: "اللهم عافني في بدني", text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ.", target: 3 },
      { title: "حسبي الله لا إله إلا هو", text: "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", target: 7 },
      { title: "اللهم إني أسألك العفو والعافية", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", target: 1 },
      { title: "اللهم عالم الغيب والشهادة", text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", target: 1 },
      { title: "بسم الله الذي لا يضر مع اسمه شيء", text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", target: 3 },
      { title: "رضيت بالله رباً", text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيَّاً.", target: 3 },
      { title: "يا حي يا قيوم برحمتك أستغيث", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", target: 1 },
      { title: "أصبحنا على فطرة الإسلام", text: "أَصْبَحْنَا عَلَى فِطْرَةِ الإِسْلاَمِ، وَعَلَى كَلِمَةِ الإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", target: 1 },
      { title: "سبحان الله وبحمده (عدد خلقه)", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", target: 3 },
      { title: "اللهم إني أسألك علماً نافعاً", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً.", target: 1 },
      { title: "التهليل المضاعف", text: "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", target: 10 },
      { title: "سبحان الله وبحمده (100 مرة)", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", target: 100 },
      { title: "أستغفر الله وأتوب إليه (100 مرة)", text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.", target: 100 },
      { title: "الصلاة على النبي ﷺ", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", target: 10 }
    ]
  },
 evening: {
    label: "🌇 أذكار المساء (كاملة)",
    items: [
      { title: "آية الكرسي", text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.", target: 1 },
      { title: "سورة الإخلاص", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ هُوَ اللَّهُ أَحَدٌ ۞ اللَّهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُولَدْ ۞ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ.", target: 3 },
      { title: "سورة الفلق", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۞ مِن شَرِّ مَا خَلَقَ ۞ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۞ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۞ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ.", target: 3 },
      { title: "سورة الناس", text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ: قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۞ مَلِكِ النَّاسِ ۞ إِلَٰهِ النَّاسِ ۞ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۞ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۞ مِنَ الْجِنَّةِ وَالنَّاسِ.", target: 3 },
      { title: "أمسينا وأمسى الملك لله", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.", target: 1 },
      { title: "اللهم بك أمسينا", text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", target: 1 },
      { title: "سيد الاستغفار", text: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.", target: 1 },
      { title: "اللهم إني أمسيت أشهدك", text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لاَ إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ.", target: 4 },
      { title: "اللهم ما أمسى بي من نعمة", text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.", target: 1 },
      { title: "اللهم عافني في بدني", text: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ.", target: 3 },
      { title: "حسبي الله لا إله إلا هو", text: "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", target: 7 },
      { title: "اللهم إني أسألك العفو والعافية", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.", target: 1 },
      { title: "اللهم عالم الغيب والشهادة", text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ.", target: 1 },
      { title: "بسم الله الذي لا يضر مع اسمه شيء", text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", target: 3 },
      { title: "رضيت بالله رباً", text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيَّاً.", target: 3 },
      { title: "يا حي يا قيوم برحمتك أستغيث", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", target: 1 },
      { title: "أمسينا على فطرة الإسلام", text: "أَمْسَيْنَا عَلَى فِطْرَةِ الإِسْلاَمِ، وَعَلَى كَلِمَةِ الإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشْرِكِينَ.", target: 1 },
      { title: "أعوذ بكلمات الله التامات", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", target: 3 },
      { title: "التهليل المضاعف", text: "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", target: 10 },
      { title: "سبحان الله وبحمده (100 مرة)", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.", target: 100 },
      { title: "الصلاة على النبي ﷺ", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", target: 10 }
    ]
  },
  sleep: {
    label: "🌙 أذكار النوم والاستيقاظ",
    items: [
      { title: "آية الكرسي قبل النوم", text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ... (من قرأها لم يزل عليه من الله حافظ ولا يقربه شيطان حتى يصبح).", target: 1 },
      { title: "آمن الرسول (أواخر سورة البقرة)", text: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۞ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا...", target: 1 },
      { title: "باسمك ربي وضعت جنبي", text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", target: 1 },
      { title: "اللهم قني عذابك يوم تبعث عبادك", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", target: 3 },
      { title: "باسمك اللهم أموت وأحيا", text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", target: 1 },
      { title: "تسبيح النوم (33 / 33 / 34)", text: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34).", target: 1 },
      { title: "دعاء الاستيقاظ من النوم", text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", target: 1 }
    ]
  },
  family: {
    label: "🏡 أذكار البيت والأسرة",
    items: [
      { title: "دعاء الخروج من المنزل", text: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ.", target: 1 },
      { title: "دعاء دخول المنزل", text: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا.", target: 1 },
      { title: "تعويذ الأبناء والأطفال", text: "أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ.", target: 3 },
      { title: "دعاء صلاح الزوجين والذرية", text: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا.", target: 3 },
      { title: "دعاء البركة في الرزق والأهل", text: "اللَّهُمَّ أَكْثِرْ مَالِي وَوَلَدِي، وَبَارِكْ لِي فِيمَا أَعْطَيْتَنِي.", target: 3 }
    ]
  }
};
let currentAzkarCat = 'morning';
let tasbihCount = Number(localStorage.getItem('tasbihCount') || 0);

function incrementTasbih() {
  tasbihCount++;
  const el = document.getElementById('tasbihCounter');
  if (el) el.innerText = tasbihCount;
  localStorage.setItem('tasbihCount', tasbihCount);
  if (navigator.vibrate) navigator.vibrate(25);
}

function resetTasbih() {
  tasbihCount = 0;
  const el = document.getElementById('tasbihCounter');
  if (el) el.innerText = 0;
  localStorage.setItem('tasbihCount', 0);
}

function renderAzkarSection() {
  const azkarSection = document.getElementById('azkar');
  if (!azkarSection) return;
  azkarSection.innerHTML = "";

  const tasbihCard = document.createElement('div');
  tasbihCard.className = 'card tasbih-box';

  const tTitle = document.createElement('h2');
  tTitle.innerText = "📿 السبحة الإلكترونية الذكية";
  tasbihCard.appendChild(tTitle);

  const sel = document.createElement('select');
  sel.id = 'tasbihPhrase';
  sel.style.cssText = "padding:8px 14px; border-radius:10px; border:1px solid #ccc; font-size:1rem; margin:8px 0;";
  ["سبحان الله وبحمده", "أستغفر الله العظيم وأتوب إليه", "اللهم صلِّ وسلم على نبينا محمد", "لا إله إلا الله وحده لا شريك له", "الحمد لله رب العالمين", "لا حول ولا قوة إلا بالله"].forEach(txt => {
    const o = document.createElement('option');
    o.innerText = txt;
    sel.appendChild(o);
  });
  tasbihCard.appendChild(sel);

  const cntDiv = document.createElement('div');
  cntDiv.className = 'tasbih-count';
  cntDiv.id = 'tasbihCounter';
  cntDiv.innerText = tasbihCount;
  tasbihCard.appendChild(cntDiv);

  const subBtn = document.createElement('button');
  subBtn.className = 'tasbih-circle';
  subBtn.innerText = 'سبّح';
  subBtn.onclick = incrementTasbih;
  tasbihCard.appendChild(subBtn);

  tasbihCard.appendChild(document.createElement('br'));

  const rstBtn = document.createElement('button');
  rstBtn.className = 'btn btn-outline';
  rstBtn.style.cssText = "font-size:0.85rem; padding:6px 14px;";
  rstBtn.innerText = 'تصفير العدّاد';
  rstBtn.onclick = resetTasbih;
  tasbihCard.appendChild(rstBtn);

  azkarSection.appendChild(tasbihCard);

  const listCard = document.createElement('div');
  listCard.className = 'card';
  const lTitle = document.createElement('h2');
  lTitle.innerText = "🕌 حصن المسلم والأسرة (اختر القسم واضغط على الذكر للعدّ)";
  listCard.appendChild(lTitle);

  const tabsDiv = document.createElement('div');
  tabsDiv.style.cssText = "display:flex; gap:8px; flex-wrap:wrap; margin:12px 0;";
  Object.keys(azkarCategories).forEach(key => {
    const btn = document.createElement('button');
    btn.className = currentAzkarCat === key ? 'btn' : 'btn btn-outline';
    btn.style.cssText = "padding:6px 14px; font-size:0.9rem;";
    btn.innerText = azkarCategories[key].label;
    btn.onclick = () => {
      currentAzkarCat = key;
      renderAzkarSection();
    };
    tabsDiv.appendChild(btn);
  });
  listCard.appendChild(tabsDiv);

  azkarCategories[currentAzkarCat].items.forEach(z => {
    let rem = z.target;
    const itemDiv = document.createElement('div');
    itemDiv.className = 'zekr-item';
    itemDiv.style.cursor = 'pointer';
    const h3 = document.createElement('h3');
    h3.innerText = z.title;
    const p = document.createElement('p');
    p.innerText = z.text;
    const badge = document.createElement('span');
    badge.className = 'btn';
    badge.style.cssText = "padding:4px 12px; font-size:0.85rem; margin-top:8px; display:inline-block;";
    badge.innerText = "التكرار المتبقي: " + rem;
    itemDiv.onclick = () => {
      if (rem > 1) {
        rem--;
        badge.innerText = "التكرار المتبقي: " + rem;
      } else {
        rem = 0;
        badge.innerText = "✔️ تم بحمد الله";
        badge.style.background = "#27ae60";
      }
    };
    itemDiv.appendChild(h3);
    itemDiv.appendChild(p);
    itemDiv.appendChild(badge);
    listCard.appendChild(itemDiv);
  });

  azkarSection.appendChild(listCard);
}
renderAzkarSection();

let seenArticles = JSON.parse(localStorage.getItem('rafiq_seen_articles') || '[]');
const familySection = document.getElementById('family');

function renderFamilyFeed() {
  if (!familySection || typeof FAMILY_DB === 'undefined') return;
  familySection.innerHTML = "";

  const totalArts = FAMILY_DB.articles.length;
  if (seenArticles.length >= totalArts) {
    seenArticles = [];
  }

  let available = [];
  for (let i = 0; i < totalArts; i++) {
    if (!seenArticles.includes(i)) available.push(i);
  }

  available.sort(() => Math.random() - 0.5);
  const selectedIndices = available.slice(0, 3);
  seenArticles.push(...selectedIndices);
  localStorage.setItem('rafiq_seen_articles', JSON.stringify(seenArticles));

  const headerCard = document.createElement('div');
  headerCard.className = 'card';
  const h2 = document.createElement('h2');
  h2.innerText = "📚 مكتبة ومجتمع الأسرة (" + totalArts + " مقال ودليل)";
  const p = document.createElement('p');
  p.style.cssText = "color:#6c7a89; margin-bottom:10px;";
  p.innerText = "تمت قراءة " + seenArticles.length + " من أصل " + totalArts + " مقال (بدون تكرار):";
  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn btn-accent';
  nextBtn.innerText = '🔄 استكشف مقالات ونصائح جديدة';
  nextBtn.onclick = () => {
    renderFamilyFeed();
  };
  headerCard.appendChild(h2);
  headerCard.appendChild(p);
  headerCard.appendChild(nextBtn);
  familySection.appendChild(headerCard);

  selectedIndices.forEach(idx => {
    const art = FAMILY_DB.articles[idx];
    const c = document.createElement('div');
    c.className = 'card';
    const h3 = document.createElement('h3');
    h3.innerText = art.title;
    const pb = document.createElement('p');
    pb.innerText = art.body;
    c.appendChild(h3);
    c.appendChild(pb);
    familySection.appendChild(c);
  });
}
renderFamilyFeed();
const toolsSection = document.getElementById('tools');
if (toolsSection && !document.getElementById('goalAmount')) {
  const extraCalcCard = document.createElement('div');
  extraCalcCard.className = 'card';
  const ch2 = document.createElement('h2');
  ch2.innerText = "🎯 حاسبة خطة الادخار وتحقيق أهداف الأسرة";
  const cp = document.createElement('p');
  cp.style.cssText = "font-size:0.9rem; color:#6c7a89; margin-bottom:10px;";
  cp.innerText = "احسب كم تحتاج أن توفر شهرياً وأسبوعياً لتحقيق هدف للأسرة:";

  const fg1 = document.createElement('div');
  fg1.className = 'form-group';
  const l1 = document.createElement('label');
  l1.innerText = "المبلغ المطلوب توفيره:";
  const i1 = document.createElement('input');
  i1.type = 'number';
  i1.id = 'goalAmount';
  i1.placeholder = "مثال: 12000";
  fg1.appendChild(l1);
  fg1.appendChild(i1);

  const fg2 = document.createElement('div');
  fg2.className = 'form-group';
  const l2 = document.createElement('label');
  l2.innerText = "خلال كم شهر تريد تحقيق الهدف؟";
  const i2 = document.createElement('input');
  i2.type = 'number';
  i2.id = 'goalMonths';
  i2.placeholder = "مثال: 6";
  fg2.appendChild(l2);
  fg2.appendChild(i2);

  const cbtn = document.createElement('button');
  cbtn.className = 'btn';
  cbtn.innerText = "احسب خطة التوفير";
  cbtn.onclick = calcSavingsGoal;

  const cout = document.createElement('div');
  cout.className = 'budget-result';
  cout.id = 'savingsOutput';

  extraCalcCard.appendChild(ch2);
  extraCalcCard.appendChild(cp);
  extraCalcCard.appendChild(fg1);
  extraCalcCard.appendChild(fg2);
  extraCalcCard.appendChild(cbtn);
  extraCalcCard.appendChild(cout);
  toolsSection.insertBefore(extraCalcCard, toolsSection.firstChild);
}

function calcSavingsGoal() {
  const amt = Number(document.getElementById('goalAmount').value);
  const months = Number(document.getElementById('goalMonths').value);
  const cur = document.getElementById('currencySelect').value;
  const out = document.getElementById('savingsOutput');
  if (!amt || !months || months <= 0) {
    alert("يرجى إدخال المبلغ وعدد الأشهر بشكل صحيح");
    return;
  }
  const monthly = (amt / months).toFixed(1);
  const weekly = (amt / (months * 4)).toFixed(1);
  const daily = (amt / (months * 30)).toFixed(1);
  out.style.display = 'block';
  out.innerText = "💡 خطتك الذكية: تحتاج لتوفير " + monthly + " " + cur + " شهرياً، أو " + weekly + " " + cur + " أسبوعياً، أو " + daily + " " + cur + " فقط يومياً!";
}

function calculateBudget() {
  const inc = Number(document.getElementById('incomeInput').value);
  const exp = Number(document.getElementById('expenseInput').value);
  const cur = document.getElementById('currencySelect').value;
  const out = document.getElementById('budgetOutput');
  if (!inc || inc <= 0) {
    alert("يرجى إدخال الدخل الشهري أولاً");
    return;
  }
  const diff = inc - exp;
  out.style.display = 'block';
  out.innerText = diff >= 0
    ? "✅ وضعكم المالي جيد! يتبقى لديكم فائض شهري قدره " + diff + " " + cur
    : "⚠️ تنبيه: يوجد عجز بقيمة " + Math.abs(diff) + " " + cur + "! ننصح بمراجعة المصروفات الكمالية.";
}

let shopItems = JSON.parse(localStorage.getItem('familyShopList') || '["حليب طازج", "خبز", "فواكه وخضروات"]');
function renderShop() {
  const ul = document.getElementById('shoppingList');
  if (!ul) return;
  ul.innerHTML = "";
  shopItems.forEach((item, idx) => {
    const li = document.createElement('li');
    li.style.cssText = "display:flex; justify-content:space-between; padding:8px 10px; background:#f9fbfb; margin-bottom:6px; border-radius:8px;";
    const sp = document.createElement('span');
    sp.innerText = "✔️ " + item;
    const del = document.createElement('button');
    del.innerText = "حذف";
    del.style.cssText = "background:none; border:none; color:red; cursor:pointer; font-weight:bold;";
    del.onclick = () => {
      shopItems.splice(idx, 1);
      renderShop();
    };
    li.appendChild(sp);
    li.appendChild(del);
    ul.appendChild(li);
  });
  localStorage.setItem('familyShopList', JSON.stringify(shopItems));
}
function addShoppingItem() {
  const inp = document.getElementById('shoppingInput');
  if (inp && inp.value.trim()) {
    shopItems.push(inp.value.trim());
    inp.value = "";
    renderShop();
  }
}
renderShop();

function showLegal(type) {
  const box = document.getElementById('legalContent');
  if (!box) return;
  if (type === 'about') box.innerText = "من نحن: تطبيق رفيق الأسرة العربية منصة رقمية شاملة لخدمة الأسرة العربية في كل الدول العربية.";
  else if (type === 'privacy') box.innerText = "سياسة الخصوصية: نحن نحترم خصوصيتك؛ جميع بياناتك تُحفظ محلياً على جهازك فقط. نستخدم خدمات إعلانية متوافقة مع سياسات Google AdSense.";
  else box.innerText = "اتصل بنا: يسعدنا تواصلكم واقتراحاتكم لتطوير التطبيق عبر البريد الإلكتروني الرسمي للتطبيق.";
  switchTab('legal', null);
}
