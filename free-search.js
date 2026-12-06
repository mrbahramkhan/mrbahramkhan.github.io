/* Dua Finder — free search. Add before </body> in index.html, after the main <script>:
   <script src="free-search.js"></script>
   1) Local curated Quran duas (free, instant, works for every visitor)
   2) Optional Gemini free-tier fallback for questions the database can't match */
(function () {
  const DB = [
    { k: ['world','hereafter','good','everything','general','دنیا','آخرت','بھلائی'], arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar", translation_en: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.', translation_ur: 'اے ہمارے رب! ہمیں دنیا میں بھلائی دے، آخرت میں بھلائی دے اور ہمیں آگ کے عذاب سے بچا۔', source: 'Quran 2:201', when_to_recite: 'Any time; commonly after prayer.', context: 'Comprehensive dua for all good' },
    { k: ['exam','study','knowledge','learn','student','test','امتحان','علم','پڑھائی'], arabic: 'رَبِّ زِدْنِي عِلْمًا', transliteration: "Rabbi zidni 'ilma", translation_en: 'My Lord, increase me in knowledge.', translation_ur: 'اے میرے رب! میرے علم میں اضافہ فرما۔', source: 'Quran 20:114', when_to_recite: 'Before studying or an exam.', context: 'Dua for knowledge' },
    { k: ['exam','interview','presentation','nervous','ease','difficult','task','confidence','speech','آسانی','امتحان','انٹرویو'], arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', transliteration: 'Rabbi ishrah li sadri wa yassir li amri', translation_en: 'My Lord, expand my chest for me and make my task easy for me.', translation_ur: 'اے میرے رب! میرا سینہ کھول دے اور میرا کام آسان کر دے۔', source: 'Quran 20:25-26', when_to_recite: 'Before a demanding task.', context: 'Dua for ease and confidence' },
    { k: ['distress','anxiety','stress','sad','depression','trouble','hardship','worry','پریشانی','غم','مصیبت','ڈپریشن'], arabic: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', transliteration: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin', translation_en: 'There is no god but You; glory be to You. Indeed, I was among the wrongdoers.', translation_ur: 'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی ظلم کرنے والوں میں سے تھا۔', source: 'Quran 21:87', when_to_recite: 'In hardship or distress.', context: 'Dua of Prophet Yunus' },
    { k: ['parents','mother','father','mum','dad','والدین','ماں','باپ'], arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', transliteration: 'Rabbir-hamhuma kama rabbayani saghira', translation_en: 'My Lord, have mercy on them as they raised me when I was small.', translation_ur: 'اے میرے رب! ان دونوں پر رحم فرما جیسے انہوں نے بچپن میں میری پرورش کی۔', source: 'Quran 17:24', when_to_recite: 'For living or deceased parents.', context: 'Dua for parents' },
    { k: ['rizq','job','work','money','income','provision','need','poor','business','رزق','نوکری','روزگار','کاروبار'], arabic: 'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', transliteration: 'Rabbi inni lima anzalta ilayya min khayrin faqir', translation_en: 'My Lord, indeed I am in need of whatever good You send down to me.', translation_ur: 'اے میرے رب! جو بھلائی تو میری طرف اتارے، میں اس کا محتاج ہوں۔', source: 'Quran 28:24', when_to_recite: 'When seeking provision.', context: 'Dua for provision' },
    { k: ['forgive','mistake','sin','guilt','forget','error','معافی','گناہ','خطا','بھول'], arabic: 'رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا', transliteration: "Rabbana la tu'akhidhna in nasina aw akhta'na", translation_en: 'Our Lord, do not hold us accountable if we forget or make a mistake.', translation_ur: 'اے ہمارے رب! اگر ہم بھول جائیں یا خطا کر بیٹھیں تو ہماری گرفت نہ فرما۔', source: 'Quran 2:286 (part)', when_to_recite: 'When seeking forgiveness for mistakes.', context: 'Dua for forgiveness' },
    { k: ['marriage','spouse','wife','husband','children','family','kids','nikah','شادی','نکاح','اولاد','بیوی','شوہر'], arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ', transliteration: "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun", translation_en: 'Our Lord, grant us from our spouses and offspring comfort to our eyes.', translation_ur: 'اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد سے آنکھوں کی ٹھنڈک عطا فرما۔', source: 'Quran 25:74', when_to_recite: 'For family harmony.', context: 'Dua for spouse and children' },
    { k: ['guidance','heart','faith','iman','steadfast','astray','ہدایت','دل','ایمان'], arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ', transliteration: "Rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-Wahhab", translation_en: 'Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself. Indeed, You are the Bestower.', translation_ur: 'اے ہمارے رب! ہدایت دینے کے بعد ہمارے دلوں کو ٹیڑھا نہ کر اور ہمیں اپنے پاس سے رحمت عطا فرما، بے شک تو ہی عطا کرنے والا ہے۔', source: 'Quran 3:8', when_to_recite: 'For steadfastness in faith.', context: 'Dua for guidance and steadfastness' },
    { k: ['trust','tawakkul','decision','entrust','future','uncertain','بھروسہ','توکل','فیصلہ'], arabic: 'وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ ۚ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ', transliteration: "Wa ufawwidu amri ilallah, innallaha basirun bil-'ibad", translation_en: 'I entrust my affair to Allah. Indeed, Allah is Seeing of His servants.', translation_ur: 'میں اپنا معاملہ اللہ کے سپرد کرتا ہوں، بے شک اللہ بندوں کو خوب دیکھنے والا ہے۔', source: 'Quran 40:44', when_to_recite: 'When leaving a matter to Allah.', context: 'Dua of trust in Allah' },
    { k: ['trust','sufficient','enemy','fear','worry','protection','safe','حفاظت','ڈر','کافی'], arabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', transliteration: "Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu wa huwa rabbul-'arshil-'azim", translation_en: 'Allah is sufficient for me. There is no god but He. In Him I put my trust, and He is the Lord of the Great Throne.', translation_ur: 'مجھے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں، میں نے اسی پر بھروسہ کیا اور وہی عرش عظیم کا رب ہے۔', source: 'Quran 9:129', when_to_recite: 'In worry or fear.', context: 'Dua of reliance on Allah' },
    { k: ['prayer','salah','namaz','descendants','نماز'], arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ', transliteration: "Rabbij'alni muqimas-salati wa min dhurriyyati, rabbana wa taqabbal du'a", translation_en: 'My Lord, make me an establisher of prayer, and from my descendants. Our Lord, and accept my supplication.', translation_ur: 'اے میرے رب! مجھے نماز قائم کرنے والا بنا اور میری اولاد میں سے بھی، اے ہمارے رب! میری دعا قبول فرما۔', source: 'Quran 14:40', when_to_recite: 'For consistency in prayer.', context: 'Dua for establishing prayer' },
  ];

  function localSearch(q) {
    q = q.toLowerCase();
    return DB.map(d => ({ d, s: d.k.reduce((n, w) => n + (q.includes(w.toLowerCase()) ? 1 : 0), 0) }))
      .filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.d);
  }

  async function geminiSearch(problem) {
    const key = localStorage.getItem('df_gemini_key');
    const proxy = window.DF_PROXY; // optional: your own server/Worker URL that holds the key
    if (!key && !proxy) return null;
    const model = localStorage.getItem('df_gemini_model') || 'gemini-2.5-flash'; // check AI Studio for current free models
    const prompt = `Return 3 authentic duas from the Quran or Sahih hadith for: "${problem}". Return JSON only: {"duas":[{"arabic":"","transliteration":"","translation_en":"","translation_ur":"","source":"","when_to_recite":"","context":""}]}. Only include duas you are certain are authentic; never invent references.`;
    const res = proxy
      ? await fetch(proxy, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) })
      : await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
        });
    if (!res.ok) throw new Error('AI service error ' + res.status);
    const data = await res.json();
    const text = data.candidates[0].content.parts[0].text;
    return JSON.parse(text.replace(/```json|```/g, '').trim()).duas;
  }

  window.findDua = async function () {
    const problem = document.getElementById('problemInput').value.trim();
    if (!problem) { toast('Please describe your situation first.'); return; }
    const out = document.getElementById('output');

    let results = localSearch(problem);
    if (results.length) {
      _duas = results;
      renderResults(results, problem);
      return;
    }
    // No database match: try free AI fallback (counts toward free limit)
    if (!isPremium && searchCount >= FREE_LIMIT) { switchTab('premium'); return; }
    out.innerHTML = '<div class="loading"><div class="spinner"></div><p>Searching…</p></div>';
    try {
      const ai = await geminiSearch(problem);
      if (!ai) {
        _duas = DB.slice(0, 3);
        renderResults(_duas, problem);
        out.insertAdjacentHTML('afterbegin', '<div class="error-box" style="margin-bottom:1rem">No exact match found. Showing general duas. Try words like exam, rizq, anxiety, parents, marriage or forgiveness.</div>');
        return;
      }
      searchCount++; localStorage.setItem('df_search_count', searchCount); updateSearchUI();
      _duas = ai;
      renderResults(ai, problem);
      out.insertAdjacentHTML('afterbegin', '<div class="error-box" style="margin-bottom:1rem">AI-generated results: please verify the Arabic and references with a scholar.</div>');
    } catch (e) {
      out.innerHTML = `<div class="error-box"><strong>Error:</strong> ${e.message}</div>`;
    }
  };
})();
