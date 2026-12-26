(() => {
  "use strict";

  const STORAGE_KEY = "bayanLang_v1_state";
  const BACKUP_KEY = "bayanLang_v1_backup";
  const SCHEMA_VERSION = 1;

  const TRACKS = {"arabic": [{"id": 1, "stage": "Stage 1 · Writing & Core Keys", "title": "From Reading to Writing: The 6 Right-Only Connectors", "explain": "Since you already read Qur'an with zabar/zer/pesh (Fatha/Kasra/Damma), your fastest breakthrough into writing is mastering the 6 'stubborn' letters that NEVER connect to the letter after them: ا د ذ ر ز و. Every other letter connects on both sides.", "sampleAr": "كِتَابٌ · دَارٌ · رَسُولٌ · نُورٌ", "sampleTr": "Kitabun (book) · Darun (home) · Rasulun (messenger) · Nurun (light)", "drill": "Write those 4 words 5 times each on paper from right to left without lifting your pen inside connected groups; notice the clean break right after ا، د، ر، و.", "resName": "Madinah Arabic (Free Course)", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 2, "stage": "Stage 1 · Writing & Core Keys", "title": "The 100 Words That Make Up 50% of the Qur'an (Particles & Pronouns)", "explain": "Before memorizing thousands of nouns, master high-frequency glue words: فِي (in), عَلَى (on), مِنْ (from), إِلَى (to), مَعَ (with), وَ (and), لَا (no/not), مَا (what/not), هُوَ (he), هِيَ (she), هُمْ (they), أَنَا (I), أَنْتَ (you), نَحْنُ (we).", "sampleAr": "أَنَا مُسْلِمٌ · هُوَ فِي الْمَسْجِدِ · نَحْنُ مِنَ الْهِنْدِ", "sampleTr": "Ana Muslimun (I am Muslim) · Huwa fil-masjidi (He is in the masjid) · Nahnu minal-Hindi (We are from India)", "drill": "Read Al-Fatihah and underline every particle/pronoun you now recognize. Write 5 short sentences using أَنَا / هُوَ / فِي / مِنْ.", "resName": "Quranic Arabic Corpus", "resUrl": "https://corpus.quran.com/"}, {"id": 3, "stage": "Stage 1 · Writing & Core Keys", "title": "Definite vs. Indefinite (الـ & Tanween) + Sun/Moon Letters", "explain": "Adding الـ (Al-) makes a word 'the' and removes Tanween (do-zabar/zer/pesh): كِتَابٌ (a book) -> الْكِتَابُ (the book). With 14 Sun Letters (ت ث د ذ ر ز س ش ص ض ط ظ ل ن), the 'L' assimilates (الشَّمْس = Ash-Shams); with 14 Moon Letters, 'L' is pronounced (الْقَمَر = Al-Qamar).", "sampleAr": "بَيْتٌ -> الْبَيْتُ · شَمْسٌ -> الشَّمْسُ · رَجُلٌ -> الرَّجُلُ", "sampleTr": "Baytun (a house) -> Al-Baytu (the house) · Ash-Shamsu · Ar-Rajulu", "drill": "Write 6 nouns you know from the Qur'an both indefinite (with Tanween) and definite (with الـ), then say them aloud cleanly.", "resName": "Madinah Book 1 — Lesson 3", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 4, "stage": "Stage 1 · Writing & Core Keys", "title": "Demonstratives & Asking Clear Questions (هَٰذَا · ذَٰلِكَ · مَا · مَنْ)", "explain": "Point to anything around you and build instant Arabic sentences with zero verb needed (Arabic has no present-tense 'is'): هَٰذَا (this-m), هَٰذِهِ (this-f), ذَٰلِكَ (that-m), تِلْكَ (that-f), مَا (what?), مَنْ (who?), أَيْنَ (where?), كَيْفَ (how?).", "sampleAr": "هَٰذَا كِتَابٌ جَدِيدٌ · أَيْنَ الْمَسْجِدُ؟ · كَيْفَ حَالُكَ؟", "sampleTr": "Hadha kitabun jadid (This is a new book) · Aynal-masjid? (Where is the masjid?) · Kayfa haluka? (How are you?)", "drill": "Walk through your room and point to 8 objects saying 'Hadha...' or 'Hadhihi...' aloud, then write 4 real questions.", "resName": "Madinah Book 1 — Lesson 1 & 2", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 5, "stage": "Stage 1 · Writing & Core Keys", "title": "Attached Possessive Pronouns (ـي · ـكَ · ـهُ · ـنَا)", "explain": "Attach a single suffix to any noun to show ownership — you hear these in every Surah: رَبِّي (my Lord), رَبُّكَ (your Lord), رَبُّهُ (his Lord), رَبُّنَا (our Lord), رَبُّهُمْ (their Lord), اسْمِي (my name).", "sampleAr": "اسْمِي ... · رَبُّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً", "sampleTr": "Ismi... (My name is...) · Rabbana atina fid-dunya hasanah (Our Lord, grant us good in this world)", "drill": "Attach ـي (my), ـكَ (your), ـهُ (his), ـنَا (our) to كِتَاب (book), بَيْت (house), and عَمَل (work) in writing and read them aloud.", "resName": "Quranic Arabic Corpus — Pronouns", "resUrl": "https://corpus.quran.com/"}, {"id": 6, "stage": "Stage 1 · Writing & Core Keys", "title": "Spoken & Gulf Bridge #1: Warm Everyday Greetings & Introductions", "explain": "Master natural hospitality right away. Formal MSA: كَيْفَ حَالُكَ؟ (Kayfa haluk?) / أَنَا بِخَيْرٍ، الْحَمْدُ لِلَّهِ. Natural Saudi/Gulf (Khaleeji): شْلُونَكْ؟ / كِيفْ حَالَكْ؟ (Shlonak? / Kef halak?) -> تَمَامْ، الْحَمْدُ لِلَّهْ، وَأَنْتَ؟ (Tamam, Alhamdulillah, w-int?).", "sampleAr": "السَّلَامُ عَلَيْكُمْ · كِيفْ حَالَكْ؟ · تَشَرَّفْنَا يَا أَخِي · يَعْطِيكَ الْعَافِيَة", "sampleTr": "Assalamu alaykum · Kef halak? · Tasharrafna ya akhi (Honored to meet you, brother) · Ya'tik al-'afiyah (May Allah grant you strength/health — used constantly in the Gulf!)", "drill": "Practice a 30-second self-introduction aloud in Arabic: Salaam, your name, where you're from, your engineering work, and 'Tasharrafna'.", "resName": "Al Jazeera Learning Arabic", "resUrl": "https://learning.aljazeera.net/en"}, {"id": 7, "stage": "Stage 2 · Roots & Grammar Engine", "title": "The 3-Letter Root Superpower (Sarf): 1 Root = 10 Words", "explain": "Almost every Arabic word grows from a 3-consonant root inserted into predictable molds (patterns). Take ع-ل-م (knowledge): عَلِمَ (he knew), عِلْم (knowledge), عَالِم (scholar/knower), مَعْلُوم (known), تَعْلِيم (education), مُعَلِّم (teacher). Learn the molds and your vocabulary explodes.", "sampleAr": "كَتَبَ (wrote) · كَاتِب (writer) · مَكْتُوب (written) · مَكْتَب (office/desk) · مَكْتَبَة (library)", "sampleTr": "Pattern Fa'ala (verb) · Fa'il (doer) · Maf'ul (done) · Maf'al (place)", "drill": "Open the Script & Roots tab and trace 5 roots (ع-ل-م، ك-ت-ب، ع-م-ل، ص-ب-ر، ش-ك-ر) across Arabic, Urdu, and English.", "resName": "Quranic Arabic Corpus — Dictionary", "resUrl": "https://corpus.quran.com/qurandictionary.jsp"}, {"id": 8, "stage": "Stage 2 · Roots & Grammar Engine", "title": "Nominal Sentences (الْجُمْلَةُ الِاسْمِيَّة) & Adjectives", "explain": "An Arabic sentence starting with a noun has two parts: Subject (Mubtada — definite) + Predicate (Khabar — indefinite). Adjectives ALWAYS come AFTER the noun and match its gender and definiteness: الْمَسْجِدُ الْكَبِيرُ (the big masjid) vs. الْمَسْجِدُ كَبِيرٌ (the masjid is big).", "sampleAr": "اللَّهُ غَفُورٌ رَحِيمٌ · الْعَمَلُ الصَّالِحُ · الطَّرِيقُ وَاضِحٌ", "sampleTr": "Allahu Ghafurun Rahim (Allah is Forgiving, Merciful) · Al-'amalus-salih (righteous deed) · At-tariqu wadih (the path is clear)", "drill": "Write 5 nominal sentences describing your day or goals, paying attention to definite subject + indefinite predicate.", "resName": "Madinah Book 1 — Nominal Sentences", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 9, "stage": "Stage 2 · Roots & Grammar Engine", "title": "Idafah (Possessive Chains): 'The Book of Allah' & 'Messenger of Allah'", "explain": "Arabic links two nouns without the word 'of' using Idafah: the first noun drops الـ and Tanween, and the second takes Kasra (zer): كِتَابُ اللَّهِ (Book of Allah), رَسُولُ اللَّهِ (Messenger of Allah), يَوْمُ الدِّينِ (Day of Judgment), بَابُ الْبَيْتِ (door of the house).", "sampleAr": "بِسْمِ اللَّهِ · مَالِكِ يَوْمِ الدِّينِ · مَكْتَبُ الْمُدِيرِ", "sampleTr": "Bismillahi · Maliki yawmid-din · Maktabul-mudir (the manager's office)", "drill": "Find 4 Idafah pairs in Surah Al-Fatihah and An-Nas (e.g., رَبِّ النَّاسِ، مَلِكِ النَّاسِ), then write 4 everyday Idafahs of your own.", "resName": "Madinah Book 1 — Lesson 5 (Idafah)", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 10, "stage": "Stage 2 · Roots & Grammar Engine", "title": "Past Tense Verbs (الْفِعْلُ الْمَاضِي) — Suffixes Tell Who Acted", "explain": "In past tense, the ending tells you who did the action: كَتَبَ (he wrote), كَتَبَتْ (she wrote), كَتَبْتُ (I wrote), كَتَبْتَ (you-m wrote), كَتَبْنَا (we wrote), كَتَبُوا (they wrote). Master these 6 endings and you unlock thousands of Qur'anic stories.", "sampleAr": "ذَهَبْتُ إِلَى الْمَسْجِدِ · قَرَأْنَا الْقُرْآنَ · سَمِعُوا الْحَقَّ", "sampleTr": "Dhahabtu ilal-masjid (I went to the masjid) · Qara'nal-Qur'an (We read the Qur'an) · Sami'ul-haqq (They heard the truth)", "drill": "Conjugate ذَهَبَ (went), قَرَأَ (read), and عَمِلَ (worked) for I / You / He / We / They in writing, and say 3 things you did yesterday.", "resName": "Madinah Book 2 — Past Verbs", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 11, "stage": "Stage 2 · Roots & Grammar Engine", "title": "Present & Future Tense Verbs (الْمُضَارِع) — Prefixes أ ت ي ن", "explain": "Present tense adds one prefix letter (memorize أَنَيْتُ): أَكْتُبُ (I write), تَكْتُبُ (you write), يَكْتُبُ (he writes), نَكْتُبُ (we write). Add سَـ or سَوْفَ for future: سَأَذْهَبُ (I will go). In Gulf spoken Arabic, people add بـ (بَارُوح = baruh, I'll go).", "sampleAr": "أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ · نَعْبُدُكَ · سَأَعْمَلُ بِجِدٍّ", "sampleTr": "Ata'allamul-lughatal-'Arabiyyah (I am learning Arabic) · Na'buduka (We worship You) · Sa-a'malu bi-jidd (I will work diligently)", "drill": "Describe 5 things you do every day aloud using أَ... (I do): أَسْتَيْقِظُ (wake), أُصَلِّي (pray), أَقْرَأُ (read), أَعْمَلُ (work), أَتَدَرَّبُ (train).", "resName": "Arabic Verb Conjugation Guide", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 12, "stage": "Stage 2 · Roots & Grammar Engine", "title": "Spoken & Gulf Bridge #2: Cafes, Food, Directions & Everyday Needs", "explain": "Speak naturally from day one with high-utility spoken words: أَبِي / أَبْغَى (abi/abgha — Gulf for 'I want', vs MSA أُرِيدُ), كَمْ هَٰذَا؟ / بِكَمْ؟ (how much?), مُمْكِنْ...؟ (may I / possible?), لَوْ سَمَحْتَ (excuse me/please), وَيْن...؟ (Gulf for 'where?').", "sampleAr": "لَوْ سَمَحْتَ، أَبْغَى قَهْوَة سَادَة · بِكَمْ هَٰذَا؟ · مَشْكُورْ يَا غَالِي", "sampleTr": "Law samaht, abgha qahwa sada (Please, I'd like black coffee) · Bikam hadha? (How much is this?) · Mashkur ya ghali (Thanks, dear friend)", "drill": "Roleplay ordering coffee, asking the price, and thanking someone warmly aloud twice without looking at the transliteration.", "resName": "Playaling — Real Arabic Clips", "resUrl": "https://playaling.com/"}, {"id": 13, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "The 3 Case Endings (Raf' / Nasb / Jarr) Made Crystal Clear", "explain": "Those zabar/zer/pesh marks at the END of Arabic words aren't decoration — they show grammar! Pesh (ـُ / Raf') = the DOER (Subject). Zabar (ـَ / Nasb) = the RECEIVER (Object). Zer (ـِ / Jarr) = AFTER a preposition or 2nd word of Idafah.", "sampleAr": "خَلَقَ اللَّهُ السَّمَاوَاتِ · نَصَرَ اللَّهُ الْمُؤْمِنِينَ · فِي كِتَابٍ مَكْنُونٍ", "sampleTr": "Khalaqallahu (Doer=u) as-samawati (Object) · Fi kitabin (After 'fi'=in)", "drill": "Open Surah Al-Baqarah 2:1–5 and identify why 5 words end in u, a, or i — this single skill unlocks real Qur'anic comprehension.", "resName": "Quranic Arabic Corpus — Syntax Tree", "resUrl": "https://corpus.quran.com/treebank.jsp"}, {"id": 14, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Commands, Negation & Requests (الْأَمْرُ وَالنَّهْي)", "explain": "Commands drop the prefix and end in Sukoon: اقْرَأْ (Read!), قُلْ (Say!), اعْمَلْ (Work!), اصْبِرْ (Be patient!). Prohibition uses لَا + present with Sukoon: لَا تَحْزَنْ (Do not grieve!), لَا تَخَفْ (Do not fear!).", "sampleAr": "اقْرَأْ بِاسْمِ رَبِّكَ · لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", "sampleTr": "Iqra' bismi Rabbika · La tahzan innallaha ma'ana (Do not grieve; indeed Allah is with us)", "drill": "Write 5 Qur'anic commands/prohibitions you recognize and practice polite everyday requests using مُمْكِنْ تُسَاعِدْنِي؟ (Can you help me?).", "resName": "Madinah Book 2 — Commands", "resUrl": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"id": 15, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "The 10 Arabic Verb Forms (أَوْزَان): Form II, IV, VIII & X", "explain": "Changing the mold of a root changes its nuance predictably: Form I عَلِمَ (knew) -> Form II عَلَّمَ (taught) -> Form V تَعَلَّمَ (learned). Form I غَفَرَ (forgave) -> Form X اسْتَغْفَرَ (sought forgiveness — 'ist-' always means 'to seek'!).", "sampleAr": "غَفَرَ -> اسْتَغْفَرَ · سَلِمَ -> أَسْلَمَ -> اسْتَسْلَمَ · كَبُرَ -> كَبَّرَ", "sampleTr": "Istaghfara (sought forgiveness) · Aslama (submitted — Form IV) · Kabbara (magnified — Form II)", "drill": "Pick 3 Form X words (اسْتَغْفَرَ، اسْتَعَانَ، اسْتَقَامَ) and verify how each starts with اسْتَـ ('seeking/striving').", "resName": "Quranic Arabic Corpus — Verb Forms", "resUrl": "https://corpus.quran.com/documentation/verbs.jsp"}, {"id": 16, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Reading Without Harakat (Dropping the Training Wheels)", "explain": "Real books, signs, news, and chats in Riyadh/Dubai don't print zabar/zer/pesh. You read unvoweled Arabic because you recognize root patterns (مكتب = maktab, مهندس = muhandis, شركة = sharikah) and grammar endings from context.", "sampleAr": "أنا مهندس برمجيات أعمل في مجال الذكاء الاصطناعي وأحب تعلم اللغات.", "sampleTr": "Ana muhandis barmajiyyat a'malu fi majal adh-dhaka' al-istina'i wa uhibbu ta'allum al-lughat.", "drill": "Read the unvoweled Arabic sentence above twice aloud BEFORE checking the transliteration, then copy it neatly by hand.", "resName": "Al Jazeera Learning — Beginner Articles", "resUrl": "https://learning.aljazeera.net/en"}, {"id": 17, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Spoken & Gulf Bridge #3: Office, Tech & Professional Arabic", "explain": "Build instant respect with Arab colleagues and managers in Saudi Arabia or the UAE by blending clean MSA and polite Gulf phrases: اجْتِمَاع (meeting), مَشْرُوع (project), بِإِذْنِ اللَّهِ (by Allah's leave), أَبْشِرْ (Abshir! — 'Consider it done / good news!', iconic Saudi phrase).", "sampleAr": "أَبْشِرْ يَا أَبُو فُلَان · الْمَشْرُوع جَاهِز بِإِذْنِ اللَّه · نَتَوَاصَل بُكْرَة الصُّبْح", "sampleTr": "Abshir (Consider it done!) · Al-mashru' jahiz bi-idhnillah (The project is ready) · Natawasal bukrah as-subh (We'll connect tomorrow morning)", "drill": "Say 3 workplace updates aloud in Arabic (project ready, meeting tomorrow, consider it done) and write them down.", "resName": "Al Jazeera Arabic — Work & Business", "resUrl": "https://learning.aljazeera.net/en"}, {"id": 18, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Full Qur'anic Surah Comprehension Audit (Juz 30 Method)", "explain": "Combine your reading, root recognition, and grammar to understand an entire Surah word-by-word without looking at a translation — starting with Al-Fatihah, Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas, then moving up Juz 30.", "sampleAr": "وَالْعَصْرِ · إِنَّ الْإِنسَانَ لَفِي خُسْرٍ · إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ", "sampleTr": "Break every word: وَ (by) + الْعَصْرِ (time) · إِنَّ (indeed) + الْإِنسَانَ (mankind) + لَفِي (surely in) + خُسْرٍ (loss)", "drill": "Write out Surah Al-Asr (3 verses) by hand from memory, circle every root, and recite it slowly in your next prayer feeling every word.", "resName": "Quran.com Word-by-Word Mode", "resUrl": "https://quran.com/103"}, {"id": 19, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Connectors & Flowing Speech (لِأَنَّ · لَٰكِنْ · ثُمَّ · إِذَا · عِنْدَمَا)", "explain": "Move beyond choppy short sentences by linking thoughts smoothly: لِأَنَّ (because), لَٰكِنْ (but), ثُمَّ (then), عِنْدَمَا (when), إِذَا (if), بِسَبَبِ (because of), لِذَٰلِكَ (therefore).", "sampleAr": "أَتَعَلَّمُ الْعَرَبِيَّةَ لِأَنَّهَا لُغَةُ الْقُرْآنِ، وَلِذَٰلِكَ أَتَدَرَّبُ كُلَّ يَوْمٍ.", "sampleTr": "I learn Arabic because it is the language of the Qur'an, and therefore I practice every day.", "drill": "Speak for 60 seconds aloud about your goals using at least 3 connectors (لِأَنَّ، لَٰكِنْ، لِذَٰلِكَ) and write 3 linked sentences.", "resName": "Al Jazeera Learning — Connectors", "resUrl": "https://learning.aljazeera.net/en"}, {"id": 20, "stage": "Stage 3 · Fluency & Qur'anic Depth", "title": "Listening & Shadowing Fluency (News, Khutbahs & Podcasts)", "explain": "True understanding happens when your ear parses Arabic at natural speed. Daily 5-minute shadowing: play 15 seconds of clear Arabic audio (a slow Qur'an/Tafsir clip, Al Jazeera Learn, or a Saudi podcast), pause, and repeat mimicking exact rhythm and pronunciation.", "sampleAr": "الِاسْتِمَاعُ الْيَوْمِيُّ مِفْتَاحُ الطَّلَاقَةِ وَالْفَهْمِ الْعَمِيقِ", "sampleTr": "Al-istima'ul-yawmiyyu miftahut-talaqati wal-fahmil-'amiq (Daily listening is the key to fluency and deep understanding)", "drill": "Shadow 3 minutes of clear Arabic audio today (focusing on mimicking cadence, not translating every word into English).", "resName": "Al Jazeera Arabic Podcasts & Learn", "resUrl": "https://learning.aljazeera.net/en"}], "urdu": [{"id": 1, "stage": "Stage 1 · Urdu Script & Sounds", "title": "Your Massive Shortcut: The 10 Extra Urdu Letters Beyond Arabic", "explain": "Because you already read Qur'anic Arabic, you ALREADY know 28 of Urdu's 38 letters! You only need to learn 10 extra Urdu letters: پ (P), ٹ (hard T), چ (Ch), ڈ (hard D), ڑ (hard flap R), ژ (Zh), گ (G), ں (Nasal Noon Ghunna), ہ (Chhoti He), ے (Badi Ye — makes 'ay' sound).", "sampleAr": "پانی · ٹوپی · چائے · ڈر · بڑا · گول · میں · ہے", "sampleTr": "Pani (water) · Topi (cap) · Chai (tea) · Dar (fear) · Bada (big) · Gol (round) · Main (I/in) · Hai (is)", "drill": "Write all 10 extra letters 5 times each on paper, noting the small 'toye' (ط) mark on ٹ ڈ ڑ and the 3 dots on پ چ.", "resName": "Rekhta Aamozish (Free Interactive Script)", "resUrl": "https://www.aamozish.com/"}, {"id": 2, "stage": "Stage 1 · Urdu Script & Sounds", "title": "The 9 'Shararti Nau' (Non-Connecting Letters) & Joining Rules", "explain": "Just like Arabic's 6 non-connectors, Urdu has 9 letters that connect ONLY to the letter before them, never after: ا، د، ڈ، ذ، ر، ڑ، ز، ژ، و. Every other letter joins smoothly into Nastaliq words.", "sampleAr": "دروازہ · روز · اردو · دوست · وقت", "sampleTr": "Darwaza (door) · Roz (daily) · Urdu · Dost (friend) · Waqt (time)", "drill": "Practice writing those 5 words carefully from right to left, keeping clean breaks after ا د ڈ ر ڑ ز و.", "resName": "Rekhta Aamozish — Lesson 1–3", "resUrl": "https://www.aamozish.com/"}, {"id": 3, "stage": "Stage 1 · Urdu Script & Sounds", "title": "Do-Chashmi He (ھ): Reading & Writing Aspirated Sounds", "explain": "In Urdu, the butterfly-shaped 'do-chashmi he' (ھ) NEVER makes an 'h' sound on its own — it adds a puff of breath (aspiration) to the letter before it: بھ (bh), پھ (ph), تھ (th), ٹھ (Th), جھ (jh), چھا (chh), دھ (dh), کھ (kh — NOT Arabic خ!), گھ (gh — NOT Arabic غ!).", "sampleAr": "بھائی · پھل · گھر · کھانا · اچھا · ٹھیک", "sampleTr": "Bhai (brother) · Phal (fruit) · Ghar (home) · Khana (food) · Accha (good) · Theek (fine)", "drill": "Write each of those 6 everyday words 5 times and contrast soft کھ (khana = food) against throat خ (khuda / khayal).", "resName": "Rekhta Aamozish — Aspirated Letters", "resUrl": "https://www.aamozish.com/"}, {"id": 4, "stage": "Stage 1 · Urdu Script & Sounds", "title": "Urdu Vowels Without Zabar/Zer: ا، و، ی، ے & Noon Ghunna (ں)", "explain": "Urdu is written without harakat using 4 long vowels: ا (aa), و (oo / o / au), ی (ee), and ے (ay / ai — only appears at the end of a word!). Final ں (Noon without a dot) nasalizes the vowel softly: میں (main), ہوں (hoon), ہیں (hain), ہاں (haan).", "sampleAr": "آپ · لوگ · کتابیں · لڑکے · میں یہاں ہوں", "sampleTr": "Aap (you-polite) · Log (people) · Kitabein (books) · Ladke (boys) · Main yahan hoon (I am here)", "drill": "Read all 5 examples aloud without transliteration first, then write 3 short sentences ending in ہوں (hoon) and ہیں (hain).", "resName": "Rekhta Aamozish — Vowels & Joining", "resUrl": "https://www.aamozish.com/"}, {"id": 5, "stage": "Stage 1 · Urdu Script & Sounds", "title": "Aristocratic Pronunciation (Talaffuz): The 5 Sounds That Elevate You", "explain": "Nothing separates casual street speech from refined, magnetic Urdu faster than 5 crisp sounds (called Nuqta sounds): ق (deep throat Q — قلم qalam, not kalam), خ (خواب khwab, not khaab), غ (غلط ghalat, not galat), ز (ضروری zaroori, not jaroori), ف (فرق farq, not phark).", "sampleAr": "قلم · وقت · خیال · غور · فرق · ضرورت · زندگی", "sampleTr": "Qalam · Waqt · Khayal · Ghaur · Farq · Zaroorat · Zindagi", "drill": "Say each word aloud slowly 5 times, feeling ق، خ، غ cleanly from the throat and ف/ز sharply without turning them into ph/j.", "resName": "Rekhta Dictionary (With Audio)", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 6, "stage": "Stage 1 · Urdu Script & Sounds", "title": "First Full Sentences: Reading & Writing Simple Urdu Cleanly", "explain": "Urdu sentence order is Subject + Object + Verb (verb always comes at the END, unlike English/Arabic!). Example: میں کتاب پڑھتا ہوں (Main kitab padhta hoon = I book read-am).", "sampleAr": "میرا نام ... ہے · میں روزانہ محنت کرتا ہوں · اللہ کا شکر ہے", "sampleTr": "Mera naam... hai · Main rozana mehnat karta hoon · Allah ka shukr hai", "drill": "Write 5 complete sentences about yourself in Urdu script on paper and read them aloud calmly with clean Talaffuz.", "resName": "BBC Urdu (Read Headlines Daily)", "resUrl": "https://www.bbc.com/urdu"}, {"id": 7, "stage": "Stage 2 · Grammar & Speaking", "title": "Polite Respect Levels (Tehzeeb): آپ (Aap) vs. تم (Tum)", "explain": "Refined Urdu shines through respect (Adab). Always use آپ (Aap) with elders, parents, strangers, and professionals — it takes plural verb forms: آپ کیسے ہیں؟ (How are you?), تشریف رکھیے (Please have a seat), فرمائیے (Please tell me / go ahead).", "sampleAr": "السلام علیکم، آپ کیسے ہیں؟ · براہِ کرم تشریف رکھیے · جی فرمائیے", "sampleTr": "Assalamu alaykum, aap kaise hain? · Barah-e-karam tashreef rakhiye · Ji farmayiye", "drill": "Use 'Aap', 'Ji', and one graceful phrase ('Tashreef rakhiye' or 'Shukriya / JazakAllah') in real conversations today.", "resName": "Rekhta Learning — Everyday Adab", "resUrl": "https://www.rekhta.org/"}, {"id": 8, "stage": "Stage 2 · Grammar & Speaking", "title": "Postpositions & Gender Agreement (کا / کی / کے · میں · پر · سے)", "explain": "Urdu nouns are masculine or feminine, and modifiers match the noun that FOLLOWS: میرا بھائی (my brother), میری کتاب (my book-f), میرے والدین (my parents-pl). Postpositions come AFTER the noun: گھر میں (in the house), میز پر (on the table).", "sampleAr": "کامیابی کی کنجی · محنت کا پھل · میرے دوست کا گھر", "sampleTr": "Kamyabi ki kunji (key of success-f) · Mehnat ka phal (fruit of hard work-m) · Mere dost ka ghar", "drill": "Write 6 phrases using کا / کی / کے and میں / پر / سے and read each aloud checking gender endings.", "resName": "Rekhta Dictionary — Gender Check", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 9, "stage": "Stage 2 · Grammar & Speaking", "title": "The Past Tense 'Ne' Rule (نے) — Speaking Without Grammar Slips", "explain": "For transitive verbs in the past tense (ate, read, wrote, saw), Urdu puts نے after the doer and the verb agrees with the OBJECT, not the doer! میں نے کتاب پڑھی (Main ne kitab padhi — feminine because 'kitab' is feminine), میں نے خط لکھا (Main ne khat likha — masculine).", "sampleAr": "میں نے آج نیا سبق سیکھا · انہوں نے اچھی بات کہی · ہم نے نماز پڑھی", "sampleTr": "Main ne aaj naya sabaq seekha · Unhon ne acchi baat kahi · Hum ne namaz padhi", "drill": "Say 5 things you completed today aloud in Urdu using 'Main ne...' and check whether the object is masculine or feminine.", "resName": "Aamozish & Urdu Grammar Practice", "resUrl": "https://www.aamozish.com/"}, {"id": 10, "stage": "Stage 2 · Grammar & Speaking", "title": "Future Tense & Expressing Clear Intentions (گا / گی / گے)", "explain": "Future tense attaches گا (m-sg), گی (f), or گے (pl/Aap) to the verb stem: میں سیکھوں گا (I will learn), ہم کامیاب ہوں گے (We will succeed), آپ کب آئیں گے؟ (When will you come?).", "sampleAr": "ان شاء اللہ میں جلد عربی اور اردو روانی سے بولوں گا", "sampleTr": "Insha'Allah main jald Arabi aur Urdu rawani se boloon ga (I will soon speak Arabic & Urdu fluently)", "drill": "Write 4 goals for 2027 in Urdu script using future tense and speak them aloud with calm downward cadence.", "resName": "BBC Urdu — Listening & Reading", "resUrl": "https://www.bbc.com/urdu"}, {"id": 11, "stage": "Stage 2 · Grammar & Speaking", "title": "Casual to Fasih Upgrade #1: Everyday Speech With Grace", "explain": "Upgrade flat everyday phrasing into crisp, dignified Urdu without sounding theatrical: بہت اچھا -> بہترین / عمدہ (behtareen/umdah), مسئلہ / پرابلم -> دشواری / مسئلہ (mas'alah), شروع -> آغاز (aaghaz), ختم -> اختتام (ikhtitam), ضروری -> ناگزیر / لازمی (lazmi), کوشش -> کاوش (kawish).", "sampleAr": "ہر بڑے کام کا آغاز چھوٹے مگر مستقل قدم سے ہوتا ہے", "sampleTr": "Har bade kaam ka aaghaz chhote magar mustaqil qadam se hota hai (Every great work begins with a small yet consistent step)", "drill": "Write 3 sentences using آغاز (aaghaz), مستقل (mustaqil = consistent), and بہترین (behtareen), and use two of them in speech today.", "resName": "Rekhta Dictionary — Synonyms", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 12, "stage": "Stage 2 · Grammar & Speaking", "title": "Izafat (ـِ): The Persian-Urdu Connector of Eloquence", "explain": "A tiny zer (kasra) between two words creates poetic, executive Urdu phrases: سکونِ قلب (sukoon-e-qalb = peace of heart), راہِ راست (rah-e-rast = straight path), طرزِ زندگی (tarz-e-zindagi = lifestyle), حسنِ اخلاق (husn-e-akhlaq = beauty of character).", "sampleAr": "حسنِ اخلاق اور سکونِ قلب اصل دولت ہیں", "sampleTr": "Husn-e-akhlaq aur sukoon-e-qalb asl daulat hain (Good character and peace of heart are true wealth)", "drill": "Learn those 4 Izafat expressions, write them in Urdu script, and drop one naturally into conversation this week.", "resName": "Rekhta — Izafat & Word Origins", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 13, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Reading Real Urdu Journalism Without Stumbling (BBC Urdu Method)", "explain": "Build real-world reading speed and modern vocabulary (business, geopolitics, tech) by reading one short BBC Urdu paragraph daily: معیشت (ma'ishat = economy), عالمی سیاست (aalami siyasat = global politics), مصنوعی ذہانت (masnoo'i zahanat = artificial intelligence).", "sampleAr": "مصنوعی ذہانت عالمی معیشت اور روزگار کے طریقوں کو تیزی سے بدل رہی ہے", "sampleTr": "Masnoo'i zahanat aalami ma'ishat aur rozgar ke tareeqon ko tezi se badal rahi hai (AI is rapidly transforming the global economy and work)", "drill": "Open BBC Urdu today, read just 1 headline + 1 opening paragraph aloud slowly, and look up 3 unfamiliar words on Rekhta Dictionary.", "resName": "BBC Urdu (Live News)", "resUrl": "https://www.bbc.com/urdu"}, {"id": 14, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Urdu Idioms & Proverbs (محاورے) That Command a Room", "explain": "Crisp Urdu speakers convey whole paragraphs in 4 words: وقت کی نزاکت سمجھنا (understand the sensitivity of the moment), بات میں وزن ہونا (having weight in one's words), دل جیت لینا (win someone's heart), قدم جمانا (establish a firm footing).", "sampleAr": "ان کی گفتگو میں گہرائی اور بات میں وزن ہے", "sampleTr": "Un ki guftagu mein gehrai aur baat mein wazan hai (Their conversation has depth and their words carry weight)", "drill": "Write 3 sentences using گفتگو (guftagu = conversation) and بات میں وزن, then speak for 60 seconds in pure Urdu without English fillers.", "resName": "Rekhta — Idioms & Muhavare", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 15, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Writing Clean Urdu Messages & Short Reflections", "explain": "Install Google Gboard's Urdu keyboard on your Android alongside practicing handwriting on paper. Typing and writing 3 lines daily forces active recall of spelling (س vs ص vs ث, ت vs ط, ز vs ذ vs ض vs ظ) — which your Arabic roots make 3× easier!", "sampleAr": "آج کا دن بہت تعمیری رہا۔ میں نے اپنے کام اور مطالعے پر مکمل توجہ دی۔", "sampleTr": "Aaj ka din bohat ta'meeri raha. Main ne apne kaam aur mutala'e par mukammal tawajjoh di (Today was very constructive; I gave full focus to my work and study).", "drill": "Write a 3-sentence summary of your day in Urdu script (paper or Urdu keyboard) and verify every spelling.", "resName": "Rekhta Dictionary (Spelling Check)", "resUrl": "https://www.rekhtadictionary.com/"}, {"id": 16, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Appreciating Classic Urdu Wisdom (Allama Iqbal & Prose)", "explain": "Reading classic Urdu poetry and essays trains elevated rhythm, vocabulary, and self-mastery (خودی = Khudi / self-awareness & dignity). Notice how Iqbal blends Qur'anic Arabic words seamlessly into soaring Urdu.", "sampleAr": "خودی کو کر بلند اتنا کہ ہر تقدیر سے پہلے · خدا بندے سے خود پوچھے بتا تیری رضا کیا ہے", "sampleTr": "Khudi ko kar buland itna ke har taqdeer se pehle, Khuda bande se khud poochhe bata teri raza kya hai (Iqbal)", "drill": "Read the couplet slowly aloud focusing on خ (khudi), ق (taqdeer), and ض (raza), and write down what 3 words come directly from Arabic.", "resName": "Rekhta — Allama Iqbal Collection", "resUrl": "https://www.rekhta.org/poets/allama-iqbal"}, {"id": 17, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Speaking Pure Urdu for 2 Minutes (Zero Hinglish Crutches)", "explain": "Most urban speakers accidentally mix 40% English words into Urdu ('Actually main busy tha'). Training yourself to speak 2 full minutes in clean, natural Urdu gives you unmistakable poise, warmth, and cultural command in front of elders, leaders, and peers.", "sampleAr": "میرا ماننا ہے کہ مستقل مزاجی ذہانت سے زیادہ اہم ہے", "sampleTr": "Mera manna hai ke mustaqil-mizaji zahanat se zyada aham hai (I believe consistency matters more than intelligence)", "drill": "Speak aloud for 2 full minutes about your health, career, or family in clean Urdu — pause silently whenever an English word tries to slip in.", "resName": "BBC Urdu Podcasts / Audio", "resUrl": "https://www.bbc.com/urdu"}, {"id": 18, "stage": "Stage 3 · Deep Fluency & Eloquence", "title": "Deep Listening: Absorbing Native Cadence & Storytelling", "explain": "Unlock effortless comprehension of high-level Urdu by listening 5–10 minutes daily to clear native speakers (BBC Urdu news bulletins, classical literature readings, or thoughtful Urdu interviews) and repeating 2 eloquent sentences aloud.", "sampleAr": "جو شخص خاموشی سے سننا جانتا ہے، وہی اثر انگیز انداز میں بول سکتا ہے", "sampleTr": "Jo shakhs khamoshi se sunna janta hai, wahi asar-angez andaz mein bol sakta hai (One who knows how to listen quietly can speak with true impact)", "drill": "Listen to 5 minutes of BBC Urdu today and summarize the main point aloud in 3 crisp Urdu sentences.", "resName": "BBC Urdu", "resUrl": "https://www.bbc.com/urdu"}], "english": [{"id": 1, "stage": "Stage 1 · Precision & Clean Grammar", "title": "Cutting Redundant & Dated Phrasing (Instant Global Polish)", "explain": "A handful of habits immediately signal 'intermediate' to global MNC & Gulf hiring managers. Replace them permanently: 'revert back' -> 'reply / get back to you'; 'do the needful' -> 'please handle X by Friday'; 'prepone' -> 'move up / reschedule earlier'; 'myself Ahmed' -> 'I'm Ahmed'; 'discuss about' -> 'discuss'; 'order for' -> 'order'.", "sampleAr": "Weak: Kindly revert back after discussing about the issue.\nExecutive: Please let me know once you've reviewed the issue.", "sampleTr": "Notice how cutting 3 unnecessary words makes the sentence sound senior, global, and calm.", "drill": "Audit your last 5 sent emails or WhatsApp work messages and rewrite 2 of them with zero filler or redundant phrasing.", "resName": "Purdue OWL — Conciseness Guide", "resUrl": "https://owl.purdue.edu/owl/general_writing/academic_writing/conciseness/index.html"}, {"id": 2, "stage": "Stage 1 · Precision & Clean Grammar", "title": "Mastering Articles (a / an / the) & Preposition Precision", "explain": "Even strong speakers slip on articles and prepositions. Rules that solve 90% of errors: use 'the' when both speaker & listener know the specific thing ('the database we deployed'); omit 'the' for general uncountable concepts ('Data drives decisions', not 'The data drives...'). Watch exact pairs: 'different FROM', 'interested IN', 'good AT', 'responsible FOR', 'focus ON'.", "sampleAr": "Weak: I am working in a AI project and focusing in the performance.\nExecutive: I'm building an AI pipeline focused on latency and accuracy.", "sampleTr": "Use 'an' before vowel SOUNDS (an AI model, an API, an hour, a university).", "drill": "Write 5 technical or career sentences and double-check every single a/an/the and preposition aloud.", "resName": "British Council — Articles & Prepositions", "resUrl": "https://learnenglish.britishcouncil.org/grammar"}, {"id": 3, "stage": "Stage 1 · Precision & Clean Grammar", "title": "Active Voice & Strong Verbs (Sounding Like an Owner)", "explain": "Passive voice ('The bug was fixed by me', 'A decision was made to delay') sounds hesitant and bureaucratic. Active voice puts the actor first and uses sharp verbs ('I fixed the memory leak', 'We decided to delay launch by 48 hours to protect reliability').", "sampleAr": "Weak: There was an improvement made in query speed by our team.\nExecutive: Our team cut query latency by 42%.", "sampleTr": "Kill weak 'There is / It was / Made an improvement' — promote the real verb!", "drill": "Rewrite 3 bullet points from your resume or project README using strong active verbs + concrete outcomes.", "resName": "PlainLanguage.gov — Active Voice", "resUrl": "https://www.plainlanguage.gov/guidelines/conversational/use-active-voice/"}, {"id": 4, "stage": "Stage 1 · Precision & Clean Grammar", "title": "Tense Consistency & Storytelling Clarity (Past vs. Present Perfect)", "explain": "Use Simple Past for finished events at a specific past time ('I graduated in 2024', 'Yesterday I shipped the API'). Use Present Perfect ('I have built 3 AI services') for experience connecting up to right now with no closed timestamp. Never jump randomly between past and present inside the same story.", "sampleAr": "Weak: Yesterday I have deployed the app and then I am testing it.\nExecutive: Yesterday I deployed the app and ran automated load tests. So far, I've reduced latency by 35%.", "sampleTr": "Clean tense control makes your interviews and technical walkthroughs sound effortless.", "drill": "Speak for 60 seconds about your past 2 months of growth using clean Simple Past for past events and Present Perfect for ongoing results.", "resName": "Cambridge Dictionary — Grammar", "resUrl": "https://dictionary.cambridge.org/grammar/british-grammar/"}, {"id": 5, "stage": "Stage 1 · Precision & Clean Grammar", "title": "Cutting 35% Bloat: The Orwell & Strunk Rule", "explain": "Executive writing respects the reader's time. Cut throat-clearing phrases: 'In order to' -> 'To'; 'Due to the fact that' -> 'Because'; 'At this point in time' -> 'Now'; 'I just wanted to reach out and ask if...' -> 'Could you...'. Short, muscular sentences project authority.", "sampleAr": "Weak: I am writing this email in order to let you know that due to the fact that the API failed, we need more time.\nExecutive: The API failed during load testing, so we need 24 extra hours to stabilize it.", "sampleTr": "25 words compressed to 16 — twice the clarity, zero apology fluff.", "drill": "Write a 60-word status update, then ruthlessly edit it down to under 35 words without losing a single fact.", "resName": "George Orwell — Politics & English", "resUrl": "https://www.orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/"}, {"id": 6, "stage": "Stage 2 · Executive Writing & Vocabulary", "title": "Precision Vocabulary: Replacing Flat Words With Exact Ones", "explain": "Great speakers don't use obscure, show-off words — they use exact ones. Upgrade flat words: 'very big' -> 'substantial / significant'; 'problem' -> 'bottleneck / constraint / failure mode'; 'fix' -> 'resolve / remediate'; 'good idea' -> 'compelling approach'; 'show' -> 'demonstrate / highlight'; 'use' -> 'leverage / deploy'.", "sampleAr": "Flat: The very big problem is that the model gives bad answers.\nSharp: The primary bottleneck is retrieval drift, which degrades answer accuracy.", "sampleTr": "Precision shows you understand the underlying mechanism, not just the surface.", "drill": "Write 4 sentences about your work or business news replacing flat adjectives ('very good/bad/big') with exact nouns and verbs.", "resName": "Oxford Learner's Dictionary", "resUrl": "https://www.oxfordlearnersdictionaries.com/"}, {"id": 7, "stage": "Stage 2 · Executive Writing & Vocabulary", "title": "The BLUF Email & Executive Memo Architecture", "explain": "Busy directors scan emails in 8 seconds. Structure every professional message in 3 tight blocks: (1) Subject line with action/topic, (2) Sentence 1 = Bottom Line Up Front (decision, update, or exact ask), (3) 2–3 concise bullets with facts/options + clear next step & deadline.", "sampleAr": "Subject: Decision Needed: RAG Database Choice (pgvector vs Qdrant)\n\nI recommend PostgreSQL + pgvector for Q1 launch to cut infra overhead by 40%.\n• Reuses our existing Postgres cluster\n• Meets <120ms p95 latency at 100k chunks\nNext step: Approve by Thursday 4 PM to begin migration.", "sampleTr": "Zero fluff, instant scannability, undeniable ownership.", "drill": "Draft one real outreach message to a hiring manager or one technical proposal email using the 3-block BLUF structure.", "resName": "Purdue OWL — Workplace Writers", "resUrl": "https://owl.purdue.edu/owl/subject_specific_writing/professional_technical_writing/index.html"}, {"id": 8, "stage": "Stage 2 · Executive Writing & Vocabulary", "title": "Tone Calibration: Warm Without Weak, Firm Without Rude", "explain": "Delete nervous apologizers ('Sorry to bother you', 'I just think maybe', 'Does that make sense?') and replace with calm, peer-level phrasing: 'Thanks for your patience', 'Here is my recommendation', 'What are your thoughts on this approach?', 'I'd prefer we align on X before moving forward.'", "sampleAr": "Weak: Sorry to bother you, I was just wondering if maybe we could talk about salary?\nExecutive: Thank you for the offer — I'm excited about the role. Could we schedule 15 minutes tomorrow to walk through the compensation details?", "sampleTr": "High warmth + high self-respect = executive gravity.", "drill": "Practice replacing 'Sorry to bother you' with 'Thank you for your time' and 'Just checking in' with 'Following up on [specific item]' all week.", "resName": "Harvard Business Review / Executive Style", "resUrl": "https://owl.purdue.edu/"}, {"id": 9, "stage": "Stage 2 · Executive Writing & Vocabulary", "title": "Diplomatic Disagreement & Persuasive Framing", "explain": "Never open a disagreement with 'Actually, you're wrong' or 'No, that won't work.' Use the 3-step diplomatic bridge: (1) Anchor on shared goal, (2) Introduce tradeoff neutrally, (3) Offer concrete alternative: 'I'm aligned on shipping fast. One tradeoff with skipping evals is silent regression in production — if we add a lightweight 20-case check, we keep our timeline and protect quality.'", "sampleAr": "Phrases: 'Building on that point...' · 'One tradeoff worth weighing is...' · 'From a reliability standpoint...'", "sampleTr": "Shifts the room from ego vs. ego into team vs. problem.", "drill": "Say two diplomatic disagreement sentences aloud calmly, then write one down for a hypothetical code review.", "resName": "Oxford Collocations & Academic Phrasebank", "resUrl": "https://www.phrasebank.manchester.ac.uk/"}, {"id": 10, "stage": "Stage 2 · Executive Writing & Vocabulary", "title": "Transitional Flow: Making Ideas Glide Effortlessly", "explain": "Upgrade basic 'and / but / so' connectors into crisp logical bridges: Contrast ('However', 'That said', 'Conversely'), Cause/Effect ('Consequently', 'As a result', 'Which means'), Emphasis ('Crucially', 'More importantly'), Synthesis ('Taken together', 'In short').", "sampleAr": "The model is fast; that said, latency spikes under concurrency. Crucially, adding Redis caching resolves both speed and API cost.", "sampleTr": "Logical signposts let listeners follow complex architectures without losing the thread.", "drill": "Explain a complex topic (like RAG or Geopolitics) aloud for 90 seconds using 'That said', 'Crucially', and 'As a result'.", "resName": "Manchester Academic Phrasebank", "resUrl": "https://www.phrasebank.manchester.ac.uk/"}, {"id": 11, "stage": "Stage 3 · Spoken Mastery & Rhythm", "title": "Word Stress & Crisp Pronunciation (Clarity Across Accents)", "explain": "You do NOT need a fake foreign accent to sound world-class — you need crystal-clear **word stress** and crisp consonants. Watch high-frequency stress traps: de-VEL-op (not DEV-elop), da-TA / DAY-ta, ar-chi-TEC-ture, e-CON-o-my, pro-JEC-tion, in-FRA-struc-ture. Always verify tricky tech/business words on YouGlish.", "sampleAr": "Practice aloud: DE-ter-mine · de-VEL-op-ment · ar-chi-TEC-ture · stra-TE-gic · con-SEN-sus · nu-ANCE", "sampleTr": "Clear syllable stress makes your English effortlessly understood in London, New York, Riyadh, and Bengaluru.", "drill": "Check 5 technical or business words you use often on YouGlish.com and repeat each clearly 5 times in a full sentence.", "resName": "YouGlish (Real Native Pronunciation)", "resUrl": "https://youglish.com/"}, {"id": 12, "stage": "Stage 3 · Spoken Mastery & Rhythm", "title": "Sentence Rhythm, Thought-Grouping & Connected Speech", "explain": "Monotone or choppy word-by-word delivery drains energy from great ideas. Group words into natural 4–7 word 'thought chunks', lightly stress the 1–2 key meaning words in each chunk, and pause briefly between chunks. Let your voice breathe.", "sampleAr": "Chunked: 'When we switched to hybrid search / [pause] / retrieval accuracy jumped / by TWENTY-SIX percent / [pause] / with ZERO added latency.'", "sampleTr": "Thought-grouping instantly turns normal speech into keynote delivery.", "drill": "Read that sample sentence aloud 3 times, pausing cleanly at each slash and punching the capitalized key words.", "resName": "YouGlish — Shadowing Real Speakers", "resUrl": "https://youglish.com/"}, {"id": 13, "stage": "Stage 3 · Spoken Mastery & Rhythm", "title": "The 5-Minute Executive Shadowing Protocol", "explain": "The fastest way to upgrade spoken English cadence is daily shadowing: pick a 2-minute clip of a calm, articulate speaker (e.g., Jensen Huang, Satya Nadella, Warren Buffett, or a sharp podcast host), listen to 1 sentence, pause, and mimic their exact pacing, pauses, and vocal inflection.", "sampleAr": "Rule: Focus 80% on rhythm, pauses, and downward inflection — not speed.", "sampleTr": "Two weeks of 5-minute shadowing visibly transforms how smoothly English rolls off your tongue.", "drill": "Do one 5-minute shadowing session today with a tech keynote or executive interview clip.", "resName": "TED Talks / YouGlish", "resUrl": "https://www.ted.com/talks"}, {"id": 14, "stage": "Stage 3 · Spoken Mastery & Rhythm", "title": "Impromptu Thinking: Answering Unexpected Questions Like a Leader", "explain": "When put on the spot ('What's your take on AI regulation?' or 'Why should we hire you?'), never panic-ramble. Buy 2 seconds calmly ('That's a great question — I look at it through two lenses...'), state your 2–3 buckets clearly, and close cleanly without trailing off.", "sampleAr": "Structure: 'I see two core angles here. First, [point A]. Second, [point B]. Taken together, [crisp conclusion].'", "sampleTr": "Structured signposting ('First... Second... Taken together...') makes you sound 10× more composed under pressure.", "drill": "Pick any random news headline today and deliver a 60-second 'Two Lenses' impromptu answer aloud.", "resName": "Stanford GSB — Think Fast, Talk Smart", "resUrl": "https://www.gsb.stanford.edu/insights/think-fast-talk-smart-podcast"}, {"id": 15, "stage": "Stage 3 · Spoken Mastery & Rhythm", "title": "High-Level Reading & Synthesis (Writing Sharp 150-Word Briefs)", "explain": "You become what you read. Reading 1 crisp long-form essay per week (The Economist, Paul Graham, Howard Marks memos, Anthropic Engineering Blog) and writing a 150-word synthesis in your own clean prose trains executive vocabulary, analytical thinking, and writing poise simultaneously.", "sampleAr": "Weekly habit: Read 1 elite essay -> Extract 3 sharp phrases -> Write a 150-word BLUF summary.", "sampleTr": "Input quality directly determines output elegance.", "drill": "Read one short essay from Paul Graham or an engineering blog today and write a tight 5-sentence summary in your own words.", "resName": "Paul Graham Essays (Free Classic Prose)", "resUrl": "https://paulgraham.com/articles.html"}]};
  const ARABIC_SCRIPT = [["ا", "ا", "ـا", "ـا", "Alif", "aa / glottal", true, "Empty space of mouth (long vowel)"], ["ب", "بـ", "ـبـ", "ـب", "Ba", "b", false, "Both lips pressed gently"], ["ت", "تـ", "ـتـ", "ـت", "Ta", "t (soft)", false, "Tongue tip against upper front teeth base"], ["ث", "ثـ", "ـثـ", "ـث", "Tha", "th (think)", false, "Tongue tip lightly between front teeth"], ["ج", "جـ", "ـجـ", "ـج", "Jeem", "j", false, "Middle of tongue to upper palate"], ["ح", "حـ", "ـحـ", "ـح", "Ha", "heavy breath H", false, "Middle of throat (clean breathy H, no scrape)"], ["خ", "خـ", "ـخـ", "ـخ", "Kha", "kh (throat)", false, "Upper throat (light crisp scrape)"], ["د", "د", "ـد", "ـد", "Dal", "d (soft)", true, "Tongue tip against upper front teeth base"], ["ذ", "ذ", "ـذ", "ـذ", "Dhal", "th (this)", true, "Tongue tip lightly between front teeth"], ["ر", "ر", "ـر", "ـر", "Ra", "r (rolled)", true, "Tip of tongue tapping upper gum ridge"], ["ز", "ز", "ـز", "ـز", "Zay", "z", true, "Tongue tip behind lower teeth with buzz"], ["س", "سـ", "ـسـ", "ـس", "Seen", "s", false, "Sharp light S behind lower teeth"], ["ش", "شـ", "ـشـ", "ـش", "Sheen", "sh", false, "Middle of tongue spreading air"], ["ص", "صـ", "ـصـ", "ـص", "Sad", "heavy S", false, "Full-mouth heavy S (back of tongue raised)"], ["ض", "ضـ", "ـضـ", "ـض", "Dad", "heavy D", false, "Side of tongue against upper molars"], ["ط", "طـ", "ـطـ", "ـط", "Taa", "heavy T", false, "Full-mouth heavy T (back of tongue raised)"], ["ظ", "ظـ", "ـظـ", "ـظ", "Dhaa", "heavy DH", false, "Full-mouth heavy 'th' (as in 'that')"], ["ع", "عـ", "ـعـ", "ـع", "'Ayn", "deep throat 'a", false, "Middle of throat squeezed gently"], ["غ", "غـ", "ـغـ", "ـغ", "Ghayn", "gh (gargle)", false, "Upper throat (voiced, like French R)"], ["ف", "فـ", "ـفـ", "ـف", "Fa", "f", false, "Upper front teeth on inner lower lip"], ["ق", "قـ", "ـقـ", "ـق", "Qaf", "deep Q", false, "Deepest back of tongue against soft palate"], ["ك", "كـ", "ـكـ", "ـك", "Kaf", "k", false, "Back of tongue slightly forward of Qaf"], ["ل", "لـ", "ـلـ", "ـل", "Lam", "l", false, "Front edge of tongue to upper gums"], ["م", "مـ", "ـمـ", "ـم", "Meem", "m", false, "Lips closed gently"], ["ن", "نـ", "ـنـ", "ـن", "Noon", "n", false, "Tongue tip to upper gum ridge + nasal"], ["ه", "هـ", "ـهـ", "ـه", "Ha", "soft h", false, "Deepest bottom of throat (like English 'hat')"], ["و", "و", "ـو", "ـو", "Waw", "w / oo", true, "Lips rounded tightly"], ["ي", "يـ", "ـيـ", "ـي", "Ya", "y / ee", false, "Middle of tongue raised toward palate"]];
  const URDU_EXTRA = [["پ", "پـ", "ـپـ", "ـپ", "Pe", "p (like 'pen')", false, "3 dots below — same shape as ب"], ["ٹ", "ٹـ", "ـٹـ", "ـٹ", "Te (Hard)", "hard T (retroflex)", false, "Small ط above — tongue curls back"], ["چ", "چـ", "ـچـ", "ـچ", "Che", "ch (like 'chair')", false, "3 dots inside — same shape as ج"], ["ڈ", "ڈ", "ـڈ", "ـڈ", "Dal (Hard)", "hard D (retroflex)", true, "Small ط above — right-only connector"], ["ڑ", "ڑ", "ـڑ", "ـڑ", "Re (Hard)", "flap R (bada)", true, "Small ط above — right-only connector"], ["ژ", "ژ", "ـژ", "ـژ", "Zhe", "zh (measure)", true, "3 dots above — right-only connector (rare)"], ["گ", "گـ", "ـگـ", "ـگ", "Gaf", "g (like 'go')", false, "Double stroke above — same shape as ک"], ["ں", "نـ", "ـنـ", "ـں", "Noon Ghunna", "nasal 'n' (hain)", false, "Dotless Noon at end of word nasalizes vowel"], ["ہ", "ہـ", "ـہـ", "ـہ", "Chhoti He", "soft 'h' / final 'a'", false, "At word end often sounds 'a' (کمرا/کمرہ)"], ["ے", "یـ", "ـیـ", "ـے", "Badi Ye", "'ay / ai' (hai)", false, "Appears ONLY at word end (ہے، کے، میرے)"]];
  const URDU_ASPIRATED = [["بھ", "bh", "بھائی (Bhai — brother)"], ["پھ", "ph", "پھل (Phal — fruit)"], ["تھ", "th", "تھوڑا (Thoda — a little)"], ["ٹھ", "Th", "ٹھیک (Theek — fine/okay)"], ["جھ", "jh", "جھوٹ (Jhoot — lie)"], ["چھ", "chh", "اچھا (Accha — good)"], ["دھ", "dh", "دھوپ (Dhoop — sunlight)"], ["کھ", "kh (soft)", "کھانا (Khana — food)"], ["گھ", "gh (soft)", "گھر (Ghar — home)"]];
  const ROOT_BRIDGE = [{"root": "ع - ل - م", "core": "Knowledge / Knowing", "ar": "عَلِمَ (knew) · عِلْم (knowledge) · عَالِم (scholar) · تَعْلِيم (education) · مُعَلِّم (teacher)", "ur": "علم (Ilm) · تعلیم (Ta'leem) · عالم (Aalim) · معلوم (Ma'loom = known)", "en": "Knowledge, education, science, awareness"}, {"root": "ك - ت - ب", "core": "Writing / Recording", "ar": "كَتَبَ (wrote) · كِتَاب (book) · كَاتِب (writer) · مَكْتَب (office/desk) · مَكْتَبَة (library)", "ur": "کتاب (Kitab) · مکتب (Maktab) · مکتوب (Maktoob = letter) · کاتب (Katib)", "en": "Book, write, office, script, library"}, {"root": "ص - ب - ر", "core": "Steadfast Patience", "ar": "صَبَرَ (was patient) · صَبْر (patience) · صَابِر (patient one) · اصْبِرْ (be patient!)", "ur": "صبر (Sabr) · صابر (Sabir) · بے صبری (Be-sabri = impatience)", "en": "Steadfastness, endurance, composure under trial"}, {"root": "ع - م - ل", "core": "Action / Work", "ar": "عَمِلَ (worked) · عَمَل (deed/work) · عَامِل (worker) · مُعَامَلَة (dealing/transaction)", "ur": "عمل (Amal) · عملی (Amali = practical) · معاملہ (Mu'amalah = matter)", "en": "Action, execution, practice, transaction"}, {"root": "ح - ق - ق", "core": "Truth / Right / Reality", "ar": "حَقّ (truth/right) · حَقِيقَة (reality) · تَحْقِيق (verification/research)", "ur": "حق (Haq) · حقیقت (Haqeeqat = reality) · تحقیق (Tahqeeq = research)", "en": "Truth, right, reality, verification"}, {"root": "س - ل - م", "core": "Peace / Wholeness / Submission", "ar": "سَلَام (peace) · إِسْلَام (Islam) · مُسْلِم (Muslim) · سَلِيم (sound/pure)", "ur": "سلام (Salam) · سلامتی (Salamati = safety) · تسلیم (Tasleem = acceptance)", "en": "Peace, safety, soundness, surrender to Allah"}, {"root": "ش - ك - ر", "core": "Gratitude / Thanks", "ar": "شَكَرَ (thanked) · شُكْر (gratitude) · شَاكِر (grateful) · مَشْكُور (thanked/Gulf 'thanks')", "ur": "شکر (Shukr) · شکریہ (Shukriya) · شکر گزار (Shukr-guzar = grateful)", "en": "Gratitude, appreciation, thankfulness"}, {"root": "ذ - ك - ر", "core": "Remembrance / Mention", "ar": "ذَكَرَ (remembered) · ذِكْر (dhikr/remembrance) · تَذْكِرَة (reminder/ticket) · مُذَكِّرَة (memo)", "ur": "ذکر (Zikr) · تذکرہ (Tazkirah = mention/biography)", "en": "Remembrance, reminder, mention, mindfulness"}, {"root": "ق - ل - ب", "core": "Heart / Turning", "ar": "قَلْب (heart) · قُلُوب (hearts) · انْقِلَاب (turning/revolution)", "ur": "قلب (Qalb) · سکونِ قلب (Sukoon-e-qalb) · انقلاب (Inqilab)", "en": "Heart, core, transformation, turning"}, {"root": "ح - ك - م", "core": "Wisdom / Judgment / Rule", "ar": "حِكْمَة (wisdom) · حَكِيم (wise) · حُكْم (ruling) · حُكُومَة (government) · مَحْكَمَة (court)", "ur": "حکمت (Hikmat) · حکیم (Hakeem) · حکم (Hukm) · حکومت (Hukumat)", "en": "Wisdom, judgment, governance, authority"}, {"root": "ف - ك - ر", "core": "Deep Thought / Reflection", "ar": "فِكْر (thought) · فِكْرَة (idea) · تَفَكُّر (contemplation) · مُفَكِّر (thinker)", "ur": "فکر (Fikr) · تفکر (Tafakkur) · مفکر (Mufakkir = thinker)", "en": "Thought, idea, reflection, intellectual rigor"}, {"root": "ر - ح - م", "core": "Mercy / Compassion", "ar": "رَحْمَة (mercy) · رَحْمَٰن (Most Merciful) · رَحِيم (Especially Merciful) · رَحِم (womb/kinship)", "ur": "رحم (Rahm) · رحمت (Rahmat) · مہربان/رحیم (Raheem)", "en": "Mercy, compassion, grace, kinship"}, {"root": "س - ف - ر", "core": "Journey / Travel", "ar": "سَفَر (travel) · مُسَافِر (traveler) · سَفَارَة (embassy) · سَفِير (ambassador)", "ur": "سفر (Safar) · مسافر (Musafir) · سفیر (Safeer = ambassador)", "en": "Journey, travel, diplomacy, ambassador"}, {"root": "ص - د - ق", "core": "Truthfulness / Sincerity", "ar": "صِدْق (truthfulness) · صَادِق (truthful) · صَدَقَة (charity) · صَدِيق (true friend)", "ur": "صدق (Sidq) · صادق (Sadiq) · صدقہ (Sadaqah) · تصدیق (Tasdeeq = verification)", "en": "Truthfulness, integrity, charity, true friendship"}, {"root": "ع - د - ل", "core": "Justice / Balance", "ar": "عَدْل (justice) · عَادِل (just) · اعْتِدَال (moderation/balance) · تَعْدِيل (adjustment)", "ur": "عدل (Adl) · عادل (Adil) · اعتدال (E'tidal = balance) · عدالت (Adalat = court)", "en": "Justice, fairness, equilibrium, calibration"}, {"root": "ف - ه - م", "core": "Understanding / Insight", "ar": "فَهِمَ (understood) · فَهْم (understanding) · مَفْهُوم (concept) · تَفَاهُم (mutual understanding)", "ur": "فہم (Fahm) · مفہوم (Mafhoom = meaning) · غلط فہمی (Ghalat-fahmi = misunderstanding)", "en": "Understanding, comprehension, concept"}, {"root": "ط - ل - ب", "core": "Seeking / Requesting", "ar": "طَلَبَ (sought) · طَالِب (student/seeker) · مَطْلَب (meaning/aim) · مَطْلُوب (required)", "ur": "طلب (Talab) · طالبِ علم (Talib-e-ilm = student) · مطلب (Matlab = meaning)", "en": "Seeking, student, objective, requirement"}, {"root": "و - ق - ت", "core": "Time / Appointed Window", "ar": "وَقْت (time) · أَوْقَات (times) · مُؤَقَّت (temporary)", "ur": "وقت (Waqt) · اوقات (Auqat) · بروقت (Bar-waqt = on time)", "en": "Time, schedule, punctuality, season"}];
  const PRACTICE_DRILLS = [{"lang": "english", "tag": "Executive Email Rewrite", "prompt": "Rewrite cleanly: 'Kindly revert back to me ASAP after you discuss about the proposal with your team and please do the needful.'", "model": "Please let me know your team's feedback on the proposal by Thursday so we can finalize next steps.", "tip": "Cut 'kindly', 'revert back', 'discuss about', and 'do the needful'. Add a calm, specific timeline."}, {"lang": "english", "tag": "Interview Answer Polish", "prompt": "Rewrite with active voice: 'Actually, there was a very big issue in our system and I somehow fixed the thing so it became fast.'", "model": "Our API faced a major latency bottleneck under peak traffic. I introduced Redis caching and SQL indexing, cutting p95 response time by 45%.", "tip": "Zero 'actually/somehow/thing'. State Bottleneck -> Concrete Action -> Measurable Result."}, {"lang": "english", "tag": "Diplomatic Disagreement", "prompt": "Rewrite without sounding rude or weak: 'No, I think skipping testing is a bad idea and will probably break everything.'", "model": "I'm fully aligned on hitting Friday's release. One risk with skipping automated checks is silent production regressions — if we run a 20-case smoke suite today, we stay on schedule and protect reliability.", "tip": "Shared Goal -> Neutral Risk -> Concrete Solution."}, {"lang": "english", "tag": "Crisp Self-Introduction", "prompt": "Rewrite smoothly: 'Myself [Name]. I am having 2 years experience and currently I am looking for a good AI job.'", "model": "I'm [Name]. I'm an IT engineering graduate transitioning from enterprise web content into Applied AI and data systems, where I build production Python APIs, hybrid RAG pipelines, and evaluated agents.", "tip": "Never say 'Myself X' or 'I am having'. Lead with identity + shipped proof."}, {"lang": "english", "tag": "Tone Calibration (Follow-Up)", "prompt": "Rewrite with quiet confidence: 'Sorry to disturb you again sir, I just wanted to check if there is any update on my interview?'", "model": "Hi [Name], following up on our Applied AI Engineer conversation last Tuesday — let me know if any additional project details would be helpful as your team finalizes next steps.", "tip": "Never apologize for following up politely. Offer value and keep peer-level respect."}, {"lang": "arabic", "tag": "Qur'an & Root Understanding", "prompt": "Read aloud & translate: إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "tts": "إن الله مع الصابرين", "tr": "Innallaha ma'as-sabirin", "model": "Indeed, Allah is with the patient/steadfast ones (Al-Baqarah 2:153). Root: ص-ب-ر (Sabr -> Sabirin = plural 'doers of patience').", "tip": "Write this verse once by hand and notice how مَعَ (with) causes the ending -in."}, {"lang": "arabic", "tag": "Everyday Gulf & MSA Conversation", "prompt": "How do you warmly greet a colleague in Riyadh and ask how they are?", "tts": "السلام عليكم، كيف حالك يا أخي؟ يعطيك العافية", "tr": "Assalamu alaykum, kef halak ya akhi? Ya'tik al-'afiyah!", "model": "السَّلَامُ عَلَيْكُمْ، كِيفْ حَالَكْ يَا أَخِي؟ (or شْلُونَكْ؟) — Reply: الْحَمْدُ لِلَّهِ بِخَيْر، وَأَنْتَ؟ · Add يَعْطِيكَ الْعَافِيَة (May Allah give you strength/health) to show instant warmth.", "tip": "Speak slowly and clearly — warmth + clear ع ('Ayn) earns huge respect."}, {"lang": "arabic", "tag": "Unvoweled Reading Challenge", "prompt": "Read aloud WITHOUT Harakat and translate: أتعلم اللغة العربية كل يوم لأنها لغة القرآن", "tts": "أتعلم اللغة العربية كل يوم لأنها لغة القرآن", "tr": "Ata'allamul-lughatal-'Arabiyyata kulla yawmin li-annaha lughatul-Qur'an", "model": "I learn the Arabic language every day because it is the language of the Qur'an.", "tip": "Spot the Form V verb أَتَعَلَّمُ (I learn) from root ع-ل-م and the connector لِأَنَّ (because)."}, {"lang": "arabic", "tag": "Workplace Arabic (Gulf Ready)", "prompt": "Say aloud: 'Consider it done, brother — the project will be ready tomorrow by Allah's leave.'", "tts": "أبشر يا أخي، المشروع جاهز بكرة بإذن الله", "tr": "Abshir ya akhi, al-mashru' jahiz bukrah bi-idhnillah", "model": "أَبْشِرْ يَا أَخِي، الْمَشْرُوع جَاهِز بُكْرَة بِإِذْنِ اللَّهِ (MSA: سَيَكُونُ الْمَشْرُوعُ جَاهِزًا غَدًا بِإِذْنِ اللَّهِ).", "tip": "'Abshir' is one of the warmest, most respected everyday expressions in Saudi Arabia."}, {"lang": "arabic", "tag": "Write & Speak (Daily Routine)", "prompt": "Translate into Arabic (write on paper + say aloud): 'I wake up early, pray Fajr in the masjid, and read the Qur'an.'", "tts": "أستيقظ مبكرا وأصلي الفجر في المسجد وأقرأ القرآن", "tr": "Astayqizu mubakkiran wa usallil-Fajra fil-masjidi wa aqra'ul-Qur'an", "model": "أَسْتَيْقِظُ مُبَكِّرًا وَأُصَلِّي الْفَجْرَ فِي الْمَسْجِدِ وَأَقْرَأُ الْقُرْآنَ", "tip": "Notice every 'I' present-tense verb begins with أَ (Astayqizu, Usalli, Aqra'u)."}, {"lang": "urdu", "tag": "Urdu Script Reading (Extra Letters)", "prompt": "Read aloud & translate: میرا گھر بڑا اور صاف ہے، اور میں روزانہ کتاب پڑھتا ہوں", "tts": "میرا گھر بڑا اور صاف ہے، اور میں روزانہ کتاب پڑھتا ہوں", "tr": "Mera ghar bada aur saaf hai, aur main rozana kitab padhta hoon", "model": "My home is big and clean, and I read a book every day. Notice گھ (gh), ڑ (hard r), پ (p), ڑھ (dh), ں (nasal), ے (ay).", "tip": "Toggle transliteration OFF to test pure Nastaliq reading!"}, {"lang": "urdu", "tag": "Talaffuz (Pronunciation) Drill", "prompt": "Read aloud with crisp Nuqta sounds (ق خ غ ز ف): وقت کی قدر کرنا اور غلط بات سے بچنا ضروری ہے", "tts": "وقت کی قدر کرنا اور غلط بات سے بچنا ضروری ہے", "tr": "Waqt ki qadr karna aur ghalat baat se bachna zaroori hai", "model": "Valuing time and avoiding wrong speech is essential. Focus sharply on: WaQt, Qadr, GHalat, Zaroori.", "tip": "Keep ق (qadr) deep in the throat and غ (ghalat) voiced — never soften them to k/g."}, {"lang": "urdu", "tag": "Casual -> Fasih Urdu Upgrade", "prompt": "Upgrade this casual Hinglish sentence into graceful Urdu: 'Actually, yeh kaam start karna bahut important hai.'", "tts": "دراصل، اس کام کا آغاز کرنا نہایت ضروری ہے", "tr": "Dar-asl, is kaam ka aaghaz karna nihayat zaroori hai", "model": "دراصل، اس کام کا آغاز کرنا نہایت ضروری ہے (Dar-asl = actually, aaghaz = start, nihayat zaroori = very important).", "tip": "Say it slowly twice — notice how immediately dignified and mature it sounds."}, {"lang": "urdu", "tag": "Past Tense 'Ne' Agreement Drill", "prompt": "Translate into clean Urdu (write + speak): 'Today I learned a new lesson and read a good book.'", "tts": "آج میں نے ایک نیا سبق سیکھا اور ایک اچھی کتاب پڑھی", "tr": "Aaj main ne ek naya sabaq seekha aur ek acchi kitab padhi", "model": "آج میں نے ایک نیا سبق سیکھا اور ایک اچھی کتاب پڑھی — Notice سیکھا (m, matches سبق) vs پڑھی (f, matches کتاب)!", "tip": "Write both phrases on paper to lock in پ، ک، کھ، ڑھ."}, {"lang": "urdu", "tag": "Polite Tehzeeb & Adab", "prompt": "How do you gracefully welcome an elder or respected guest and invite them to sit in refined Urdu?", "tts": "السلام علیکم، خوش آمدید! براہِ کرم تشریف رکھیے", "tr": "Assalamu alaykum, khush-amdeed! Barah-e-karam tashreef rakhiye", "model": "السلام علیکم، خوش آمدید! براہِ کرم تشریف رکھیے، آپ کی آمد سے بڑی خوشی ہوئی (Welcome! Please have a seat; your arrival brought great joy).", "tip": "Notice the calm warmth — real tehzeeb never feels stiff when spoken softly."}];
  const FREE_RESOURCES = [{"lang": "Arabic", "title": "Madinah Arabic (Books 1–3 Free)", "desc": "The gold-standard structured path from reading Harakat to full Qur'anic & Fusha grammar (Nahw & Sarf).", "url": "https://www.madinaharabic.com/arabic-language-course/lessons/"}, {"lang": "Arabic", "title": "Quranic Arabic Corpus", "desc": "Word-by-word morphology, root dictionary, and syntax tree for every single verse of the Qur'an.", "url": "https://corpus.quran.com/"}, {"lang": "Arabic", "title": "Al Jazeera Learning Arabic & Playaling", "desc": "Graded modern Arabic articles + real Gulf/MSA short video clips with transcripts.", "url": "https://learning.aljazeera.net/en"}, {"lang": "Urdu", "title": "Rekhta Aamozish (Free Interactive Script)", "desc": "The best step-by-step Nastaliq reading and writing course online — built for learners from scratch.", "url": "https://www.aamozish.com/"}, {"lang": "Urdu", "title": "Rekhta Dictionary (With Audio Talaffuz)", "desc": "Check exact Urdu script, pronunciation, gender, and Fasih synonyms instantly.", "url": "https://www.rekhtadictionary.com/"}, {"lang": "Urdu", "title": "BBC Urdu", "desc": "Crisp daily news reading and audio bulletins for modern political, business, and tech Urdu.", "url": "https://www.bbc.com/urdu"}, {"lang": "English", "title": "YouGlish (Real Pronunciation & Shadowing)", "desc": "Hear any English word or executive phrase spoken naturally in thousands of real keynotes and interviews.", "url": "https://youglish.com/"}, {"lang": "English", "title": "Purdue OWL & Manchester Phrasebank", "desc": "Reference guides for razor-sharp conciseness, active voice, and diplomatic phrasing.", "url": "https://www.phrasebank.manchester.ac.uk/"}, {"lang": "English", "title": "Paul Graham Essays", "desc": "Masterclass in clear, modern, zero-fluff English prose for engineers and thinkers.", "url": "https://paulgraham.com/articles.html"}];

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function escapeHTML(str) {
    return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function buildDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      activeLang: "arabic",
      showTranslit: true,
      activeMod: { arabic: 1, urdu: 1, english: 1 },
      completed: { arabic: {}, urdu: {}, english: {} },
      notes: {}, // "arabic_1": "my practice note"
      masteredDrills: []
    };
  }

  function sanitizeState(raw) {
    const base = buildDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const clean = { ...base };
    if (["arabic", "urdu", "english"].includes(raw.activeLang)) clean.activeLang = raw.activeLang;
    if (typeof raw.showTranslit === "boolean") clean.showTranslit = raw.showTranslit;
    if (raw.activeMod && typeof raw.activeMod === "object") {
      ["arabic", "urdu", "english"].forEach((l) => {
        const v = Number(raw.activeMod[l]);
        if (Number.isInteger(v) && v >= 1 && v <= TRACKS[l].length) clean.activeMod[l] = v;
      });
    }
    if (raw.completed && typeof raw.completed === "object") {
      ["arabic", "urdu", "english"].forEach((l) => {
        if (raw.completed[l] && typeof raw.completed[l] === "object") clean.completed[l] = raw.completed[l];
      });
    }
    if (raw.notes && typeof raw.notes === "object") clean.notes = raw.notes;
    if (Array.isArray(raw.masteredDrills)) {
      clean.masteredDrills = raw.masteredDrills.filter((i) => Number.isInteger(i) && i >= 0 && i < PRACTICE_DRILLS.length);
    }
    return clean;
  }

  let storageOk = true;
  function loadState() {
    try {
      const p = localStorage.getItem(STORAGE_KEY);
      if (p) return sanitizeState(JSON.parse(p));
      const b = localStorage.getItem(BACKUP_KEY);
      if (b) return sanitizeState(JSON.parse(b));
    } catch (_) {
      try {
        const b = localStorage.getItem(BACKUP_KEY);
        if (b) return sanitizeState(JSON.parse(b));
      } catch (__) {
        storageOk = false;
      }
    }
    return buildDefaultState();
  }

  function saveState() {
    if (!storageOk) return;
    try {
      const payload = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, payload);
      if (localStorage.getItem(STORAGE_KEY) === payload) localStorage.setItem(BACKUP_KEY, payload);
    } catch (_) {
      storageOk = false;
      document.getElementById("storage-warning")?.classList.remove("hidden");
    }
  }

  let state = loadState();
  let activeScriptSub = "roots";
  let activePracticeLang = "all";
  let activeDirLang = "arabic";
  let revealedDrills = new Set();
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  // Safe Browser TTS (Arabic / Urdu / English)
  function speakText(text, lang) {
    if (!("speechSynthesis" in window)) {
      showToast("Voice playback not supported in this browser.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === "arabic" ? "ar-SA" : (lang === "urdu" ? "ur-PK" : "en-US");
      utter.rate = lang === "english" ? 0.94 : 0.82;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("Could not play audio on this device.");
    }
  }

  function getNextUnfinished(lang, afterId = 0) {
    const list = TRACKS[lang];
    for (let i = afterId; i < list.length; i++) {
      if (!state.completed[lang][list[i].id]) return list[i].id;
    }
    for (let i = 0; i < list.length; i++) {
      if (!state.completed[lang][list[i].id]) return list[i].id;
    }
    return (afterId % list.length) + 1;
  }

  function renderHeader() {
    const btn = document.getElementById("btn-toggle-tr");
    btn.textContent = state.showTranslit ? "Translit: ON" : "Translit: OFF";
    btn.classList.toggle("off", !state.showTranslit);
  }

  function renderTracksTab() {
    renderHeader();
    ["arabic", "urdu", "english"].forEach((l) => {
      const done = Object.keys(state.completed[l]).length;
      document.getElementById(`count-${l}`).textContent = `${done}/${TRACKS[l].length}`;
    });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.activeLang);
    });

    const lang = state.activeLang;
    const list = TRACKS[lang];
    const mod = list.find((m) => m.id === state.activeMod[lang]) || list[0];
    const isDone = Boolean(state.completed[lang][mod.id]);
    const doneCount = Object.keys(state.completed[lang]).length;
    const pct = Math.round((doneCount / list.length) * 100);

    document.getElementById("mod-stage-pill").textContent = mod.stage;
    document.getElementById("mod-pos-label").textContent = `Lesson ${mod.id} of ${list.length}${isDone ? " · Done" : ""}`;
    document.getElementById("mod-title").textContent = mod.title;
    document.getElementById("track-progress-fill").style.width = `${pct}%`;
    document.getElementById("mod-explain").textContent = mod.explain;

    const sampleAr = document.getElementById("mod-sample-ar");
    sampleAr.textContent = mod.sampleAr;
    sampleAr.classList.toggle("rtl", lang === "arabic" || lang === "urdu");

    const sampleTr = document.getElementById("mod-sample-tr");
    sampleTr.textContent = mod.sampleTr;
    sampleTr.classList.toggle("hidden", !state.showTranslit && lang !== "english");

    document.getElementById("mod-drill").textContent = mod.drill;

    const rLink = document.getElementById("mod-res-link");
    rLink.href = mod.resUrl;
    rLink.textContent = mod.resName;

    document.getElementById("btn-complete-mod").textContent = isDone
      ? "Update & Jump to Next"
      : `Complete Lesson ${mod.id} & Next`;

    const noteKey = `${lang}_${mod.id}`;
    const noteInp = document.getElementById("input-practice-note");
    noteInp.value = state.notes[noteKey] || "";
    noteInp.dir = (lang === "arabic" || lang === "urdu") ? "auto" : "ltr";
  }

  function renderScriptTab() {
    document.querySelectorAll(".sub-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.sub === activeScriptSub);
    });
    const body = document.getElementById("script-lab-body");

    if (activeScriptSub === "roots") {
      body.innerHTML = ROOT_BRIDGE.map((r) => `
        <article class="root-card">
          <div class="root-top">
            <span class="root-core">${r.core}</span>
            <span class="root-ar">${r.root}</span>
          </div>
          <div class="root-row"><strong>Arabic:</strong> ${r.ar}</div>
          <div class="root-row"><strong>Urdu:</strong> ${r.ur}</div>
          <div class="root-row"><strong>English:</strong> ${r.en}</div>
        </article>
      `).join("");
      return;
    }

    if (activeScriptSub === "urdu_script") {
      const extraHTML = `
        <article class="card">
          <h3 class="card-title">10 Extra Urdu Letters (Beyond Your Arabic Qur'an Script)</h3>
          <p class="muted">Gold border = connects ONLY to the right (part of the 9 Shararti Nau: ا د ڈ ذ ر ڑ ز ژ و).</p>
          <div class="letter-grid">
            ${URDU_EXTRA.map(([iso, ini, med, fin, name, sound, rightOnly, note]) => `
              <div class="letter-card ${rightOnly ? "right-only" : ""}">
                <div class="letter-head">
                  <span class="letter-name">${name}</span>
                  <span class="letter-big">${iso}</span>
                </div>
                <div class="letter-forms">
                  <span><small>Start</small>${ini}</span>
                  <span><small>Mid</small>${med}</span>
                  <span><small>End</small>${fin}</span>
                </div>
                <div class="letter-note"><strong>${sound}</strong> — ${note}</div>
              </div>
            `).join("")}
          </div>
        </article>
        <article class="card">
          <h3 class="card-title">Do-Chashmi He (ھ) — Key Aspirated Sounds</h3>
          <p class="muted">Adds a clean breath puff to the letter before it (not a separate 'h' sound).</p>
          <div class="asp-grid">
            ${URDU_ASPIRATED.map(([glyph, sound, ex]) => `
              <div class="asp-card">
                <span class="asp-glyph">${glyph}</span>
                <span class="asp-sound">${sound}</span>
                <span class="asp-ex">${ex}</span>
              </div>
            `).join("")}
          </div>
        </article>
      `;
      body.innerHTML = extraHTML;
      return;
    }

    // Arabic 28 Writing Chart
    body.innerHTML = `
      <article class="card">
        <h3 class="card-title">All 28 Arabic Letters — Writing &amp; Joining Forms</h3>
        <p class="muted">Gold border = 6 Right-Only Connectors (ا د ذ ر ز و). Practice connecting strokes smoothly from right to left.</p>
        <div class="letter-grid">
          ${ARABIC_SCRIPT.map(([iso, ini, med, fin, name, sound, rightOnly, makhraj]) => `
            <div class="letter-card ${rightOnly ? "right-only" : ""}">
              <div class="letter-head">
                <span class="letter-name">${name}</span>
                <span class="letter-big">${iso}</span>
              </div>
              <div class="letter-forms">
                <span><small>Start</small>${ini}</span>
                <span><small>Mid</small>${med}</span>
                <span><small>End</small>${fin}</span>
              </div>
              <div class="letter-note"><strong>${sound}</strong> · ${makhraj}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }

  function renderPracticeTab() {
    document.getElementById("practice-mastered-pill").textContent = `${state.masteredDrills.length} / ${PRACTICE_DRILLS.length} Mastered`;
    document.querySelectorAll(".prac-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.plang === activePracticeLang);
    });

    document.getElementById("practice-list").innerHTML = PRACTICE_DRILLS.map((d, idx) => {
      if (activePracticeLang !== "all" && d.lang !== activePracticeLang) return "";
      const isMastered = state.masteredDrills.includes(idx);
      const isRev = revealedDrills.has(idx);
      const showTr = state.showTranslit && d.tr;
      return `
        <article class="prac-card ${isMastered ? "mastered" : ""}">
          <div class="prac-top">
            <span class="prac-tag">${d.lang} · ${d.tag}</span>
            ${d.tts ? `<button type="button" class="btn-mini-teal" data-tts-idx="${idx}">Listen</button>` : ""}
          </div>
          <p class="prac-prompt">${d.prompt}</p>
          ${showTr ? `<p class="translit-line">${d.tr}</p>` : ""}
          ${isRev ? `
            <div class="prac-model">
              <div>${d.model}</div>
              <div class="prac-tip">Coach cue: ${d.tip}</div>
            </div>
          ` : ""}
          <div class="prac-actions">
            <button type="button" class="btn btn-secondary" data-rev-drill="${idx}">${isRev ? "Hide Model" : "Reveal Model"}</button>
            <button type="button" class="btn ${isMastered ? "btn-primary" : "btn-ghost"}" data-mast-drill="${idx}">${isMastered ? "Mastered ✓" : "Mark Mastered"}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderVaultTab() {
    document.querySelectorAll(".dir-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.dlang === activeDirLang);
    });

    const list = TRACKS[activeDirLang];
    document.getElementById("directory-list").innerHTML = list.map((m) => {
      const isDone = Boolean(state.completed[activeDirLang][m.id]);
      const isActive = state.activeLang === activeDirLang && state.activeMod[activeDirLang] === m.id;
      return `
        <div class="dir-row ${isDone ? "done" : ""} ${isActive ? "active" : ""}">
          <div>
            <span class="dir-title">#${m.id} · ${m.title}</span>
            <span class="dir-sub">${m.stage}</span>
          </div>
          <button type="button" class="btn-mini" data-jump-lang="${activeDirLang}" data-jump-id="${m.id}">
            ${isDone ? "Done ✓" : "Open"}
          </button>
        </div>
      `;
    }).join("");

    document.getElementById("resources-list").innerHTML = FREE_RESOURCES.map((r) => `
      <a class="res-item" href="${r.url}" target="_blank" rel="noopener noreferrer">
        <strong>[${r.lang}] ${r.title} &rarr;</strong>
        <span>${r.desc}</span>
      </a>
    `).join("");
  }

  function switchTab(tab) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tab}`));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("btn-toggle-tr").addEventListener("click", () => {
      state.showTranslit = !state.showTranslit;
      saveState();
      renderTracksTab();
      renderPracticeTab();
      showToast(state.showTranslit ? "Transliteration hints shown." : "Transliteration hidden — pure script mode!");
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLang = btn.dataset.lang;
        saveState();
        renderTracksTab();
      });
    });

    document.getElementById("btn-speak-sample").addEventListener("click", () => {
      const lang = state.activeLang;
      const mod = TRACKS[lang].find((m) => m.id === state.activeMod[lang]) || TRACKS[lang][0];
      speakText(mod.sampleAr.replace(/·/g, "، "), lang);
    });

    document.getElementById("input-practice-note").addEventListener("input", (e) => {
      const lang = state.activeLang;
      const id = state.activeMod[lang];
      state.notes[`${lang}_${id}`] = e.target.value;
      saveState();
    });

    document.getElementById("btn-peek-mod").addEventListener("click", () => {
      const lang = state.activeLang;
      state.activeMod[lang] = (state.activeMod[lang] % TRACKS[lang].length) + 1;
      saveState();
      renderTracksTab();
    });

    document.getElementById("btn-complete-mod").addEventListener("click", () => {
      const lang = state.activeLang;
      const id = state.activeMod[lang];
      state.completed[lang][id] = { date: todayISO(), ts: Date.now() };
      state.activeMod[lang] = getNextUnfinished(lang, id);
      saveState();
      renderAll();
      if (navigator.vibrate) navigator.vibrate(30);
      showToast(`${lang.toUpperCase()} Lesson #${id} completed! Up next: #${state.activeMod[lang]}.`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Script Lab sub-tabs
    document.querySelectorAll(".sub-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScriptSub = btn.dataset.sub;
        renderScriptTab();
      });
    });

    // Practice Lab
    document.querySelectorAll(".prac-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePracticeLang = btn.dataset.plang;
        renderPracticeTab();
      });
    });

    document.getElementById("practice-list").addEventListener("click", (e) => {
      const tts = e.target.closest("[data-tts-idx]");
      if (tts) {
        const item = PRACTICE_DRILLS[Number(tts.dataset.ttsIdx)];
        if (item) speakText(item.tts || item.prompt, item.lang);
        return;
      }
      const rev = e.target.closest("[data-rev-drill]");
      if (rev) {
        const idx = Number(rev.dataset.revDrill);
        if (revealedDrills.has(idx)) revealedDrills.delete(idx);
        else revealedDrills.add(idx);
        renderPracticeTab();
        return;
      }
      const mast = e.target.closest("[data-mast-drill]");
      if (mast) {
        const idx = Number(mast.dataset.mastDrill);
        if (state.masteredDrills.includes(idx)) state.masteredDrills = state.masteredDrills.filter((x) => x !== idx);
        else state.masteredDrills.push(idx);
        saveState();
        renderPracticeTab();
      }
    });

    // Vault Directory
    document.querySelectorAll(".dir-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDirLang = btn.dataset.dlang;
        renderVaultTab();
      });
    });

    document.getElementById("directory-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-id]");
      if (!btn) return;
      state.activeLang = btn.dataset.jumpLang;
      state.activeMod[state.activeLang] = Number(btn.dataset.jumpId);
      saveState();
      renderAll();
      switchTab("tracks");
    });

    // Export / Import JSON
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bayan-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JSON backup downloaded.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.schemaVersion === SCHEMA_VERSION) {
            state = sanitizeState(parsed);
            saveState();
            renderAll();
            showToast("Backup restored safely!");
          } else {
            showToast("Unrecognized Bayan backup file.");
          }
        } catch (_) {
          showToast("Invalid JSON file.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });
  }

  function renderAll() {
    renderTracksTab();
    renderScriptTab();
    renderPracticeTab();
    renderVaultTab();
  }

  bindEvents();
  renderAll();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
