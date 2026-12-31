/* MalPop French v2.1 — app logic (16,000 items: +600 vocab · +1,000 survival · +1,400 patterns over 13,000)
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45) · data-vocab.js (500 · 10 categories) · data-vibe.js (50) + lazy data-vibe-ext.js (+50 → 100) · data-rizz.js (30) + data-rizz-ext.js (+70 → 100) ·
   data-patterns.js (300 = 3 levels × 100 · 600 examples) · data-survival.js (240, 9 situations + Klook affiliate banner) ·
   data-regional.js (100, Paris vs Québec · Belgium · South) · data-textbook.js (60) · data-connectors-100.js lazy (100) ·
   v2.1 lazy packs: data-vocab-ext3.js (+600 · 6 new categories × 100 → 6,600 · 41 categories) ·
   data-survival-ext3.js (+1,000 · 10 new situations × 100 → 4,000 · 51 situations) ·
   data-patterns-ext2.js (+1,400 · 7 new levels × 200 → 4,400 · 19 levels) · 16,000 searchable items.
   TTS: Web Speech API (fr-FR / fr-CA / fr-BE + 10 UI-locale voices for hands-free meanings). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · vi · th · de · id · pt ═══════════════ */
  var I18N = {"en": {"wpText": "fr.malpop.com · v2.1", "langAria": "Learner language", "searchBtn": "Search", "searchAria": "Search all tabs", "streakOne": "🔥 Day 1 streak", "streakMany": "🔥 {n}-day streak", "heroTitle": "Speak real French,<br>one pop at a time.", "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} Paris vs Québec · {tb} textbook vs real · {gw} glue words · {all} in all", "phonTitle": "Easy Phonetic", "phonSample": "« bohn-ZHOOR » style", "phonAria": "Easy Phonetic", "tabPron": "🔤 Sounds ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patterns ({pat})", "tabSurvival": "🧳 Survival ({surv})", "tabRegional": "🌍 Paris vs Québec ({rg})", "tabTextbook": "📚 Textbook vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 LV", "tabAria": "Modes", "pronTitle": "Pronunciation, liaison & nasal vowels — {pron} sounds", "pronSub": "French R · U/OU · nasal vowels · liaison & linking · silent letters — with 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "All · {n}", "pronIpa": "IPA", "pronSay": "Say it", "pronTip": "How to make the sound", "pronEx": "Example sentences", "pronPick": "Tap a sound tile to hear it.", "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.", "pronG": "Sound group", "vocTitle": "Vocab — {voc} essential words", "vocSub": "41 categories — {voc} essential words, from 500 core words to 35 themed packs. Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.", "vocSearch": "Search French or your language…", "vocAll": "All · {n}", "vocSaved": "⭐ Saved · {n}", "vocCount": "{n} words", "vocCountOne": "1 word", "vocExLabel": "EXAMPLE", "vocEmptySearch": "No words match your search. Try another word.", "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.", "vocEmptyCat": "No words in this category yet.", "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Listen 1.0x", "slow": "Slow 0.8x", "survLock": "🔒 Unlock with MalPop Pro", "survSavedOn": "Saved to your list ⭐", "survSavedOff": "Removed from saved", "survMore": "Show more · {n} left", "starAria": "Save", "starAriaOn": "Remove from saved", "catAllDesc": "Every category in one list — filter by situation or search in your language.", "catSavedDesc": "Your starred items stay on this device (localStorage).", "vibeTitle": "Vibe Slider — {vb} temperature trios", "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.", "vibeSegAria": "Vibe section", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "No situations in this category yet.", "vibeLvCasual": "Lv 1 · Casual", "vibeLvPolite": "Lv 2 · Polite", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "friends · relaxed", "vibeLvPoliteSub": "polite · everyday", "vibeLvFormalSub": "formal · business", "vibeSliderAria": "Temperature: casual, polite or formal", "rizzTitle": "💘 Compliments & Openers — {rz} lines", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.", "rizzAll": "All · {n}", "rizzSaved": "⭐ Saved · {n}", "rizzCount": "{n} lines", "rizzCountOne": "1 line", "rizzTip": "WHEN TO USE", "rizzEmpty": "No lines in this vibe yet.", "vibeLabBtn": "🌡️ Vibe Lab Quiz", "patTitle": "Core Patterns — {pat} formulas", "patSub": "19 levels — beginner, travel, polite, questions, opinion, storytelling, social, work, feelings, shopping, health, phone, money & banking, home & housing, pets, sport & fitness, weather, study, orders & delivery ({pat} formulas). Swap the slots and speak — every pattern comes with two plug-and-play examples.", "patPillAll": "All · {n}", "patSearch": "Search patterns or examples…", "patCount": "{n} patterns", "patCountOne": "1 pattern", "patSlotTag": "SLOT", "patNuanceTag": "NUANCE", "patAllDesc": "All three levels in one list — filter by level, or search in French or your language.", "patEmptySearch": "No patterns match your search. Try another word.", "survTitle": "Travel Survival — {surv} phrases", "survSub": "51 real-life situations — airport, immigration, hotel, restaurant, taxi, café, shopping, hospital, emergency, train, metro, directions, pharmacy, police, bank, phone, outdoors, sights, errands, clothes, doctor, work, school, weather, time, culture, sports, nightlife, post office, renting a home, hairdresser, admin & paperwork, food delivery, accident & insurance, neighbours, children, beach, business trips, vet & pets, spa, weddings, church, moving house, car garage, dentist, optician and photos & social media. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.", "survAll": "All · {n}", "survSaved": "⭐ Saved · {n}", "survSearch": "Search French or your language…", "survClear": "Clear search", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "No phrases match your search. Try another word.", "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.", "survEmptyCat": "No phrases in this category yet.", "dialTitle": "Paris vs Québec · Belgium · South — {rg} comparisons", "dialSub": "Paris French vs Québec · Belgium · the South of France. Same meaning, different words — and sounds.", "dialAll": "All · {n}", "dialMeaning": "What it means", "dialEmpty": "No comparisons in this region yet.", "dialUs": "Paris", "textbookTitle": "Textbook vs Real French — {tb} cards", "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.", "textbookTextbook": "Textbook", "textbookReal": "Real life", "quizTitle": "5-Level Survival Quiz", "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → Paris vs Québec → textbook vs real. Instant feedback and a shareable result card.", "quizLvBadge": "LV {n}", "quizLv1Name": "Vocabulary", "quizLv2Name": "Café & Shopping", "quizLv3Name": "Travel & Hotels", "quizLv4Name": "Paris vs Québec", "quizLv5Name": "Textbook vs Real", "quizLv1Desc": "8 questions · what does this word mean?", "quizLv2Desc": "8 questions · order, pay and shop", "quizLv3Desc": "8 questions · airports, hotels and taxis", "quizLv4Desc": "8 questions · what would a Québécois say?", "quizLv5Desc": "8 questions · what would a native really say?", "quizStart": "Start", "quizBest": "Best {s}/{n}", "quizNoBest": "Not played yet", "quizBack": "Back to levels", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "What does this mean?", "quizPromptPhrase": "Which phrase do you use here?", "quizPromptWord": "Which word means “{m}”?", "quizPromptRegional": "How would a {r} speaker say this?", "quizPromptTextbook": "What would a native speaker really say?", "quizCorrect": "Correct! 🎉", "quizWrong": "Not quite — the answer is highlighted.", "quizNext": "Next →", "quizSeeResult": "See result →", "quizResultTitle": "Level complete!", "quizResultScore": "{s} / {n} correct", "quizResultPerfect": "Flawless! You speak like a local.", "quizResultGreat": "Great — your French is really growing.", "quizResultGood": "Nice work — review the SAMPLE cards and try again.", "quizResultTry": "Good start — browse the tab and come back stronger.", "quizShare": "Share result", "quizShareCopied": "Copied to clipboard!", "quizPlayAgain": "Play again", "quizNextLevel": "Next level →", "quizAllLevels": "← All levels", "quizShareTitle": "MalPop French — Survival Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfect Score", "quizRankGreat": "Almost Perfect", "quizRankGood": "Travel Ready", "quizRankLow": "Rookie Explorer", "proTitle": "MalPop Pro", "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.", "priceMonthly": "Monthly", "priceMonthlySub": "Cancel anytime", "priceYearly": "Yearly", "priceYearlySub": "7-day trial at launch · $4.17/mo", "saveBadge": "SAVE 40%", "priceLifetime": "Launch Lifetime", "priceLifetimeSub": "Launch price · keep forever", "perMo": "/mo", "perYr": "/yr", "once": "once", "proCta": "Pro opens at Google Play launch", "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.", "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.", "qaUnlock": "QA preview: unlock everything on this device", "qaLock": "QA preview: lock again", "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.", "proLockedToast": "Pro preview off — SAMPLE limits restored.", "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.", "close": "Close", "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.", "footPrivacy": "Privacy Policy", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop French v2.1", "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.", "ttsNoVoice": "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings.", "loop3": "🔁 3x", "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x", "loopStopAria": "Stop repeat", "gsearchTitle": "🔍 Search everything", "gsearchPh": "Search French or your language…", "gsearchHint": "{n} matches across all tabs", "gsearchEmpty": "No matches — try another word.", "gsTotal": "🔎 {n} items searchable across all tabs", "gsearchStart": "Type a word in French or your language to search every tab at once.", "gsearchGo": "Open tab", "gsPron": "🔤 Sounds", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patterns", "gsSurvival": "🧳 Survival", "gsRegional": "🌍 Paris vs Québec", "gsTextbook": "📚 Textbook vs Real", "srcPron": "Sounds", "srcVocab": "Vocab", "srcSurvival": "Survival", "srcPatterns": "Patterns", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Paris vs Québec", "srcTextbook": "Textbook vs Real", "srcQuiz": "Quiz", "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.", "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.", "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.", "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.", "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 6 in every category — are open now.", "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. {rgS} SAMPLE cards — 6 in every region — are open now.", "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.", "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card", "proF8s": "SAMPLE items are open now", "emgTitle": "Emergency numbers — tap to call", "emg911": "US · Police · Fire · Ambulance", "emg999": "UK · Emergency (Police · Fire · Ambulance)", "emg112": "Europe · Emergency (all services)", "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.", "ewTitle": "9:16 travel emergency wallpaper", "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.", "ewPeanut": "No peanuts", "ewPork": "No pork", "ewShellfish": "No shellfish", "ewMild": "Mild · not spicy", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel or address (optional)", "ewGen": "Generate wallpaper · save PNG", "ewPreviewAlt": "Emergency wallpaper preview", "ewSavedToast": "Emergency wallpaper PNG saved.", "ewDownload": "Download PNG", "ewShare": "Share", "ewShareTitle": "Share travel emergency wallpaper", "pronCount": "{n} sounds", "pronCountOne": "1 sound", "questAria": "Daily 3-minute quest", "questTitle": "🔥 Daily 3-Min Quest", "questProgress": "{n} / 3 done", "questListen": "Listen 3 times", "questSave": "Save 1 bookmark", "questQuiz": "Finish 1 quiz", "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.", "questStreak": "🔥 {n}-day streak", "questStreakZero": "🔥 Start today", "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day", "questWeekAria": "This week's flame calendar", "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Review", "questSrsDue": "Due today: {n}", "questNoDue": "Nothing due today", "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS", "srsTitle": "Meet it again", "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.", "srsEmptyTitle": "No cards to review yet", "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.", "srsDue": "Due today: {n}", "srsTotal": "{n} in your notebook", "srsProgress": "{i} / {n}", "srsShow": "Show meaning", "srsGood": "I remembered ✓", "srsForgot": "Still fuzzy ✗", "srsNext": "Next review in {n} days", "srsWrongNote": "It's okay — see you again tomorrow.", "srsDoneTitle": "Review complete!", "srsDoneBody": "You reviewed {n} cards today.", "srsClose": "Done", "srsMore": "Review more", "srsLimit": "Today's {n} reviews are done — Pro is unlimited.", "srsAdd": "＋ Review", "srsAdded": "✓ Review", "srsAddAria": "Add to Review Notebook", "srsToast": "Added to your Review Notebook — first review in 1 day.", "srsAlready": "Already in your Review Notebook.", "srsStep": "Step {b}/4 · next in {d} days", "srsFront": "Try to recall the meaning", "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.", "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited", "proF9s": "10 reviews a day to try · Pro unlimited", "tqLaunch": "🌡️ Vibe Lab Quiz", "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ", "tqTitle": "Which temperature is right?", "tqSub": "Read the situation, pick the right French — misses go straight to your Review Notebook.", "tqQTemp": "What temperature is this line?", "tqQPick": "Pick the French line that fits this temperature", "tqSituation": "Situation", "tqCorrect": "Correct!", "tqWrong": "Not quite — the answer is highlighted.", "tqWhy": "👃 Vibe note", "tqCompare": "Compare the three temperatures", "tqSaveSet": "⭐ Save this set", "tqSavedSet": "✓ Saved to review", "tqNext": "Next →", "tqSeeResult": "See result", "tqDoneTitle": "Vibe Lab complete!", "tqDoneScore": "{s} of {n} correct", "tqDoneBest": "Today's best: {n} / 5", "tqPractice": "5 more questions (Pro)", "tqClose": "Done", "tqDaily": "Today: {n} / 5 answered · Pro unlimited", "tqLimitTitle": "You've finished today's 5 questions", "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.", "tqWrongAdded": "Added to your Review Notebook.", "tqSayIn": "How would you say it {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Saved to your Review Notebook.", "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.", "proF10t": "Vibe Lab Quiz — unlimited", "proF10s": "5 questions a day · {vb} situations · Pro unlimited", "micAria": "Voice search", "micStopAria": "Stop the mic", "micHint": "🎙️ Tap the mic and say a word", "micListening": "Listening…", "micUnsupported": "Voice search is not supported on this browser — type your search instead.", "micDenied": "Microphone access was blocked — allow the mic or type your search.", "micError": "Couldn’t hear that — please try again or type your search.", "micNoSpeech": "Didn't catch that — try again.", "micResultToast": "Voice search: “{q}”", "handsfreeBtn": "🎧 Handsfree listening", "handsfreeStop": "Stop handsfree", "handsfreeNow": "Now playing · {i}/{n}", "handsfreeNextAria": "Next line", "handsfreeCloseAria": "Close player", "handsfreeDone": "Handsfree done! Nice work.", "handsfreeEmpty": "No lines to listen to in this list.", "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.", "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.", "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.", "klookTitle": "🎟️ Travel tickets & tours · Klook", "klookSub": "TGV & airport trains, attraction tickets, day tours and eSIM — book ahead on Klook.", "klookBtn": "🎟️ Book on Klook ↗", "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.", "vocLoading": "Loading words…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Glue Words ({gw})", "bizTitle": "Business French — {bz} lines", "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.", "bizTipTag": "How to use it", "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.", "humTitle": "Humor & Hidden Meaning — {hm}", "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter, idioms and social subtext, with a nunchi tip.", "humSaid": "What they say", "humLiteral": "Literal", "humReal": "Real meaning", "humNunchi": "Nunchi tip", "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.", "litTitle": "Literal → Natural — {lt} pairs", "litSub": "❌ literal or textbook French → ✅ the natural French natives actually use, with a one-line reason.", "litWrong": "Literal (awkward)", "litRight": "Natural French", "litWhy": "Why", "litCount": "{n} pairs", "litCountOne": "1 pair", "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.", "connTitle": "Glue Words — {gw} pack", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} sentence glue words with a beginner one-line meaning and one example.", "connGuideTitle": "🔗 What are glue words?", "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.", "connEasy": "Easy meaning", "connExample": "Example", "gwCount": "{n} words", "gwCountOne": "1 word", "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natural", "gsConnectors": "🔗 Glue Words", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natural", "srcConnectors": "Glue words", "emg15": "SAMU · Ambulance", "emg17": "Police", "emg18": "Fire brigade (pompiers)"}, "ko": {"wpText": "fr.malpop.com · v2.1", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 프랑스어로 말해요,<br>한 입씩 팝처럼.", "heroSub": "발음 {pron} · 단어 {voc} · 바이브 {vb} · 리즈 {rz} · 패턴 {pat} · 생존 {surv} · 파리 vs 퀘벡 {rg} · 교과서 vs 현실 {tb} · 연결어 {gw} · 모두 {all}개", "phonTitle": "이지 포네틱", "phonSample": "« bohn-ZHOOR » 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🌍 파리 vs 퀘벡 ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음·리에종·비모음 치트시트 — {pron}개 소리", "pronSub": "프랑스어 R · U/OU · 비모음 · 리에종(연음) · 묵음 — 1.0x / 0.8x / 🔁 3회 TTS.", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "단어 — 필수 {voc}개", "vocSub": "41개 카테고리 — 핵심 500단어부터 주제별 35개 팩까지, 필수 {voc}개. 🔊로 단어를 듣고 예문을 1.0x/0.8x로 들어 보세요. ⭐는 나중에 볼 저장.", "vocSearch": "프랑스어 또는 내 언어로 검색…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "rizzChip": "💘 리즈 · {rz}", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 오프너를 3가지 바이브로: 귀여운 칭찬 · 스무스한 한마디 · 진심 어린 칭찬. 카드마다 언제 쓰면 되는지 알려 줘요.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "19단계 — 입문, 여행, 공손, 질문, 의견, 이야기, 사교, 업무, 감정, 쇼핑, 건강, 전화, 돈·은행, 집·주거, 반려동물, 운동·헬스, 날씨, 공부, 주문·배송 ({pat}개 공식). 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "세 단계를 한 목록에 — 단계로 걸러 보거나 프랑스어·내 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "51가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 긴급, 기차, 지하철, 길 묻기, 약국, 경찰, 은행, 전화, 야외, 관광, 심부름, 옷, 의사, 업무, 학교, 날씨, 시간, 문화, 스포츠, 나이트라이프, 우체국, 집 구하기, 미용실, 행정·서류, 배달, 사고·보험, 이웃, 아이와 함께, 해변, 비즈니스 출장, 동물병원·반려동물, 스파·마사지, 결혼식, 성당, 이사, 자동차 정비, 치과, 안경원, 사진·SNS 등. 🔊 듣기, 🐢 천천히, ⭐ 저장.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "프랑스어 또는 내 언어로 검색…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "파리 vs 퀘벡·벨기에·남프랑스 — {rg}개 비교", "dialSub": "파리 표준 프랑스어 vs 퀘벡 · 벨기에 · 남프랑스. 같은 뜻인데 단어도 소리도 달라요.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "파리", "textbookTitle": "교과서 vs 현실 프랑스어 — {tb}장", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "다섯 단계, 각 8문제: 단어 → 카페·쇼핑 → 여행·호텔 → 파리 vs 퀘벡 → 교과서 vs 현실. 즉시 피드백과 공유 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "파리 vs 퀘벡", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8문제 · 공항, 호텔, 택시", "quizLv4Desc": "8문제 · 퀘벡 사람은 뭐라고 할까?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "훌륭해요 — 프랑스어가 정말 늘고 있어요.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop French — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop French v2.1", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "ttsNoVoice": "🔈 이 기기에 이 언어의 음성이 아직 없어요 — 기본 음성으로 재생해요. 기기 설정의 텍스트 읽어주기에서 음성을 추가할 수 있어요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "프랑스어 또는 내 언어로 검색…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsTotal": "🔎 전체 탭 합쳐 {n}개 검색 가능", "gsearchStart": "프랑스어 또는 내 언어로 단어를 입력하면 모든 탭을 한 번에 검색해요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 파리 vs 퀘벡", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "파리 vs 퀘벡", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 문장({rz}개 중 {rzP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {rzS}개(그룹별 2개)는 지금 바로 볼 수 있어요.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg}개 중 {rgP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {rgS}개(지역별 6개)는 지금 바로 볼 수 있어요.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "미국 · 경찰 · 소방 · 구급차", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급차)", "emg112": "유럽 · 통합 긴급 (112)", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 맞는 프랑스어를 고르세요 — 틀린 문장은 복습 노트로 자동 저장.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 프랑스어를 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "TGV·공항 열차, 명소 입장권, 일일 투어, eSIM까지 — 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어·추임새 ({gw})", "bizTitle": "비즈니스 영어 — {bz}문장", "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 28. 🔊 듣기, ⭐ 저장, 🔁 복습.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 영어 — {lt}쌍", "litSub": "❌ 직역·콩글리시·교과서식 표현을 ✅ 원어민이 실제로 쓰는 자연스러운 영어로. 한 줄 이유까지.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 영어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 영어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "연결어·추임새 — {gw}팩", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… 초보자용 한 줄 뜻풀이와 예문이 붙은 연결어 {gw}개.", "connGuideTitle": "🔗 연결어가 뭐예요?", "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 연결어({gw}개 중 {gwP}개)는 MalPop Pro로 열립니다. SAMPLE {gwS}개(카테고리별 3개)는 지금 바로 볼 수 있어요.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 영어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 영어", "srcConnectors": "연결어", "emg15": "SAMU · 구급 (15)", "emg17": "경찰 (17)", "emg18": "소방 (18)"}, "ja": {"wpText": "fr.malpop.com · v2.1", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物のフランス語を話しましょう<br>一度に一つずつ。", "heroSub": "{pron} 発音 · {voc} 単語 · {vb} バイブ · {rz} リズ · {pat} パターン · {surv} サバイバル · {rg} パリ vs ケベック · {tb} 教科書 vs リアル · {gw} つなぎ言葉 · 合計 {all} 件", "phonTitle": "イージー・フォネティック", "phonSample": "« bohn-ZHOOR » スタイル", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🌍 パリ vs ケベック ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音・リエゾン・鼻母音チートシート — {pron} 音", "pronSub": "フランス語のR · U/OU · 鼻母音 · リエゾン（連音）・黙字 — 1.0x / 0.8x / 🔁 3回 TTS。", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "単語 — 必須 {voc} 語", "vocSub": "41カテゴリー — 必須単語{voc}語（基本500語＋35テーマパック）。🔊で単語を聞き、例文を1.0x/0.8xで聞きましょう。⭐は後で見る保存。", "vocSearch": "フランス語または自分の言語で検索…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "rizzChip": "💘 リズ · {rz}", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "健全な褒め言葉とオープナーを3つのバイブで：キュート · スマート · 誠実。各カードに使う場面を紹介。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "19レベル — 入門、旅行、丁寧、質問、意見、物語、社交、仕事、感情、買い物、健康、電話、お金・銀行、住まい・住宅、ペット、スポーツ・フィットネス、天気、勉強、注文・配送（{pat}個の公式）。空欄に単語を入れて話してみましょう — パターンごとに使える例文が2つ付いています。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "3レベルを1つのリストに — レベルで絞るか、フランス語・自分の言語で検索。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "51のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、電車、地下鉄、道案内、薬局、警察、銀行、電話、アウトドア、観光、用事、服、医者、仕事、学校、天気、時間、文化、スポーツ、ナイトライフ、郵便局、賃貸、美容室、行政・書類、デリバリー、事故・保険、ご近所、子ども連れ、ビーチ、出張、動物病院・ペット、スパ・マッサージ、結婚式、教会、引っ越し、整備工場、歯医者、メガネ、写真・SNS など。🔊で聞く、🐢でゆっくり、⭐で保存。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "フランス語または自分の言語で検索…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "パリ vs ケベック・ベルギー・南フランス — {rg} 比較", "dialSub": "パリ標準フランス語 vs ケベック · ベルギー · 南フランス。同じ意味でも言葉も音も違います。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "パリ", "textbookTitle": "教科書 vs リアル・フランス語 — {tb} 枚", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5レベル、各8問：単語 → カフェ・買い物 → 旅行・ホテル → パリ vs ケベック → 教科書 vs リアル。即時フィードバックと共有できる結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "パリ vs ケベック", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8問 · 空港・ホテル・タクシー", "quizLv4Desc": "8問 · ケベックの人は何と言う？", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "すごい — フランス語が本当に身についてきています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop French — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop French v2.1", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "ttsNoVoice": "🔈 この端末にはこの言語の音声がまだありません — 既定の音声で再生します。端末の設定で音声を追加できます。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "フランス語または自分の言語で検索…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsTotal": "🔎 全タブ合わせて {n} 件を検索できます", "gsearchStart": "フランス語または自分の言語で単語を入力すると、全タブを一度に検索します。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 パリ vs ケベック", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "パリ vs ケベック", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PROリズフレーズ（{rz}中{rzP}）はMalPop Proで解放。SAMPLEフレーズ{rzS}（各グループ2つ）は今すぐ見られます。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー6つ）は今すぐ見られます。", "proNoteRegional": "PRO地域カード（{rg}中{rgP}）はMalPop Proで解放。SAMPLEカード{rgS}（各地域6つ）は今すぐ見られます。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "米国・警察・消防・救急車", "emg999": "イギリス・緊急事態（警察・消防・救急車）", "emg112": "ヨーロッパ · 統合緊急 (112)", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "場面を読んで正しいフランス語を選びましょう — 間違えた文は復習ノートに自動登録。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合うフランス語を選ぼう", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 非Proは3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "TGV・空港列車、観光スポットのチケット、日帰りツアー、eSIM — Klookで事前予約。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネス英語 — {bz}フレーズ", "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 28。🔊 聞く、⭐ 保存、🔁 復習。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然な英語 — {lt}組", "litSub": "❌ 直訳・コングリッシュ・教科書式を ✅ ネイティブが本当に使う自然な英語へ。理由もひとこと。", "litWrong": "直訳（不自然）", "litRight": "自然な英語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然英語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "つなぎ言葉・口癖 — {gw}パック", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… 初心者向けの一行の意味と例文つき、つなぎ言葉 {gw}語。", "connGuideTitle": "🔗 つなぎ言葉って？", "connGuideBody": "文と文をくっつける「のり」のような言葉。ひとつ覚えるだけでぐっと自然になります。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PROつなぎ言葉（{gw}中{gwP}）はMalPop Proで解放。SAMPLE {gwS}個（各カテゴリー3個）は今すぐ見られます。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然な英語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然な英語", "srcConnectors": "つなぎ言葉", "emg15": "SAMU · 救急 (15)", "emg17": "警察 (17)", "emg18": "消防 (18)"}, "zh": {"wpText": "fr.malpop.com · v2.1", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说真正的法语，<br>像汽水一样一口一个。", "heroSub": "{pron} 发音 · {voc} 词汇 · {vb} 语气 · {rz} 情话 · {pat} 句型 · {surv} 生存 · {rg} 巴黎 vs 魁北克 · {tb} 课本 vs 现实 · {gw} 粘合词 · 共 {all} 条", "phonTitle": "简易音标", "phonSample": "“bohn-ZHOOR”风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🌍 巴黎 vs 魁北克 ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音、联诵与鼻元音小抄 — {pron} 个音", "pronSub": "法语 R · U/OU · 鼻元音 · 联诵与连音 · 不发音字母 — 支持 1.0x / 0.8x / 🔁 3x TTS。", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "词汇 — {voc} 基本词汇", "vocSub": "41个分类——从500个核心词到35个主题词包，共{voc}个必学词。点🔊听单词，再用1.0x/0.8x听例句。⭐保存以后看。", "vocSearch": "搜法语或你的语言…", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "rizzChip": "💘 撩人句 · {rz}", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "健康得体的夸奖和开场，三种气质：可爱 · 自信 · 真诚。每张卡都告诉你什么时候用。", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "19个级别——入门、旅行、礼貌、提问、意见、叙述、社交、工作、情感、购物、健康、电话、金钱与银行、住房与居家、宠物、运动与健身、天气、学习、订单与配送（{pat}个公式）。把词放进空位就能开口说——每个句型配两个即用例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "三个级别在一个列表里 — 按级别筛选，或搜法语或你的语言。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "51个真实场景——机场、入境、酒店、餐厅、出租车、咖啡、购物、医院、紧急、火车、地铁、问路、药房、警察、银行、电话、户外、观光、办事、衣服、医生、工作、学校、天气、时间、文化、体育、夜生活、邮局、租房、理发店、政务文件、外卖、事故保险、邻居、带孩子、海滩、商务出差、宠物医院、水疗按摩、婚礼、教堂、搬家、汽修、牙医、眼镜店、拍照与社交网络等。点🔊听，🐢慢速，⭐保存。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜法语或你的语言…", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "巴黎 vs 魁北克 · 比利时 · 南部 — {rg} 个比较", "dialSub": "巴黎标准法语 vs 魁北克 · 比利时 · 法国南部。意思一样，词和发音都不同。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "巴黎", "textbookTitle": "课本 vs 现实法语 — {tb} 张", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，各 8 题：单词 → 咖啡与购物 → 旅行与酒店 → 巴黎 vs 魁北克 → 课本 vs 现实。即时反馈和可分享的成绩卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "巴黎 vs 魁北克", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 题 · 机场、酒店、出租车", "quizLv4Desc": "8 题 · 魁北克人会怎么说？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "很棒 — 你的法语真的在进步。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop French — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop French v2.1", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "ttsNoVoice": "🔈 此设备还没有该语言的语音 — 使用默认语音播放。可在系统设置中添加语音。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜法语或你的语言…", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsTotal": "🔎 全部标签共 {n} 条可搜索", "gsearchStart": "输入法语或你的语言的词，一次搜索所有标签页。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 巴黎 vs 魁北克", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "巴黎 vs 魁北克", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO 情话（{rz} 句中 {rzP} 句）用 MalPop Pro 解锁。{rzS} 句 SAMPLE（每组 2 句）现在就能看。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 6 句）现在可看。", "proNoteRegional": "PRO 地区卡（{rg} 张中的 {rgP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {rgS}（每区 6 张）现在可看。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "美国·警察·消防·救护车", "emg999": "英国·紧急情况（警察·消防·救护车）", "emg112": "欧洲 · 综合紧急 (112)", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "读懂情境，选出正确的法语 — 答错的句子会自动存入复习笔记。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出适合这个温度的法语句子", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 非 Pro 用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "TGV 和机场列车、景点门票、一日游、eSIM — 在 Klook 提前预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 粘合词 ({gw})", "bizTitle": "商务英语 — {bz} 句", "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 28。🔊 听、⭐ 收藏、🔁 复习。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然英语 — {lt} 对", "litSub": "❌ 直译、中式英语、课本式表达 → ✅ 母语者真正在用的自然英语，附一句话理由。", "litWrong": "直译（别扭）", "litRight": "自然英语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然英语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "粘合词 — {gw} 包", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw}个连接词，附初学者一句话释义和例句。", "connGuideTitle": "🔗 什么是粘合词？", "connGuideBody": "它们是把句子连在一起的「胶水」词。只要学会一个，说话就会自然得多。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 粘合词（{gw} 个中 {gwP} 个）用 MalPop Pro 解锁。{gwS} 个 SAMPLE（每类 3 个）现在就能看。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然英语", "gsConnectors": "🔗 粘合词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然英语", "srcConnectors": "粘合词", "emg15": "SAMU · 急救 (15)", "emg17": "警察 (17)", "emg18": "消防 (18)"}, "es": {"wpText": "fr.malpop.com · v2.1", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla francés auténtico,<br>un pop a la vez.", "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibra · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} París vs Québec · {tb} libro de texto vs real · {gw} palabras adhesivas · {all} en total", "phonTitle": "Fonética fácil", "phonSample": "Estilo «bohn-ZHOOR»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🌍 París vs Quebec ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronunciación, liaison y vocales nasales: {pron} sonidos", "pronSub": "R francesa · U/OU · vocales nasales · enlace (liaison) · letras mudas — con 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "41 categorías — {voc} palabras esenciales, de 500 básicas a 35 paquetes temáticos. Pulsa 🔊 para oír la palabra y el ejemplo a 1.0x o 0.8x. ⭐ guarda para después.", "vocSearch": "Busca en francés o en tu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "19 niveles — principiante, viaje, cortesía, preguntas, opinión, historias, social, trabajo, emociones, compras, salud, teléfono, dinero y banca, hogar y vivienda, mascotas, deporte y fitness, clima, estudio, pedidos y entrega ({pat} fórmulas). Cambia los huecos y habla: cada patrón trae dos ejemplos listos.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los tres niveles en una lista: filtre por nivel o busque en francés o en su idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "51 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, tren, metro, direcciones, farmacia, policía, banco, teléfono, exteriores, turismo, recados, ropa, médico, trabajo, escuela, tiempo, cultura, deportes, vida nocturna, correos, alquiler, peluquería, trámites, reparto, accidentes, vecinos, niños, playa, viajes de negocios, veterinario y mascotas, spa, bodas, iglesia, mudanza, taller mecánico, dentista, óptica, fotos y redes sociales. Pulsa 🔊 para oír, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busca en francés o en tu idioma…", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "París vs Québec · Bélgica · Sur — {rg} comparaciones", "dialSub": "París francés vs Québec · Bélgica · Sur de Francia. Mismo significado, diferentes palabras y sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "París", "textbookTitle": "Libro de texto versus francés real: {tb} tarjetas", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → París vs Québec → libro de texto vs real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "París vs Quebec", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y taxis", "quizLv4Desc": "8 preguntas · ¿Qué diría un quebequense?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Genial, tu francés está realmente mejorando.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop Francés — Prueba de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Francés v2.1", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "ttsNoVoice": "🔈 Aún no hay voz para este idioma en este dispositivo — se usa la voz predeterminada. Puedes añadir voces en los ajustes del dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busca en francés o en tu idioma…", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsTotal": "🔎 {n} elementos buscables en todas las pestañas", "gsearchStart": "Escriba una palabra en francés o en su idioma para buscar en todas las pestañas a la vez.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 París vs Quebec", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "París vs Quebec", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. {rgS} tarjetas SAMPLE — 6 por región — están abiertas ahora.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "Estados Unidos · Policía · Bomberos · Ambulancia", "emg999": "Reino Unido · Emergencia (Policía · Bomberos · Ambulancia)", "emg112": "Europa · Emergencias (112)", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lea la situación, elija el francés correcto; los errores van directamente a su Cuaderno de revisión.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elige la línea francesa que se adapta a esta temperatura.", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha manos libres", "handsfreeStop": "Detener manos libres", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha manos libres es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "TGV y trenes al aeropuerto, entradas para atracciones, excursiones de un día y eSIM: reserve con antelación en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Pegar palabras ({gw})", "bizTitle": "Inglés de negocios — {bz} frases", "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 28. 🔊 escuchar, ⭐ guardar, 🔁 repasar.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Traducción literal o de libro → ✅ inglés natural, con el motivo en una línea.", "litWrong": "Literal (suena raro)", "litRight": "Inglés natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Palabras adhesivas — paquete {gw}", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} palabras de enlace con una explicación de una línea y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son las palabras adhesivas?", "connGuideBody": "Son las palabras que «pegan» las frases. Aprenda solo uno y su discurso sonará mucho más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglés natural", "gsConnectors": "🔗 Pegar palabras", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Inglés natural", "srcConnectors": "Pegar palabras", "emg15": "SAMU · Ambulancia (15)", "emg17": "Policía (17)", "emg18": "Bomberos (18)"}, "vi": {"wpText": "fr.malpop.com · v2.1", "langAria": "Ngôn ngữ người học", "searchBtn": "Tìm", "searchAria": "Tìm trong mọi tab", "streakOne": "🔥 Chuỗi 1 ngày", "streakMany": "🔥 Chuỗi {n} ngày", "heroTitle": "Nói tiếng Pháp thực thụ<br>mỗi lần một tiếng.", "heroSub": "{pron} âm · {voc} từ vựng · {vb} vibe · {rz} rizz · {pat} mẫu câu · {surv} sinh tồn · {rg} Paris vs Québec · {tb} sách vs thực tế · {gw} từ nối · tổng cộng {all}", "phonTitle": "Phiên âm dễ", "phonSample": "phong cách « bohn-ZHOOR »", "phonAria": "Phiên âm dễ", "tabPron": "🔤 Âm ({pron})", "tabVocab": "📚 Từ vựng ({voc})", "tabVibe": "🌡️ Sắc thái ({vb})", "tabPatterns": "🧩 Mẫu câu ({pat})", "tabSurvival": "🧳 Sinh tồn ({surv})", "tabRegional": "🌍 Paris vs Québec ({rg})", "tabTextbook": "📚 Sách vs Thực tế ({tb})", "tabQuiz": "🎮 Quiz · 5 cấp", "tabAria": "Chế độ", "pronTitle": "Phát âm, liên lạc và nguyên âm mũi — âm thanh {pron}", "pronSub": "R tiếng Pháp · U/OU · nguyên âm mũi · nối âm (liaison) · chữ câm — 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Tất cả · {n}", "pronIpa": "IPA", "pronSay": "Đọc thế này", "pronTip": "Cách tạo âm", "pronEx": "Câu ví dụ", "pronPick": "Chạm vào ô âm thanh để nghe.", "pronFoot": "Mẹo: đừng cố nói hoàn hảo từng từ — hãy nối các từ lại như người bản xứ. Chạm ô bất kỳ để nghe 1.0x hoặc 0.8x, hoặc lặp 3 lần.", "pronG": "Nhóm âm", "vocTitle": "Từ vựng — {voc} từ cần thiết", "vocSub": "41 chuyên mục — {voc} từ thiết yếu, từ 500 từ cốt lõi đến 35 gói theo chủ đề. Nhấn 🔊 để nghe từ rồi nghe ví dụ 1.0x hoặc 0.8x. ⭐ lưu để xem sau.", "vocSearch": "Tìm kiếm tiếng Pháp hoặc ngôn ngữ của bạn…", "vocAll": "Tất cả · {n}", "vocSaved": "⭐ Đã lưu · {n}", "vocCount": "{n} từ", "vocCountOne": "1 từ", "vocExLabel": "VÍ DỤ", "vocEmptySearch": "Không có từ nào khớp. Thử từ khác nhé.", "vocEmptySaved": "Chưa lưu từ nào — chạm ⭐ ở bất kỳ từ nào để giữ ở đây.", "vocEmptyCat": "Chủ đề này chưa có từ nào.", "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe", "sample": "SAMPLE", "pro": "PRO", "tipTag": "MẸO", "noteTag": "GHI CHÚ", "vibeTag": "SẮC THÁI", "listen": "Nghe 1.0x", "slow": "Chậm 0.8x", "survLock": "🔒 Mở bằng MalPop Pro", "survSavedOn": "Đã lưu vào danh sách ⭐", "survSavedOff": "Đã bỏ lưu", "survMore": "Xem thêm · còn {n}", "starAria": "Lưu", "starAriaOn": "Bỏ lưu", "catAllDesc": "Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.", "catSavedDesc": "Mục ⭐ của bạn ở lại thiết bị này (localStorage).", "vibeTitle": "Vibe Slider — {vb} bộ ba sắc thái", "vibeSub": "Một tình huống ở ba nhiệt độ: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe khác biệt.", "vibeSegAria": "Mục sắc thái", "vibeSegSlider": "🌡️ Thanh trượt · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} tình huống", "vibeCountOne": "1 tình huống", "vibeEmpty": "Chủ đề này chưa có tình huống nào.", "vibeLvCasual": "Cấp 1 · Thân mật", "vibeLvPolite": "Cấp 2 · Lịch sự", "vibeLvFormal": "Cấp 3 · Trang trọng", "vibeLvCasualSub": "bạn bè · thoải mái", "vibeLvPoliteSub": "lịch sự · hằng ngày", "vibeLvFormalSub": "trang trọng · công việc", "vibeSliderAria": "Nhiệt độ: thân mật, lịch sự hoặc trang trọng", "rizzTitle": "💘 Lời khen & câu mở chuyện — {rz} câu", "rizzSub": "Những lời khen và mở đầu lành mạnh với 3 cảm xúc: dễ thương · mượt mà · sang trọng. Mỗi thẻ sẽ cho bạn biết khi nào nên sử dụng nó.", "rizzAll": "Tất cả · {n}", "rizzSaved": "⭐ Đã lưu · {n}", "rizzCount": "{n} câu", "rizzCountOne": "1 câu", "rizzTip": "KHI NÀO DÙNG", "rizzEmpty": "Sắc thái này chưa có câu nào.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Mẫu câu cốt lõi — {pat} công thức", "patSub": "19 cấp độ — mới bắt đầu, du lịch, lịch sự, câu hỏi, ý kiến, kể chuyện, xã giao, công việc, cảm xúc, mua sắm, sức khỏe, điện thoại, tiền và ngân hàng, nhà cửa, thú cưng, thể thao, thời tiết, học tập, đặt hàng và giao hàng ({pat} mẫu câu). Thay từ vào chỗ trống rồi nói — mỗi mẫu có hai ví dụ sẵn dùng.", "patPillAll": "Tất cả · {n}", "patSearch": "Tìm mẫu câu hoặc ví dụ…", "patCount": "{n} mẫu câu", "patCountOne": "1 mẫu câu", "patSlotTag": "CHỖ TRỐNG", "patNuanceTag": "SẮC THÁI", "patAllDesc": "Tất cả ba cấp độ trong một danh sách — lọc theo cấp độ hoặc tìm kiếm bằng tiếng Pháp hoặc ngôn ngữ của bạn.", "patEmptySearch": "Không có mẫu câu nào khớp. Thử từ khác nhé.", "survTitle": "Sinh tồn du lịch — {surv} câu", "survSub": "51 tình huống thực tế — sân bay, nhập cảnh, khách sạn, nhà hàng, taxi, cà phê, mua sắm, bệnh viện, khẩn cấp, tàu hỏa, tàu điện, chỉ đường, nhà thuốc, cảnh sát, ngân hàng, điện thoại, ngoài trời, tham quan, việc vặt, quần áo, bác sĩ, công việc, trường học, thời tiết, thời gian, văn hóa, thể thao, quán bar, bưu điện, thuê nhà, tiệm tóc, hành chính, giao hàng, tai nạn, hàng xóm, trẻ nhỏ, bãi biển, công tác, thú y và thú cưng, spa, đám cưới, nhà thờ, chuyển nhà, gara ô tô, nha sĩ, tiệm kính, ảnh và mạng xã hội… Nhấn 🔊 để nghe, 🐢 để chậm, ⭐ để lưu.", "survAll": "Tất cả · {n}", "survSaved": "⭐ Đã lưu · {n}", "survSearch": "Tìm kiếm tiếng Pháp hoặc ngôn ngữ của bạn…", "survClear": "Xóa tìm kiếm", "survCount": "{n} câu", "survCountOne": "1 câu", "survEmptySearch": "Không có câu nào khớp. Thử từ khác nhé.", "survEmptySaved": "Chưa lưu câu nào — chạm ⭐ ở bất kỳ câu nào để giữ ở đây.", "survEmptyCat": "Chủ đề này chưa có câu nào.", "dialTitle": "Paris vs Québec · Bỉ · Nam — so sánh {rg}", "dialSub": "Paris Pháp vs Québec · Bỉ · miền Nam nước Pháp. Cùng một ý nghĩa, các từ khác nhau - và âm thanh.", "dialAll": "Tất cả · {n}", "dialMeaning": "Nghĩa là gì", "dialEmpty": "Vùng này chưa có so sánh nào.", "dialUs": "Paris", "textbookTitle": "Sách giáo khoa và tiếng Pháp thực sự — thẻ {tb}", "textbookSub": "Sách dạy thế nào… và người bản xứ thật sự nói gì. Toàn bộ câu đều nguyên bản.", "textbookTextbook": "Sách", "textbookReal": "Thực tế", "quizTitle": "Quiz sinh tồn 5 cấp", "quizSub": "Năm cấp độ, mỗi cấp độ 8 câu hỏi: từ vựng → quán cà phê & mua sắm → du lịch & khách sạn → Paris vs Québec → sách giáo khoa so với thực tế. Phản hồi tức thì và thẻ kết quả có thể chia sẻ.", "quizLvBadge": "CẤP {n}", "quizLv1Name": "Từ vựng", "quizLv2Name": "Cà phê & mua sắm", "quizLv3Name": "Du lịch & khách sạn", "quizLv4Name": "Paris vs Québec", "quizLv5Name": "Sách vs Thực tế", "quizLv1Desc": "8 câu · từ này nghĩa là gì?", "quizLv2Desc": "8 câu · gọi món, thanh toán, mua sắm", "quizLv3Desc": "8 câu · sân bay, khách sạn, taxi", "quizLv4Desc": "8 câu hỏi · Người Québécois sẽ nói gì?", "quizLv5Desc": "8 câu · người bản xứ thật sự nói gì?", "quizStart": "Bắt đầu", "quizBest": "Tốt nhất {s}/{n}", "quizNoBest": "Chưa chơi", "quizBack": "Về các cấp", "quizQof": "{i} / {n}", "quizScore": "Điểm {s}", "quizPromptMeaning": "Nghĩa là gì?", "quizPromptPhrase": "Tình huống này dùng câu nào?", "quizPromptWord": "Từ nào có nghĩa “{m}”?", "quizPromptRegional": "Người {r} sẽ nói câu này thế nào?", "quizPromptTextbook": "Người bản xứ thật sự sẽ nói gì?", "quizCorrect": "Chính xác! 🎉", "quizWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "quizNext": "Tiếp →", "quizSeeResult": "Xem kết quả →", "quizResultTitle": "Hoàn thành cấp!", "quizResultScore": "Đúng {s} / {n}", "quizResultPerfect": "Hoàn hảo! Bạn nói như người bản xứ.", "quizResultGreat": "Tuyệt vời - tiếng Pháp của bạn đang thực sự phát triển.", "quizResultGood": "Làm tốt — xem lại thẻ SAMPLE và thử lại.", "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn.", "quizShare": "Chia sẻ kết quả", "quizShareCopied": "Đã sao chép!", "quizPlayAgain": "Chơi lại", "quizNextLevel": "Cấp tiếp theo →", "quizAllLevels": "← Tất cả cấp", "quizShareTitle": "Tiếng Pháp MalPop — Câu đố sinh tồn", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Điểm tuyệt đối", "quizRankGreat": "Gần hoàn hảo", "quizRankGood": "Sẵn sàng du lịch", "quizRankLow": "Nhà thám hiểm tập sự", "proTitle": "MalPop Pro", "proSub": "Mở khóa mọi từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực tế, bộ sắc thái và câu rizz PRO.", "priceMonthly": "Hàng tháng", "priceMonthlySub": "Hủy bất cứ lúc nào", "priceYearly": "Hàng năm", "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng", "saveBadge": "TIẾT KIỆM 40%", "priceLifetime": "Trọn đời ra mắt", "priceLifetimeSub": "Giá ra mắt · giữ mãi mãi", "perMo": "/tháng", "perYr": "/năm", "once": "một lần", "proCta": "Pro mở khi ra mắt trên Google Play", "proFine": "Bản xem trước web này mở để xem. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.", "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ ghi SAMPLE bạn xem được ngay.", "qaUnlock": "Xem QA: mở khóa tất cả trên thiết bị này", "qaLock": "Xem QA: khóa lại", "proUnlockedToast": "Đã bật xem Pro — mọi mục PRO đã mở.", "proLockedToast": "Đã tắt xem Pro — khôi phục giới hạn SAMPLE.", "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.", "close": "Đóng", "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE xem tự do; mục PRO mở bằng MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản.", "footPrivacy": "Chính sách quyền riêng tư", "footContact": "Liên hệ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop tiếng Pháp v2.1", "ttsUnsupported": "Trình duyệt này không có giọng đọc — hãy đọc to hướng dẫn phát âm nhé.", "ttsNoVoice": "🔈 Thiết bị chưa có giọng đọc cho ngôn ngữ này — đang dùng giọng mặc định. Bạn có thể thêm giọng trong cài đặt thiết bị.", "loop3": "🔁 3 lần", "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x", "loopStopAria": "Dừng lặp", "gsearchTitle": "🔍 Tìm tất cả", "gsearchPh": "Tìm kiếm tiếng Pháp hoặc ngôn ngữ của bạn…", "gsearchHint": "{n} kết quả trong mọi tab", "gsearchEmpty": "Không có kết quả — thử từ khác nhé.", "gsTotal": "🔎 Tổng {n} mục có thể tìm kiếm trên mọi thẻ", "gsearchStart": "Nhập một từ bằng tiếng Pháp hoặc ngôn ngữ của bạn để tìm kiếm mọi tab cùng một lúc.", "gsearchGo": "Mở tab", "gsPron": "🔤 Âm", "gsVocab": "📚 Từ vựng", "gsVibe": "🌡️ Sắc thái", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Mẫu câu", "gsSurvival": "🧳 Sinh tồn", "gsRegional": "🌍 Paris vs Québec", "gsTextbook": "📚 Sách vs Thực tế", "srcPron": "Âm", "srcVocab": "Từ vựng", "srcSurvival": "Sinh tồn", "srcPatterns": "Mẫu câu", "srcVibe": "Sắc thái", "srcRizz": "Rizz", "srcRegional": "Paris vs Québec", "srcTextbook": "Sách vs Thực tế", "srcQuiz": "Quiz", "proNoteVocab": "Từ PRO ({vocP} / {voc}) mở bằng MalPop Pro. {vocS} từ SAMPLE đang mở.", "proNoteVibe": "Bộ sắc thái PRO ({vbP} / {vb}) mở bằng MalPop Pro. {vbS} bộ SAMPLE — bộ đầu mỗi chủ đề — đang mở.", "proNoteRizz": "Dòng rizz PRO ({rzP} của {rz}) mở bằng MalPop Pro. Các dòng MẪU {rzS} (2 mỗi nhóm) hiện đang mở.", "proNotePatterns": "Mẫu câu PRO ({patP} / {pat}) mở bằng MalPop Pro. {patS} mẫu câu SAMPLE đang mở.", "proNoteSurvival": "Câu PRO ({survP} / {surv}) mở bằng MalPop Pro. {survS} câu SAMPLE — 6 mỗi chủ đề — đang mở.", "proNoteRegional": "Thẻ vùng miền PRO ({rgP} / {rg}) mở bằng MalPop Pro. {rgS} thẻ SAMPLE — 6 mỗi vùng — đang mở.", "proNoteTextbook": "Thẻ sách-vs-thực tế PRO ({tbP} / {tb}) mở bằng MalPop Pro. {tbS} thẻ SAMPLE đang mở.", "proF8t": "Từ vựng · Mẫu câu · Sinh tồn · Vùng miền · Sách vs Thực tế — mọi thẻ PRO", "proF8s": "Mục SAMPLE đang mở", "emgTitle": "Số khẩn cấp — chạm để gọi", "emg911": "Hoa Kỳ · Cảnh sát · Cứu hỏa · Xe cứu thương", "emg999": "Vương quốc Anh · Trường hợp khẩn cấp (Cảnh sát · Cứu hỏa · Xe cứu thương)", "emg112": "Châu Âu · Khẩn cấp (tất cả dịch vụ)", "emgNote": "Chạm để gọi ngay trên điện thoại. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy gọi số khẩn cấp địa phương trước.", "ewTitle": "Hình nền khẩn cấp du lịch 9:16", "ewSub": "Kích thước màn hình khóa (1080×1920) với số khẩn cấp, dị ứng của bạn và địa chỉ khách sạn — lưu thành PNG.", "ewPeanut": "Không đậu phộng", "ewPork": "Không thịt lợn", "ewShellfish": "Không hải sản có vỏ", "ewMild": "Ít cay", "ewVeg": "Ăn chay", "ewPlacePh": "Khách sạn hoặc địa chỉ (tùy chọn)", "ewGen": "Tạo hình nền · lưu PNG", "ewPreviewAlt": "Xem trước hình nền khẩn cấp", "ewSavedToast": "Đã lưu PNG hình nền khẩn cấp.", "ewDownload": "Lưu PNG", "ewShare": "Chia sẻ", "ewShareTitle": "Chia sẻ hình nền khẩn cấp du lịch", "pronCount": "{n} âm", "pronCountOne": "1 âm", "questAria": "Khóa học 3 phút hằng ngày", "questTitle": "🔥 Khóa 3 phút hôm nay", "questProgress": "{n} / 3 xong", "questListen": "Nghe 3 lần", "questSave": "Lưu hoặc ôn 1 lần", "questQuiz": "Xong 1 bài quiz", "questDoneMsg": "🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.", "questStreak": "🔥 Chuỗi {n} ngày", "questStreakZero": "🔥 Bắt đầu hôm nay", "questFreezeTitle": "Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày", "questWeekAria": "Lịch ngọn lửa tuần này", "questDays": "T2,T3,T4,T5,T6,T7,CN", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ôn tập", "questSrsDue": "Ôn hôm nay: {n}", "questNoDue": "Không có bài ôn", "srsKicker": "🔁 SỔ ÔN TẬP · 1 · 3 · 7 · 14 NGÀY", "srsTitle": "Gặp lại nhau nhé", "srsSub": "Thẻ bạn làm sai hoặc lưu sẽ quay lại đúng ngày — 1, 3, 7 và 14 ngày sau.", "srsEmptyTitle": "Chưa có gì để ôn", "srsEmptyBody": "Nhấn ＋ Ôn tập trên bất kỳ thẻ nào, hoặc sai một câu quiz — thẻ sẽ tự vào đây.", "srsDue": "Ôn hôm nay: {n}", "srsTotal": "{n} thẻ trong sổ", "srsProgress": "{i} / {n}", "srsShow": "Xem nghĩa", "srsGood": "Nhớ rồi ✓", "srsForgot": "Chưa nhớ ✗", "srsNext": "Lần ôn tới: sau {n} ngày", "srsWrongNote": "Không sao — mai gặp lại nhé.", "srsDoneTitle": "Ôn tập xong!", "srsDoneBody": "Hôm nay ôn {n} thẻ.", "srsClose": "Xong", "srsMore": "Ôn thêm", "srsLimit": "Hôm nay bạn đã ôn {n} thẻ — Pro thì không giới hạn.", "srsAdd": "＋ Ôn tập", "srsAdded": "✓ Ôn tập", "srsAddAria": "Thêm vào Sổ ôn tập", "srsToast": "Đã vào Sổ ôn tập — lần ôn đầu sau 1 ngày.", "srsAlready": "Thẻ này đã có trong Sổ ôn tập.", "srsStep": "Bậc {b}/4 · lần tới sau {d} ngày", "srsFront": "Nhớ lại nghĩa", "proNoteSrs": "Sổ ôn tập: tối đa 10 thẻ mỗi ngày — Pro không giới hạn.", "proF9t": "Sổ ôn tập (1 · 3 · 7 · 14 ngày) — không giới hạn", "proF9s": "10 thẻ ôn mỗi ngày để thử · không giới hạn với Pro", "tqLaunch": "🌡️ Quiz Vibe Lab", "tqKicker": "🌡️ LAB GIỌNG · QUIZ NHIỆT ĐỘ", "tqTitle": "Câu này ở mức nào?", "tqSub": "Đọc tình huống, chọn từ tiếng Pháp phù hợp — nếu sai hãy vào thẳng Sổ ôn tập của bạn.", "tqQTemp": "Câu này có nhiệt độ nào?", "tqQPick": "Chọn dòng Pháp phù hợp với nhiệt độ này", "tqSituation": "Tình huống", "tqCorrect": "Chính xác!", "tqWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "tqWhy": "👃 Điểm sắc thái", "tqCompare": "Cả 3 nhiệt độ", "tqSaveSet": "⭐ Lưu bộ này", "tqSavedSet": "✓ Đã lưu vào Ôn tập", "tqNext": "Tiếp →", "tqSeeResult": "Xem kết quả", "tqDoneTitle": "Hoàn thành Vibe Lab!", "tqDoneScore": "Đúng {s} / {n}", "tqDoneBest": "Tốt nhất hôm nay: {n} / 5", "tqPractice": "Luyện thêm 5 câu (Pro)", "tqClose": "Xong", "tqDaily": "Hôm nay: {n} / 5 câu · Pro không giới hạn", "tqLimitTitle": "Bạn đã làm xong 5 câu hôm nay", "tqLimitBody": "Pro mở khóa luyện tập không giới hạn ở cả {vb} tình huống.", "tqWrongAdded": "Đã thêm vào Sổ ôn tập.", "tqSayIn": "Nói bằng {level} thì sao?", "tqProgress": "{i} / {n}", "tqSaveToast": "Đã lưu vào Sổ ôn tập.", "proNoteToneQuiz": "Tone Lab: 5 câu mỗi ngày — Pro thêm luyện tập không giới hạn ở {vb} bộ.", "proF10t": "Quiz Vibe Lab — không giới hạn", "proF10s": "5 câu mỗi ngày · {vb} tình huống · không giới hạn với Pro", "micAria": "Tìm bằng micrô", "micStopAria": "Tắt micrô", "micHint": "🎙️ Nói vào micrô", "micListening": "Đang nghe… hãy nói", "micUnsupported": "Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói.", "micDenied": "Quyền micrô đã bị từ chối.", "micError": "Lỗi micrô — hãy thử lại.", "micNoSpeech": "Không nghe rõ — thử nói lại nhé.", "micResultToast": "Tìm bằng giọng nói: “{q}”", "handsfreeBtn": "🎧 Nghe rảnh tay", "handsfreeStop": "Dừng nghe rảnh tay", "handsfreeNow": "Đang phát · {i}/{n}", "handsfreeNextAria": "Câu tiếp theo", "handsfreeCloseAria": "Đóng trình phát", "handsfreeDone": "Hết chuỗi nghe rồi! Giỏi lắm.", "handsfreeEmpty": "Danh sách này không có câu nào để nghe.", "handsfreeTrialToast": "Đã hết 3 câu dùng thử — Pro nghe không giới hạn.", "proNoteMic": "🎙️ Tìm kiếm bằng giọng nói chỉ có ở MalPop Pro — nhận dạng giọng nói 10 ngôn ngữ và điền ngay vào ô tìm kiếm.", "proNoteHandsfree": "🎧 Nghe rảnh tay không giới hạn với Pro — bản thường nghe thử 3 câu rồi mở thông báo Pro.", "klookTitle": "🎟️ Vé du lịch & tour · Klook", "klookSub": "Tàu TGV và tàu sân bay, vé tham quan, chuyến tham quan trong ngày và eSIM — đặt trước trên Klook.", "klookBtn": "🎟️ Đặt trên Klook ↗", "klookNote": "Liên kết tiếp thị: chúng tôi có thể nhận hoa hồng nhỏ mà bạn không phải trả thêm.", "vocLoading": "Đang tải từ…", "tabBusiness": "💼 Công sở ({bz})", "tabHumor": "😂 Hài hước ({hm})", "tabLiteral": "🔄 Dịch thô→Tự nhiên ({lt})", "tabConnectors": "🔗 Từ kết dính ({gw})", "bizTitle": "Tiếng Anh công sở — {bz} câu", "bizSub": "Email, họp, lịch, đàm phán, xưng hô: 5 nhóm × 28. 🔊 nghe, ⭐ lưu, 🔁 ôn tập.", "bizTipTag": "Cách dùng", "proNoteBusiness": "Câu PRO ({bzP}/{bz}) mở khóa với MalPop Pro. {bzS} câu SAMPLE (4 mỗi nhóm) xem ngay.", "humTitle": "Hài hước & ý ngầm — {hm}", "humSub": "Nói một đằng, nghĩa một nẻo: từ chối khéo, nói giảm, mỉa mai, đùa, thành ngữ và ý ngầm, kèm mẹo đọc tình huống.", "humSaid": "Họ nói thế này", "humLiteral": "Nghĩa đen", "humReal": "Ý thật", "humNunchi": "Mẹo đọc tình huống", "proNoteHumor": "Mục PRO ({hmP}/{hm}) mở khóa với MalPop Pro. {hmS} mục SAMPLE (5 mỗi nhóm) xem ngay.", "litTitle": "Dịch thô → tự nhiên — {lt} cặp", "litSub": "❌ Dịch thô, Konglish, kiểu sách giáo khoa → ✅ tiếng Anh tự nhiên, kèm lý do ngắn.", "litWrong": "Dịch thô (nghe gượng)", "litRight": "Tiếng Anh tự nhiên", "litWhy": "Vì sao", "litCount": "{n} cặp", "litCountOne": "1 cặp", "proNoteLiteral": "Cặp PRO ({ltP}/{lt}) mở khóa với MalPop Pro. {ltS} cặp SAMPLE (4 mỗi nhóm) xem ngay.", "connTitle": "Từ keo - gói {gw}", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} từ nối với lời giải thích một dòng cho người mới và một ví dụ.", "connGuideTitle": "🔗 Lời nói keo dính là gì?", "connGuideBody": "Chúng là những từ “keo” nối các câu lại với nhau. Chỉ cần học một và bài phát biểu của bạn nghe tự nhiên hơn nhiều.", "connEasy": "Nghĩa dễ hiểu", "connExample": "Ví dụ", "gwCount": "{n} mục", "gwCountOne": "1 mục", "proNoteConnectors": "Các từ keo PRO ({gwP} của {gw}) mở bằng MalPop Pro. Các từ MẪU {gwS} (3 từ mỗi danh mục) hiện đang mở.", "gsBusiness": "💼 Công sở", "gsHumor": "😂 Hài hước", "gsLiteral": "🔄 Tiếng Anh tự nhiên", "gsConnectors": "🔗 Keo dán từ", "srcBusiness": "Công sở", "srcHumor": "Hài hước", "srcLiteral": "Tiếng Anh tự nhiên", "srcConnectors": "Keo dán chữ", "emg15": "SAMU · Xe cứu thương", "emg17": "cảnh sát", "emg18": "Đội cứu hỏa (pompiers)"}, "th": {"wpText": "fr.malpop.com · v2.1", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาฝรั่งเศสได้จริง<br>ทีละคำ", "heroSub": "{pron} เสียง · {voc} คำศัพท์ · {vb} กลิ่นอาย · {rz} rizz · รูปแบบ {pat} · {surv} การอยู่รอด · {rg} ปารีสกับควิเบก · หนังสือเรียน {tb} กับของจริง · {gw} คำกาว · รวม {all} รายการ", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "สไตล์ « bohn-ZHOOR »", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🌍 ปารีส vs ควิเบก ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "การออกเสียง การเชื่อมเสียง และสระจมูก — {pron} เสียง", "pronSub": "เสียง R ฝรั่งเศส · U/OU · สระจมูก · liaison และการเชื่อมเสียง · ตัวอักษรเงียบ — 1.0x / 0.8x / 🔁 3x TTS", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำสำคัญ", "vocSub": "41 หมวดหมู่ — {voc} คำจำเป็น ตั้งแต่ 500 คำแกนจนถึง 35 ชุดตามหัวข้อ แตะ 🔊 เพื่อฟังคำและฟังตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ดูภายหลัง", "vocSearch": "ค้นหาภาษาฝรั่งเศสหรือภาษาของคุณ...", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "rizzChip": "💘 ริซ · {rz}", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "19 ระดับ — เริ่มต้น ท่องเที่ยว สุภาพ คำถาม ความคิดเห็น เล่าเรื่อง สังคม งาน อารมณ์ ช้อปปิ้ง สุขภาพ โทรศัพท์ เงินและธนาคาร บ้านและการอยู่อาศัย สัตว์เลี้ยง กีฬาและฟิตเนส อากาศ การเรียน การสั่งซื้อและจัดส่ง ({pat} สูตร) เติมคำลงในช่องแล้วพูดได้เลย — แต่ละแพตเทิร์นมีตัวอย่างพร้อมใช้สองประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้งสามระดับในรายการเดียว — กรองตามระดับ หรือค้นหาเป็นภาษาฝรั่งเศสหรือภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "51 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล ฉุกเฉิน รถไฟ รถไฟใต้ดิน ถามทาง ร้านขายยา ตำรวจ ธนาคาร โทรศัพท์ กลางแจ้ง ท่องเที่ยว ธุระ เสื้อผ้า หมอ งาน โรงเรียน อากาศ เวลา วัฒนธรรม กีฬา ไนต์ไลฟ์ ไปรษณีย์ เช่าบ้าน ร้านทำผม งานเอกสาร จัดส่ง อุบัติเหตุ เพื่อนบ้าน พาเด็กไปด้วย ชายหาด เดินทางธุรกิจ สัตวแพทย์และสัตว์เลี้ยง สปา งานแต่งงาน โบสถ์ ย้ายบ้าน อู่ซ่อมรถ ทันตแพทย์ ร้านแว่นตา ถ่ายรูปและโซเชียล แตะ 🔊 เพื่อฟัง 🐢 เพื่อฟังช้า ⭐ เพื่อบันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาฝรั่งเศสหรือภาษาของคุณ...", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "ปารีสกับควิเบก · เบลเยียม · ทางใต้ — การเปรียบเทียบ {rg}", "dialSub": "ปารีส ฝรั่งเศส พบ ควิเบก · เบลเยียม · ทางตอนใต้ของฝรั่งเศส ความหมายเดียวกัน คำพูดและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "ปารีส", "textbookTitle": "หนังสือเรียนกับภาษาฝรั่งเศสแท้ — การ์ด {tb}", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ แต่ละคำถาม 8 ข้อ: คำศัพท์ → คาเฟ่ & ช้อปปิ้ง → การเดินทาง & โรงแรม → ปารีส vs ควิเบก → หนังสือเรียน vs ของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "ปารีส vs ควิเบก", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 ข้อ · สนามบิน โรงแรม แท็กซี่", "quizLv4Desc": "คำถาม 8 ข้อ · ชาวควิเบกจะพูดอะไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "เยี่ยมเลย ภาษาฝรั่งเศสของคุณกำลังเติบโตขึ้นจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop French — แบบทดสอบการเอาชีวิตรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop French v2.1", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "ttsNoVoice": "🔈 อุปกรณ์นี้ยังไม่มีเสียงสำหรับภาษานี้ — ใช้เสียงเริ่มต้นแทน เพิ่มเสียงได้ในการตั้งค่าอุปกรณ์", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาฝรั่งเศสหรือภาษาของคุณ...", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsTotal": "🔎 ค้นหาได้ทั้งหมด {n} รายการในทุกแท็บ", "gsearchStart": "พิมพ์คำเป็นภาษาฝรั่งเศสหรือภาษาของคุณเพื่อค้นหาทุกแท็บในคราวเดียว", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 ปารีส พบ ควิเบก", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "ปารีส vs ควิเบก", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {rgS} (6 ต่อภูมิภาค) เปิดดูได้เลย", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สหรัฐอเมริกา · ตำรวจ · ดับเพลิง · รถพยาบาล", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "ยุโรป · เหตุฉุกเฉิน (บริการทั้งหมด)", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์ เลือกภาษาฝรั่งเศสที่ถูกต้อง — พลาดตรงไปที่สมุดบันทึกทบทวนของคุณ", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกเส้นฝรั่งเศสที่เหมาะกับอุณหภูมินี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "TGV และรถไฟสนามบิน ตั๋วสถานที่ท่องเที่ยว ทัวร์แบบไปเช้าเย็นกลับ และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำกาว ({gw})", "bizTitle": "ภาษาอังกฤษเพื่อธุรกิจ — {bz} ประโยค", "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 28 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาอังกฤษธรรมชาติ — {lt} คู่", "litSub": "❌ แปลตรงตัว คงก์ลิช แบบตำรา → ✅ ภาษาอังกฤษธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาอังกฤษธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำกาว — {gw} แพ็ค", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… คำเชื่อม {gw} คำ พร้อมคำอธิบายสั้น ๆ สำหรับผู้เริ่มต้นและตัวอย่างหนึ่งประโยค", "connGuideTitle": "🔗 คำกาวคืออะไร?", "connGuideBody": "เป็นคำ \"กาว\" ที่เชื่อมประโยคเข้าด้วยกัน เรียนรู้เพียงอย่างเดียวและคำพูดของคุณฟังดูเป็นธรรมชาติมากขึ้น", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาอังกฤษธรรมชาติ", "gsConnectors": "🔗 คำกาว", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาอังกฤษธรรมชาติ", "srcConnectors": "กาวคำ", "emg15": "SAMU · รถพยาบาล", "emg17": "ตำรวจ", "emg18": "หน่วยดับเพลิง (ปอมเปียร์)"}, "de": {"wpText": "fr.malpop.com · v2.1", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprechen Sie echtes Französisch,<br>ein Wort nach dem anderen.", "heroSub": "{pron} Geräusche · {voc} Vokabeln · {vb} Vibe · {rz} Rizz · {pat} Muster · {surv} Survival · {rg} Paris vs. Québec · {tb} Lehrbuch vs. real · {gw} Klebewörter · insgesamt {all}", "phonTitle": "Einfache Lautschrift", "phonSample": "„Bohn-ZHOOR“-Stil", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🌍 Paris gegen Quebec ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache, Liaison & Nasenvokale – {pron} Laute", "pronSub": "Französisches R · U/OU · Nasenvokale · Verbindung & Verknüpfung · stille Buchstaben – mit 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln – {voc} wesentliche Wörter", "vocSub": "41 Kategorien — {voc} wichtige Wörter, von 500 Kernwörtern bis zu 35 Themenpaketen. Tippe 🔊 für das Wort und das Beispiel bei 1.0x oder 0.8x. ⭐ speichert für später.", "vocSearch": "Suchen Sie Französisch oder Ihre Sprache…", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Auf jeder Karte erfahren Sie, wann Sie sie verwenden müssen.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "19 Stufen — Anfänger, Reise, Höflich, Fragen, Meinung, Erzählen, Sozial, Arbeit, Gefühle, Einkaufen, Gesundheit, Telefon, Geld & Bank, Wohnen, Haustiere, Sport & Fitness, Wetter, Lernen, Bestellung & Lieferung ({pat} Formeln). Setze ein Wort in die Lücke und sprich — zu jedem Muster gibt es zwei fertige Beispiele.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle drei Ebenen in einer Liste – filtern Sie nach Ebene oder suchen Sie auf Französisch oder Ihrer Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "51 Alltagssituationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Zug, U-Bahn, Weg fragen, Apotheke, Polizei, Bank, Telefon, Outdoor, Sehenswürdigkeiten, Besorgungen, Kleidung, Arzt, Arbeit, Schule, Wetter, Zeit, Kultur, Sport, Nachtleben, Post, Wohnung mieten, Friseur, Behörden, Lieferung, Unfall, Nachbarn, Kinder, Strand, Geschäftsreise, Tierarzt & Haustiere, Spa, Hochzeit, Kirche, Umzug, Autowerkstatt, Zahnarzt, Optiker, Fotos & soziale Medien. Tippe 🔊 zum Hören, 🐢 für langsam, ⭐ zum Speichern.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suchen Sie Französisch oder Ihre Sprache…", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "Paris vs. Québec · Belgien · Süden – {rg} Vergleiche", "dialSub": "Paris Französisch gegen Québec · Belgien · Südfrankreich. Gleiche Bedeutung, unterschiedliche Wörter – und Klänge.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "Paris", "textbookTitle": "Lehrbuch vs. echtes Französisch – {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Niveaus, jeweils 8 Fragen: Vokabeln → Café & Einkaufen → Reisen & Hotel → Paris vs. Québec → Lehrbuch vs. real. Sofortiges Feedback und eine gemeinsam nutzbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "Paris gegen Quebec", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und Taxis", "quizLv4Desc": "8 Fragen · Was würde ein Québécois sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Großartig – Ihr Französisch wird wirklich besser.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop Französisch – Überlebensquiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Französisch v2.1", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "ttsNoVoice": "🔈 Auf diesem Gerät gibt es noch keine Stimme für diese Sprache — die Standardstimme wird verwendet. Stimmen kannst du in den Geräteeinstellungen hinzufügen.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suchen Sie Französisch oder Ihre Sprache…", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsTotal": "🔎 {n} Einträge über alle Tabs durchsuchbar", "gsearchStart": "Geben Sie ein Wort auf Französisch oder Ihrer Sprache ein, um alle Registerkarten gleichzeitig zu durchsuchen.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 Paris gegen Quebec", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Paris gegen Quebec", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Linien ({rzP} von {rz}) werden mit MalPop Pro geöffnet. Die {rzS} SAMPLE-Zeilen (2 pro Gruppe) sind derzeit geöffnet.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionskarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. {rgS} SAMPLE-Karten — 6 pro Region — sind jetzt offen.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "USA · Polizei · Feuerwehr · Krankenwagen", "emg999": "Großbritannien · Notfall (Polizei · Feuerwehr · Krankenwagen)", "emg112": "Europa · Notfall (alle Dienste)", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lesen Sie die Situation, wählen Sie das richtige Französisch aus – Fehlschläge landen direkt in Ihrem Bewertungsnotizbuch.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wählen Sie die französische Linie, die zu dieser Temperatur passt", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "TGV- und Flughafenzüge, Eintrittskarten für Attraktionen, Tagestouren und eSIM – buchen Sie im Voraus auf Klook.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Klebewörter ({gw})", "bizTitle": "Business-Englisch — {bz} Sätze", "bizSub": "E-Mail, Meetings, Termine, Verhandlung, Anrede: 5 Kategorien × 28. 🔊 hören, ⭐ speichern, 🔁 wiederholen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was gesagt wird und was gemeint ist: sanftes Nein, Untertreibung, Ironie, Neckerei, Idiome und Zwischentöne — mit Lese-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ Wörtlich, Konglisch, Lehrbuchdeutsch → ✅ natürliches Englisch, mit Grund in einer Zeile.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Englisch", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Klebewörter – {gw}-Paket", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} Satz-Verbindungswörter mit einer einfachen Erklärung und einem Beispiel.", "connGuideTitle": "🔗 Was sind Klebewörter?", "connGuideBody": "Sie sind die „Kleber“-Wörter, die Sätze zusammenhalten. Lernen Sie nur eine davon und Ihre Sprache klingt viel natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Klebewörter ({gwP} von {gw}) werden mit MalPop Pro geöffnet. Die {gwS} SAMPLE-Wörter (3 pro Kategorie) sind derzeit geöffnet.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Englisch", "gsConnectors": "🔗 Klebewörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Englisch", "srcConnectors": "Kleben Sie Wörter", "emg15": "SAMU · Krankenwagen", "emg17": "Polizei", "emg18": "Feuerwehr (Pompiers)"}, "id": {"wpText": "fr.malpop.com · v2.1", "langAria": "Bahasa pelajar", "searchBtn": "Cari", "searchAria": "Cari di semua tab", "streakOne": "🔥 Runtun 1 hari", "streakMany": "🔥 Runtun {n} hari", "heroTitle": "Bicaralah dalam bahasa Prancis asli,<br>satu per satu.", "heroSub": "suara {pron} · {voc} vocab · {vb} getaran · {rz} rizz · pola {pat} · {surv} kelangsungan hidup · {rg} Paris vs Québec · {tb} buku teks vs nyata · {gw} kata-kata lem · total {all}", "phonTitle": "Fonetik mudah", "phonSample": "gaya «bohn-ZHOOR»", "phonAria": "Fonetik mudah", "tabPron": "🔤 Bunyi ({pron})", "tabVocab": "📚 Kosakata ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Pola ({pat})", "tabSurvival": "🧳 Bertahan ({surv})", "tabRegional": "🌍 Paris vs Quebec ({rg})", "tabTextbook": "📚 Buku vs Nyata ({tb})", "tabQuiz": "🎮 Kuis · 5 LV", "tabAria": "Mode", "pronTitle": "Pengucapan, penghubung & vokal sengau — bunyi {pron}", "pronSub": "R Prancis · U/OU · vokal sengau · penghubung & menghubungkan · huruf senyap — dengan 1,0x / 0,8x / 🔁 3x TTS.", "pronAll": "Semua · {n}", "pronIpa": "IPA", "pronSay": "Ucapkan begini", "pronTip": "Cara membentuk bunyi", "pronEx": "Kalimat contoh", "pronPick": "Ketuk ubin bunyi untuk mendengar.", "pronFoot": "Tips: jangan coba setiap kata sempurna — sambungkan kata seperti penutur asli. Ketuk ubin mana pun untuk mendengar 1.0x atau 0.8x, atau ulangi 3 kali.", "pronG": "Kelompok bunyi", "vocTitle": "Vocab — {voc} kata-kata penting", "vocSub": "41 kategori — {voc} kata penting, dari 500 kata inti hingga 35 paket tematik. Ketuk 🔊 untuk mendengar kata lalu contoh pada 1.0x atau 0.8x. ⭐ simpan untuk nanti.", "vocSearch": "Telusuri bahasa Prancis atau bahasa Anda…", "vocAll": "Semua · {n}", "vocSaved": "⭐ Tersimpan · {n}", "vocCount": "{n} kata", "vocCountOne": "1 kata", "vocExLabel": "CONTOH", "vocEmptySearch": "Tidak ada kata yang cocok. Coba kata lain.", "vocEmptySaved": "Belum ada kata tersimpan — ketuk ⭐ pada kata mana pun.", "vocEmptyCat": "Belum ada kata di kategori ini.", "metaHint": "{s} SAMPLE · {p} PRO · ketuk 🔊 untuk mendengar", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPS", "noteTag": "CATATAN", "vibeTag": "VIBE", "listen": "Dengar 1.0x", "slow": "Lambat 0.8x", "survLock": "🔒 Buka dengan MalPop Pro", "survSavedOn": "Disimpan ke daftarmu ⭐", "survSavedOff": "Dihapus dari simpanan", "survMore": "Lihat lebih · sisa {n}", "starAria": "Simpan", "starAriaOn": "Hapus dari simpanan", "catAllDesc": "Semua kategori dalam satu daftar — saring per situasi atau cari dalam bahasamu.", "catSavedDesc": "Item ⭐ kamu tetap di perangkat ini (localStorage).", "vibeTitle": "Vibe Slider — {vb} trio suhu", "vibeSub": "Satu situasi dalam tiga suhu: santai → sopan → formal. Geser slider dan dengar bedanya.", "vibeSegAria": "Bagian Vibe", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situasi", "vibeCountOne": "1 situasi", "vibeEmpty": "Belum ada situasi di kategori ini.", "vibeLvCasual": "Lv 1 · Santai", "vibeLvPolite": "Lv 2 · Sopan", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "teman · santai", "vibeLvPoliteSub": "sopan · sehari-hari", "vibeLvFormalSub": "formal · bisnis", "vibeSliderAria": "Suhu: santai, sopan, atau formal", "rizzTitle": "💘 Pujian & pembuka — {rz} kalimat", "rizzSub": "Pujian dan pembuka yang sehat dalam 3 suasana: imut · halus · berkelas. Setiap kartu memberi tahu Anda kapan harus menggunakannya.", "rizzAll": "Semua · {n}", "rizzSaved": "⭐ Tersimpan · {n}", "rizzCount": "{n} kalimat", "rizzCountOne": "1 kalimat", "rizzTip": "KAPAN DIPAKAI", "rizzEmpty": "Belum ada kalimat di vibe ini.", "vibeLabBtn": "🌡️ Kuis Vibe Lab", "patTitle": "Pola inti — {pat} formula", "patSub": "19 level — pemula, perjalanan, sopan, pertanyaan, pendapat, bercerita, sosial, kerja, perasaan, belanja, kesehatan, telepon, uang & bank, rumah & tempat tinggal, hewan peliharaan, olahraga & kebugaran, cuaca, belajar, pesanan & pengiriman ({pat} pola). Isi celahnya lalu ngobrol — tiap pola punya dua contoh siap pakai.", "patPillAll": "Semua · {n}", "patSearch": "Cari pola atau contoh…", "patCount": "{n} pola", "patCountOne": "1 pola", "patSlotTag": "SLOT", "patNuanceTag": "NUANSA", "patAllDesc": "Ketiga level dalam satu daftar — filter berdasarkan level, atau cari dalam bahasa Prancis atau bahasa Anda.", "patEmptySearch": "Tidak ada pola yang cocok. Coba kata lain.", "survTitle": "Bertahan saat bepergian — {surv} frasa", "survSub": "51 situasi nyata — bandara, imigrasi, hotel, restoran, taksi, kafe, belanja, rumah sakit, darurat, kereta, MRT, arah, apotek, polisi, bank, telepon, luar ruang, wisata, urusan, pakaian, dokter, kerja, sekolah, cuaca, waktu, budaya, olahraga, hiburan malam, kantor pos, sewa rumah, salon, administrasi, pesan antar, kecelakaan, tetangga, anak-anak, pantai, perjalanan bisnis, dokter hewan & pets, spa, pernikahan, gereja, pindahan, bengkel mobil, dokter gigi, optik, foto & media sosial. Ketuk 🔊 untuk mendengar, 🐢 untuk lambat, ⭐ untuk menyimpan.", "survAll": "Semua · {n}", "survSaved": "⭐ Tersimpan · {n}", "survSearch": "Telusuri bahasa Prancis atau bahasa Anda…", "survClear": "Hapus pencarian", "survCount": "{n} frasa", "survCountOne": "1 frasa", "survEmptySearch": "Tidak ada frasa yang cocok. Coba kata lain.", "survEmptySaved": "Belum ada frasa tersimpan — ketuk ⭐ pada frasa mana pun.", "survEmptyCat": "Belum ada frasa di kategori ini.", "dialTitle": "Paris vs Québec · Belgia · Selatan — perbandingan {rg}", "dialSub": "Paris Prancis vs Québec · Belgia · Prancis Selatan. Arti yang sama, kata-kata yang berbeda - dan suara.", "dialAll": "Semua · {n}", "dialMeaning": "Artinya", "dialEmpty": "Belum ada perbandingan di daerah ini.", "dialUs": "Paris", "textbookTitle": "Buku Teks vs Bahasa Prancis Asli — kartu {tb}", "textbookSub": "Apa yang diajarkan buku… dan apa yang benar-benar dikatakan penutur asli. Semua kalimat orisinal.", "textbookTextbook": "Buku", "textbookReal": "Nyata", "quizTitle": "Kuis bertahan 5 level", "quizSub": "Lima level, masing-masing 8 pertanyaan: kosakata → kafe & belanja → perjalanan & hotel → Paris vs Québec → buku teks vs nyata. Umpan balik instan dan kartu hasil yang dapat dibagikan.", "quizLvBadge": "LV {n}", "quizLv1Name": "Kosakata", "quizLv2Name": "Kafe & Belanja", "quizLv3Name": "Perjalanan & Hotel", "quizLv4Name": "Paris vs Quebec", "quizLv5Name": "Buku vs Nyata", "quizLv1Desc": "8 soal · apa arti kata ini?", "quizLv2Desc": "8 soal · pesan, bayar, belanja", "quizLv3Desc": "8 soal · bandara, hotel, taksi", "quizLv4Desc": "8 pertanyaan · apa yang akan dikatakan seorang Québécois?", "quizLv5Desc": "8 soal · apa kata penutur asli sungguhan?", "quizStart": "Mulai", "quizBest": "Terbaik {s}/{n}", "quizNoBest": "Belum dimainkan", "quizBack": "Kembali ke level", "quizQof": "{i} / {n}", "quizScore": "Skor {s}", "quizPromptMeaning": "Apa artinya?", "quizPromptPhrase": "Frasa mana yang kamu pakai di sini?", "quizPromptWord": "Kata mana yang berarti “{m}”?", "quizPromptRegional": "Bagaimana orang {r} mengatakan ini?", "quizPromptTextbook": "Apa yang benar-benar dikatakan penutur asli?", "quizCorrect": "Benar! 🎉", "quizWrong": "Hampir — jawaban benar disorot.", "quizNext": "Berikutnya →", "quizSeeResult": "Lihat hasil →", "quizResultTitle": "Level selesai!", "quizResultScore": "{s} / {n} benar", "quizResultPerfect": "Sempurna! Kamu bicara seperti penduduk lokal.", "quizResultGreat": "Hebat — bahasa Prancis Anda benar-benar berkembang.", "quizResultGood": "Bagus — tinjau kartu SAMPLE lalu coba lagi.", "quizResultTry": "Awal yang bagus — lihat tab dulu lalu kembali lebih kuat.", "quizShare": "Bagikan hasil", "quizShareCopied": "Disalin ke papan klip!", "quizPlayAgain": "Main lagi", "quizNextLevel": "Level berikutnya →", "quizAllLevels": "← Semua level", "quizShareTitle": "MalPop French — Kuis Bertahan Hidup", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Skor Sempurna", "quizRankGreat": "Hampir Sempurna", "quizRankGood": "Siap Bepergian", "quizRankLow": "Penjelajah Pemula", "proTitle": "MalPop Pro", "proSub": "Buka semua kata, frasa, pola, kartu daerah, kartu buku-vs-nyata, set vibe, dan kalimat rizz PRO.", "priceMonthly": "Bulanan", "priceMonthlySub": "Batal kapan saja", "priceYearly": "Tahunan", "priceYearlySub": "Uji coba 7 hari saat rilis · $4,17/bln", "saveBadge": "HEMAT 40%", "priceLifetime": "Seumur Hidup Rilis", "priceLifetimeSub": "Harga rilis · simpan selamanya", "perMo": "/bln", "perYr": "/thn", "once": "sekali", "proCta": "Pro terbuka saat rilis di Google Play", "proFine": "Pratinjau web ini terbuka untuk dijelajahi. Pro terbuka lewat pembayaran Google Play saat aplikasi rilis.", "proNoteGeneric": "Item PRO terbuka dengan MalPop Pro saat rilis. Semua yang bertanda SAMPLE bisa kamu jelajahi sekarang.", "qaUnlock": "Pratinjau QA: buka semuanya di perangkat ini", "qaLock": "Pratinjau QA: kunci lagi", "proUnlockedToast": "Pratinjau Pro aktif — semua item PRO terbuka.", "proLockedToast": "Pratinjau Pro mati — batas SAMPLE kembali.", "soonToast": "Pro terbuka saat rilis — nikmati item SAMPLE dulu.", "close": "Tutup", "footTerms": "Ketentuan: pratinjau edukasi. Item SAMPLE terbuka; item PRO terbuka dengan MalPop Pro. Semua frasa orisinal, tidak disalin dari buku, acara, atau penerbit mana pun.", "footPrivacy": "Kebijakan Privasi", "footContact": "Kontak", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Prancis v2.1", "ttsUnsupported": "Suara tidak tersedia di browser ini — baca panduan fonetik dengan suara keras.", "ttsNoVoice": "🔈 Perangkat ini belum memiliki suara untuk bahasa ini — memakai suara bawaan. Kamu bisa menambahkan suara di pengaturan perangkat.", "loop3": "🔁 3×", "loop3Aria": "Putar 3 kali: 1.0x, 0.8x, 1.0x", "loopStopAria": "Hentikan ulangan", "gsearchTitle": "🔍 Cari semuanya", "gsearchPh": "Telusuri bahasa Prancis atau bahasa Anda…", "gsearchHint": "{n} cocok di semua tab", "gsearchEmpty": "Tidak ada yang cocok — coba kata lain.", "gsTotal": "🔎 {n} item dapat dicari di semua tab", "gsearchStart": "Ketikkan kata dalam bahasa Prancis atau bahasa Anda untuk mencari di setiap tab sekaligus.", "gsearchGo": "Buka tab", "gsPron": "🔤 Bunyi", "gsVocab": "📚 Kosakata", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Pola", "gsSurvival": "🧳 Bertahan", "gsRegional": "🌍 Paris vs Quebec", "gsTextbook": "📚 Buku vs Nyata", "srcPron": "Bunyi", "srcVocab": "Kosakata", "srcSurvival": "Bertahan", "srcPatterns": "Pola", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Paris vs Quebec", "srcTextbook": "Buku vs Nyata", "srcQuiz": "Kuis", "proNoteVocab": "Kata PRO ({vocP} dari {voc}) terbuka dengan MalPop Pro. {vocS} kata SAMPLE terbuka sekarang.", "proNoteVibe": "Set vibe PRO ({vbP} dari {vb}) terbuka dengan MalPop Pro. {vbS} set SAMPLE — yang pertama di tiap kategori — terbuka sekarang.", "proNoteRizz": "Garis rizz PRO ({rzP} dari {rz}) dibuka dengan MalPop Pro. Jalur SAMPEL {rzS} (2 per grup) sedang dibuka saat ini.", "proNotePatterns": "Pola PRO ({patP} dari {pat}) terbuka dengan MalPop Pro. {patS} pola SAMPLE terbuka sekarang.", "proNoteSurvival": "Frasa PRO ({survP} dari {surv}) terbuka dengan MalPop Pro. {survS} frasa SAMPLE — 6 per kategori — terbuka sekarang.", "proNoteRegional": "Kartu daerah PRO ({rgP} dari {rg}) terbuka dengan MalPop Pro. {rgS} kartu SAMPLE — 6 per daerah — terbuka sekarang.", "proNoteTextbook": "Kartu buku-vs-nyata PRO ({tbP} dari {tb}) terbuka dengan MalPop Pro. {tbS} kartu SAMPLE terbuka sekarang.", "proF8t": "Kosakata · Pola · Bertahan · Daerah · Buku vs Nyata — semua kartu PRO", "proF8s": "Item SAMPLE terbuka sekarang", "emgTitle": "Nomor darurat — ketuk untuk menelepon", "emg911": "AS · Polisi · Pemadam Kebakaran · Ambulans", "emg999": "Inggris · Darurat (Polisi · Pemadam Kebakaran · Ambulans)", "emg112": "Eropa · Darurat (semua layanan)", "emgNote": "Ketuk untuk langsung menelepon dari ponsel. Jika kamu dalam bahaya saat ini, hubungi nomor darurat setempat lebih dulu.", "ewTitle": "Wallpaper darurat perjalanan 9:16", "ewSub": "Ukuran layar kunci (1080×1920) dengan nomor darurat, alergimu, dan alamat hotel — disimpan sebagai PNG.", "ewPeanut": "Tanpa kacang", "ewPork": "Tanpa babi", "ewShellfish": "Tanpa seafood bercangkang", "ewMild": "Tidak pedas", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel atau alamat (opsional)", "ewGen": "Buat wallpaper · simpan PNG", "ewPreviewAlt": "Pratinjau wallpaper darurat", "ewSavedToast": "Wallpaper darurat PNG disimpan.", "ewDownload": "Simpan PNG", "ewShare": "Bagikan", "ewShareTitle": "Bagikan wallpaper darurat perjalanan", "pronCount": "{n} bunyi", "pronCountOne": "1 bunyi", "questAria": "Kursus Harian 3 Menit", "questTitle": "🔥 Kursus 3 Menit Hari Ini", "questProgress": "{n} / 3 selesai", "questListen": "Dengar 3×", "questSave": "Simpan atau ulas 1", "questQuiz": "Selesaikan 1 kuis", "questDoneMsg": "🎉 Malpopi: kursus 3 menit hari ini selesai! Sampai jumpa besok.", "questStreak": "🔥 Runtun {n} hari", "questStreakZero": "🔥 Mulai hari ini", "questFreezeTitle": "Pembekuan runtun mingguan — diisi ulang tiap Senin, dipakai otomatis kalau kamu absen sehari", "questWeekAria": "Kalender api minggu ini", "questDays": "S,S,R,K,J,S,M", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ulasan", "questSrsDue": "Ulasan hari ini: {n}", "questNoDue": "Tidak ada ulasan", "srsKicker": "🔁 BUKU ULASAN · 1 · 3 · 7 · 14 HARI", "srsTitle": "Ketemu lagi", "srsSub": "Kartu yang salah atau kamu simpan akan kembali di hari yang tepat — 1, 3, 7, dan 14 hari kemudian.", "srsEmptyTitle": "Belum ada yang perlu diulas", "srsEmptyBody": "Tekan ＋ Ulasan di kartu mana pun, atau salah jawab kuis — otomatis masuk ke sini.", "srsDue": "Ulasan hari ini: {n}", "srsTotal": "{n} di buku ulasanmu", "srsProgress": "{i} / {n}", "srsShow": "Lihat arti", "srsGood": "Ingat ✓", "srsForgot": "Belum ✗", "srsNext": "Ulasan berikutnya: {n} hari lagi", "srsWrongNote": "Tidak apa-apa — kita ketemu lagi besok.", "srsDoneTitle": "Ulasan selesai!", "srsDoneBody": "{n} kartu diulas hari ini.", "srsClose": "Selesai", "srsMore": "Ulas lagi", "srsLimit": "Hari ini kamu sudah mengulas {n} kartu — Pro jadi tanpa batas.", "srsAdd": "＋ Ulasan", "srsAdded": "✓ Ulasan", "srsAddAria": "Tambah ke Buku Ulasan", "srsToast": "Masuk Buku Ulasan — ulasan pertama 1 hari lagi.", "srsAlready": "Sudah ada di Buku Ulasan.", "srsStep": "Tahap {b}/4 · berikutnya {d} hari lagi", "srsFront": "Ingat kembali artinya", "proNoteSrs": "Buku Ulasan: sampai 10 ulasan sehari — Pro tanpa batas.", "proF9t": "Buku Ulasan (1 · 3 · 7 · 14 hari) — tanpa batas", "proF9s": "10 kartu ulasan sehari untuk dicoba · tanpa batas dengan Pro", "tqLaunch": "🌡️ Kuis Vibe Lab", "tqKicker": "🌡️ LAB NADA · KUIS SUHU", "tqTitle": "Suhu yang mana?", "tqSub": "Baca situasinya, pilih bahasa Prancis yang tepat — kesalahan langsung masuk ke Buku Catatan Tinjauan Anda.", "tqQTemp": "Kalimat ini bersuhu apa?", "tqQPick": "Pilih garis Prancis yang sesuai dengan suhu ini", "tqSituation": "Situasi", "tqCorrect": "Benar!", "tqWrong": "Hampir — jawaban benar disorot.", "tqWhy": "👃 Poin nuansa", "tqCompare": "Ketiga suhu", "tqSaveSet": "⭐ Simpan set ini", "tqSavedSet": "✓ Tersimpan di Ulasan", "tqNext": "Berikutnya →", "tqSeeResult": "Lihat hasil", "tqDoneTitle": "Vibe Lab selesai!", "tqDoneScore": "{s} dari {n} benar", "tqDoneBest": "Terbaik hari ini: {n} / 5", "tqPractice": "Latihan 5 lagi (Pro)", "tqClose": "Selesai", "tqDaily": "Hari ini: {n} / 5 dijawab · Pro tanpa batas", "tqLimitTitle": "Kamu sudah menyelesaikan 5 soal hari ini", "tqLimitBody": "Pro membuka latihan tanpa batas di semua {vb} situasi.", "tqWrongAdded": "Ditambahkan ke Buku Ulasan.", "tqSayIn": "Bagaimana mengatakannya dalam {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Disimpan ke Buku Ulasan.", "proNoteToneQuiz": "Tone Lab: 5 soal sehari — Pro menambah latihan tanpa batas di {vb} set.", "proF10t": "Kuis Vibe Lab — tanpa batas", "proF10s": "5 soal sehari · {vb} situasi · tanpa batas dengan Pro", "micAria": "Cari dengan mikrofon", "micStopAria": "Hentikan mikrofon", "micHint": "🎙️ Bicara ke mikrofon", "micListening": "Mendengarkan… silakan bicara", "micUnsupported": "Browser ini tidak mendukung pencarian suara.", "micDenied": "Izin mikrofon ditolak.", "micError": "Kesalahan mikrofon — coba lagi.", "micNoSpeech": "Tidak terdengar — coba lagi.", "micResultToast": "Pencarian suara: “{q}”", "handsfreeBtn": "🎧 Dengar tanpa tangan", "handsfreeStop": "Hentikan mode bebas tangan", "handsfreeNow": "Sedang diputar · {i}/{n}", "handsfreeNextAria": "Berikutnya", "handsfreeCloseAria": "Tutup pemutar", "handsfreeDone": "Selesai mendengarkan! Hebat.", "handsfreeEmpty": "Tidak ada kalimat untuk diputar di daftar ini.", "handsfreeTrialToast": "3 kalimat percobaan selesai — Pro tanpa batas.", "proNoteMic": "🎙️ Pencarian suara dengan mikrofon khusus MalPop Pro — pengenalan suara 10 bahasa langsung menulis ke kotak pencarian.", "proNoteHandsfree": "🎧 Mendengar tanpa tangan tanpa batas di Pro — versi biasa mendengar 3 kalimat percobaan lalu muncul info Pro.", "klookTitle": "🎟️ Tiket perjalanan & tur · Klook", "klookSub": "TGV & kereta bandara, tiket atraksi, wisata sehari, dan eSIM — pesan terlebih dahulu di Klook.", "klookBtn": "🎟️ Pesan di Klook ↗", "klookNote": "Tautan afiliasi: kami bisa mendapat komisi kecil tanpa biaya tambahan bagi Anda.", "vocLoading": "Memuat kata…", "tabBusiness": "💼 Bisnis ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Harfiah→Alami ({lt})", "tabConnectors": "🔗 Kata sambung ({gw})", "bizTitle": "Bahasa Inggris bisnis — {bz} kalimat", "bizSub": "Email, rapat, jadwal, negosiasi, sapaan: 5 kategori × 28. 🔊 dengar, ⭐ simpan, 🔁 ulangi.", "bizTipTag": "Cara pakai", "proNoteBusiness": "Kalimat PRO ({bzP} dari {bz}) terbuka dengan MalPop Pro. {bzS} SAMPLE (4 per kategori) bisa langsung dilihat.", "humTitle": "Humor & makna tersembunyi — {hm}", "humSub": "Kata dan maksudnya bisa berbeda: penolakan halus, meremehkan, ironi, canda, idiom, dan subteks, plus tips membaca situasi.", "humSaid": "Mereka bilang", "humLiteral": "Arti harfiah", "humReal": "Maksud sebenarnya", "humNunchi": "Tips membaca situasi", "proNoteHumor": "Entri PRO ({hmP} dari {hm}) terbuka dengan MalPop Pro. {hmS} SAMPLE (5 per kategori) bisa langsung dilihat.", "litTitle": "Harfiah → alami — {lt} pasang", "litSub": "❌ Terjemahan harfiah, Konglish, gaya buku → ✅ bahasa Inggris alami, plus alasannya.", "litWrong": "Harfiah (terdengar aneh)", "litRight": "Bahasa Inggris alami", "litWhy": "Alasan", "litCount": "{n} pasang", "litCountOne": "1 pasang", "proNoteLiteral": "Pasangan PRO ({ltP} dari {lt}) terbuka dengan MalPop Pro. {ltS} SAMPLE (4 per kategori) bisa langsung dilihat.", "connTitle": "Kata sambung — paket {gw}", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} kata penghubung dengan arti singkat untuk pemula dan satu contoh.", "connGuideTitle": "🔗 Apa itu kata-kata lem?", "connGuideBody": "Itu adalah kata-kata “perekat” yang menyatukan kalimat-kalimat. Pelajari satu saja dan pidato Anda terdengar jauh lebih alami.", "connEasy": "Arti mudah", "connExample": "Contoh", "gwCount": "{n} kata", "gwCountOne": "1 kata", "proNoteConnectors": "Kata lem PRO ({gwP} dari {gw}) dibuka dengan MalPop Pro. {gwS} CONTOH kata (3 per kategori) sedang dibuka saat ini.", "gsBusiness": "💼 Bisnis", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Bahasa Inggris alami", "gsConnectors": "🔗 Lem Kata", "srcBusiness": "Bisnis", "srcHumor": "Humor", "srcLiteral": "Bahasa Inggris alami", "srcConnectors": "Rekatkan kata-kata", "emg15": "SAMU · Ambulans", "emg17": "Polisi", "emg18": "Pemadam kebakaran (pompier)"}, "pt": {"wpText": "fr.malpop.com · v2.1", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale francês de verdade,<br>um pop de cada vez.", "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibe · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} Paris vs Québec · {tb} livro vs real · {gw} palavras de ligação · {all} no total", "phonTitle": "Fonética fácil", "phonSample": "estilo «bohn-ZHOOR»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🌍 Paris x Quebec ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronúncia, ligação e vogais nasais — sons {pron}", "pronSub": "R francês · U/OU · vogais nasais · liaison e encadeamento · letras mudas — com 1.0x / 0.8x / 🔁 3x TTS.", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "41 categorias — {voc} palavras essenciais, de 500 palavras básicas a 35 pacotes temáticos. Toque em 🔊 para ouvir a palavra e o exemplo em 1.0x ou 0.8x. ⭐ guarda para depois.", "vocSearch": "Pesquise francês ou seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzChip": "💘 Rizz · {rz}", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "19 níveis — iniciante, viagem, cortesia, perguntas, opinião, histórias, social, trabalho, emoções, compras, saúde, telefone, dinheiro e banco, casa e moradia, pets, esporte e fitness, clima, estudo, pedidos e entrega ({pat} fórmulas). Troque o espaço em branco e fale — cada padrão traz dois exemplos prontos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Todos os três níveis em uma lista – filtre por nível ou pesquise em francês ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "51 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, trem, metrô, direções, farmácia, polícia, banco, telefone, ar livre, passeios, recados, roupas, médico, trabalho, escola, clima, tempo, cultura, esportes, vida noturna, correios, aluguel, cabeleireiro, burocracia, entrega, acidente, vizinhos, crianças, praia, viagem de negócios, veterinário e pets, spa, casamentos, igreja, mudança, oficina de carros, dentista, ótica, fotos e redes sociais. Toque em 🔊 para ouvir, 🐢 para lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Pesquise francês ou seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "Paris x Quebec · Bélgica · Sul — {rg} comparações", "dialSub": "Paris Francesa vs Quebec · Bélgica · Sul da França. Mesmo significado, palavras diferentes – e sons.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "Paris", "textbookTitle": "Livro didático vs francês real - {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, 8 perguntas cada: vocabulário → café e compras → viagens e hotéis → Paris x Quebec → livro didático x real. Feedback instantâneo e um cartão de resultados compartilhável.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "Paris x Quebec", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e táxis", "quizLv4Desc": "8 perguntas · o que diria um quebequense?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Ótimo – seu francês está realmente crescendo.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop Francês - Questionário de Sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Francês v2.1", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "ttsNoVoice": "🔈 Ainda não há voz para este idioma neste dispositivo — usando a voz padrão. Você pode adicionar vozes nas configurações do dispositivo.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Pesquise francês ou seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsTotal": "🔎 {n} itens pesquisáveis em todas as abas", "gsearchStart": "Digite uma palavra em francês ou no seu idioma para pesquisar todas as guias de uma vez.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 Paris x Quebec", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Paris x Quebec", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 6 por categoria — estão abertas agora.", "proNoteRegional": "Os cartões regionais PRO ({rgP} de {rg}) desbloqueiam com o MalPop Pro. {rgS} cartões SAMPLE — 6 por região — estão abertos agora.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "EUA · Polícia · Bombeiros · Ambulância", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Europa · Emergência (todos os serviços)", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação, escolha o francês certo – os erros vão direto para o seu Caderno de Revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha a linha francesa que se adapta a esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "TGV e trens do aeroporto, ingressos para atrações, passeios diurnos e eSIM – reserve com antecedência no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Palavras de ligação ({gw})", "bizTitle": "Inglês de negócios — {bz} frases", "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 28. 🔊 ouvir, ⭐ salvar, 🔁 revisar.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Tradução literal, Konglish, estilo livro → ✅ inglês natural, com o motivo em uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Inglês natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Palavras de ligação — pacote {gw}", "connSub": "alors · donc · du coup · bah · quoi · tu veux / vous voulez… {gw} palavras de ligação com explicação de uma linha e um exemplo.", "connGuideTitle": "🔗 O que são palavras de ligação?", "connGuideBody": "São as palavras «cola» que unem as frases. Aprenda apenas um e sua fala soará muito mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Inglês natural", "gsConnectors": "🔗 Colar palavras", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Inglês natural", "srcConnectors": "Cole palavras", "emg15": "SAMU · Ambulância", "emg17": "Polícia", "emg18": "Corpo de Bombeiros (pompiers)"}};


  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_fr_lang_v1', phon: 'malpop_fr_phon_v1', pro: 'malpop_fr_pro_v1',
    streak: 'malpop_fr_streak_v1', saved: 'malpop_fr_saved_v1', quiz: 'malpop_fr_quiz_v1',
    quest: 'malpop_fr_quest_v2', srs: 'malpop_fr_srs_v1', tq: 'malpop_fr_vibelab_v1',
    vocSaved: 'malpop_fr_vocab_saved_v1', vibeSaved: 'malpop_fr_vibe_saved_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'de', 'id', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  var packRev = 0;   /* bumped every time a lazy data-*.js pack arrives — invalidates the merged caches below */
  function pronData() { return window.MALPOP_FR_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null, survRev = -1;
  function survival() {
    var base = window.MALPOP_FR_SURVIVAL || { categories: [], items: [] };
    var packs = window.MALPOP_FR_SURVIVAL_PACKS;
    if (!packs || !packs.length) return base;
    if (!survMerged || survRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      survMerged = { version: 2, packId: 'survival-4000', categories: cats, items: items };
      survRev = packRev;
    }
    return survMerged;
  }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null, regRev = -1;
  function regionalData() {
    var base = window.MALPOP_FR_REGIONAL || { regions: [], items: [] };
    var packs = window.MALPOP_FR_REGIONAL_PACKS;
    if (!packs || !packs.length) return base;
    if (!regMerged || regRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      regMerged = { version: 2, packId: 'regional-400', total: items.length, regions: base.regions, items: items };
      regRev = packRev;
    }
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return id === 'qc' ? 'fr-CA' : id === 'be' ? 'fr-BE' : 'fr-FR'; }

  var tbMerged = null, tbRev = -1;
  function textbookData() {
    var base = window.MALPOP_FR_TEXTBOOK || { items: [] };
    var packs = window.MALPOP_FR_TEXTBOOK_PACKS;
    if (!packs || !packs.length) return base;
    if (!tbMerged || tbRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      tbMerged = { version: 2, packId: 'textbook-155', total: items.length, items: items };
      tbRev = packRev;
    }
    return tbMerged;
  }

  var vocMerged = null, vocRev = -1;
  function vocabData() {
    var base = window.MALPOP_FR_VOCAB || { categories: [], items: [] };
    var packs = window.MALPOP_FR_VOCAB_PACKS;
    if (!packs || !packs.length) return base;
    if (!vocMerged || vocRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      vocMerged = { version: 2, packId: 'vocab-6600', categories: cats, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      vocRev = packRev;
    }
    return vocMerged;
  }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy packs — data-vocab.js ships the base 500 words; +4,500 arrive with data-vocab-ext.js (15 themed categories × 300), +1,000 with data-vocab-ext2.js (10 new categories × 100) and +600 with data-vocab-ext3.js (6 new categories × 100 → 6,600). */
  var VOC_CHUNKS = ['data-vocab-ext.js', 'data-vocab-ext2.js', 'data-vocab-ext3.js'];
  function vocabReady() {
    var V = window.MALPOP_FR_VOCAB;
    if (!V) return true;
    return !!(window.MALPOP_FR_VOCAB_PACKS && window.MALPOP_FR_VOCAB_PACKS.length);
  }
  function loadVocabChunks(cb) { ensureData('voc', cb); }

  var vibeMerged = null, vibeRev = -1;
  function vibeData() {
    var base = window.MALPOP_FR_VIBE || { categories: [], items: [] };
    var packs = window.MALPOP_FR_VIBE_PACKS;
    if (!packs || !packs.length) return base;
    if (!vibeMerged || vibeRev !== packRev) {
      var cats = base.categories.slice(), items = base.items.slice();
      packs.forEach(function (pk) { cats = cats.concat(pk.categories || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      vibeMerged = { version: 2, packId: 'vibe-100', categories: cats, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      vibeRev = packRev;
    }
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var rizzMerged = null, rizzRev = -1;
  function rizzData() {
    var base = window.MALPOP_FR_RIZZ || { groups: [], items: [] };
    var packs = window.MALPOP_FR_RIZZ_PACKS;
    if (!packs || !packs.length) return base;
    if (!rizzMerged || rizzRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      rizzMerged = { version: 2, groups: base.groups, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      rizzRev = packRev;
    }
    return rizzMerged;
  }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null, patRev = -1;
  function patternsData() {
    var base = window.MALPOP_FR_PATTERNS || { levels: [], items: [] };
    var packs = window.MALPOP_FR_PATTERNS_PACKS;
    if (!packs || !packs.length) return base;
    if (!patMerged || patRev !== packRev) {
      var levels = base.levels.slice(), items = base.items.slice();
      packs.forEach(function (pk) { levels = levels.concat(pk.levels || []); items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      patMerged = { version: 2, packId: 'patterns-4400', levels: levels, counts: { total: items.length, sample: sN, pro: items.length - sN }, items: items };
      patRev = packRev;
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_FR_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_FR_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_FR_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var connMerged = null, connRev = -1;
  function connectorsData() {
    var base = window.MALPOP_FR_CONNECTORS || { categories: [], items: [] };
    var packs = window.MALPOP_FR_CONNECTORS_PACKS;
    if (!packs || !packs.length) return base;
    if (!connMerged || connRev !== packRev) {
      var items = base.items.slice();
      packs.forEach(function (pk) { items = items.concat(pk.items || []); });
      var sN = tierCount(items);
      connMerged = { version: 2, packId: 'glue-200', categories: base.categories, items: items, counts: { total: items.length, sample: sN, pro: items.length - sN } };
      connRev = packRev;
    }
    return connMerged;
  }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    /* v2.1 — 13 lazy extension packs (never on initial load): 16,000 searchable items in total */
    con: { srcs: ['data-connectors-100.js', 'data-connectors-ext.js'], test: function () { return !!(window.MALPOP_FR_CONNECTORS && window.MALPOP_FR_CONNECTORS.items && window.MALPOP_FR_CONNECTORS_PACKS); } },
    voc: { srcs: ['data-vocab-ext.js', 'data-vocab-ext2.js', 'data-vocab-ext3.js'], test: function () { return !!(window.MALPOP_FR_VOCAB_PACKS && window.MALPOP_FR_VOCAB_PACKS.length); } },
    vb: { srcs: ['data-vibe-ext.js'], test: function () { return !!(window.MALPOP_FR_VIBE_PACKS && window.MALPOP_FR_VIBE_PACKS.length); } },
    rz: { srcs: ['data-rizz-ext.js'], test: function () { return !!(window.MALPOP_FR_RIZZ_PACKS && window.MALPOP_FR_RIZZ_PACKS.length); } },
    pat: { srcs: ['data-patterns-ext.js', 'data-patterns-ext2.js'], test: function () { return !!(window.MALPOP_FR_PATTERNS_PACKS && window.MALPOP_FR_PATTERNS_PACKS.length); } },
    surv: { srcs: ['data-survival-ext.js', 'data-survival-ext2.js', 'data-survival-ext3.js'], test: function () { return !!(window.MALPOP_FR_SURVIVAL_PACKS && window.MALPOP_FR_SURVIVAL_PACKS.length); } },
    rg: { srcs: ['data-regional-ext.js'], test: function () { return !!(window.MALPOP_FR_REGIONAL_PACKS && window.MALPOP_FR_REGIONAL_PACKS.length); } },
    tb: { srcs: ['data-textbook-ext.js'], test: function () { return !!(window.MALPOP_FR_TEXTBOOK_PACKS && window.MALPOP_FR_TEXTBOOK_PACKS.length); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var srcs = (LAZY[key].srcs || [LAZY[key].src]).slice(), i = 0;
    function fin() {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; vocMerged = null; survMerged = null; tbMerged = null; rizzMerged = null; connMerged = null;
      packRev++;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    function next() {
      if (i >= srcs.length) { fin(); return; }
      var sc = document.createElement('script');
      sc.src = srcs[i++]; sc.async = true;
      sc.onload = next;
      sc.onerror = function () { lazyState[key] = 0; console.error('MalPop French: ' + sc.src + ' failed to load'); };
      document.body.appendChild(sc);
    }
    next();
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if (key === 'con' && state.tab === 'connectors') renderConnectors();
    if (key === 'voc' && state.tab === 'vocab') renderVocab();
    if ((key === 'vb' || key === 'rz') && state.tab === 'vibe') renderVibe();
    if (key === 'pat' && state.tab === 'patterns') renderPatterns();
    if (key === 'surv' && state.tab === 'survival') renderSurv();
    if (key === 'rg' && state.tab === 'regional') renderRegional();
    if (key === 'tb' && state.tab === 'textbook') renderTextbook();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var lv = { beginner: 0, travel: 0, polite: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = { beginner: lv.beginner, travel: lv.travel, polite: lv.polite };
    var pat = pt.length || ((window.MALPOP_FR_PATTERNS && window.MALPOP_FR_PATTERNS.counts && window.MALPOP_FR_PATTERNS.counts.total) || 0);
    var patS = pt.length ? tierCount(pt) : 30;
    var patP = pt.length ? pat - patS : 270;
    var bz = (window.MALPOP_FR_BUSINESS && window.MALPOP_FR_BUSINESS.counts) || { total: 0, sample: 0, pro: 0 };
    var hm = (window.MALPOP_FR_HUMOR && window.MALPOP_FR_HUMOR.counts) || { total: 0, sample: 0, pro: 0 };
    var lt = (window.MALPOP_FR_LITERAL && window.MALPOP_FR_LITERAL.counts) || { total: 0, sample: 0, pro: 0 };
    var gwItems = connectorsData().items;
    var gw = gwItems.length ? { total: gwItems.length, sample: tierCount(gwItems), pro: gwItems.length - tierCount(gwItems) } : { total: 200, sample: 20, pro: 180 };
    var vocTotal = (vocabData().counts && vocabData().counts.total) || v.length;
    var allTotal = pr.length + vocTotal + vb.length + rz.length + pt.length + sv.length + rg.length + tb.length + gw.total;
    var res = {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0,
      surv: sv.length, survS: tierCount(sv), survP: sv.length - tierCount(sv),
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro,
      all: allTotal
    };
    /* v2.1 — labels show the full 16,000-item pack even before the lazy extension files arrive */
    for (var fk in FINAL_COUNTS) if (res[fk] != null && res[fk] < FINAL_COUNTS[fk]) res[fk] = FINAL_COUNTS[fk];
    return res;
  }
  var FINAL_COUNTS = { voc: 6600, vocS: 205, vocP: 6395, vb: 100, vbS: 20, vbP: 80, rz: 100, rzS: 6, rzP: 94, pat: 4400, patS: 190, patP: 4210, surv: 4000, survS: 264, survP: 3736, rg: 400, rgS: 33, rgP: 367, tb: 155, tbS: 12, tbP: 143, gw: 200, gwS: 20, gwP: 180, all: 16000 };
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP|all)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ 🔊 Free-sample native MP3 map (audio/sample/*.mp3 · 390 clips · Sulafat 24 kHz mono 48 kbps −16 LUFS)
     First-exposure SAMPLE cards across the site — Sounds 5 groups × (first 2 heads + example) ·
     Vocab 35 categories × first word · Survival 51 situations × first phrase · Patterns 12 levels × first pattern × 2 examples ·
     Vibe 5 sets × 3 temperatures · Rizz 6 SAMPLE lines · Regional 3 regions × (Paris + regional) ·
     Textbook vs Real 4 × 2 · Glue Words all 20 SAMPLE × (word + example) —
     +200 core-200 (2026-12-30 · Sulafat): Survival 51 situations × 2 front SAMPLE phrases (sv-airport-02 … sv3-dentist-002) ·
     Patterns all 19 levels × front SAMPLE patterns #02–#04 (7 new ext2 levels from #001) = 52 patterns / 100 examples —
     maps the exact card text (data-speak / data-loop3) → audio/sample/<id>.mp3.
     MP3-first playback (playbackRate 1.0x / 0.8x / 0.75x, pitch preserved); any missing/failed clip falls back to the smart-voice Web Speech fr-FR TTS.
     +10,570 PRO clips (2026-12-30/31 · fr-FR-DeniseNeural · edge-tts · 1호기 500 + 2호기 1,000 + Rizz 70 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS). ═══════════════ */
  var SAMPLE_AUDIO_BASE = 'audio/sample/';
  var SAMPLE_AUDIO_MAP = {
    "rue": "pr-r-01.mp3",
    "rouge": "pr-r-02.mp3",
    "J'habite dans cette rue.": "pr-r-01-ex1.mp3",
    "tu": "pr-u-01.mp3",
    "vue": "pr-u-02.mp3",
    "Tu veux tout le gâteau ?": "pr-u-01-ex1.mp3",
    "bonbon": "pr-nasal-01.mp3",
    "enfant": "pr-nasal-02.mp3",
    "Tu veux un bonbon ?": "pr-nasal-01-ex1.mp3",
    "les amis": "pr-liaison-01.mp3",
    "un enfant": "pr-liaison-02.mp3",
    "Les amis arrivent à huit heures.": "pr-liaison-01-ex1.mp3",
    "hôtel": "pr-muet-01.mp3",
    "parler": "pr-muet-02.mp3",
    "Je cherche mon hôtel.": "pr-muet-01-ex1.mp3",
    "bonjour": "voc-greet-01.mp3",
    "heure": "voc-time-01.mp3",
    "manger": "voc-food-01.mp3",
    "voyager": "voc-travel-01.mp3",
    "travail": "voc-work-01.mp3",
    "portable": "voc-tech-01.mp3",
    "content": "voc-feel-01.mp3",
    "maison": "voc-home-01.mp3",
    "corps": "voc-body-01.mp3",
    "aller": "voc-verb-01.mp3",
    "chemise": "voc-clothes-01.mp3",
    "achat": "voc-shop-01.mp3",
    "banque": "voc-money-01.mp3",
    "météo": "voc-nature-01.mp3",
    "sport": "voc-sport-01.mp3",
    "art": "voc-arts-01.mp3",
    "école": "voc-school-01.mp3",
    "voiture": "voc-car-01.mp3",
    "mairie": "voc-city-01.mp3",
    "animal": "voc-animals-01.mp3",
    "réfrigérateur": "voc-kitchen-01.mp3",
    "grand": "voc-adj-01.mp3",
    "aimer": "voc-verb2-01.mp3",
    "famille": "voc-social-01.mp3",
    "routine": "voc-routine-01.mp3",
    "ouf": "voc-argot-01.mp3",
    "bof": "voc-onoma-01.mp3",
    "pelle": "voc-tool-01.mp3",
    "trotteur": "voc-baby-01.mp3",
    "mosquée": "voc-belief-01.mp3",
    "procureur de la République": "voc-law-01.mp3",
    "magnétisme": "voc-science-01.mp3",
    "préhistoire": "voc-history-01.mp3",
    "Père Noël": "voc-tradition-01.mp3",
    "tweet": "voc-media-01.mp3",
    "Où est l'enregistrement ?": "sv-airport-01.mp3",
    "Bonjour, voici mon passeport.": "sv-immigration-01.mp3",
    "J'ai une réservation au nom de Kim.": "sv-hotel-01.mp3",
    "Une table pour deux, s'il vous plaît.": "sv-restaurant-01.mp3",
    "Un taxi pour la gare, s'il vous plaît.": "sv-taxi-01.mp3",
    "Un café, s'il vous plaît.": "sv-cafe-01.mp3",
    "Combien ça coûte ?": "sv-shopping-01.mp3",
    "Je voudrais voir un médecin.": "sv-hospital-01.mp3",
    "Au secours !": "sv-emergency-01.mp3",
    "Un billet pour Lyon, s'il vous plaît.": "sv-train-01.mp3",
    "Où est la station de métro la plus proche ?": "sv-metro-01.mp3",
    "Excusez-moi, je cherche la gare.": "sv-direction-01.mp3",
    "La pharmacie est-elle ouverte le dimanche ?": "sv-pharmacy-01.mp3",
    "Je voudrais signaler un vol.": "sv-police-01.mp3",
    "Où est le distributeur automatique le plus proche ?": "sv-bank-01.mp3",
    "Où puis-je acheter une carte SIM ?": "sv-phone-01.mp3",
    "Où commence le sentier de randonnée ?": "sv-outdoor-01.mp3",
    "Combien coûte l'entrée ?": "sv-sights-01.mp3",
    "Où est la laverie la plus proche ?": "sv-errands-01.mp3",
    "Je voudrais essayer cette robe.": "sv-clothes-01.mp3",
    "Je voudrais prendre rendez-vous avec un médecin.": "sv-doctor-01.mp3",
    "Pourriez-vous me donner une chambre calme ?": "sv-hotelstay-01.mp3",
    "Je voudrais louer une voiture.": "sv-cardrive-01.mp3",
    "Dois-je retirer ma ceinture ?": "sv-security-01.mp3",
    "Salut, moi c'est Kim.": "sv-friends-01.mp3",
    "Je travaille dans une entreprise de logiciels.": "sv-work-01.mp3",
    "Où est la salle de classe ?": "sv-school-01.mp3",
    "Quel temps fait-il aujourd'hui ?": "sv-weather-01.mp3",
    "Quelle heure est-il ?": "sv-time-01.mp3",
    "Qu'est-ce qu'on peut faire ce soir ?": "sv-culture-01.mp3",
    "Où est la salle de sport ?": "sv-sports-01.mp3",
    "Bonsoir, avez-vous une table pour deux ?": "sv-nightlife-01.mp3",
    "Où se trouve le bureau de poste le plus proche ?": "sv-post-01.mp3",
    "Je voudrais visiter l'appartement annoncé en ligne.": "sv-rent-01.mp3",
    "Je voudrais prendre rendez-vous pour une coupe.": "sv-salon-01.mp3",
    "Je voudrais prendre rendez-vous à la préfecture.": "sv-admin-01.mp3",
    "Je voudrais commander une pizza à emporter.": "sv-delivery-01.mp3",
    "J'ai eu un accident de la route.": "sv-accident-01.mp3",
    "Bonjour, je suis votre nouveau voisin.": "sv-neighbor-01.mp3",
    "Excusez-moi, avez-vous vu un enfant seul ?": "sv-kids-01.mp3",
    "Est-ce que la plage est surveillée ?": "sv-beach-01.mp3",
    "Je suis Léa.": "pt-b-01-ex1.mp3",
    "Je suis fatigué.": "pt-b-01-ex2.mp3",
    "Je voudrais une baguette, s'il vous plaît.": "pt-t-01-ex1.mp3",
    "Je voudrais deux timbres, s'il vous plaît.": "pt-t-01-ex2.mp3",
    "Je vous prie de patienter un instant.": "pt-p-01-ex1.mp3",
    "Je vous prie de signer ici.": "pt-p-01-ex2.mp3",
    "Est-ce que tu viens ?": "pt-qu-001-ex1.mp3",
    "Est-ce que tu aimes le café ?": "pt-qu-001-ex2.mp3",
    "À mon avis, c'est une bonne idée.": "pt-op-001-ex1.mp3",
    "À mon avis, il a raison.": "pt-op-001-ex2.mp3",
    "Hier, j'ai vu un vieil ami.": "pt-st-001-ex1.mp3",
    "Hier, j'ai mangé au resto.": "pt-st-001-ex2.mp3",
    "Ça te dirait un café ?": "pt-so-001-ex1.mp3",
    "Ça te dirait un ciné ?": "pt-so-001-ex2.mp3",
    "Bonjour Marie,": "pt-wo-001-ex1.mp3",
    "Bonjour Paul,": "pt-wo-001-ex2.mp3",
    "Je suis content.": "pt-em-001-ex1.mp3",
    "Je suis très content.": "pt-em-001-ex2.mp3",
    "Je voudrais un café.": "pt-sh-001-ex1.mp3",
    "Je voudrais ce sac.": "pt-sh-001-ex2.mp3",
    "J'ai mal à la tête.": "pt-he-001-ex1.mp3",
    "J'ai mal au dos.": "pt-he-001-ex2.mp3",
    "Allô ?": "pt-ph-001-ex1.mp3",
    "Allô, j'écoute.": "pt-ph-001-ex2.mp3",
    "Salut ! Ça fait un bail !": "vb-greeting-01-lv0.mp3",
    "Ça fait plaisir de te voir ! Tu vas bien ?": "vb-greeting-01-lv1.mp3",
    "Bonjour, quel plaisir de vous revoir !": "vb-greeting-01-lv2.mp3",
    "Un p'tit café, s'il vous plaît.": "vb-cafe-01-lv0.mp3",
    "Je voudrais un café, s'il vous plaît.": "vb-cafe-01-lv1.mp3",
    "Un café, je vous prie.": "vb-cafe-01-lv2.mp3",
    "Tu peux me passer ton chargeur ?": "vb-request-01-lv0.mp3",
    "Est-ce que je peux emprunter votre chargeur ?": "vb-request-01-lv1.mp3",
    "Pourriez-vous me prêter votre chargeur, s'il vous plaît ?": "vb-request-01-lv2.mp3",
    "Désolé pour le retard !": "vb-apology-01-lv0.mp3",
    "Désolé de vous avoir fait attendre.": "vb-apology-01-lv1.mp3",
    "Je vous prie de m'excuser pour ce retard.": "vb-apology-01-lv2.mp3",
    "Merci, c'est trop gentil !": "vb-thanks-01-lv0.mp3",
    "Merci beaucoup, c'est très gentil.": "vb-thanks-01-lv1.mp3",
    "Je vous remercie beaucoup pour ce cadeau.": "vb-thanks-01-lv2.mp3",
    "Ton sourire illumine ma journée.": "rz-cute-01.mp3",
    "Tu es la meilleure partie de ma journée.": "rz-cute-02.mp3",
    "On se boit un café un de ces jours ?": "rz-smooth-01.mp3",
    "T'as un bon plan pour ce week-end ?": "rz-smooth-02.mp3",
    "J'ai passé une excellente soirée en votre compagnie.": "rz-classy-01.mp3",
    "Vous avez un esprit très vif.": "rz-classy-02.mp3",
    "Je prends le petit-déjeuner.": "rg-qc-us.mp3",
    "Je prends le déjeuner.": "rg-qc-other.mp3",
    "Il y a soixante-dix euros.": "rg-be-us.mp3",
    "Il y a septante euros.": "rg-be-other.mp3",
    "Un pain au chocolat.": "rg-south-us.mp3",
    "Une chocolatine.": "rg-south-other.mp3",
    "Bonjour, comment allez-vous ?": "tb-01-tb.mp3",
    "Salut, ça va ?": "tb-01-real.mp3",
    "Je m'appelle Kim. Je suis étudiant.": "tb-02-tb.mp3",
    "Moi, c'est Kim.": "tb-02-real.mp3",
    "Au revoir. À la prochaine fois.": "tb-03-tb.mp3",
    "Allez, à plus !": "tb-03-real.mp3",
    "Je vous remercie infiniment.": "tb-04-tb.mp3",
    "Merci mille fois !": "tb-04-real.mp3",
    "mais": "gw-connector-w.mp3",
    "Je voudrais venir, mais je travaille ce soir.": "gw-connector-ex.mp3",
    "vraiment": "gw-adverb-w.mp3",
    "C'est vraiment délicieux.": "gw-adverb-ex.mp3",
    "bah": "gw-filler-w.mp3",
    "Bah, on verra demain.": "gw-filler-ex.mp3",
    "tu veux / vous voulez": "gw-pair-w.mp3",
    "Tu veux un café ? · Vous voulez un café ?": "gw-pair-ex.mp3",
    "d'abord": "gw-phrase-w.mp3",
    "D'abord, laisse-moi expliquer.": "gw-phrase-ex.mp3",
    "donc": "gw-002.mp3",
    "Il pleut, donc on reste à la maison.": "gw-002-ex.mp3",
    "ainsi": "gw-003.mp3",
    "Ainsi, vous pouvez revenir demain.": "gw-003-ex.mp3",
    "très": "gw-022.mp3",
    "Elle est très sympathique.": "gw-022-ex.mp3",
    "trop": "gw-023.mp3",
    "C'est trop bon !": "gw-023-ex.mp3",
    "ben": "gw-042.mp3",
    "Ben, je sais pas trop.": "gw-042-ex.mp3",
    "euh": "gw-043.mp3",
    "Euh, deux billets, s'il vous plaît.": "gw-043-ex.mp3",
    "tu es / vous êtes": "gw-062.mp3",
    "Tu es prêt ? · Vous êtes prêt ?": "gw-062-ex.mp3",
    "tu as / vous avez": "gw-063.mp3",
    "Tu as le temps ? · Vous avez le temps ?": "gw-063-ex.mp3",
    "ensuite": "gw-082.mp3",
    "Ensuite, on visite le musée.": "gw-082-ex.mp3",
    "puis": "gw-083.mp3",
    "On mange, puis on sort.": "gw-083-ex.mp3",
    "néanmoins": "gw-101.mp3",
    "Il pleuvait ; néanmoins, nous sommes sortis.": "gw-101-ex.mp3",
    "lentement": "gw-121.mp3",
    "Parlez lentement, s'il vous plaît.": "gw-121-ex.mp3",
    "bref": "gw-141.mp3",
    "Bref, je n'ai pas aimé.": "gw-141-ex.mp3",
    "tu veux bien / vous voulez bien": "gw-161.mp3",
    "Tu veux bien fermer la fenêtre ? / Vous voulez bien fermer la fenêtre ?": "gw-161-ex.mp3",
    "en premier lieu": "gw-181.mp3",
    "En premier lieu, vérifions les dates.": "gw-181-ex.mp3",
    "Voici mon passeport et mon billet.": "sv-airport-02.mp3",
    "Je viens de Corée du Sud.": "sv-immigration-02.mp3",
    "Je voudrais une chambre double.": "sv-hotel-02.mp3",
    "Je voudrais réserver une table pour ce soir.": "sv-restaurant-02.mp3",
    "Pour aller à cette adresse, s'il vous plaît.": "sv-taxi-02.mp3",
    "Un café allongé, s'il vous plaît.": "sv-cafe-02.mp3",
    "C'est trop cher.": "sv-shopping-02.mp3",
    "Je ne me sens pas bien.": "sv-hospital-02.mp3",
    "Appelez la police !": "sv-emergency-02.mp3",
    "Un aller simple pour Marseille.": "sv-train-02.mp3",
    "Quelle ligne va au centre-ville ?": "sv-metro-02.mp3",
    "Pouvez-vous m'aider ? Je suis perdu.": "sv-direction-02.mp3",
    "Je voudrais un médicament contre le rhume.": "sv-pharmacy-02.mp3",
    "On m'a volé mon passeport.": "sv-police-02.mp3",
    "Le distributeur accepte-t-il les cartes étrangères ?": "sv-bank-02.mp3",
    "Je voudrais une carte SIM pour mon téléphone.": "sv-phone-02.mp3",
    "Le sentier est-il balisé ?": "sv-outdoor-02.mp3",
    "Un billet adulte, s'il vous plaît.": "sv-sights-02.mp3",
    "Je voudrais laver mes vêtements.": "sv-errands-02.mp3",
    "Puis-je l'essayer en cabine ?": "sv-clothes-02.mp3",
    "Le médecin peut-il me recevoir aujourd'hui ?": "sv-doctor-02.mp3",
    "Avez-vous une chambre avec vue ?": "sv-hotelstay-02.mp3",
    "Avez-vous des voitures disponibles ?": "sv-cardrive-02.mp3",
    "Dois-je enlever mes chaussures ?": "sv-security-02.mp3",
    "Enchanté de faire ta connaissance.": "sv-friends-02.mp3",
    "Je suis en réunion jusqu'à midi.": "sv-work-02.mp3",
    "Je cherche le secrétariat.": "sv-school-02.mp3",
    "Il fait beau aujourd'hui.": "sv-weather-02.mp3",
    "Il est dix heures.": "sv-time-02.mp3",
    "On va au cinéma ?": "sv-culture-02.mp3",
    "Y a-t-il un abonnement à la semaine ?": "sv-sports-02.mp3",
    "On peut s'asseoir à la terrasse ?": "sv-nightlife-02.mp3",
    "Je voudrais envoyer une lettre en recommandé.": "sv-post-02.mp3",
    "Est-ce que le logement est encore disponible ?": "sv-rent-02.mp3",
    "Vous avez de la place cet après-midi ?": "sv-salon-02.mp3",
    "Est-ce qu'il faut prendre rendez-vous en ligne ?": "sv-admin-02.mp3",
    "Est-ce qu'on peut commander en ligne ?": "sv-delivery-02.mp3",
    "Il y a eu un accident devant moi.": "sv-accident-02.mp3",
    "Je viens d'emménager au troisième étage.": "sv-neighbor-02.mp3",
    "Mon fils a disparu au parc !": "sv-kids-02.mp3",
    "À quelle heure ouvre la plage ?": "sv-beach-02.mp3",
    "Je suis ici pour un voyage d'affaires.": "sv3-business-001.mp3",
    "Mon chien ne mange plus depuis hier.": "sv3-vet-001.mp3",
    "Je voudrais réserver un massage relaxant.": "sv3-spa-001.mp3",
    "Félicitations pour votre mariage !": "sv3-wedding-001.mp3",
    "À quelle heure est la messe ?": "sv3-church-001.mp3",
    "Je viens d'emménager dans le quartier.": "sv3-moving-001.mp3",
    "Ma voiture fait un bruit bizarre.": "sv3-garage-001.mp3",
    "J'ai mal à une dent.": "sv3-dentist-001.mp3",
    "Je voudrais faire un examen de la vue.": "sv3-optician-001.mp3",
    "Tu peux me prendre en photo ?": "sv3-sns-001.mp3",
    "Je voudrais un siège côté hublot.": "sv-airport-03.mp3",
    "Je suis ici pour le tourisme.": "sv-immigration-03.mp3",
    "Je voudrais une chambre pour deux nuits.": "sv-hotel-03.mp3",
    "La carte, s'il vous plaît.": "sv-restaurant-03.mp3",
    "C'est combien jusqu'à l'aéroport ?": "sv-taxi-03.mp3",
    "Un café crème, s'il vous plaît.": "sv-cafe-03.mp3",
    "Vous avez quelque chose de moins cher ?": "sv-shopping-03.mp3",
    "J'ai mal au ventre.": "sv-hospital-04.mp3",
    "Appelez les pompiers !": "sv-emergency-03.mp3",
    "Un aller-retour en seconde classe.": "sv-train-03.mp3",
    "Combien coûte un ticket de métro ?": "sv-metro-03.mp3",
    "Où se trouve la rue de la Paix ?": "sv-direction-03.mp3",
    "Avez-vous quelque chose contre la toux ?": "sv-pharmacy-03.mp3",
    "On m'a volé mon téléphone.": "sv-police-03.mp3",
    "Je voudrais retirer de l'argent.": "sv-bank-03.mp3",
    "Combien coûte la carte SIM ?": "sv-phone-03.mp3",
    "Quelle est la durée de la randonnée ?": "sv-outdoor-03.mp3",
    "Deux billets, s'il vous plaît.": "sv-sights-03.mp3",
    "Combien coûte une machine ?": "sv-errands-03.mp3",
    "Quelle est votre taille ?": "sv-clothes-03.mp3",
    "Y a-t-il un médecin qui parle anglais ?": "sv-doctor-03.mp3",
    "La chambre est-elle libre ce soir ?": "sv-hotelstay-03.mp3",
    "Combien coûte la location par jour ?": "sv-cardrive-03.mp3",
    "Dois-je sortir mon ordinateur ?": "sv-security-03.mp3",
    "Tu viens d'où ?": "sv-friends-03.mp3",
    "La réunion commence à quelle heure ?": "sv-work-03.mp3",
    "Où puis-je m'inscrire ?": "sv-school-03.mp3",
    "Il fait très chaud.": "sv-weather-03.mp3",
    "Il est dix heures et quart.": "sv-time-03.mp3",
    "Quel film passe au cinéma ?": "sv-culture-03.mp3",
    "Je voudrais m'inscrire au cours de yoga.": "sv-sports-03.mp3",
    "Est-ce que le bar est complet ce soir ?": "sv-nightlife-03.mp3",
    "Combien coûte un timbre pour la Belgique ?": "sv-post-03.mp3",
    "Le loyer est de combien par mois ?": "sv-rent-03.mp3",
    "Est-ce que je peux passer sans rendez-vous ?": "sv-salon-03.mp3",
    "Je viens pour le renouvellement de mon titre de séjour.": "sv-admin-03.mp3",
    "Vous livrez dans quel quartier ?": "sv-delivery-03.mp3",
    "Personne n'est blessé, heureusement.": "sv-accident-03.mp3",
    "Je m'appelle Marie, j'habite juste en dessous.": "sv-neighbor-03.mp3",
    "Il portait un manteau rouge.": "sv-kids-03.mp3",
    "Est-ce qu'on peut se baigner ici ?": "sv-beach-03.mp3",
    "Voici ma carte de visite.": "sv3-business-002.mp3",
    "Mon chat vomit depuis ce matin.": "sv3-vet-002.mp3",
    "Avez-vous de la place pour deux personnes ?": "sv3-spa-002.mp3",
    "Quand a lieu la cérémonie ?": "sv3-wedding-002.mp3",
    "Y a-t-il une messe en français ?": "sv3-church-002.mp3",
    "Le camion de déménagement arrive à neuf heures.": "sv3-moving-002.mp3",
    "Le moteur ne démarre pas.": "sv3-garage-002.mp3",
    "Cette dent est sensible au froid.": "sv3-dentist-002.mp3",
    "Pouvez-vous vérifier la carte bancaire ?": "pt-bn-001-ex1.mp3",
    "Pouvez-vous vérifier le code secret ?": "pt-bn-001-ex2.mp3",
    "Il y a un problème avec la chaudière.": "pt-ho-001-ex1.mp3",
    "Il y a un problème avec le compteur d'électricité.": "pt-ho-001-ex2.mp3",
    "Je voudrais faire vacciner le chien.": "pt-pa-001-ex1.mp3",
    "Je voudrais faire vacciner le hamster.": "pt-pa-001-ex2.mp3",
    "Je pratique le football le dimanche matin.": "pt-sp-001-ex1.mp3",
    "Je pratique le jogging le dimanche matin.": "pt-sp-001-ex2.mp3",
    "On annonce le soleil pour demain.": "pt-na-001-ex1.mp3",
    "On annonce le brouillard pour demain.": "pt-na-001-ex2.mp3",
    "Pouvez-vous m'expliquer le cours ?": "pt-ed-001-ex1.mp3",
    "Pouvez-vous m'expliquer le dictionnaire ?": "pt-ed-001-ex2.mp3",
    "Pouvez-vous vérifier le colis ?": "pt-de-001-ex1.mp3",
    "Pouvez-vous vérifier le point relais ?": "pt-de-001-ex2.mp3",
    "Je m'appelle Hugo.": "pt-b-02-ex1.mp3",
    "Je m'appelle Sarah Dubois.": "pt-b-02-ex2.mp3",
    "Vous avez du wifi ?": "pt-t-02-ex1.mp3",
    "Vous avez des cartes de la ville ?": "pt-t-02-ex2.mp3",
    "Pourriez-vous m'aider ?": "pt-p-02-ex1.mp3",
    "Pourriez-vous m'envoyer le document ?": "pt-p-02-ex2.mp3",
    "Est-ce que vous parlez français ?": "pt-qu-002-ex1.mp3",
    "Est-ce que vous avez une table ?": "pt-qu-002-ex2.mp3",
    "À mon avis, c'est trop cher.": "pt-op-002-ex1.mp3",
    "À mon avis, c'est très utile.": "pt-op-002-ex2.mp3",
    "Hier soir, je suis resté à la maison.": "pt-st-002-ex1.mp3",
    "Hier soir, j'ai regardé un film.": "pt-st-002-ex2.mp3",
    "Ça vous dirait de déjeuner ensemble ?": "pt-so-002-ex1.mp3",
    "Ça vous dirait de visiter le musée ?": "pt-so-002-ex2.mp3",
    "Madame, Monsieur,": "pt-wo-002-ex1.mp3",
    "Je suis contente.": "pt-em-002-ex1.mp3",
    "Je suis très contente.": "pt-em-002-ex2.mp3",
    "Je voudrais le menu, s'il vous plaît.": "pt-sh-002-ex2.mp3",
    "J'ai mal ici.": "pt-he-002-ex1.mp3",
    "Ça me fait mal ici.": "pt-he-002-ex2.mp3",
    "Qui est à l'appareil ?": "pt-ph-002-ex1.mp3",
    "C'est de la part de qui ?": "pt-ph-002-ex2.mp3",
    "Pouvez-vous vérifier le compte courant ?": "pt-bn-002-ex1.mp3",
    "Pouvez-vous vérifier l'application bancaire ?": "pt-bn-002-ex2.mp3",
    "Il y a un problème avec le radiateur.": "pt-ho-002-ex1.mp3",
    "Il y a un problème avec le ballon d'eau chaude.": "pt-ho-002-ex2.mp3",
    "Je voudrais faire vacciner le chat.": "pt-pa-002-ex1.mp3",
    "Je voudrais faire vacciner la tortue.": "pt-pa-002-ex2.mp3",
    "Je pratique le tennis le dimanche matin.": "pt-sp-002-ex1.mp3",
    "Je pratique le yoga le dimanche matin.": "pt-sp-002-ex2.mp3",
    "On annonce la pluie pour demain.": "pt-na-002-ex1.mp3",
    "On annonce la chaleur pour demain.": "pt-na-002-ex2.mp3",
    "Pouvez-vous m'expliquer l'examen ?": "pt-ed-002-ex1.mp3",
    "Pouvez-vous m'expliquer la bibliothèque ?": "pt-ed-002-ex2.mp3",
    "Pouvez-vous vérifier la commande ?": "pt-de-002-ex1.mp3",
    "Pouvez-vous vérifier le carton ?": "pt-de-002-ex2.mp3",
    "Tu es français ?": "pt-b-03-ex1.mp3",
    "Tu es prêt ?": "pt-b-03-ex2.mp3",
    "C'est où, la gare ?": "pt-t-03-ex1.mp3",
    "C'est où exactement ?": "pt-t-03-ex2.mp3",
    "Auriez-vous un plan de la ville ?": "pt-p-03-ex1.mp3",
    "Auriez-vous un stylo ?": "pt-p-03-ex2.mp3",
    "Est-ce qu'il y a un café près d'ici ?": "pt-qu-003-ex1.mp3",
    "Est-ce qu'il y a des toilettes ?": "pt-qu-003-ex2.mp3",
    "À mon humble avis, il faut attendre.": "pt-op-003-ex1.mp3",
    "À mon humble avis, tu te trompes.": "pt-op-003-ex2.mp3",
    "Il y a deux jours, j'ai perdu mes clés.": "pt-st-003-ex1.mp3",
    "Il y a deux jours, on a déménagé.": "pt-st-003-ex2.mp3",
    "Est-ce que ça te dirait de sortir ce soir ?": "pt-so-003-ex1.mp3",
    "Est-ce que ça te dirait de boire un verre ?": "pt-so-003-ex2.mp3",
    "Bonjour Madame Martin,": "pt-wo-003-ex1.mp3",
    "Bonjour Monsieur Diallo,": "pt-wo-003-ex2.mp3",
    "Je suis content de te voir.": "pt-em-003-ex1.mp3",
    "Je suis content de partir.": "pt-em-003-ex2.mp3",
    "Je voudrais essayer ces chaussures.": "pt-sh-003-ex2.mp3",
    "Ça me fait souffrir.": "pt-he-003-ex1.mp3",
    "Ça me fait vraiment souffrir.": "pt-he-003-ex2.mp3",
    "Vous êtes qui ?": "pt-ph-003-ex2.mp3",
    "Pouvez-vous vérifier le compte épargne ?": "pt-bn-003-ex1.mp3",
    "Pouvez-vous vérifier le plafond de paiement ?": "pt-bn-003-ex2.mp3",
    "Il y a un problème avec la plomberie.": "pt-ho-003-ex1.mp3",
    "Il y a un problème avec l'ascenseur.": "pt-ho-003-ex2.mp3",
    "Je voudrais faire vacciner le chiot.": "pt-pa-003-ex1.mp3",
    "Je voudrais faire vacciner l'oiseau.": "pt-pa-003-ex2.mp3",
    "Je pratique le basket-ball le dimanche matin.": "pt-sp-003-ex1.mp3",
    "Je pratique la musculation le dimanche matin.": "pt-sp-003-ex2.mp3",
    "On annonce le vent pour demain.": "pt-na-003-ex1.mp3",
    "On annonce le froid pour demain.": "pt-na-003-ex2.mp3",
    "Pouvez-vous m'expliquer la leçon ?": "pt-ed-003-ex1.mp3",
    "Pouvez-vous m'expliquer le tableau ?": "pt-ed-003-ex2.mp3",
    "Pouvez-vous vérifier la livraison ?": "pt-de-003-ex1.mp3",
    "Pouvez-vous vérifier le bon de livraison ?": "pt-de-003-ex2.mp3",
    "C'est mon ami.": "pt-b-04-ex1.mp3",
    "C'est une bonne idée.": "pt-b-04-ex2.mp3",
    "C'est tout droit.": "pt-t-04-ex1.mp3",
    "C'est à gauche après la banque.": "pt-t-04-ex2.mp3",
    "Serait-il possible de changer l'heure du rendez-vous ?": "pt-p-04-ex1.mp3",
    "Serait-il possible d'avoir un reçu ?": "pt-p-04-ex2.mp3",
    "Est-ce qu'il y a un hôtel dans ce quartier ?": "pt-qu-004-ex1.mp3",
    "Est-ce qu'il y a une pharmacie à proximité ?": "pt-qu-004-ex2.mp3",
    "D'après moi, ça va marcher.": "pt-op-004-ex1.mp3",
    "D'après moi, c'est pas la peine.": "pt-op-004-ex2.mp3",
    "La semaine dernière, je suis allé à Lyon.": "pt-st-004-ex1.mp3",
    "La semaine dernière, j'ai commencé un cours.": "pt-st-004-ex2.mp3",
    "Tu voudrais un thé ?": "pt-so-004-ex1.mp3",
    "Tu voudrais venir avec nous ?": "pt-so-004-ex2.mp3"
  };
  function sampleKey(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (french/audio/b2/<id>.mp3 · 10,570 clips · 2026-12-30/31 · fr-FR-DeniseNeural · edge-tts)
     1호기 500 — Survival 250 (per-category round-robin over all 51 situations: sv-airport-07 … sv3-church-010)
       + Patterns 250 (125 patterns × both examples from the front PRO run of all 19 levels: pt-b-11 … pt-he-017).
     2호기 1,000 — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-airport-12 … sv3-business-020)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: beginner pt-b-18 … pt-b-31 · travel pt-t-18 … pt-t-33 ·
       polite pt-p-18 … pt-p-31 · qu pt-qu-019 … pt-qu-035 · op pt-op-018 … pt-op-030 · … · de pt-de-022 … pt-de-044).
     3호기 1,000 (2026-12-31) — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-airport-22 … sv3-spa-030)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: beginner pt-b-32 … pt-b-51 · travel pt-t-37 … pt-t-56 ·
       polite pt-p-32 … pt-p-45 · qu pt-qu-038 … pt-qu-051 · op pt-op-031 … pt-op-043 · … · bn/ho/pa/sp/na/ed/de pt-*-045 … pt-*-072).
     4호기 1,000 (2026-12-31) — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-train-32 … sv3-moving-040 ·
       sv-errands-39 「Puis-je imprimer un billet ici ?」 Denise defect → sv-errands-44 「Pouvez-vous ouvrir la porte ?」)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: beginner pt-b-52 … pt-b-65 · travel pt-t-57 … pt-t-70 ·
       polite pt-p-46 … pt-p-59 · qu pt-qu-052 … pt-qu-064 · op pt-op-044 … pt-op-056 · … · bn/ho/pa/sp/na/ed/de pt-*-073 … pt-*-095).
     5호기 1,000 (2026-12-31) — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-train-44 … sv3-moving-053 ·
       sv-doctor-56/57/58 · sv-friends-46 · sv-clothes-53 share an already-voiced text → replay that clip)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: beginner pt-b-66 … pt-b-84 · travel pt-t-71 … pt-t-95 ·
       polite pt-p-60 … pt-p-73 · qu pt-qu-065 … pt-qu-078 · op pt-op-057 … pt-op-071 · … · bn/ho/pa/sp/na/ed/de pt-*-101 … pt-*-123).
     6호기 1,000 (2026-12-31) — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-train-56 … sv3-sns-062 ·
       sv-work-60 · sv-work-65 · sv-work-66 share an already-voiced text → replay that clip)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: beginner pt-b-85 … pt-b-100 · travel pt-t-96 … pt-t-100 ·
       polite pt-p-74 … pt-p-88 · qu pt-qu-079 … pt-qu-092 · op pt-op-072 … pt-op-085 · … · bn/ho/pa/sp/na/ed/de pt-*-124 … pt-*-151 ·
       pt-so-077 「J'ai un autre engagement.」 Denise defect → pair swapped to pt-so-085).
     7호기 1,000 (2026-12-31) — Survival 500 (same per-category round-robin over all 51 situations, next PRO cards: sv-train-68 … sv-delivery-82 ·
       sv-work-79 shares an already-voiced text → replay that clip)
       + Patterns 500 (250 patterns × both examples, next PRO run of all 19 levels: polite pt-p-89 … pt-p-100 · beginner/travel exhausted ·
       qu pt-qu-093 … pt-qu-109 · op pt-op-086 … pt-op-100 · … · bn/ho/pa/sp/na/ed/de pt-*-152 … pt-*-181 ·
       Denise defects → pairs swapped: pt-he-093 ↔ pt-he-109 · pt-sh-099 ↔ pt-sh-124 · cards swapped: sv3-garage-074 → sv3-garage-077 ·
       sv-post-73 → sv-post-83 · sv-admin-69 → sv-admin-82 · sv-sports-79 → sv-delivery-82).
     8호기 1,000 (2026-12-31) — Survival 409 (every remaining PRO card, same per-category round-robin: sv-nightlife-83 … sv3-optician-100
       → Survival PRO 100% 완주) + Rizz 23 (rz-cute-03 … rz-classy-10 → Rizz PRO 100% 완주 · rz-smooth-10 shares sv-culture-75)
       + Patterns 568 (284 patterns × both examples, next PRO run of the 16 active levels: qu pt-qu-110 … pt-qu-139 · op pt-op-101 … ·
       st pt-st-099 … pt-st-124 · … · bn/ho/pa/sp/na pt-*-182 … pt-*-195 · ed/de pt-*-181 … pt-*-195 · beginner/travel/polite exhausted;
       Denise defects → pairs excluded: pt-wo-123 · pt-ph-114 · pt-em-108 · pt-wo-115).
     9호기 1,000 (2026-12-31) — Patterns 1,000 (500 patterns × both examples, next PRO run of the 9 active levels:
       qu pt-qu-140 … pt-qu-204 · op pt-op-126 … pt-op-182 · st pt-st-125 … pt-st-182 · so pt-so-129 … pt-so-193 ·
       wo pt-wo-133 … pt-wo-199 · em pt-em-128 … pt-em-189 · sh pt-sh-155 … pt-sh-226 · he pt-he-148 … pt-he-222 ·
       ph pt-ph-131 … pt-ph-189 · beginner/travel/polite + bn/ho/pa/sp/na/ed/de exhausted; Survival/Rizz already 100%;
       Denise defects → pairs excluded: pt-em-143 · pt-em-157 · pt-em-184 · pt-he-149 · pt-he-193 · pt-he-210 ·
       pt-op-151 · pt-qu-154 · pt-qu-155 · pt-sh-180 · pt-sh-182 · pt-sh-193 · pt-so-164 · pt-so-173 · pt-so-175 ·
       pt-so-185 · pt-wo-134 · pt-wo-140).
     10호기 1,000 (2026-12-31) — Patterns 1,000 (500 patterns × both examples, next PRO run of the 9 active levels:
       qu pt-qu-205 … pt-qu-267 · op pt-op-183 … pt-op-242 · st pt-st-183 … pt-st-238 · so pt-so-194 … pt-so-257 ·
       wo pt-wo-201 … pt-wo-266 · em pt-em-190 … pt-em-254 · sh pt-sh-227 … pt-sh-296 · he pt-he-223 … pt-he-286 ·
       ph pt-ph-190 … pt-ph-248 · beginner/travel/polite + bn/ho/pa/sp/na/ed/de exhausted; Survival/Rizz already 100%;
       Denise defects → pairs excluded: pt-em-213 · pt-em-216 · pt-em-229 · pt-em-202 · pt-ph-214 · pt-ph-224 ·
       pt-wo-246 · pt-wo-248 · pt-wo-252 · pt-wo-255 · pt-wo-261 · pt-he-237 · pt-he-275 · pt-sh-290 · pt-sh-289 ·
       pt-so-240 · pt-so-250).
     11호기 1,000 (2026-12-31) — Patterns 636 (318 patterns × both examples — the last of the PRO pattern pool:
       qu pt-qu-268 … pt-qu-300 · op pt-op-243 … pt-op-300 · st pt-st-239 … pt-st-300 · so pt-so-259 … pt-so-300 ·
       wo pt-wo-267 … pt-wo-299 · em pt-em-255 … pt-em-300 · sh pt-sh-297 … pt-sh-300 · he pt-he-287 … pt-he-300 ·
       ph pt-ph-249 … pt-ph-300 · Patterns PRO now 100% — 3,227 patterns done; beginner/travel/polite + bn/ho/pa/sp/na/ed/de
       exhausted · Denise defects → pairs excluded: pt-op-292 · pt-so-270 · pt-st-274)
       + Vibe PRO 219 (all remaining PRO level lines · vb-<cat>-NN-cas/pol/for · 80 sets → Vibe PRO 100%)
       + Textbook PRO 145 (72 PRO items × both phrases + tb-16-textbook, whose real phrase is already voiced ·
       tb-13 … tb-129 → Textbook PRO 73/143 items; defects → items excluded: tb-40 · tb-48 · tb-73 · tb-117).
     +70 Rizz clips (2026-12-30 · rz-cute-11 … rz-classy-33 · same site voice · edge-tts · B2 french/audio/b2/).
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/french/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 390 clips) FIRST → B2 stream (this map · 10,570 clips) → smart fr-FR TTS.
     Mirror of audio/b2_map.json (10,570 keys). ═══════════════
     +70 Rizz extension clips (2026-12-30 · rz-cute-11 … rz-classy-33 · same site voice · edge-tts · B2 malpop-audio/<prefix>audio/b2/). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/french/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Combien de bagages puis-je enregistrer ?": "sv-airport-07",
    "Voici ma réservation d'hôtel.": "sv-immigration-07",
    "Est-ce qu'il y a le wifi dans la chambre ?": "sv-hotel-07",
    "Je vais prendre la soupe.": "sv-restaurant-07",
    "Arrêtez-vous au prochain coin de rue.": "sv-taxi-07",
    "Je voudrais un sandwich au jambon.": "sv-cafe-07",
    "Vous l'avez en plus petit ?": "sv-shopping-07",
    "Je suis allergique à la pénicilline.": "sv-hospital-08",
    "C'est une urgence.": "sv-emergency-07",
    "Où est le quai numéro cinq ?": "sv-train-06",
    "Est-ce que cette ligne dessert la gare ?": "sv-metro-06",
    "Comment aller au musée, s'il vous plaît ?": "sv-direction-06",
    "Quelle est la posologie ?": "sv-pharmacy-06",
    "J'ai oublié mon sac dans le taxi.": "sv-police-06",
    "Le distributeur a avalé ma carte.": "sv-bank-06",
    "Combien de gigaoctets sont inclus ?": "sv-phone-06",
    "Peut-on camper ici ?": "sv-outdoor-06",
    "À quelle heure ouvre le musée ?": "sv-sights-06",
    "Quand sera-t-il prêt ?": "sv-errands-06",
    "Avez-vous une taille au-dessous ?": "sv-clothes-06",
    "J'ai mal à la poitrine.": "sv-doctor-08",
    "Puis-je avoir un oreiller en plus ?": "sv-hotelstay-06",
    "Puis-je payer par carte de crédit ?": "sv-cardrive-06",
    "J'ai un liquide dans mon sac.": "sv-security-06",
    "C'est la première fois que je viens.": "sv-friends-06",
    "Pouvez-vous m'envoyer le document ?": "sv-work-06",
    "Combien coûte l'inscription ?": "sv-school-06",
    "Il va pleuvoir.": "sv-weather-06",
    "Il est midi.": "sv-time-06",
    "Deux places pour le film de vingt heures.": "sv-culture-06",
    "Faut-il réserver le cours ?": "sv-sports-06",
    "Vous servez encore à manger ?": "sv-nightlife-06",
    "Je voudrais envoyer ce paquet en France métropolitaine.": "sv-post-06",
    "Est-ce qu'il y a un dépôt de garantie ?": "sv-rent-06",
    "Juste un rafraîchissement, s'il vous plaît.": "sv-salon-06",
    "Il me faut un justificatif de domicile.": "sv-admin-06",
    "C'est combien pour la livraison ?": "sv-delivery-06",
    "Faut-il appeler la police ?": "sv-accident-06",
    "J'ai reçu un colis pour vous par erreur.": "sv-neighbor-06",
    "L'école finit à quelle heure ?": "sv-kids-06",
    "Est-ce que la mer est calme ?": "sv-beach-06",
    "Je suis un peu en avance, désolé.": "sv3-business-006",
    "J'ai trouvé une tique sur son cou.": "sv3-vet-006",
    "Y a-t-il un accès au sauna et au hammam ?": "sv3-spa-006",
    "Faut-il arriver quinze minutes avant ?": "sv3-wedding-006",
    "Faut-il payer pour entrer ?": "sv3-church-006",
    "Combien d'étages faut-il monter ?": "sv3-moving-006",
    "La voiture chauffe trop.": "sv3-garage-006",
    "Avez-vous une place aujourd'hui ?": "sv3-dentist-006",
    "Je voudrais changer mes lunettes.": "sv3-optician-006",
    "Encore une, s'il vous plaît.": "sv3-sns-006",
    "Cette valise est en bagage cabine.": "sv-airport-08",
    "Je viens voir ma famille.": "sv-immigration-08",
    "Voici ma carte d'identité.": "sv-hotel-08",
    "C'est trop épicé pour moi.": "sv-restaurant-08",
    "Je vais descendre ici.": "sv-taxi-08",
    "Je voudrais une quiche, s'il vous plaît.": "sv-cafe-08",
    "Vous l'avez en noir ?": "sv-shopping-08",
    "Je suis allergique à l'aspirine.": "sv-hospital-09",
    "Je suis perdu.": "sv-emergency-08",
    "Est-ce que ce train s'arrête à Dijon ?": "sv-train-07",
    "Où doit-on changer de ligne ?": "sv-metro-07",
    "Je suis perdu, pouvez-vous m'indiquer le chemin ?": "sv-direction-07",
    "Puis-je en prendre avant les repas ?": "sv-pharmacy-07",
    "Où est le commissariat le plus proche ?": "sv-police-07",
    "Ma carte ne fonctionne pas.": "sv-bank-07",
    "Le forfait est-il valable un mois ?": "sv-phone-07",
    "Où est le camping le plus proche ?": "sv-outdoor-07",
    "À quelle heure ferme le musée ?": "sv-sights-07",
    "Je voudrais le récupérer demain.": "sv-errands-07",
    "C'est trop grand.": "sv-clothes-07",
    "J'ai mal aux dents.": "sv-doctor-09",
    "La climatisation fait du bruit.": "sv-hotelstay-07",
    "Le kilométrage est-il illimité ?": "sv-cardrive-07",
    "Est-ce que cette bouteille est autorisée ?": "sv-security-07",
    "Tu habites dans le quartier ?": "sv-friends-07",
    "Je vous l'envoie par e-mail.": "sv-work-07",
    "Quand commencent les cours ?": "sv-school-07",
    "Il neige.": "sv-weather-07",
    "Il est minuit.": "sv-time-07",
    "Où est le cinéma le plus proche ?": "sv-culture-07",
    "Je voudrais louer un tapis de yoga.": "sv-sports-07",
    "Qu'est-ce que vous conseillez comme cocktail ?": "sv-nightlife-07",
    "Combien pèse ce colis ?": "sv-post-07",
    "Le dépôt de garantie est de combien de mois ?": "sv-rent-07",
    "Coupez plus court sur les côtés.": "sv-salon-07",
    "J'ai une facture d'électricité à mon nom.": "sv-admin-07",
    "Est-ce que la livraison est comprise ?": "sv-delivery-07",
    "J'appelle le 112.": "sv-accident-07",
    "Votre colis a été livré chez moi.": "sv-neighbor-07",
    "Il y a un retard dans la sortie des classes.": "sv-kids-07",
    "Il y a des méduses aujourd'hui ?": "sv-beach-07",
    "Est-ce que je peux laisser mon manteau ici ?": "sv3-business-007",
    "Mon chat a perdu beaucoup de poils.": "sv3-vet-007",
    "Faut-il réserver le sauna à l'avance ?": "sv3-spa-007",
    "Nous cherchons la salle de réception.": "sv3-wedding-007",
    "Est-ce que les photos sont autorisées ?": "sv3-church-007",
    "Attention, ces cartons sont fragiles.": "sv3-moving-007",
    "Il y a une fuite d'huile sous la voiture.": "sv3-garage-007",
    "C'est urgent, j'ai très mal.": "sv3-dentist-007",
    "Ma monture est cassée.": "sv3-optician-007",
    "C'est trop sombre.": "sv3-sns-007",
    "Je n'ai qu'un bagage à main.": "sv-airport-09",
    "Je suis étudiant.": "sv-immigration-09",
    "La clé ne marche pas.": "sv-hotel-09",
    "Est-ce qu'il y a du porc dedans ?": "sv-restaurant-09",
    "Pouvez-vous m'ouvrir le coffre ?": "sv-taxi-09",
    "Sur place ou à emporter ?": "sv-cafe-09",
    "Je peux essayer ?": "sv-shopping-09",
    "Je prends ce médicament.": "sv-hospital-10",
    "On m'a volé mon sac.": "sv-emergency-09",
    "Combien de temps dure le trajet ?": "sv-train-08",
    "Cette direction est-elle la bonne pour Montmartre ?": "sv-metro-08",
    "Est-ce que c'est par ici ?": "sv-direction-08",
    "Faut-il une ordonnance ?": "sv-pharmacy-08",
    "Je veux porter plainte.": "sv-police-08",
    "Je voudrais changer des euros en yens.": "sv-bank-08",
    "Puis-je activer la carte ici ?": "sv-phone-08",
    "Combien coûte l'emplacement par nuit ?": "sv-outdoor-08",
    "Le musée est-il ouvert le lundi ?": "sv-sights-08",
    "Il y a une tache sur ma chemise.": "sv-errands-08",
    "C'est trop petit.": "sv-clothes-08",
    "J'ai mal aux oreilles.": "sv-doctor-10",
    "La douche ne s'écoule pas bien.": "sv-hotelstay-08",
    "Combien de kilomètres sont compris ?": "sv-cardrive-08",
    "La bouteille contient moins de cent millilitres.": "sv-security-08",
    "Depuis combien de temps tu vis ici ?": "sv-friends-08",
    "Avez-vous reçu mon e-mail ?": "sv-work-08",
    "À quelle heure est le premier cours ?": "sv-school-08",
    "Il y a du vent.": "sv-weather-08",
    "Pardon, vous avez l'heure ?": "sv-time-08",
    "Le film est en quelle langue ?": "sv-culture-08",
    "Puis-je louer des chaussures ?": "sv-sports-08",
    "Un verre de vin rouge, s'il vous plaît.": "sv-nightlife-08",
    "Quel est le tarif pour un colis de deux kilos ?": "sv-post-08",
    "Le logement est meublé ou vide ?": "sv-rent-08",
    "Laissez la longueur sur le dessus.": "sv-salon-08",
    "Est-ce que l'attestation d'hébergement suffit ?": "sv-admin-08",
    "Est-ce qu'il y a un minimum de commande ?": "sv-delivery-08",
    "Est-ce que quelqu'un a appelé les secours ?": "sv-accident-08",
    "Je peux vous laisser mon numéro de téléphone.": "sv-neighbor-08",
    "Vous gardez les enfants jusqu'à quelle heure ?": "sv-kids-08",
    "Est-ce qu'il y a des vagues ?": "sv-beach-08",
    "La réunion se tient dans quelle salle ?": "sv3-business-008",
    "Il a des puces, je crois.": "sv3-vet-008",
    "Est-ce que le jacuzzi est compris ?": "sv3-spa-008",
    "Le mariage est à l'église ou à la mairie ?": "sv3-wedding-008",
    "Il faut se couvrir les épaules dans l'église.": "sv3-church-008",
    "Mettez les livres dans ce carton.": "sv3-moving-008",
    "Le pneu est crevé.": "sv3-garage-008",
    "Il me faut un détartrage.": "sv3-dentist-008",
    "Un verre est rayé.": "sv3-optician-008",
    "Le soleil est dans l'objectif.": "sv3-sns-008",
    "Où est le contrôle de sécurité ?": "sv-airport-10",
    "Je voyage avec mon ami.": "sv-immigration-10",
    "Il n'y a pas de serviettes dans la chambre.": "sv-hotel-10",
    "Je ne mange pas de fruits de mer.": "sv-restaurant-10",
    "Je n'ai pas de monnaie.": "sv-taxi-10",
    "À emporter, s'il vous plaît.": "sv-cafe-10",
    "Où sont les cabines d'essayage ?": "sv-shopping-10",
    "Voici mon ordonnance.": "sv-hospital-11",
    "On m'a volé mon portefeuille.": "sv-emergency-10",
    "Où puis-je acheter un billet ?": "sv-train-09",
    "À quelle heure passe le dernier métro ?": "sv-metro-09",
    "Est-ce que c'est tout droit ?": "sv-direction-09",
    "Je n'ai pas d'ordonnance.": "sv-pharmacy-09",
    "Puis-je faire une déclaration de vol ?": "sv-police-09",
    "Quel est le taux de change aujourd'hui ?": "sv-bank-09",
    "Comment activer la carte SIM ?": "sv-phone-09",
    "Avez-vous de la place pour une tente ?": "sv-outdoor-09",
    "Faut-il réserver à l'avance ?": "sv-sights-09",
    "Pouvez-vous enlever cette tache ?": "sv-errands-09",
    "C'est trop serré.": "sv-clothes-09",
    "J'ai mal au genou.": "sv-doctor-11",
    "La chasse d'eau ne fonctionne pas.": "sv-hotelstay-09",
    "Puis-je rendre la voiture dans une autre ville ?": "sv-cardrive-09",
    "Puis-je emporter ce médicament à bord ?": "sv-security-09",
    "Qu'est-ce que tu fais dans la vie ?": "sv-friends-09",
    "Je vous réponds tout de suite.": "sv-work-09",
    "Quand finit la journée ?": "sv-school-09",
    "Il y a du brouillard.": "sv-weather-09",
    "Ma montre retarde.": "sv-time-09",
    "Le film est sous-titré ?": "sv-culture-09",
    "Où sont les vestiaires ?": "sv-sports-09",
    "Une bière pression, s'il vous plaît.": "sv-nightlife-09",
    "Je voudrais l'envoyer par avion.": "sv-post-09",
    "Est-ce que la cuisine est équipée ?": "sv-rent-09",
    "Un peu plus court devant, s'il vous plaît.": "sv-salon-09",
    "Voici mon passeport et mon visa.": "sv-admin-09",
    "Je voudrais passer une commande au téléphone.": "sv-delivery-09",
    "Ma voiture est endommagée à l'avant.": "sv-accident-09",
    "Est-ce que vous avez le numéro du syndic ?": "sv-neighbor-09",
    "Est-ce qu'il y a une garderie après la classe ?": "sv-kids-09",
    "Est-ce que les enfants peuvent se baigner seuls ?": "sv-beach-09",
    "Pouvons-nous commencer par une présentation ?": "sv3-business-009",
    "Mon chien s'est coupé la patte sur un clou.": "sv3-vet-009",
    "Je voudrais un massage aux huiles essentielles.": "sv3-spa-009",
    "Avez-vous déjà reçu le faire-part ?": "sv3-wedding-009",
    "Est-ce qu'on doit retirer ses chaussures ?": "sv3-church-009",
    "Les verres sont emballés dans du papier journal.": "sv3-moving-009",
    "Pouvez-vous changer la roue ?": "sv3-garage-009",
    "J'ai perdu un plombage.": "sv3-dentist-009",
    "Pouvez-vous réparer la branche ?": "sv3-optician-009",
    "Tu peux reculer un peu ?": "sv3-sns-009",
    "Est-ce que je dois retirer mes chaussures ?": "sv-airport-11",
    "C'est mon premier voyage en France.": "sv-immigration-11",
    "La climatisation ne marche pas.": "sv-hotel-11",
    "Je suis allergique aux fruits de mer.": "sv-restaurant-11",
    "Vous acceptez la carte ?": "sv-taxi-11",
    "Sur place, s'il vous plaît.": "sv-cafe-11",
    "Ça me va bien ?": "sv-shopping-11",
    "J'ai besoin d'un médicament.": "sv-hospital-12",
    "J'ai perdu mon passeport.": "sv-emergency-11",
    "Le guichet est-il ouvert ?": "sv-train-10",
    "Le métro fonctionne-t-il toute la nuit ?": "sv-metro-10",
    "Tournez à gauche au feu.": "sv-direction-10",
    "Mon médecin m'a prescrit ce traitement.": "sv-pharmacy-10",
    "J'ai besoin d'un récépissé pour l'assurance.": "sv-police-10",
    "Y a-t-il une commission ?": "sv-bank-10",
    "Mon téléphone est-il compatible ?": "sv-phone-10",
    "Puis-je louer une tente ?": "sv-outdoor-10",
    "Y a-t-il de l'attente pour entrer ?": "sv-sights-10",
    "Je voudrais repasser cette chemise.": "sv-errands-10",
    "C'est trop long.": "sv-clothes-10",
    "J'ai mal au pied.": "sv-doctor-12",
    "L'ampoule est grillée.": "sv-hotelstay-10",
    "À quelle heure est la restitution ?": "sv-cardrive-10",
    "J'ai une ordonnance pour ce médicament.": "sv-security-10",
    "Je travaille dans l'informatique.": "sv-friends-10",
    "Merci pour votre réponse rapide.": "sv-work-10",
    "Où est le plan du campus ?": "sv-school-10",
    "Le ciel est nuageux.": "sv-weather-10",
    "Ma montre avance.": "sv-time-10",
    "Je voudrais un grand popcorn.": "sv-culture-10",
    "Y a-t-il un casier ?": "sv-sports-10",
    "Quelles bières avez-vous à la pression ?": "sv-nightlife-10",
    "Est-ce que ça arrivera avant vendredi ?": "sv-post-10",
    "Est-ce qu'il y a un lave-linge ?": "sv-rent-10",
    "Pas trop court, s'il vous plaît.": "sv-salon-10",
    "Voici mon acte de naissance.": "sv-admin-10",
    "Une pizza margherita et une salade, s'il vous plaît.": "sv-delivery-10",
    "Je ne peux pas bouger le véhicule.": "sv-accident-10",
    "Qui est le gardien de l'immeuble ?": "sv-neighbor-10",
    "Mon enfant est malade, il ne viendra pas aujourd'hui.": "sv-kids-10",
    "Est-ce qu'il y a un poste de secours ?": "sv-beach-10",
    "Voici la version française de notre présentation.": "sv3-business-010",
    "Il a avalé un os qui n'était pas pour lui.": "sv3-vet-010",
    "Un massage des pieds, s'il vous plaît.": "sv3-spa-010",
    "Le faire-part indique le lieu et l'heure.": "sv3-wedding-010",
    "Où se trouvent les fonts baptismaux ?": "sv3-church-010",
    "Il n'y a pas de pain.": "pt-b-11-ex1",
    "Il n'y a pas de problème.": "pt-b-11-ex2",
    "Combien coûte le billet ?": "pt-t-11-ex1",
    "Combien coûte la visite ?": "pt-t-11-ex2",
    "Je vous remercie de votre message.": "pt-p-11-ex1",
    "Je vous remercie de votre attention.": "pt-p-11-ex2",
    "Qu'est-ce qui se passe ?": "pt-qu-011-ex1",
    "Qu'est-ce qui fait ce bruit ?": "pt-qu-011-ex2",
    "Je pense que tu as raison.": "pt-op-011-ex1",
    "Je pense que c'est une erreur.": "pt-op-011-ex2",
    "Soudain, la lumière s'est éteinte.": "pt-st-011-ex1",
    "Soudain, il s'est mis à pleuvoir.": "pt-st-011-ex2",
    "Quand est-ce que tu m'invites ?": "pt-so-011-ex1",
    "Quand est-ce que tu m'invites à dîner ?": "pt-so-011-ex2",
    "Merci de me confirmer la réception.": "pt-wo-011-ex1",
    "Merci de répondre avant vendredi.": "pt-wo-011-ex2",
    "Je suis très touché.": "pt-em-011-ex1",
    "Je suis très touché par ton message.": "pt-em-011-ex2",
    "Avez-vous ce modèle en noir ?": "pt-sh-011-ex1",
    "Avez-vous ce modèle en blanc ?": "pt-sh-011-ex2",
    "J'ai 39 de température.": "pt-he-011-ex1",
    "J'ai 38,5.": "pt-he-011-ex2",
    "La ligne est occupée.": "pt-ph-011-ex1",
    "Le numéro est occupé.": "pt-ph-011-ex2",
    "Je voudrais bloquer la carte bancaire.": "pt-bn-011-ex1",
    "Je voudrais bloquer le code secret.": "pt-bn-011-ex2",
    "Pourriez-vous vérifier la chaudière ?": "pt-ho-011-ex1",
    "Pourriez-vous vérifier le compteur d'électricité ?": "pt-ho-011-ex2",
    "Je voudrais faire vacciner le furet.": "pt-pa-011-ex1",
    "Je voudrais faire vacciner la poule.": "pt-pa-011-ex2",
    "Je pratique le ski le dimanche matin.": "pt-sp-011-ex1",
    "Je pratique la boxe le dimanche matin.": "pt-sp-011-ex2",
    "On annonce le verglas pour demain.": "pt-na-011-ex1",
    "On annonce l'arc-en-ciel pour demain.": "pt-na-011-ex2",
    "Pouvez-vous m'expliquer le mémoire ?": "pt-ed-011-ex1",
    "Pouvez-vous m'expliquer l'exercice ?": "pt-ed-011-ex2",
    "Pouvez-vous vérifier l'échange ?": "pt-de-011-ex1",
    "Pouvez-vous vérifier l'entrepôt ?": "pt-de-011-ex2",
    "Je veux un café.": "pt-b-12-ex1",
    "Je veux partir.": "pt-b-12-ex2",
    "Je voudrais réserver une chambre.": "pt-t-12-ex1",
    "Je voudrais réserver une visite.": "pt-t-12-ex2",
    "Merci d'avance pour votre réponse.": "pt-p-12-ex1",
    "Merci d'avance pour votre aide.": "pt-p-12-ex2",
    "Qui est là ?": "pt-qu-012-ex1",
    "Qui vient avec moi ?": "pt-qu-012-ex2",
    "Je pense que c'est possible.": "pt-op-012-ex1",
    "Je pense que c'est trop tard.": "pt-op-012-ex2",
    "Tout à coup, un chien a aboyé.": "pt-st-012-ex1",
    "Tout à coup, le train s'est arrêté.": "pt-st-012-ex2",
    "Je t'invite à dîner.": "pt-so-012-ex1",
    "Je t'invite à prendre un café.": "pt-so-012-ex2",
    "Merci de m'indiquer vos disponibilités.": "pt-wo-012-ex1",
    "Merci de m'indiquer le prix.": "pt-wo-012-ex2",
    "Ça me fait vraiment plaisir.": "pt-em-012-ex1",
    "Ça me fait vraiment plaisir de te voir.": "pt-em-012-ex2",
    "Combien coûte ce sac ?": "pt-sh-012-ex1",
    "Combien coûte la livraison ?": "pt-sh-012-ex2",
    "Je me sens chaud.": "pt-he-012-ex1",
    "Je frissonne.": "pt-he-012-ex2",
    "Ça ne répond pas.": "pt-ph-012-ex1",
    "Personne ne répond.": "pt-ph-012-ex2",
    "Je voudrais bloquer le compte courant.": "pt-bn-012-ex1",
    "Je voudrais bloquer l'application bancaire.": "pt-bn-012-ex2",
    "Pourriez-vous vérifier le radiateur ?": "pt-ho-012-ex1",
    "Pourriez-vous vérifier le ballon d'eau chaude ?": "pt-ho-012-ex2",
    "Je voudrais faire vacciner le cochon d'Inde.": "pt-pa-012-ex1",
    "Je voudrais faire vacciner le canard.": "pt-pa-012-ex2",
    "Je pratique l'escalade le dimanche matin.": "pt-sp-012-ex1",
    "Je pratique la gymnastique le dimanche matin.": "pt-sp-012-ex2",
    "On annonce la canicule pour demain.": "pt-na-012-ex1",
    "On annonce la brume pour demain.": "pt-na-012-ex2",
    "Pouvez-vous m'expliquer la soutenance ?": "pt-ed-012-ex1",
    "Pouvez-vous m'expliquer la fiche de révision ?": "pt-ed-012-ex2",
    "Pouvez-vous vérifier l'adresse ?": "pt-de-012-ex1",
    "Pouvez-vous vérifier l'article ?": "pt-de-012-ex2",
    "Je voudrais un croissant.": "pt-b-13-ex1",
    "Je voudrais réserver une table.": "pt-b-13-ex2",
    "Avez-vous une chambre de libre ?": "pt-t-13-ex1",
    "Avez-vous une table pour deux ?": "pt-t-13-ex2",
    "Avec plaisir, je vous aide.": "pt-p-13-ex1",
    "Avec plaisir, à bientôt.": "pt-p-13-ex2",
    "Qui est-ce que tu appelles ?": "pt-qu-013-ex1",
    "Qui est-ce qu'il a invité ?": "pt-qu-013-ex2",
    "Je pense un peu comme toi.": "pt-op-013-ex1",
    "Je pense un peu comme lui.": "pt-op-013-ex2",
    "Puis, on est rentrés.": "pt-st-013-ex1",
    "Puis, il m'a appelé.": "pt-st-013-ex2",
    "Je vous invite à boire un verre.": "pt-so-013-ex1",
    "Je vous invite à nos retrouvailles.": "pt-so-013-ex2",
    "Je vous serais reconnaissant de bien vouloir m'aider.": "pt-wo-013-ex1",
    "Je vous serais reconnaissant de me répondre rapidement.": "pt-wo-013-ex2",
    "Ça me fait chaud au cœur.": "pt-em-013-ex1",
    "Ça me fait chaud au cœur, merci.": "pt-em-013-ex2",
    "C'est combien, s'il vous plaît ?": "pt-sh-013-ex1",
    "Ça fait combien ?": "pt-sh-013-ex2",
    "J'ai des frissons.": "pt-he-013-ex1",
    "J'ai froid.": "pt-he-013-ex2",
    "On ne répond pas.": "pt-ph-013-ex1",
    "Ça sonne dans le vide.": "pt-ph-013-ex2",
    "Je voudrais bloquer le compte épargne.": "pt-bn-013-ex1",
    "Je voudrais bloquer le plafond de paiement.": "pt-bn-013-ex2",
    "Pourriez-vous vérifier la plomberie ?": "pt-ho-013-ex1",
    "Pourriez-vous vérifier l'ascenseur ?": "pt-ho-013-ex2",
    "Je voudrais faire vacciner la souris.": "pt-pa-013-ex1",
    "Je voudrais faire vacciner le mouton.": "pt-pa-013-ex2",
    "Je pratique le badminton le dimanche matin.": "pt-sp-013-ex1",
    "Je pratique le golf le dimanche matin.": "pt-sp-013-ex2",
    "On annonce l'averse pour demain.": "pt-na-013-ex1",
    "On annonce le givre pour demain.": "pt-na-013-ex2",
    "Pouvez-vous m'expliquer le diplôme ?": "pt-ed-013-ex1",
    "Pouvez-vous m'expliquer le résumé ?": "pt-ed-013-ex2",
    "Pouvez-vous vérifier le numéro de commande ?": "pt-de-013-ex1",
    "Pouvez-vous vérifier le produit ?": "pt-de-013-ex2",
    "Je peux entrer ?": "pt-b-14-ex1",
    "Je peux vous aider ?": "pt-b-14-ex2",
    "J'ai une réservation au nom de Park.": "pt-t-14-ex1",
    "J'ai réservé pour trois nuits.": "pt-t-14-ex2",
    "Je suis à votre disposition pour toute question.": "pt-p-14-ex1",
    "Je suis à votre disposition pour un entretien.": "pt-p-14-ex2",
    "Qui est-ce qui a appelé ?": "pt-qu-014-ex1",
    "Qui est-ce qui s'occupe de ça ?": "pt-qu-014-ex2",
    "Je crois que tu te trompes.": "pt-op-014-ex1",
    "Je crois que ça va pleuvoir.": "pt-op-014-ex2",
    "Ensuite, on est allés manger.": "pt-st-014-ex1",
    "Ensuite, j'ai pris le bus.": "pt-st-014-ex2",
    "Je t'offre le café.": "pt-so-014-ex1",
    "Je t'offre un verre.": "pt-so-014-ex2",
    "Je vous prie de vérifier ce document.": "pt-wo-014-ex1",
    "Je vous prie de m'excuser.": "pt-wo-014-ex2",
    "Ça me touche beaucoup.": "pt-em-014-ex1",
    "Ça me touche beaucoup, ce que tu dis.": "pt-em-014-ex2",
    "Quel est le prix de cette montre ?": "pt-sh-014-ex1",
    "Quel est le prix du menu ?": "pt-sh-014-ex2",
    "Je tousse.": "pt-he-014-ex1",
    "Je tousse beaucoup la nuit.": "pt-he-014-ex2",
    "Je n'ai pas de réseau.": "pt-ph-014-ex1",
    "Je ne capte pas.": "pt-ph-014-ex2",
    "Je voudrais bloquer le virement.": "pt-bn-014-ex1",
    "Je voudrais bloquer le découvert autorisé.": "pt-bn-014-ex2",
    "Pourriez-vous vérifier la serrure ?": "pt-ho-014-ex1",
    "Pourriez-vous vérifier la minuterie de l'escalier ?": "pt-ho-014-ex2",
    "Je voudrais faire vacciner le canari.": "pt-pa-014-ex1",
    "Je voudrais faire vacciner la chèvre.": "pt-pa-014-ex2",
    "Je pratique le volley-ball le dimanche matin.": "pt-sp-014-ex1",
    "Je pratique l'aviron le dimanche matin.": "pt-sp-014-ex2",
    "On annonce la brise pour demain.": "pt-na-014-ex1",
    "On annonce la sécheresse pour demain.": "pt-na-014-ex2",
    "Pouvez-vous m'expliquer l'emploi du temps ?": "pt-ed-014-ex1",
    "Pouvez-vous m'expliquer la copie ?": "pt-ed-014-ex2",
    "Pouvez-vous vérifier le délai ?": "pt-de-014-ex1",
    "Pouvez-vous vérifier la boîte ?": "pt-de-014-ex2",
    "Tu peux m'aider ?": "pt-b-15-ex1",
    "Tu peux répéter ?": "pt-b-15-ex2",
    "Je voudrais deux nuits.": "pt-t-15-ex1",
    "Je voudrais quatre billets.": "pt-t-15-ex2",
    "N'hésitez pas à me contacter.": "pt-p-15-ex1",
    "N'hésitez pas à me demander.": "pt-p-15-ex2",
    "Où habitez-vous ?": "pt-qu-015-ex1",
    "Où se trouve la sortie ?": "pt-qu-015-ex2",
    "Je crois bien que j'ai oublié.": "pt-op-015-ex1",
    "Je crois bien que tu as raison.": "pt-op-015-ex2",
    "Après, on a discuté une heure.": "pt-st-015-ex1",
    "Après, je suis parti.": "pt-st-015-ex2",
    "C'est ma tournée.": "pt-so-015-ex1",
    "C'est ma tournée, tu prends quoi ?": "pt-so-015-ex2",
    "D'avance, je vous remercie.": "pt-wo-015-ex1",
    "Je vous remercie par avance.": "pt-wo-015-ex2",
    "Je suis ému.": "pt-em-015-ex1",
    "Je suis très ému de te revoir.": "pt-em-015-ex2",
    "C'est cher.": "pt-sh-015-ex1",
    "C'est un peu cher pour moi.": "pt-sh-015-ex2",
    "J'ai une toux sèche.": "pt-he-015-ex1",
    "J'ai une toux grasse.": "pt-he-015-ex2",
    "Je n'ai pas de son.": "pt-ph-015-ex1",
    "Je n'entends rien.": "pt-ph-015-ex2",
    "Je voudrais bloquer le prélèvement automatique.": "pt-bn-015-ex1",
    "Je voudrais bloquer la carte virtuelle.": "pt-bn-015-ex2",
    "Pourriez-vous vérifier la fenêtre ?": "pt-ho-015-ex1",
    "Pourriez-vous vérifier la porte d'entrée ?": "pt-ho-015-ex2",
    "Je voudrais faire vacciner le poney.": "pt-pa-015-ex1",
    "Je voudrais faire vacciner l'âne.": "pt-pa-015-ex2",
    "Je pratique le rugby le dimanche matin.": "pt-sp-015-ex1",
    "Je pratique le skateboard le dimanche matin.": "pt-sp-015-ex2",
    "On annonce le gel pour demain.": "pt-na-015-ex1",
    "On annonce l'inondation pour demain.": "pt-na-015-ex2",
    "Pouvez-vous m'expliquer le devoir ?": "pt-ed-015-ex1",
    "Pouvez-vous m'expliquer l'étudiant ?": "pt-ed-015-ex2",
    "Pouvez-vous vérifier le livreur ?": "pt-de-015-ex1",
    "Pouvez-vous vérifier le sac ?": "pt-de-015-ex2",
    "Je dois partir.": "pt-b-16-ex1",
    "Je dois travailler.": "pt-b-16-ex2",
    "Le petit-déjeuner est à quelle heure ?": "pt-t-16-ex1",
    "Le petit-déjeuner est compris ?": "pt-t-16-ex2",
    "Je vous prie de m'excuser pour le retard.": "pt-p-16-ex1",
    "Je vous prie de m'excuser pour l'erreur.": "pt-p-16-ex2",
    "Où est-ce que tu habites ?": "pt-qu-016-ex1",
    "Où est-ce que je peux acheter un billet ?": "pt-qu-016-ex2",
    "Je trouve que c'est bien.": "pt-op-016-ex1",
    "Je trouve que ça manque de sel.": "pt-op-016-ex2",
    "Finalement, on a trouvé un taxi.": "pt-st-016-ex1",
    "Finalement, il a dit oui.": "pt-st-016-ex2",
    "Je te paie le verre.": "pt-so-016-ex1",
    "Je te paie un café.": "pt-so-016-ex2",
    "Très cordialement,": "pt-wo-016-ex1",
    "Bien à vous,": "pt-wo-016-ex2",
    "Je suis émue.": "pt-em-016-ex1",
    "Je suis émue aux larmes.": "pt-em-016-ex2",
    "C'est bien trop cher pour moi.": "pt-sh-016-ex1",
    "C'est beaucoup trop cher.": "pt-sh-016-ex2",
    "J'ai mal à la gorge.": "pt-he-016-ex1",
    "J'ai la gorge irritée.": "pt-he-016-ex2",
    "Vous m'entendez bien ?": "pt-ph-016-ex1",
    "Vous me captez bien ?": "pt-ph-016-ex2",
    "Je ne comprends pas la carte bancaire.": "pt-bn-021-ex1",
    "Je ne comprends pas le code secret.": "pt-bn-021-ex2",
    "Qui s'occupe de la chaudière ?": "pt-ho-021-ex1",
    "Qui s'occupe de le compteur d'électricité ?": "pt-ho-021-ex2",
    "Il faut nourrir le chien deux fois par jour.": "pt-pa-021-ex1",
    "Il faut nourrir le hamster deux fois par jour.": "pt-pa-021-ex2",
    "J'ai découvert le football cette année.": "pt-sp-021-ex1",
    "J'ai découvert le jogging cette année.": "pt-sp-021-ex2",
    "Je n'aime pas beaucoup le soleil.": "pt-na-021-ex1",
    "Je n'aime pas beaucoup le brouillard.": "pt-na-021-ex2",
    "Je n'ai pas compris le cours.": "pt-ed-021-ex1",
    "Je n'ai pas compris le dictionnaire.": "pt-ed-021-ex2",
    "Je n'ai toujours pas reçu le colis.": "pt-de-021-ex1",
    "Je n'ai toujours pas reçu le point relais.": "pt-de-021-ex2",
    "J'aime le chocolat.": "pt-b-17-ex1",
    "J'aime danser.": "pt-b-17-ex2",
    "La chambre est froide.": "pt-t-17-ex1",
    "La douche ne marche pas.": "pt-t-17-ex2",
    "Veuillez patienter.": "pt-p-17-ex1",
    "Veuillez signer le document.": "pt-p-17-ex2",
    "Où est-ce qu'il y a une banque ?": "pt-qu-017-ex1",
    "Où est-ce qu'il y a un arrêt de bus ?": "pt-qu-017-ex2",
    "Je trouve ça bizarre.": "pt-op-017-ex1",
    "Je trouve ça très sympa.": "pt-op-017-ex2",
    "Enfin, on est arrivés à la gare.": "pt-st-017-ex1",
    "Enfin, j'ai compris.": "pt-st-017-ex2",
    "Passe prendre un café à la maison.": "pt-so-017-ex1",
    "Passe prendre un verre à la maison.": "pt-so-017-ex2",
    "Je vous prie d'agréer mes salutations distinguées.": "pt-wo-018-ex1",
    "Je vous prie d'agréer l'expression de mes salutations.": "pt-wo-018-ex2",
    "J'ai les larmes aux yeux.": "pt-em-017-ex1",
    "J'ai les larmes aux yeux rien que d'y penser.": "pt-em-017-ex2",
    "Je voudrais quelque chose de moins cher.": "pt-sh-018-ex1",
    "Je préfère moins cher.": "pt-sh-018-ex2",
    "J'ai le nez qui coule.": "pt-he-017-ex1",
    "J'ai le nez bouché.": "pt-he-017-ex2",
    "J'ai un ordinateur dans mon sac.": "sv-airport-12",
    "Je n'ai rien à déclarer.": "sv-immigration-12",
    "Le chauffage ne marche pas.": "sv-hotel-12",
    "Je ne mange pas de viande.": "sv-restaurant-12",
    "Pouvez-vous me faire un reçu ?": "sv-taxi-12",
    "Sans sucre, s'il vous plaît.": "sv-cafe-12",
    "C'est un peu grand.": "sv-shopping-12",
    "Où est la pharmacie la plus proche ?": "sv-hospital-13",
    "J'ai perdu mon téléphone.": "sv-emergency-12",
    "Je voudrais réserver une place assise.": "sv-train-11",
    "Où se trouve le quai pour Bastille ?": "sv-metro-11",
    "Prenez la deuxième rue à droite.": "sv-direction-11",
    "J'ai mal à la tête depuis ce matin.": "sv-pharmacy-11",
    "Pouvez-vous m'aider ?": "sv-police-11",
    "Combien coûte le change ?": "sv-bank-11",
    "Puis-je garder mon numéro ?": "sv-phone-11",
    "Où sont les douches du camping ?": "sv-outdoor-11",
    "Y a-t-il un audioguide en anglais ?": "sv-sights-13",
    "Combien coûte le repassage ?": "sv-errands-11",
    "Ça vous va très bien.": "sv-clothes-11",
    "J'ai une douleur au bras.": "sv-doctor-13",
    "La clé magnétique ne marche pas.": "sv-hotelstay-11",
    "Faut-il faire le plein avant de rendre la voiture ?": "sv-cardrive-11",
    "Puis-je passer avec ce sac ?": "sv-security-11",
    "Tu es libre ce soir ?": "sv-friends-11",
    "Pouvez-vous vérifier le fichier ?": "sv-work-11",
    "Où est la bibliothèque ?": "sv-school-11",
    "Le soleil brille.": "sv-weather-11",
    "On se voit à quelle heure ?": "sv-time-11",
    "Une boisson, s'il vous plaît.": "sv-culture-11",
    "Puis-je avoir la clé du casier ?": "sv-sports-11",
    "Un demi, s'il vous plaît.": "sv-nightlife-11",
    "Le délai de livraison est de combien de jours ?": "sv-post-11",
    "Le chauffage est collectif ou individuel ?": "sv-rent-11",
    "Juste les pointes, s'il vous plaît.": "sv-salon-11",
    "Mon titre de séjour expire le mois prochain.": "sv-admin-11",
    "Je voudrais sans oignons, s'il vous plaît.": "sv-delivery-11",
    "Le pare-chocs est enfoncé.": "sv-accident-11",
    "La réunion de copropriété a lieu quand ?": "sv-neighbor-11",
    "Je dois prévenir l'école de son absence.": "sv-kids-11",
    "Où est le maître-nageur ?": "sv-beach-11",
    "Je vais vous montrer quelques chiffres.": "sv3-business-011",
    "Le chat ne boit pas assez d'eau.": "sv3-vet-011",
    "Je préfère un massage tonique.": "sv3-spa-011",
    "Je voudrais confirmer ma présence.": "sv3-wedding-011",
    "Le confessionnal est au fond à gauche.": "sv3-church-011",
    "Vous avez des gants de manutention ?": "sv3-moving-010",
    "Il faut gonfler les pneus.": "sv3-garage-010",
    "Une couronne s'est cassée.": "sv3-dentist-010",
    "Je voudrais des lunettes de vue.": "sv3-optician-010",
    "Approche-toi un peu.": "sv3-sns-010",
    "Où est la porte d'embarquement ?": "sv-airport-13",
    "Ce sont des cadeaux pour ma famille.": "sv-immigration-13",
    "La douche est froide.": "sv-hotel-13",
    "Je suis végétarien.": "sv-restaurant-13",
    "Combien de temps pour arriver ?": "sv-taxi-13",
    "Avec du lait, s'il vous plaît.": "sv-cafe-13",
    "C'est un peu serré.": "sv-shopping-13",
    "La pharmacie est ouverte le dimanche ?": "sv-hospital-14",
    "Je voudrais porter plainte.": "sv-emergency-13",
    "Je préfère une place côté fenêtre.": "sv-train-12",
    "C'est quelle ligne pour le Louvre ?": "sv-metro-12",
    "C'est au coin de la rue.": "sv-direction-12",
    "J'ai de la fièvre depuis hier soir.": "sv-pharmacy-12",
    "Appelez la police, s'il vous plaît.": "sv-police-12",
    "Je voudrais changer cent euros.": "sv-bank-12",
    "Je n'ai pas de connexion internet.": "sv-phone-13",
    "Y a-t-il de l'eau potable ?": "sv-outdoor-12",
    "Y a-t-il un audioguide en coréen ?": "sv-sights-14",
    "Où trouver une cordonnerie ?": "sv-errands-12",
    "Je voudrais l'essayer dans une autre couleur.": "sv-clothes-12",
    "J'ai des maux de ventre.": "sv-doctor-14",
    "Je suis resté dehors, ma carte ne marchait plus.": "sv-hotelstay-12",
    "Où est le parking de location ?": "sv-cardrive-12",
    "Mon bagage a été fouillé.": "sv-security-12",
    "On se retrouve où ?": "sv-friends-12",
    "Il y a une erreur dans le document.": "sv-work-12",
    "À quelle heure ouvre la bibliothèque ?": "sv-school-12",
    "Il fait humide.": "sv-weather-12",
    "À quelle heure ça commence ?": "sv-time-12",
    "On va au théâtre ce soir ?": "sv-culture-12",
    "Où est la piscine ?": "sv-sports-12",
    "Une pinte de blonde, s'il vous plaît.": "sv-nightlife-12",
    "Je voudrais un suivi sur ce colis.": "sv-post-12",
    "Est-ce que l'immeuble a un ascenseur ?": "sv-rent-12",
    "Deux ou trois centimètres, pas plus.": "sv-salon-12",
    "Je voudrais un récépissé de demande.": "sv-admin-12",
    "Pas trop épicé, s'il vous plaît.": "sv-delivery-12",
    "La portière ne s'ouvre plus.": "sv-accident-12",
    "Est-ce que vous avez reçu le compte rendu ?": "sv-neighbor-12",
    "Il a de la fièvre depuis cette nuit.": "sv-kids-12",
    "Est-ce qu'on peut louer des transats ?": "sv-beach-12",
    "Ce graphique montre la progression de nos ventes.": "sv3-business-012",
    "Mon chien tousse depuis deux jours.": "sv3-vet-012",
    "Puis-je avoir un massage doux ?": "sv3-spa-012",
    "Malheureusement, je ne pourrai pas venir.": "sv3-wedding-012",
    "Je voudrais me confesser.": "sv3-church-012",
    "Pouvez-vous porter cette caisse avec moi ?": "sv3-moving-011",
    "L'usure des pneus est importante.": "sv3-garage-011",
    "Ma dent s'est fendue en deux.": "sv3-dentist-011",
    "Je voudrais des lunettes de soleil correctrices.": "sv3-optician-011",
    "Fais un petit signe de la main.": "sv3-sns-011",
    "La porte d'embarquement a changé ?": "sv-airport-14",
    "Je n'ai pas de liquides dans mon bagage.": "sv-immigration-14",
    "Il n'y a pas d'eau chaude.": "sv-hotel-14",
    "Je suis végétarienne.": "sv-restaurant-14",
    "Est-ce que c'est loin d'ici ?": "sv-taxi-14",
    "Un peu plus de lait, s'il vous plaît.": "sv-cafe-14",
    "Je vais le prendre.": "sv-shopping-14",
    "J'ai une ordonnance pour des antibiotiques.": "sv-hospital-15",
    "Je ne parle pas bien français.": "sv-emergency-14",
    "Je voudrais une place côté couloir.": "sv-train-13",
    "Y a-t-il un plan du réseau ?": "sv-metro-13",
    "C'est juste à côté de la boulangerie.": "sv-direction-13",
    "Avez-vous un sirop pour les enfants ?": "sv-pharmacy-13",
    "Quel est le numéro d'urgence ?": "sv-police-13",
    "Avez-vous de la monnaie ?": "sv-bank-13",
    "Le Wi-Fi ne fonctionne pas.": "sv-phone-14",
    "Où puis-je faire un feu ?": "sv-outdoor-13",
    "Puis-je prendre des photos ?": "sv-sights-15",
    "Pouvez-vous réparer ces chaussures ?": "sv-errands-13",
    "Avez-vous cette chemise en bleu ?": "sv-clothes-13",
    "J'ai 39 de fièvre.": "sv-doctor-15",
    "Puis-je avoir une autre clé ?": "sv-hotelstay-13",
    "La voiture est-elle automatique ?": "sv-cardrive-13",
    "Puis-je reprendre mes affaires ?": "sv-security-13",
    "Ça te dit un café ?": "sv-friends-13",
    "Je vais le corriger.": "sv-work-13",
    "Puis-je emprunter ce livre ?": "sv-school-13",
    "Quelle est la température ?": "sv-weather-13",
    "À quelle heure ça finit ?": "sv-time-13",
    "Quel est le programme du théâtre ?": "sv-culture-13",
    "La piscine est-elle ouverte le dimanche ?": "sv-sports-13",
    "Vous avez des boissons sans alcool ?": "sv-nightlife-13",
    "Avez-vous un numéro de suivi ?": "sv-post-13",
    "À quel étage se trouve l'appartement ?": "sv-rent-13",
    "Vous pouvez dégager la nuque ?": "sv-salon-13",
    "Est-ce que je peux avoir un récépissé aujourd'hui ?": "sv-admin-13",
    "Est-ce que vous faites des options végétariennes ?": "sv-delivery-13",
    "Le phare arrière est cassé.": "sv-accident-13",
    "Le bruit d'hier soir venait de chez vous ?": "sv-neighbor-13",
    "Est-ce que je peux récupérer mon fils plus tôt ?": "sv-kids-13",
    "Combien coûte un transat pour la journée ?": "sv-beach-13",
    "Notre chiffre d'affaires a augmenté de dix pour cent.": "sv3-business-013",
    "Il respire difficilement.": "sv3-vet-013",
    "Faites-vous des massages en duo ?": "sv3-spa-013",
    "Puis-je venir avec mon conjoint ?": "sv3-wedding-013",
    "Est-ce que quelqu'un parle anglais ici ?": "sv3-church-013",
    "Cette armoire est très lourde.": "sv3-moving-012",
    "Les freins grincent.": "sv3-garage-012",
    "J'ai une dent qui bouge.": "sv3-dentist-012",
    "Avez-vous des montures légères ?": "sv3-optician-012",
    "Envoie-moi la photo, s'il te plaît.": "sv3-sns-012",
    "À quelle heure commence l'embarquement ?": "sv-airport-15",
    "Où récupère-t-on les bagages ?": "sv-immigration-15",
    "La chambre est trop bruyante.": "sv-hotel-15",
    "Est-ce que la cuisine est épicée ?": "sv-restaurant-15",
    "Je voudrais réserver un taxi pour huit heures.": "sv-taxi-15",
    "Est-ce qu'il y a du wifi ?": "sv-cafe-15",
    "Est-ce que c'est en promotion ?": "sv-shopping-15",
    "J'ai une douleur ici.": "sv-hospital-16",
    "Vous parlez anglais ?": "sv-emergency-15",
    "Y a-t-il une voiture-bar dans ce train ?": "sv-train-14",
    "Pouvez-vous m'indiquer la sortie la plus proche ?": "sv-metro-14",
    "C'est en face de l'église.": "sv-direction-14",
    "Je voudrais des pansements.": "sv-pharmacy-14",
    "Il faut appeler le 17.": "sv-police-14",
    "Je voudrais de petites coupures.": "sv-bank-14",
    "Quel est le mot de passe du Wi-Fi ?": "sv-phone-15",
    "Le feu est-il interdit ?": "sv-outdoor-14",
    "Le flash est-il interdit ?": "sv-sights-16",
    "Le talon est cassé.": "sv-errands-14",
    "Avez-vous cette jupe en blanc ?": "sv-clothes-14",
    "Je tousse depuis trois jours.": "sv-doctor-16",
    "Je voudrais un réveil à sept heures.": "sv-hotelstay-14",
    "Je préfère une boîte manuelle.": "sv-cardrive-14",
    "Le détecteur a sonné.": "sv-security-14",
    "Avec plaisir !": "sv-friends-14",
    "Qui s'occupe de ce dossier ?": "sv-work-14",
    "Combien de temps puis-je garder le livre ?": "sv-school-14",
    "Il fait vingt degrés.": "sv-weather-14",
    "Ça commence à dix-neuf heures.": "sv-time-14",
    "Y a-t-il un concert ce soir ?": "sv-culture-14",
    "Y a-t-il un maître-nageur ?": "sv-sports-14",
    "Un cocktail sans alcool pour mon ami.": "sv-nightlife-14",
    "Pourriez-vous vérifier le suivi de mon colis ?": "sv-post-14",
    "Est-ce qu'il y a un balcon ?": "sv-rent-14",
    "Faites un dégradé léger, s'il vous plaît.": "sv-salon-14",
    "Je n'ai pas encore reçu ma carte.": "sv-admin-14",
    "Est-ce qu'il y a un menu ?": "sv-delivery-14",
    "Le rétroviseur est tombé.": "sv-accident-14",
    "Vous pouvez baisser la musique, s'il vous plaît ?": "sv-neighbor-14",
    "Vous pouvez appeler l'infirmière scolaire ?": "sv-kids-14",
    "Est-ce qu'il reste un parasol libre ?": "sv-beach-14",
    "Nous proposons une solution simple et rapide.": "sv3-business-014",
    "Mon chat a une grosse boule sur le ventre.": "sv3-vet-014",
    "Est-ce que la praticienne est disponible cet après-midi ?": "sv3-spa-014",
    "Y a-t-il une liste de mariage ?": "sv3-wedding-014",
    "Je voudrais rencontrer le prêtre.": "sv3-church-014",
    "Il faut démonter le lit.": "sv3-moving-013",
    "La pédale de frein est molle.": "sv3-garage-013",
    "Une dent de sagesse me fait mal.": "sv3-dentist-013",
    "Je préfère une monture en métal.": "sv3-optician-013",
    "Je te l'envoie par message.": "sv3-sns-013",
    "L'embarquement est retardé ?": "sv-airport-16",
    "Je voudrais sortir de l'aéroport.": "sv-immigration-16",
    "Puis-je changer de chambre ?": "sv-hotel-16",
    "Un peu de pain, s'il vous plaît.": "sv-restaurant-16",
    "Pouvez-vous m'appeler un taxi ?": "sv-taxi-16",
    "Quel est le mot de passe du wifi ?": "sv-cafe-16",
    "Est-ce que c'est sans gluten ?": "sv-shopping-16",
    "Depuis quand avez-vous ce problème ?": "sv-hospital-17",
    "Pouvez-vous m'aider, s'il vous plaît ?": "sv-emergency-16",
    "Le train a-t-il du retard ?": "sv-train-15",
    "Je cherche la correspondance avec la ligne quatre.": "sv-metro-15",
    "C'est derrière la mairie.": "sv-direction-15",
    "Avez-vous des comprimés contre la migraine ?": "sv-pharmacy-15",
    "J'ai été agressé hier soir.": "sv-police-15",
    "Pouvez-vous me donner des billets de vingt ?": "sv-bank-15",
    "Le réseau est-il protégé ?": "sv-phone-16",
    "Est-ce qu'il y a des moustiques ?": "sv-outdoor-15",
    "Les photos sont-elles autorisées ?": "sv-sights-17",
    "Où est le pressing ?": "sv-errands-15",
    "Avez-vous une autre couleur ?": "sv-clothes-15",
    "J'ai un rhume.": "sv-doctor-17",
    "Pourriez-vous me réveiller à six heures ?": "sv-hotelstay-15",
    "Puis-je avoir un siège enfant ?": "sv-cardrive-15",
    "J'ai un pacemaker.": "sv-security-15",
    "Désolé, je ne peux pas ce soir.": "sv-friends-15",
    "C'est mon collègue qui s'en occupe.": "sv-work-15",
    "Avez-vous des livres en anglais ?": "sv-school-15",
    "Il fait moins cinq.": "sv-weather-15",
    "Je serai là dans dix minutes.": "sv-time-15",
    "Où peut-on écouter du jazz ?": "sv-culture-15",
    "Faut-il un bonnet de bain ?": "sv-sports-15",
    "Je prendrai un mojito.": "sv-nightlife-15",
    "Mon colis n'est jamais arrivé.": "sv-post-15",
    "La surface est de combien de mètres carrés ?": "sv-rent-15",
    "Un dégradé net sur les côtés.": "sv-salon-15",
    "Comment suivre l'avancement de mon dossier ?": "sv-admin-15",
    "Le menu enfant, qu'est-ce qu'il comprend ?": "sv-delivery-15",
    "Pouvez-vous déplacer votre véhicule ?": "sv-accident-15",
    "Il est déjà minuit et ça fait beaucoup de bruit.": "sv-neighbor-15",
    "Mon enfant a besoin de son inhalateur.": "sv-kids-15",
    "Est-ce que le parasol est compris avec les transats ?": "sv-beach-15",
    "Qu'en pensez-vous ?": "sv3-business-015",
    "Il n'a pas fait ses besoins depuis hier.": "sv3-vet-015",
    "J'ai mal au dos, pouvez-vous insister ici ?": "sv3-spa-015",
    "Où puis-je trouver la liste de mariage ?": "sv3-wedding-015",
    "Le curé reçoit le mardi après-midi.": "sv3-church-015",
    "Où sont les vis du meuble ?": "sv3-moving-014",
    "Le volant vibre à grande vitesse.": "sv3-garage-014",
    "Faut-il arracher la dent ?": "sv3-dentist-014",
    "Cette monture me serre trop.": "sv3-optician-014",
    "Tu peux m'envoyer la version haute résolution ?": "sv3-sns-014",
    "Je suis en retard, pouvez-vous m'aider ?": "sv-airport-17",
    "Où est la sortie ?": "sv-immigration-17",
    "Pouvez-vous commander un taxi pour moi ?": "sv-hotel-17",
    "Une carafe d'eau, s'il vous plaît.": "sv-restaurant-17",
    "Je suis en retard.": "sv-taxi-17",
    "Où est la prise ?": "sv-cafe-17",
    "Est-ce que c'est fait en France ?": "sv-shopping-17",
    "J'ai ce problème depuis deux jours.": "sv-hospital-18",
    "Où est le commissariat ?": "sv-emergency-17",
    "De combien de minutes est le retard ?": "sv-train-16",
    "Combien d'arrêts jusqu'à la tour ?": "sv-metro-16",
    "C'est à côté de la station de métro.": "sv-direction-16",
    "Je voudrais un spray nasal.": "sv-pharmacy-16",
    "Quelqu'un m'a bousculé dans le métro.": "sv-police-16",
    "Où se trouve le bureau de change ?": "sv-bank-16",
    "Je n'arrive pas à me connecter.": "sv-phone-17",
    "Y a-t-il des ours dans la région ?": "sv-outdoor-16",
    "Où est l'entrée du château ?": "sv-sights-18",
    "Puis-je laver à la main ?": "sv-errands-16",
    "Quelle est votre pointure ?": "sv-clothes-16",
    "J'ai la gorge qui pique.": "sv-doctor-18",
    "Le Wi-Fi ne fonctionne pas dans la chambre.": "sv-hotelstay-16",
    "La voiture a-t-elle un GPS ?": "sv-cardrive-16",
    "Je voudrais un contrôle manuel.": "sv-security-16",
    "Une autre fois, si tu veux.": "sv-friends-16",
    "Je vais lui parler.": "sv-work-16",
    "Où est la cafétéria ?": "sv-school-16",
    "La météo annonce de la pluie.": "sv-weather-16",
    "J'arrive dans cinq minutes.": "sv-time-16",
    "Y a-t-il un festival en ce moment ?": "sv-culture-16",
    "Puis-je nager sans bonnet ?": "sv-sports-16",
    "Sans glace, s'il vous plaît.": "sv-nightlife-16",
    "J'ai reçu un avis de passage hier.": "sv-post-16",
    "Est-ce que la fibre est installée dans l'immeuble ?": "sv-rent-16",
    "Est-ce que vous faites un brushing ?": "sv-salon-16",
    "Il faut renouveler ma carte de résident.": "sv-admin-16",
    "Je voudrais une boisson avec le menu.": "sv-delivery-16",
    "Nous allons remplir un constat amiable.": "sv-accident-16",
    "Les travaux commencent à sept heures du matin.": "sv-neighbor-16",
    "Il faut que je laisse son traitement à l'école.": "sv-kids-16",
    "Je voudrais deux transats près de l'eau.": "sv-beach-16",
    "Avez-vous des questions ?": "sv3-business-016",
    "Le vétérinaire peut-il le voir aujourd'hui ?": "sv3-vet-016",
    "Pas trop fort, s'il vous plaît.": "sv3-spa-016",
    "Je voudrais offrir un cadeau aux mariés.": "sv3-wedding-016",
    "J'aimerais assister à la cérémonie.": "sv3-church-016",
    "J'ai rangé les outils dans un sac.": "sv3-moving-015",
    "La climatisation ne fonctionne plus.": "sv3-garage-015",
    "Je voudrais me faire extraire cette dent.": "sv3-dentist-015",
    "Elle me va bien ?": "sv3-optician-015",
    "Je peux te taguer sur la photo ?": "sv3-sns-015",
    "Où est le tapis à bagages ?": "sv-airport-18",
    "Pardon, je ne comprends pas.": "sv-immigration-18",
    "Puis-je laisser mon sac ici ?": "sv-hotel-18",
    "Une bouteille d'eau gazeuse, s'il vous plaît.": "sv-restaurant-18",
    "C'est à droite, là-bas.": "sv-taxi-18",
    "Je voudrais un verre d'eau.": "sv-cafe-18",
    "Vous avez de la monnaie ?": "sv-shopping-19",
    "Je voudrais un rendez-vous chez le médecin.": "sv-hospital-19",
    "Voici mon adresse à l'hôtel.": "sv-emergency-18",
    "Le train part-il à l'heure ?": "sv-train-17",
    "Le prochain bus passe-t-il par le musée ?": "sv-metro-17",
    "C'est au bout de cette rue.": "sv-direction-17",
    "Avez-vous des gouttes pour les yeux ?": "sv-pharmacy-17",
    "On a tenté de m'arnaquer.": "sv-police-17",
    "Est-ce que le bureau de change est ouvert le dimanche ?": "sv-bank-17",
    "La connexion est très lente.": "sv-phone-18",
    "Le chemin est-il praticable en hiver ?": "sv-outdoor-17",
    "Y a-t-il une boutique de souvenirs ?": "sv-sights-20",
    "Est-ce que le tissu déteint ?": "sv-errands-17",
    "Je fais du quarante-deux.": "sv-clothes-17",
    "Je me sens très fatigué.": "sv-doctor-20",
    "Le bruit de la rue m'empêche de dormir.": "sv-hotelstay-17",
    "Je voudrais une voiture avec climatisation.": "sv-cardrive-17",
    "Ma valise est trop lourde.": "sv-security-17",
    "Tu veux venir avec nous ?": "sv-friends-17",
    "Le projet avance bien.": "sv-work-17",
    "Qu'est-ce qu'il y a au menu aujourd'hui ?": "sv-school-17",
    "La météo prévoit du soleil demain.": "sv-weather-17",
    "Quel jour sommes-nous ?": "sv-time-17",
    "Combien coûte le billet du concert ?": "sv-culture-17",
    "Où est le bassin pour les enfants ?": "sv-sports-17",
    "Avec peu de glace, s'il vous plaît.": "sv-nightlife-17",
    "Je viens retirer un colis avec cet avis.": "sv-post-17",
    "Combien de pièces compte le logement ?": "sv-rent-17",
    "Je voudrais un brushing pour ce soir.": "sv-salon-17",
    "Je voudrais demander la nationalité française.": "sv-admin-17",
    "Est-ce que je peux payer à la livraison ?": "sv-delivery-17",
    "Avez-vous un constat amiable en double ?": "sv-accident-17",
    "C'est un peu tôt pour le marteau.": "sv-neighbor-17",
    "Est-ce qu'il a mangé à la cantine ?": "sv-kids-17",
    "Est-ce qu'on peut mettre notre serviette ici ?": "sv-beach-17",
    "Pouvez-vous répéter le dernier point ?": "sv3-business-017",
    "Faut-il réserver un créneau pour aujourd'hui ?": "sv3-vet-017",
    "Vous pouvez appuyer un peu plus fort.": "sv3-spa-017",
    "Qu'est-ce qui leur ferait vraiment plaisir ?": "sv3-wedding-017",
    "Est-ce qu'il y a un office ce soir ?": "sv3-church-017",
    "Le canapé passe-t-il par la porte ?": "sv3-moving-016",
    "L'air chaud ne sort pas des aérateurs.": "sv3-garage-016",
    "Combien de temps pour la cicatrisation ?": "sv3-dentist-016",
    "Combien coûtent les verres progressifs ?": "sv3-optician-016",
    "Je peux publier cette photo ?": "sv3-sns-016",
    "Mon bagage n'est pas arrivé.": "sv-airport-19",
    "Pouvez-vous répéter, s'il vous plaît ?": "sv-immigration-19",
    "Je voudrais régler la note.": "sv-hotel-19",
    "Je voudrais un verre de vin rouge.": "sv-restaurant-19",
    "C'est le bâtiment blanc.": "sv-taxi-20",
    "Je paie par carte, s'il vous plaît.": "sv-cafe-20",
    "Pouvez-vous me faire un paquet cadeau ?": "sv-shopping-20",
    "Est-ce que c'est grave ?": "sv-hospital-20",
    "Ma famille peut me joindre à ce numéro.": "sv-emergency-19",
    "Où sont les toilettes, s'il vous plaît ?": "sv-train-18",
    "Où est l'arrêt de bus pour l'aéroport ?": "sv-metro-18",
    "Suivez cette rue jusqu'à la place.": "sv-direction-18",
    "Combien coûte ce médicament ?": "sv-pharmacy-18",
    "Il y a un pickpocket dans le bus.": "sv-police-18",
    "Je voudrais ouvrir un compte.": "sv-bank-18",
    "Comment recharger mon crédit ?": "sv-phone-19",
    "Faut-il des chaussures de randonnée ?": "sv-outdoor-18",
    "Où puis-je acheter des cartes postales ?": "sv-sights-21",
    "Je voudrais faire couper mes cheveux.": "sv-errands-18",
    "Ces chaussures sont trop étroites.": "sv-clothes-18",
    "J'ai vomi cette nuit.": "sv-doctor-22",
    "La chambre sent le tabac.": "sv-hotelstay-18",
    "Où est la clé de la voiture ?": "sv-cardrive-18",
    "Combien de kilos puis-je emporter ?": "sv-security-18",
    "Je te présente mon ami Paul.": "sv-friends-18",
    "Le projet est en retard.": "sv-work-18",
    "Le repas est-il compris dans les frais ?": "sv-school-18",
    "Il y a un orage.": "sv-weather-18",
    "Quelle est la date d'aujourd'hui ?": "sv-time-18",
    "Le concert affiche complet.": "sv-culture-18",
    "Y a-t-il un sauna ?": "sv-sports-18",
    "Une bouteille d'eau plate, s'il vous plaît.": "sv-nightlife-18",
    "Voici mon avis de passage et ma pièce d'identité.": "sv-post-18",
    "Les animaux sont-ils acceptés ?": "sv-rent-18",
    "Une coupe aux ciseaux seulement, s'il vous plaît.": "sv-salon-18",
    "Est-ce que je peux demander la naturalisation ?": "sv-admin-18",
    "Je voudrais payer en espèces.": "sv-delivery-18",
    "Je n'ai pas de constat dans la voiture.": "sv-accident-18",
    "Vous pouvez faire moins de bruit le soir ?": "sv-neighbor-18",
    "Il n'a pas fini son assiette.": "sv-kids-18",
    "Attention, c'est l'emplacement du passage.": "sv-beach-18",
    "Pourriez-vous parler un peu plus lentement ?": "sv3-business-018",
    "Y a-t-il des urgences vétérinaires ce soir ?": "sv3-vet-018",
    "Est-ce que le massage convient aux femmes enceintes ?": "sv3-spa-018",
    "Nous avons acheté un service à café.": "sv3-wedding-018",
    "À quelle heure ouvre la cathédrale ?": "sv3-church-018",
    "Il faut le tourner sur le côté.": "sv3-moving-017",
    "Les essuie-glaces font du bruit.": "sv3-garage-017",
    "Faut-il une anesthésie ?": "sv3-dentist-017",
    "Faut-il un traitement anti-reflet ?": "sv3-optician-017",
    "Quel est ton pseudo sur Instagram ?": "sv3-sns-017",
    "J'ai perdu ma valise.": "sv-airport-20",
    "Je ne parle pas très bien français.": "sv-immigration-20",
    "Je voudrais payer par carte.": "sv-hotel-20",
    "C'est délicieux, merci.": "sv-restaurant-20",
    "Excusez-moi, vous êtes libre ?": "sv-taxi-21",
    "Je peux payer par téléphone ?": "sv-cafe-21",
    "Vous pouvez me faire un reçu ?": "sv-shopping-21",
    "Je voudrais une consultation.": "sv-hospital-21",
    "Merci beaucoup pour votre aide.": "sv-emergency-20",
    "Je crois que c'est mon siège.": "sv-train-19",
    "Le bus numéro trente part-il d'ici ?": "sv-metro-19",
    "Traversez le pont, puis tournez à droite.": "sv-direction-19",
    "Est-ce que ce médicament rend somnolent ?": "sv-pharmacy-19",
    "J'ai vu l'accident.": "sv-police-19",
    "Quels documents faut-il ?": "sv-bank-19",
    "Pouvez-vous recharger mon forfait ?": "sv-phone-20",
    "Où peut-on louer du matériel de camping ?": "sv-outdoor-19",
    "Avez-vous un plan du site ?": "sv-sights-22",
    "Combien coûte une coupe ?": "sv-errands-19",
    "Elles me font mal aux pieds.": "sv-clothes-19",
    "J'ai une éruption cutanée.": "sv-doctor-25",
    "Auriez-vous une chambre plus grande ?": "sv-hotelstay-19",
    "La voiture a un rayon.": "sv-cardrive-19",
    "Quel est le poids maximum ?": "sv-security-19",
    "Voici mon numéro.": "sv-friends-19",
    "Nous avons besoin de plus de temps.": "sv-work-19",
    "Où se trouve le gymnase ?": "sv-school-19",
    "Il y a des éclairs.": "sv-weather-19",
    "C'est le combien aujourd'hui ?": "sv-time-19",
    "Où se trouve la salle de concert ?": "sv-culture-19",
    "Où louer un vélo ?": "sv-sports-19",
    "Une carafe d'eau, c'est possible ?": "sv-nightlife-19",
    "Le colis est trop grand pour ma boîte aux lettres.": "sv-post-19",
    "Est-ce que le loyer peut être discuté ?": "sv-rent-19",
    "À la tondeuse, s'il vous plaît.": "sv-salon-19",
    "Il faut quel niveau de français pour la naturalisation ?": "sv-admin-19",
    "J'ai réglé la commande en ligne.": "sv-delivery-19",
    "Il faut échanger nos informations.": "sv-accident-19",
    "Je ne veux pas déranger, mais je travaille tôt.": "sv-neighbor-19",
    "Est-ce que je peux lui préparer un panier repas ?": "sv-kids-19",
    "Est-ce que cette bouée est à vous ?": "sv-beach-19",
    "Excusez-moi, je n'ai pas bien compris.": "sv3-business-019",
    "À quelle heure ferme le cabinet ?": "sv3-vet-019",
    "J'ai une allergie à l'huile de noix.": "sv3-spa-019",
    "Je vais mettre l'enveloppe dans la boîte.": "sv3-wedding-019",
    "Combien de temps dure la visite guidée ?": "sv3-church-019",
    "Attention au mur près de l'escalier.": "sv3-moving-018",
    "Une ampoule est grillée.": "sv3-garage-018",
    "La piqûre est-elle douloureuse ?": "sv3-dentist-018",
    "Faut-il des verres anti-lumière bleue ?": "sv3-optician-018",
    "Tu es sur quelle application ?": "sv3-sns-018",
    "Où est le service des bagages perdus ?": "sv-airport-21",
    "Voici mon billet de retour.": "sv-immigration-21",
    "À quelle heure faut-il libérer la chambre ?": "sv-hotel-21",
    "L'addition, s'il vous plaît.": "sv-restaurant-21",
    "Je vais à l'hôtel de la gare.": "sv-taxi-22",
    "Une table pour une personne, s'il vous plaît.": "sv-cafe-22",
    "Je voudrais échanger ceci.": "sv-shopping-22",
    "Où sont les urgences ?": "sv-hospital-22",
    "Pourriez-vous m'aider à porter ma valise ?": "sv-train-20",
    "Combien de temps faut-il pour aller à la plage en bus ?": "sv-metro-20",
    "Au carrefour, prenez à gauche.": "sv-direction-20",
    "Puis-je conduire après l'avoir pris ?": "sv-pharmacy-20",
    "L'accident a eu lieu sur le boulevard.": "sv-police-20",
    "Je suis étranger, est-ce possible ?": "sv-bank-20",
    "Je voudrais un adaptateur de prise.": "sv-phone-21",
    "Combien coûte la location d'un sac de couchage ?": "sv-outdoor-20",
    "Le jardin est-il accessible aux fauteuils ?": "sv-sights-23",
    "Faut-il prendre rendez-vous ?": "sv-errands-20",
    "Combien coûte ce manteau ?": "sv-clothes-20",
    "J'ai des démangeaisons.": "sv-doctor-26",
    "Combien coûte la connexion internet ?": "sv-hotelstay-20",
    "Il y a une rayure sur la portière.": "sv-cardrive-20",
    "Mon bagage mesure trop grand.": "sv-security-20",
    "Écris-moi quand tu veux.": "sv-friends-20",
    "Quelle est la date limite ?": "sv-work-20",
    "Y a-t-il une salle d'ordinateurs ?": "sv-school-20",
    "Le tonnerre gronde.": "sv-weather-20",
    "Nous sommes le douze.": "sv-time-20",
    "On visite le musée aujourd'hui ?": "sv-culture-20",
    "Je voudrais louer un vélo pour deux heures.": "sv-sports-20",
    "Pouvez-vous apporter des cacahuètes ?": "sv-nightlife-20",
    "Pouvez-vous me le garder jusqu'à samedi ?": "sv-post-20",
    "Le bail est de quelle durée ?": "sv-rent-20",
    "Quelle longueur de tondeuse utilisez-vous ?": "sv-salon-20",
    "Je voudrais m'inscrire à la sécurité sociale.": "sv-admin-20",
    "Voici mon numéro de commande.": "sv-delivery-20",
    "Voici mon numéro d'assuré.": "sv-accident-20",
    "Les enfants font du bruit sur le parquet.": "sv-neighbor-20",
    "Mon fils est allergique aux arachides.": "sv-kids-20",
    "Vous gardez un œil sur nos affaires ?": "sv-beach-20",
    "Vous voulez dire que le délai est trop court ?": "sv3-business-020",
    "Je n'aime pas le poisson.": "pt-b-18-ex1",
    "Je n'aime pas attendre.": "pt-b-18-ex2",
    "Il n'y a pas de serviette dans la chambre.": "pt-t-18-ex1",
    "Il n'y a pas de savon dans la chambre.": "pt-t-18-ex2",
    "Merci de me confirmer la date.": "pt-p-18-ex1",
    "Merci de me rappeler avant midi.": "pt-p-18-ex2",
    "Quand est-ce que tu arrives ?": "pt-qu-019-ex1",
    "Quand est-ce que ça finit ?": "pt-qu-019-ex2",
    "Je trouve que c'est dommage.": "pt-op-018-ex1",
    "Je trouve que c'est raisonnable.": "pt-op-018-ex2",
    "D'un coup, tout est devenu noir.": "pt-st-018-ex1",
    "D'un coup, il a couru.": "pt-st-018-ex2",
    "Viens manger à la maison.": "pt-so-018-ex1",
    "Viens avec nous.": "pt-so-018-ex2",
    "Dans l'attente de votre réponse, je vous remercie.": "pt-wo-019-ex1",
    "Dans l'attente de votre retour, cordialement.": "pt-wo-019-ex2",
    "Je suis triste.": "pt-em-018-ex1",
    "Je suis très triste.": "pt-em-018-ex2",
    "Y a-t-il une promotion ?": "pt-sh-019-ex1",
    "Il y a une réduction ?": "pt-sh-019-ex2",
    "J'ai des nausées.": "pt-he-021-ex1",
    "J'ai envie de vomir.": "pt-he-021-ex2",
    "Je vous capte mal.": "pt-ph-017-ex1",
    "Je vous entends très mal.": "pt-ph-017-ex2",
    "Je ne comprends pas le compte courant.": "pt-bn-022-ex1",
    "Je ne comprends pas l'application bancaire.": "pt-bn-022-ex2",
    "Qui s'occupe de le radiateur ?": "pt-ho-022-ex1",
    "Qui s'occupe de le ballon d'eau chaude ?": "pt-ho-022-ex2",
    "Il faut nourrir le chat deux fois par jour.": "pt-pa-022-ex1",
    "Il faut nourrir la tortue deux fois par jour.": "pt-pa-022-ex2",
    "J'ai découvert le tennis cette année.": "pt-sp-022-ex1",
    "J'ai découvert le yoga cette année.": "pt-sp-022-ex2",
    "Je n'aime pas beaucoup la pluie.": "pt-na-022-ex1",
    "Je n'aime pas beaucoup la chaleur.": "pt-na-022-ex2",
    "Je n'ai pas compris l'examen.": "pt-ed-022-ex1",
    "Je n'ai pas compris la bibliothèque.": "pt-ed-022-ex2",
    "Je n'ai toujours pas reçu la commande.": "pt-de-022-ex1",
    "Je n'ai toujours pas reçu le carton.": "pt-de-022-ex2",
    "J'adore Paris.": "pt-b-19-ex1",
    "J'adore lire.": "pt-b-19-ex2",
    "Pouvez-vous appeler un taxi ?": "pt-t-19-ex1",
    "Pouvez-vous garder mon sac ?": "pt-t-19-ex2",
    "Je vous confirme notre rendez-vous de lundi.": "pt-p-19-ex1",
    "Je vous confirme la réservation.": "pt-p-19-ex2",
    "Quand est-ce qu'on mange ?": "pt-qu-020-ex1",
    "Quand est-ce qu'on se voit ?": "pt-qu-020-ex2",
    "Je trouve que tu as raison.": "pt-op-019-ex1",
    "Je trouve que tu as bien fait.": "pt-op-019-ex2",
    "Et là, il est entré.": "pt-st-019-ex1",
    "Et là, j'ai vu le panneau.": "pt-st-019-ex2",
    "Viens avec nous au cinéma.": "pt-so-019-ex1",
    "Viens avec nous voir le match.": "pt-so-019-ex2",
    "Je reste à votre disposition pour toute question.": "pt-wo-020-ex1",
    "Je reste à votre disposition pour un entretien.": "pt-wo-020-ex2",
    "Je suis un peu triste.": "pt-em-019-ex1",
    "Je suis triste aujourd'hui.": "pt-em-019-ex2",
    "Y a-t-il des soldes ?": "pt-sh-020-ex1",
    "Quand commencent les soldes ?": "pt-sh-020-ex2",
    "J'ai vomi.": "pt-he-022-ex1",
    "J'ai vomi toute la nuit.": "pt-he-022-ex2",
    "Tu m'entends ?": "pt-ph-019-ex1",
    "Tu es toujours là ?": "pt-ph-019-ex2",
    "Je ne comprends pas le compte épargne.": "pt-bn-023-ex1",
    "Je ne comprends pas le plafond de paiement.": "pt-bn-023-ex2",
    "Qui s'occupe de la plomberie ?": "pt-ho-023-ex1",
    "Qui s'occupe de l'ascenseur ?": "pt-ho-023-ex2",
    "Il faut nourrir le chiot deux fois par jour.": "pt-pa-023-ex1",
    "Il faut nourrir l'oiseau deux fois par jour.": "pt-pa-023-ex2",
    "J'ai découvert le basket-ball cette année.": "pt-sp-023-ex1",
    "J'ai découvert la musculation cette année.": "pt-sp-023-ex2",
    "Je n'aime pas beaucoup le vent.": "pt-na-023-ex1",
    "Je n'aime pas beaucoup le froid.": "pt-na-023-ex2",
    "Je n'ai pas compris la leçon.": "pt-ed-023-ex1",
    "Je n'ai pas compris le tableau.": "pt-ed-023-ex2",
    "Je n'ai toujours pas reçu la livraison.": "pt-de-023-ex1",
    "Je n'ai toujours pas reçu le bon de livraison.": "pt-de-023-ex2",
    "Je déteste le froid.": "pt-b-20-ex1",
    "Je déteste les embouteillages.": "pt-b-20-ex2",
    "Je peux laisser ma valise ici ?": "pt-t-20-ex1",
    "Je peux laisser mon sac ici ?": "pt-t-20-ex2",
    "Je vous informe que le magasin sera fermé lundi.": "pt-p-20-ex1",
    "Je vous informe que ma demande est urgente.": "pt-p-20-ex2",
    "À quelle heure est-ce que tu finis ?": "pt-qu-022-ex1",
    "À quelle heure est-ce que ça commence ?": "pt-qu-022-ex2",
    "Je ne trouve pas que ce soit juste.": "pt-op-020-ex1",
    "Je ne trouve pas que ce soit utile.": "pt-op-020-ex2",
    "Et puis, tout le monde est parti.": "pt-st-020-ex1",
    "Et puis, le téléphone a sonné.": "pt-st-020-ex2",
    "Tu viens avec nous, j'espère.": "pt-so-020-ex1",
    "Vous venez avec nous, j'espère.": "pt-so-020-ex2",
    "Je demeure à votre disposition.": "pt-wo-022-ex1",
    "Je demeure à votre écoute.": "pt-wo-022-ex2",
    "Ça me rend triste.": "pt-em-020-ex1",
    "Ça me rend triste de partir.": "pt-em-020-ex2",
    "Puis-je avoir une réduction ?": "pt-sh-021-ex1",
    "Vous me faites une réduction ?": "pt-sh-021-ex2",
    "J'ai la diarrhée.": "pt-he-023-ex1",
    "J'ai des problèmes de digestion.": "pt-he-023-ex2",
    "Je te rappelle.": "pt-ph-021-ex1",
    "Je vous rappelle.": "pt-ph-021-ex2",
    "Je ne comprends pas le virement.": "pt-bn-024-ex1",
    "Je ne comprends pas le découvert autorisé.": "pt-bn-024-ex2",
    "Qui s'occupe de la serrure ?": "pt-ho-024-ex1",
    "Qui s'occupe de la minuterie de l'escalier ?": "pt-ho-024-ex2",
    "Il faut nourrir le chaton deux fois par jour.": "pt-pa-024-ex1",
    "Il faut nourrir le poisson rouge deux fois par jour.": "pt-pa-024-ex2",
    "J'ai découvert la natation cette année.": "pt-sp-024-ex1",
    "J'ai découvert la randonnée cette année.": "pt-sp-024-ex2",
    "Je n'aime pas beaucoup la neige.": "pt-na-024-ex1",
    "Je n'aime pas beaucoup la grêle.": "pt-na-024-ex2",
    "Je n'ai pas compris le manuel.": "pt-ed-024-ex1",
    "Je n'ai pas compris l'ordinateur.": "pt-ed-024-ex2",
    "Je n'ai toujours pas reçu l'étiquette.": "pt-de-024-ex1",
    "Je n'ai toujours pas reçu la facture.": "pt-de-024-ex2",
    "Je parle français.": "pt-b-21-ex1",
    "Je parle un peu coréen.": "pt-b-21-ex2",
    "Le dernier métro, c'est à quelle heure ?": "pt-t-22-ex1",
    "Le dernier bus, c'est à quelle heure ?": "pt-t-22-ex2",
    "J'ai bien reçu votre email.": "pt-p-21-ex1",
    "J'ai bien reçu le colis.": "pt-p-21-ex2",
    "À quelle heure est le rendez-vous ?": "pt-qu-023-ex1",
    "À quelle heure est la réunion ?": "pt-qu-023-ex2",
    "Il me semble que c'est correct.": "pt-op-021-ex1",
    "Il me semble que tu oublies un détail.": "pt-op-021-ex2",
    "Et après, il s'est passé quoi ?": "pt-st-021-ex1",
    "Et après, on est partis.": "pt-st-021-ex2",
    "Y a une place pour toi si tu veux.": "pt-so-021-ex1",
    "Il reste une place, si ça te dit.": "pt-so-021-ex2",
    "Je voudrais vérifier le montant.": "pt-wo-023-ex1",
    "Je voudrais vérifier l'horaire.": "pt-wo-023-ex2",
    "Ça me déprime.": "pt-em-021-ex1",
    "Ça me déprime un peu.": "pt-em-021-ex2",
    "Acceptez-vous les cartes ?": "pt-sh-022-ex1",
    "Acceptez-vous les chèques ?": "pt-sh-022-ex2",
    "Je suis constipé.": "pt-he-024-ex1",
    "Je suis constipée.": "pt-he-024-ex2",
    "Je vous rappelle dès que possible.": "pt-ph-022-ex1",
    "Je vous rappelle très vite.": "pt-ph-022-ex2",
    "Je ne comprends pas le prélèvement automatique.": "pt-bn-025-ex1",
    "Je ne comprends pas la carte virtuelle.": "pt-bn-025-ex2",
    "Qui s'occupe de la fenêtre ?": "pt-ho-025-ex1",
    "Qui s'occupe de la porte d'entrée ?": "pt-ho-025-ex2",
    "Il faut nourrir le lapin deux fois par jour.": "pt-pa-025-ex1",
    "Il faut nourrir la perruche deux fois par jour.": "pt-pa-025-ex2",
    "J'ai découvert le vélo cette année.": "pt-sp-025-ex1",
    "J'ai découvert la danse cette année.": "pt-sp-025-ex2",
    "Je n'aime pas beaucoup l'orage.": "pt-na-025-ex1",
    "Je n'aime pas beaucoup la tempête.": "pt-na-025-ex2",
    "Je n'ai pas compris le cahier.": "pt-ed-025-ex1",
    "Je n'ai pas compris la bibliographie.": "pt-ed-025-ex2",
    "Je n'ai toujours pas reçu le suivi.": "pt-de-025-ex1",
    "Je n'ai toujours pas reçu le remboursement.": "pt-de-025-ex2",
    "Tu parles anglais ?": "pt-b-22-ex1",
    "Tu parles espagnol ?": "pt-b-22-ex2",
    "Combien de temps dure la visite ?": "pt-t-23-ex1",
    "Combien de temps pour y aller ?": "pt-t-23-ex2",
    "Faites-moi savoir si vous êtes disponible.": "pt-p-22-ex1",
    "Faites-moi savoir votre décision.": "pt-p-22-ex2",
    "Comment allez-vous ?": "pt-qu-024-ex1",
    "Comment va votre mère ?": "pt-qu-024-ex2",
    "Il me semble que oui.": "pt-op-022-ex1",
    "Oui, il me semble.": "pt-op-022-ex2",
    "Au début, tout allait bien.": "pt-st-022-ex1",
    "Au début, je ne savais pas quoi faire.": "pt-st-022-ex2",
    "Ça t'intéresse de venir ?": "pt-so-022-ex1",
    "Ça t'intéresse de voir ce film ?": "pt-so-022-ex2",
    "Pouvez-vous me confirmer le rendez-vous ?": "pt-wo-024-ex1",
    "Pouvez-vous me confirmer la date ?": "pt-wo-024-ex2",
    "J'ai le moral à zéro.": "pt-em-022-ex1",
    "J'ai le moral au plus bas.": "pt-em-022-ex2",
    "Acceptez-vous la carte bancaire ?": "pt-sh-023-ex1",
    "Vous prenez la carte ?": "pt-sh-023-ex2",
    "Je me suis fait mal au pied.": "pt-he-025-ex1",
    "Je me suis fait mal au dos.": "pt-he-025-ex2",
    "Vous pouvez me rappeler ce soir ?": "pt-ph-023-ex1",
    "Vous pouvez me rappeler plus tard ?": "pt-ph-023-ex2",
    "Comment fonctionne la carte bancaire ?": "pt-bn-031-ex1",
    "Comment fonctionne le code secret ?": "pt-bn-031-ex2",
    "la chaudière ne fonctionne plus.": "pt-ho-031-ex1",
    "le compteur d'électricité ne fonctionne plus.": "pt-ho-031-ex2",
    "Il faut nourrir le furet deux fois par jour.": "pt-pa-031-ex1",
    "Il faut nourrir la poule deux fois par jour.": "pt-pa-031-ex2",
    "J'ai découvert le ski cette année.": "pt-sp-031-ex1",
    "J'ai découvert la boxe cette année.": "pt-sp-031-ex2",
    "Je n'aime pas beaucoup le verglas.": "pt-na-031-ex1",
    "Je n'aime pas beaucoup l'arc-en-ciel.": "pt-na-031-ex2",
    "Je n'ai pas compris le mémoire.": "pt-ed-031-ex1",
    "Je n'ai pas compris l'exercice.": "pt-ed-031-ex2",
    "Je n'ai toujours pas reçu l'échange.": "pt-de-031-ex1",
    "Je n'ai toujours pas reçu l'entrepôt.": "pt-de-031-ex2",
    "Je comprends la question.": "pt-b-23-ex1",
    "Je comprends très bien.": "pt-b-23-ex2",
    "Où est-ce que je peux acheter un ticket ?": "pt-t-24-ex1",
    "Où est-ce que je peux louer un vélo ?": "pt-t-24-ex2",
    "Pourriez-vous me rappeler demain ?": "pt-p-23-ex1",
    "Pourriez-vous me donner votre nom ?": "pt-p-23-ex2",
    "Comment est-ce que tu vas ?": "pt-qu-025-ex1",
    "Comment est-ce qu'on y va ?": "pt-qu-025-ex2",
    "Il me semble que non.": "pt-op-023-ex1",
    "Non, il me semble que non.": "pt-op-023-ex2",
    "Au début, j'ai cru à une blague.": "pt-st-023-ex1",
    "Au début, j'ai pensé qu'il plaisantait.": "pt-st-023-ex2",
    "Ça vous intéresserait de voyager ?": "pt-so-023-ex1",
    "Ça vous intéresserait de venir avec nous ?": "pt-so-023-ex2",
    "Est-ce que vous pouvez me dire si c'est prêt ?": "pt-wo-025-ex1",
    "Est-ce que vous pouvez me dire quand ça commence ?": "pt-wo-025-ex2",
    "Je n'ai pas le moral aujourd'hui.": "pt-em-023-ex1",
    "Je n'ai pas le moral.": "pt-em-023-ex2",
    "Puis-je payer par carte ?": "pt-sh-024-ex1",
    "Je peux payer par carte ?": "pt-sh-024-ex2",
    "Je me suis coupé.": "pt-he-026-ex1",
    "Je me suis coupé le doigt.": "pt-he-026-ex2",
    "Rappelez-moi, s'il vous plaît.": "pt-ph-024-ex1",
    "Rappelez-moi au même numéro.": "pt-ph-024-ex2",
    "Comment fonctionne le compte courant ?": "pt-bn-032-ex1",
    "Comment fonctionne l'application bancaire ?": "pt-bn-032-ex2",
    "le radiateur ne fonctionne plus.": "pt-ho-032-ex1",
    "le ballon d'eau chaude ne fonctionne plus.": "pt-ho-032-ex2",
    "Il faut nourrir le cochon d'Inde deux fois par jour.": "pt-pa-032-ex1",
    "Il faut nourrir le canard deux fois par jour.": "pt-pa-032-ex2",
    "J'ai découvert l'escalade cette année.": "pt-sp-032-ex1",
    "J'ai découvert la gymnastique cette année.": "pt-sp-032-ex2",
    "Je n'aime pas beaucoup la canicule.": "pt-na-032-ex1",
    "Je n'aime pas beaucoup la brume.": "pt-na-032-ex2",
    "Je n'ai pas compris la soutenance.": "pt-ed-032-ex1",
    "Je n'ai pas compris la fiche de révision.": "pt-ed-032-ex2",
    "Je n'ai toujours pas reçu l'adresse.": "pt-de-032-ex1",
    "Je n'ai toujours pas reçu l'article.": "pt-de-032-ex2",
    "Je ne comprends pas.": "pt-b-24-ex1",
    "Je ne comprends pas, désolé.": "pt-b-24-ex2",
    "Est-ce que le musée est ouvert le lundi ?": "pt-t-25-ex1",
    "Est-ce que la pharmacie est ouverte le dimanche ?": "pt-t-25-ex2",
    "Quand seriez-vous disponible pour un entretien ?": "pt-p-24-ex1",
    "Quand seriez-vous disponible cette semaine ?": "pt-p-24-ex2",
    "Comment on dit ça en français ?": "pt-qu-026-ex1",
    "Comment on va à la gare ?": "pt-qu-026-ex2",
    "J'ai l'impression que ça va marcher.": "pt-op-024-ex1",
    "J'ai l'impression qu'il est fâché.": "pt-op-024-ex2",
    "D'abord, j'ai vérifié la porte.": "pt-st-024-ex1",
    "D'abord, j'ai appelé ma mère.": "pt-st-024-ex2",
    "Est-ce que ça t'intéresse de venir ?": "pt-so-024-ex1",
    "Est-ce que ça t'intéresse de goûter ?": "pt-so-024-ex2",
    "J'ai bien reçu votre message.": "pt-wo-026-ex1",
    "J'ai bien reçu le contrat.": "pt-wo-026-ex2",
    "Je me sens seul.": "pt-em-024-ex1",
    "Je me sens seul ce soir.": "pt-em-024-ex2",
    "Puis-je payer en espèces ?": "pt-sh-025-ex1",
    "Je peux payer en liquide ?": "pt-sh-025-ex2",
    "Je me suis brûlé.": "pt-he-027-ex1",
    "Je me suis brûlé la main.": "pt-he-027-ex2",
    "Je vous ai appelé hier.": "pt-ph-025-ex1",
    "Je vous ai appelé trois fois.": "pt-ph-025-ex2",
    "Comment fonctionne le compte épargne ?": "pt-bn-033-ex1",
    "Comment fonctionne le plafond de paiement ?": "pt-bn-033-ex2",
    "la plomberie ne fonctionne plus.": "pt-ho-033-ex1",
    "l'ascenseur ne fonctionne plus.": "pt-ho-033-ex2",
    "Il faut nourrir la souris deux fois par jour.": "pt-pa-033-ex1",
    "Il faut nourrir le mouton deux fois par jour.": "pt-pa-033-ex2",
    "J'ai découvert le badminton cette année.": "pt-sp-033-ex1",
    "J'ai découvert le golf cette année.": "pt-sp-033-ex2",
    "Je n'aime pas beaucoup l'averse.": "pt-na-033-ex1",
    "Je n'aime pas beaucoup le givre.": "pt-na-033-ex2",
    "Je n'ai pas compris le diplôme.": "pt-ed-033-ex1",
    "Je n'ai pas compris le résumé.": "pt-ed-033-ex2",
    "Je n'ai toujours pas reçu le numéro de commande.": "pt-de-033-ex1",
    "Je n'ai toujours pas reçu le produit.": "pt-de-033-ex2",
    "Comment dit-on « merci » en français ?": "pt-b-25-ex1",
    "Comment dit-on « gare » en anglais ?": "pt-b-25-ex2",
    "Je n'ai pas de liquide.": "pt-t-26-ex1",
    "Je n'ai pas de carte bancaire.": "pt-t-26-ex2",
    "Est-ce que mardi à dix heures vous conviendrait ?": "pt-p-25-ex1",
    "Est-ce que jeudi vous conviendrait ?": "pt-p-25-ex2",
    "Comment ça se prononce ?": "pt-qu-027-ex1",
    "Comment se prononce ce mot ?": "pt-qu-027-ex2",
    "J'ai l'impression que c'est grave.": "pt-op-025-ex1",
    "J'ai l'impression que c'est simple.": "pt-op-025-ex2",
    "Ensuite, j'ai fermé la fenêtre.": "pt-st-025-ex1",
    "Ensuite, j'ai pris mon sac.": "pt-st-025-ex2",
    "Je te propose un café.": "pt-so-025-ex1",
    "Je te propose un resto sympa.": "pt-so-025-ex2",
    "Je vous remercie pour votre réponse rapide.": "pt-wo-027-ex1",
    "Je vous remercie pour votre aide.": "pt-wo-027-ex2",
    "Je me sens seule.": "pt-em-025-ex1",
    "Je me sens un peu seule.": "pt-em-025-ex2",
    "Je paie par carte.": "pt-sh-026-ex1",
    "Je paie en espèces.": "pt-sh-026-ex2",
    "Je me suis brûlée.": "pt-he-028-ex1",
    "Je me suis brûlée avec de l'eau chaude.": "pt-he-028-ex2",
    "J'ai un appel manqué.": "pt-ph-026-ex1",
    "Quelqu'un m'a appelé.": "pt-ph-026-ex2",
    "Comment fonctionne le virement ?": "pt-bn-034-ex1",
    "Comment fonctionne le découvert autorisé ?": "pt-bn-034-ex2",
    "la serrure ne fonctionne plus.": "pt-ho-034-ex1",
    "la minuterie de l'escalier ne fonctionne plus.": "pt-ho-034-ex2",
    "Il faut nourrir le canari deux fois par jour.": "pt-pa-034-ex1",
    "Il faut nourrir la chèvre deux fois par jour.": "pt-pa-034-ex2",
    "J'ai découvert le volley-ball cette année.": "pt-sp-034-ex1",
    "J'ai découvert l'aviron cette année.": "pt-sp-034-ex2",
    "Je n'aime pas beaucoup la brise.": "pt-na-034-ex1",
    "Je n'aime pas beaucoup la sécheresse.": "pt-na-034-ex2",
    "Je n'ai pas compris l'emploi du temps.": "pt-ed-034-ex1",
    "Je n'ai pas compris la copie.": "pt-ed-034-ex2",
    "Je n'ai toujours pas reçu le délai.": "pt-de-034-ex1",
    "Je n'ai toujours pas reçu la boîte.": "pt-de-034-ex2",
    "Qu'est-ce que c'est ?": "pt-b-26-ex1",
    "Qu'est-ce que c'est que ça ?": "pt-b-26-ex2",
    "Je cherche un distributeur.": "pt-t-28-ex1",
    "Je cherche la plage.": "pt-t-28-ex2",
    "Je vais vérifier mon emploi du temps.": "pt-p-26-ex1",
    "Je vais vérifier le prix.": "pt-p-26-ex2",
    "Combien de personnes ?": "pt-qu-029-ex1",
    "Combien de chambres avez-vous ?": "pt-qu-029-ex2",
    "À ce qu'il paraît, il a démissionné.": "pt-op-026-ex1",
    "À ce qu'il paraît, c'est fermé.": "pt-op-026-ex2",
    "Puis j'ai cherché les clés.": "pt-st-026-ex1",
    "Puis j'ai appelé un taxi.": "pt-st-026-ex2",
    "Je te propose de sortir.": "pt-so-026-ex1",
    "Je te propose de l'essayer.": "pt-so-026-ex2",
    "Je vous remercie de m'avoir répondu.": "pt-wo-028-ex1",
    "Je vous remercie de votre patience.": "pt-wo-028-ex2",
    "Je suis déçu.": "pt-em-026-ex1",
    "Je suis vraiment déçu.": "pt-em-026-ex2",
    "Puis-je payer sans contact ?": "pt-sh-027-ex1",
    "On peut payer sans contact ?": "pt-sh-027-ex2",
    "Je suis tombé.": "pt-he-029-ex1",
    "Je suis tombée.": "pt-he-029-ex2",
    "Qui m'a appelé ?": "pt-ph-027-ex1",
    "C'est qui qui a appelé ?": "pt-ph-027-ex2",
    "Comment fonctionne le prélèvement automatique ?": "pt-bn-035-ex1",
    "Comment fonctionne la carte virtuelle ?": "pt-bn-035-ex2",
    "la fenêtre ne fonctionne plus.": "pt-ho-035-ex1",
    "la porte d'entrée ne fonctionne plus.": "pt-ho-035-ex2",
    "Il faut nourrir le poney deux fois par jour.": "pt-pa-035-ex1",
    "Il faut nourrir l'âne deux fois par jour.": "pt-pa-035-ex2",
    "J'ai découvert le rugby cette année.": "pt-sp-035-ex1",
    "J'ai découvert le skateboard cette année.": "pt-sp-035-ex2",
    "Je n'aime pas beaucoup le gel.": "pt-na-035-ex1",
    "Je n'aime pas beaucoup l'inondation.": "pt-na-035-ex2",
    "Je n'ai pas compris le devoir.": "pt-ed-035-ex1",
    "Je n'ai pas compris l'étudiant.": "pt-ed-035-ex2",
    "Je n'ai toujours pas reçu le livreur.": "pt-de-035-ex1",
    "Je n'ai toujours pas reçu le sac.": "pt-de-035-ex2",
    "Qui est-ce ?": "pt-b-27-ex1",
    "Qui est-ce qui appelle ?": "pt-b-27-ex2",
    "Où se trouve l'aéroport ?": "pt-t-29-ex1",
    "Où se trouve l'arrêt de bus ?": "pt-t-29-ex2",
    "Je vous tiens au courant demain.": "pt-p-27-ex1",
    "Je vous tiens au courant dès que possible.": "pt-p-27-ex2",
    "Pourquoi tu ris ?": "pt-qu-032-ex1",
    "Pourquoi est-ce que tu pleures ?": "pt-qu-032-ex2",
    "Je suis sûr que tu vas réussir.": "pt-op-027-ex1",
    "Je suis sûr que c'est la bonne adresse.": "pt-op-027-ex2",
    "Après ça, j'ai dormi.": "pt-st-027-ex1",
    "Après ça, j'ai tout raconté.": "pt-st-027-ex2",
    "Je vous propose de commencer.": "pt-so-027-ex1",
    "Je vous propose de discuter.": "pt-so-027-ex2",
    "Merci pour votre retour.": "pt-wo-029-ex1",
    "Merci pour ce retour précis.": "pt-wo-029-ex2",
    "Je suis déçue.": "pt-em-027-ex1",
    "Je suis très déçue.": "pt-em-027-ex2",
    "Puis-je payer en plusieurs fois ?": "pt-sh-028-ex1",
    "Vous acceptez le paiement en trois fois ?": "pt-sh-028-ex2",
    "Je suis tombé dans les escaliers.": "pt-he-030-ex1",
    "Je suis tombé de vélo.": "pt-he-030-ex2",
    "Je n'ai pas reçu votre appel.": "pt-ph-028-ex1",
    "Je n'ai pas vu votre appel.": "pt-ph-028-ex2",
    "Pouvez-vous m'expliquer la carte bancaire ?": "pt-bn-041-ex1",
    "Pouvez-vous m'expliquer le code secret ?": "pt-bn-041-ex2",
    "la chaudière fait un bruit bizarre.": "pt-ho-041-ex1",
    "le compteur d'électricité fait un bruit bizarre.": "pt-ho-041-ex2",
    "Vous avez le chien depuis quand ?": "pt-pa-041-ex1",
    "Vous avez le hamster depuis quand ?": "pt-pa-041-ex2",
    "Mon fils adore le football.": "pt-sp-041-ex1",
    "Mon fils adore le jogging.": "pt-sp-041-ex2",
    "La météo prévoit le soleil ce soir.": "pt-na-041-ex1",
    "La météo prévoit le brouillard ce soir.": "pt-na-041-ex2",
    "Je dois rendre le cours demain.": "pt-ed-041-ex1",
    "Je dois rendre le dictionnaire demain.": "pt-ed-041-ex2",
    "Où se trouve le colis ?": "pt-de-041-ex1",
    "Où se trouve le point relais ?": "pt-de-041-ex2",
    "Où est la gare ?": "pt-b-28-ex1",
    "Où est mon billet ?": "pt-b-28-ex2",
    "C'est en face de la gare.": "pt-t-30-ex1",
    "C'est au bout de la rue.": "pt-t-30-ex2",
    "Je vous enverrai le contrat demain.": "pt-p-28-ex1",
    "Je vous enverrai les photos par email.": "pt-p-28-ex2",
    "Pourquoi est-ce que tu es en retard ?": "pt-qu-033-ex1",
    "Pourquoi est-ce que le magasin ferme ?": "pt-qu-033-ex2",
    "Je suis sûr et certain que c'est vrai.": "pt-op-028-ex1",
    "Je suis sûr et certain de l'avoir vu.": "pt-op-028-ex2",
    "À la fin, j'ai accepté.": "pt-st-028-ex1",
    "À la fin, j'ai tout compris.": "pt-st-028-ex2",
    "On pourrait aller au musée un de ces jours ?": "pt-so-028-ex1",
    "On pourrait boire un café un de ces jours ?": "pt-so-028-ex2",
    "Je vous envoie ci-joint le devis.": "pt-wo-030-ex1",
    "Je vous envoie ci-joint les documents demandés.": "pt-wo-030-ex2",
    "Je suis déçu du résultat.": "pt-em-028-ex1",
    "Je suis déçu de la réponse.": "pt-em-028-ex2",
    "Je paie avec mon téléphone.": "pt-sh-029-ex1",
    "Le paiement par téléphone est accepté ?": "pt-sh-029-ex2",
    "Je me suis tordu la cheville.": "pt-he-031-ex1",
    "Je me suis fait une entorse.": "pt-he-031-ex2",
    "Le numéro que vous avez composé n'est pas attribué.": "pt-ph-029-ex1",
    "Le numéro n'existe pas.": "pt-ph-029-ex2",
    "Pouvez-vous m'expliquer le compte courant ?": "pt-bn-042-ex1",
    "Pouvez-vous m'expliquer l'application bancaire ?": "pt-bn-042-ex2",
    "le radiateur fait un bruit bizarre.": "pt-ho-042-ex1",
    "le ballon d'eau chaude fait un bruit bizarre.": "pt-ho-042-ex2",
    "Vous avez le chat depuis quand ?": "pt-pa-042-ex1",
    "Vous avez la tortue depuis quand ?": "pt-pa-042-ex2",
    "Mon fils adore le tennis.": "pt-sp-042-ex1",
    "Mon fils adore le yoga.": "pt-sp-042-ex2",
    "La météo prévoit la pluie ce soir.": "pt-na-042-ex1",
    "La météo prévoit la chaleur ce soir.": "pt-na-042-ex2",
    "Je dois rendre l'examen demain.": "pt-ed-042-ex1",
    "Je dois rendre la bibliothèque demain.": "pt-ed-042-ex2",
    "Où se trouve la commande ?": "pt-de-042-ex1",
    "Où se trouve le carton ?": "pt-de-042-ex2",
    "Où sont les toilettes ?": "pt-b-29-ex1",
    "Où sont mes clés ?": "pt-b-29-ex2",
    "Il y a une pharmacie près d'ici ?": "pt-t-31-ex1",
    "Il y a un restaurant ouvert près d'ici ?": "pt-t-31-ex2",
    "J'ai une question à propos du contrat.": "pt-p-29-ex1",
    "J'ai une question à propos de la livraison.": "pt-p-29-ex2",
    "Pourquoi partez-vous si tôt ?": "pt-qu-034-ex1",
    "Pourquoi ne m'as-tu pas appelé ?": "pt-qu-034-ex2",
    "Je suis convaincu que c'est une bonne idée.": "pt-op-029-ex1",
    "Je suis convaincu que ça vaut le coup.": "pt-op-029-ex2",
    "Le lendemain, j'ai téléphoné.": "pt-st-029-ex1",
    "Le lendemain, on est repartis.": "pt-st-029-ex2",
    "Ça serait sympa de sortir.": "pt-so-029-ex1",
    "Ça serait sympa de se revoir.": "pt-so-029-ex2",
    "Veuillez trouver ci-joint ma candidature.": "pt-wo-031-ex1",
    "Veuillez trouver ci-joint la facture.": "pt-wo-031-ex2",
    "Quelle déception !": "pt-em-029-ex1",
    "C'est une grosse déception.": "pt-em-029-ex2",
    "Vous pouvez me faire de la monnaie ?": "pt-sh-031-ex1",
    "Pouvez-vous me changer un billet ?": "pt-sh-031-ex2",
    "Je me suis cassé le bras.": "pt-he-032-ex1",
    "Je me suis cassé le poignet.": "pt-he-032-ex2",
    "Je me suis trompé de numéro.": "pt-ph-030-ex1",
    "Désolé, mauvaise ligne.": "pt-ph-030-ex2",
    "Pouvez-vous m'expliquer le compte épargne ?": "pt-bn-043-ex1",
    "Pouvez-vous m'expliquer le plafond de paiement ?": "pt-bn-043-ex2",
    "la plomberie fait un bruit bizarre.": "pt-ho-043-ex1",
    "l'ascenseur fait un bruit bizarre.": "pt-ho-043-ex2",
    "Vous avez le chiot depuis quand ?": "pt-pa-043-ex1",
    "Vous avez l'oiseau depuis quand ?": "pt-pa-043-ex2",
    "Mon fils adore le basket-ball.": "pt-sp-043-ex1",
    "Mon fils adore la musculation.": "pt-sp-043-ex2",
    "La météo prévoit le vent ce soir.": "pt-na-043-ex1",
    "La météo prévoit le froid ce soir.": "pt-na-043-ex2",
    "Je dois rendre la leçon demain.": "pt-ed-043-ex1",
    "Je dois rendre le tableau demain.": "pt-ed-043-ex2",
    "Où se trouve la livraison ?": "pt-de-043-ex1",
    "Où se trouve le bon de livraison ?": "pt-de-043-ex2",
    "Quand est le départ ?": "pt-b-30-ex1",
    "Quand tu arrives ?": "pt-b-30-ex2",
    "Je voudrais le plat du jour, s'il vous plaît.": "pt-t-32-ex1",
    "Je voudrais la soupe à l'oignon, s'il vous plaît.": "pt-t-32-ex2",
    "Pourriez-vous clarifier le prix ?": "pt-p-30-ex1",
    "Pourriez-vous clarifier la date limite ?": "pt-p-30-ex2",
    "Parce que j'ai oublié mon portefeuille.": "pt-qu-035-ex1",
    "Parce que le bus était en retard.": "pt-qu-035-ex2",
    "Je suis persuadé que tout va bien se passer.": "pt-op-030-ex1",
    "Je suis persuadé qu'il dit la vérité.": "pt-op-030-ex2",
    "Ce jour-là, j'ai rencontré ma femme.": "pt-st-030-ex1",
    "Ce jour-là, j'ai tout raté.": "pt-st-030-ex2",
    "Ça serait sympa, tu ne trouves pas ?": "pt-so-030-ex1",
    "Ça serait sympa, non ?": "pt-so-030-ex2",
    "Ci-joint le rapport.": "pt-wo-032-ex1",
    "Ci-joint mon CV.": "pt-wo-032-ex2",
    "Je suis fâché.": "pt-em-030-ex1",
    "Je suis un peu fâché.": "pt-em-030-ex2",
    "Gardez la monnaie.": "pt-sh-032-ex1",
    "C'est pour vous.": "pt-sh-032-ex2",
    "Ça saigne.": "pt-he-034-ex1",
    "Ça saigne beaucoup.": "pt-he-034-ex2",
    "Désolé de vous déranger.": "pt-ph-031-ex1",
    "Excusez-moi de vous appeler si tard.": "pt-ph-031-ex2",
    "Pouvez-vous m'expliquer le virement ?": "pt-bn-044-ex1",
    "Pouvez-vous m'expliquer le découvert autorisé ?": "pt-bn-044-ex2",
    "la serrure fait un bruit bizarre.": "pt-ho-044-ex1",
    "la minuterie de l'escalier fait un bruit bizarre.": "pt-ho-044-ex2",
    "Vous avez le chaton depuis quand ?": "pt-pa-044-ex1",
    "Vous avez le poisson rouge depuis quand ?": "pt-pa-044-ex2",
    "Mon fils adore la natation.": "pt-sp-044-ex1",
    "Mon fils adore la randonnée.": "pt-sp-044-ex2",
    "La météo prévoit la neige ce soir.": "pt-na-044-ex1",
    "La météo prévoit la grêle ce soir.": "pt-na-044-ex2",
    "Je dois rendre le manuel demain.": "pt-ed-044-ex1",
    "Je dois rendre l'ordinateur demain.": "pt-ed-044-ex2",
    "Où se trouve l'étiquette ?": "pt-de-044-ex1",
    "Où se trouve la facture ?": "pt-de-044-ex2",
    "Pourquoi tu es triste ?": "pt-b-31-ex1",
    "Pourquoi c'est fermé ?": "pt-b-31-ex2",
    "Qu'est-ce que vous me conseillez ?": "pt-t-33-ex1",
    "Qu'est-ce que vous me conseillez comme vin ?": "pt-t-33-ex2",
    "Je pense que cette idée est intéressante.": "pt-p-31-ex1",
    "Je pense que nous pouvons faire mieux.": "pt-p-31-ex2",
    "Tu as un rire contagieux.": "rz-cute-11",
    "J'adore quand tu racontes des histoires.": "rz-cute-12",
    "Tu rends les choses simples plus belles.": "rz-cute-13",
    "Ton regard me fait oublier le reste.": "rz-cute-14",
    "Tu es encore plus mignon en pyjama.": "rz-cute-15",
    "Je pourrais t'écouter parler pendant des heures.": "rz-cute-16",
    "Tu tiens bien mieux que tu ne le crois.": "rz-cute-17",
    "Ton rire est ma chanson préférée.": "rz-cute-18",
    "J'aime tes petits gestes attentionnés.": "rz-cute-19",
    "T'es mon rayon de soleil du matin.": "rz-cute-20",
    "Tu es la personne la plus douce que je connaisse.": "rz-cute-21",
    "Avec toi, le temps passe trop vite.": "rz-cute-22",
    "Tu as un cœur en or.": "rz-cute-23",
    "Tu sais toujours quoi dire pour me rassurer.": "rz-cute-24",
    "Ta présence me suffit pour être heureux.": "rz-cute-25",
    "Nos mains s'emboîtent parfaitement.": "rz-cute-26",
    "Tu es mon endroit préféré.": "rz-cute-27",
    "J'aime la façon dont tu prends soin des autres.": "rz-cute-28",
    "Tu me fais sourire sans rien faire.": "rz-cute-29",
    "T'as un sourire qui donne envie de sourire.": "rz-cute-30",
    "J'aime ton enthousiasme pour les petites choses.": "rz-cute-31",
    "On forme une belle équipe tous les deux.": "rz-cute-32",
    "Tu es ma personne préférée sur cette Terre.": "rz-cute-33",
    "Je suis toujours heureux de te retrouver.": "rz-cute-34",
    "On va boire un verre pour fêter ça ?": "rz-smooth-11",
    "Tu me montres ton endroit préféré dans la ville ?": "rz-smooth-12",
    "Je te paie le dessert si tu me racontes ton meilleur voyage.": "rz-smooth-13",
    "T'as une heure pour un café ?": "rz-smooth-14",
    "On finit cette discussion au téléphone ce soir ?": "rz-smooth-15",
    "Tu me donnes ton avis sur ce restaurant ?": "rz-smooth-16",
    "Je connais un bar sympa, tu viens ?": "rz-smooth-17",
    "Tu fais quoi demain soir ?": "rz-smooth-18",
    "On se voit en vrai, sinon on va finir par se parler qu'en ligne.": "rz-smooth-19",
    "T'as déjà mangé à cet endroit ? On y va ensemble.": "rz-smooth-20",
    "Tu me passes ton numéro ? Je t'envoie le lien.": "rz-smooth-21",
    "Je vais au cinéma, tu veux venir ?": "rz-smooth-22",
    "On se retrouve à huit heures devant le café ?": "rz-smooth-23",
    "J'aimerais bien te revoir sans la foule autour.": "rz-smooth-24",
    "Tu es libre pour un brunch dimanche ?": "rz-smooth-25",
    "On prend un dernier verre avant que tu partes ?": "rz-smooth-26",
    "Ce sera plus sympa à deux, tu ne crois pas ?": "rz-smooth-27",
    "Je te propose un dîner, ma carte est bonne.": "rz-smooth-28",
    "On marche jusqu'à la gare ensemble ?": "rz-smooth-29",
    "Tu me fais decouvrir ta playlist préférée autour d'un café ?": "rz-smooth-30",
    "Je t'envoie mon adresse, tu passes quand ?": "rz-smooth-31",
    "On se cale ça pour jeudi ?": "rz-smooth-32",
    "Je te dois un dîner, quand ça t'arrange ?": "rz-smooth-33",
    "Votre présence a illuminé cette soirée.": "rz-classy-11",
    "Vous avez une culture remarquable.": "rz-classy-12",
    "J'aimerais beaucoup vous inviter à dîner.": "rz-classy-13",
    "Ce serait un honneur de vous revoir.": "rz-classy-14",
    "Vous avez une voix très agréable.": "rz-classy-15",
    "Votre élégance est toute naturelle.": "rz-classy-16",
    "J'ai rarement rencontré quelqu'un d'aussi attentionné.": "rz-classy-17",
    "Vous avez une façon très élégante de voir les choses.": "rz-classy-18",
    "Permettez-moi de vous offrir un verre.": "rz-classy-19",
    "Puis-je vous raccompagner ?": "rz-classy-20",
    "Vous êtes d'une compagnie très agréable.": "rz-classy-21",
    "Votre travail mérite d'être reconnu.": "rz-classy-22",
    "J'ai été très touché par ce que vous avez dit.": "rz-classy-23",
    "Ce serait un plaisir de vous connaître davantage.": "rz-classy-24",
    "Vous avez un sourire très élégant.": "rz-classy-25",
    "Je me permets de vous souhaiter une excellente soirée.": "rz-classy-26",
    "Votre parcours est véritablement impressionnant.": "rz-classy-27",
    "J'aimerais poursuivre cette conversation autour d'un café.": "rz-classy-28",
    "Vous avez un talent certain pour les mots.": "rz-classy-29",
    "Votre regard a quelque chose de très expressif.": "rz-classy-30",
    "Je serais enchanté de vous revoir la semaine prochaine.": "rz-classy-31",
    "Vous avez apporté une belle énergie à cette réunion.": "rz-classy-32",
    "Je vous remercie pour cette conversation enrichissante.": "rz-classy-33",
    "Où puis-je prendre un taxi ?": "sv-airport-22",
    "J'ai une assurance voyage.": "sv-immigration-22",
    "Puis-je avoir un reçu ?": "sv-hotel-22",
    "Je voudrais un dessert.": "sv-restaurant-24",
    "On peut passer par le centre ?": "sv-taxi-23",
    "Je peux m'asseoir ici ?": "sv-cafe-23",
    "Je voudrais un remboursement.": "sv-shopping-23",
    "Appelez une ambulance, s'il vous plaît.": "sv-hospital-23",
    "Où se trouve la consigne ?": "sv-train-21",
    "Ce bus va-t-il jusqu'à la gare routière ?": "sv-metro-21",
    "Au rond-point, prenez la deuxième sortie.": "sv-direction-21",
    "Est-ce que je peux boire de l'alcool avec ce traitement ?": "sv-pharmacy-21",
    "La voiture a pris la fuite.": "sv-police-21",
    "Combien coûte la tenue de compte ?": "sv-bank-21",
    "Avez-vous un chargeur universel ?": "sv-phone-22",
    "Le refuge est-il ouvert cette nuit ?": "sv-outdoor-21",
    "Y a-t-il un ascenseur ?": "sv-sights-24",
    "Juste un peu plus court, s'il vous plaît.": "sv-errands-21",
    "Est-ce qu'il est en coton ?": "sv-clothes-21",
    "J'ai une piqûre d'insecte.": "sv-doctor-27",
    "Le petit-déjeuner est-il servi en chambre ?": "sv-hotelstay-21",
    "Le réservoir est vide.": "sv-cardrive-21",
    "Je voudrais enregistrer ce bagage.": "sv-security-21",
    "On reste en contact ?": "sv-friends-21",
    "La date limite est vendredi.": "sv-work-21",
    "Quel est le code du Wi-Fi ?": "sv-school-21",
    "Il y a une tempête.": "sv-weather-21",
    "Quel mois sommes-nous ?": "sv-time-21",
    "Le musée est-il intéressant ?": "sv-culture-21",
    "Combien coûte la journée ?": "sv-sports-21",
    "On peut avoir la carte des boissons ?": "sv-nightlife-21",
    "Combien de temps gardez-vous les colis en souffrance ?": "sv-post-21",
    "Est-ce que c'est un bail meublé d'un an ?": "sv-rent-21",
    "Est-ce que ça repousse vite ?": "sv-salon-21",
    "Je voudrais demander la carte vitale.": "sv-admin-21",
    "Combien de temps faudra-t-il attendre ?": "sv-delivery-21",
    "Quelle est votre compagnie d'assurance ?": "sv-accident-21",
    "Vous pourriez mettre un tapis, s'il vous plaît ?": "sv-neighbor-21",
    "Elle ne mange pas de porc.": "sv-kids-21",
    "Où est le poste de secours le plus proche ?": "sv-beach-21",
    "Je vais vérifier et revenir vers vous.": "sv3-business-021",
    "Est-ce que vous soignez aussi les lapins ?": "sv3-vet-020",
    "Quelle huile utilisez-vous ?": "sv3-spa-020",
    "Où dépose-t-on les cadeaux ?": "sv3-wedding-020",
    "Y a-t-il un audioguide en français ?": "sv3-church-020",
    "Ne rayez pas le parquet.": "sv3-moving-019",
    "Le clignotant gauche ne marche plus.": "sv3-garage-019",
    "J'ai peur du dentiste.": "sv3-dentist-019",
    "Je porte des lentilles.": "sv3-optician-019",
    "Je te suis, tu peux me suivre aussi ?": "sv3-sns-019",
    "Y a-t-il un train pour le centre-ville ?": "sv-airport-24",
    "Je suis arrivé par le vol de Séoul.": "sv-immigration-23",
    "Puis-je avoir une couverture supplémentaire ?": "sv-hotel-23",
    "Qu'est-ce que vous avez comme dessert ?": "sv-restaurant-25",
    "Il y a beaucoup de circulation aujourd'hui.": "sv-taxi-24",
    "C'est très bon, merci.": "sv-cafe-24",
    "Il y a une erreur sur le ticket.": "sv-shopping-24",
    "J'ai besoin d'un interprète.": "sv-hospital-24",
    "Je voudrais laisser mon bagage à la consigne.": "sv-train-22",
    "Où puis-je acheter un ticket de bus ?": "sv-metro-22",
    "C'est à dix minutes à pied.": "sv-direction-22",
    "Combien de temps puis-je le prendre ?": "sv-pharmacy-22",
    "Voici le numéro de la plaque.": "sv-police-22",
    "Y a-t-il des frais bancaires ?": "sv-bank-22",
    "Puis-je emprunter un chargeur ?": "sv-phone-23",
    "Pouvons-nous dormir au refuge ?": "sv-outdoor-22",
    "Puis-je visiter la cathédrale sans billet ?": "sv-sights-25",
    "Plus court sur les côtés.": "sv-errands-22",
    "Est-ce que c'est du cuir ?": "sv-clothes-22",
    "Je suis tombé dans l'escalier.": "sv-doctor-32",
    "Puis-je commander un dîner en chambre ?": "sv-hotelstay-22",
    "Où est la station-service la plus proche ?": "sv-cardrive-22",
    "Puis-je garder ce sac à main ?": "sv-security-22",
    "Je t'envoie un message demain.": "sv-friends-22",
    "Pouvons-nous avoir une extension ?": "sv-work-22",
    "Puis-je imprimer mes devoirs ?": "sv-school-22",
    "Il tombe des cordes.": "sv-weather-22",
    "Nous sommes en mai.": "sv-time-22",
    "Quelles sont les heures d'ouverture ?": "sv-culture-22",
    "Faut-il laisser une pièce d'identité ?": "sv-sports-22",
    "Vous avez des planches à partager ?": "sv-nightlife-22",
    "Je voudrais faire réexpédier mon courrier.": "sv-post-22",
    "Quels documents faut-il pour le dossier ?": "sv-rent-22",
    "Je voudrais une coloration.": "sv-salon-22",
    "Mon dossier de carte vitale est incomplet.": "sv-admin-22",
    "Ma commande n'est toujours pas arrivée.": "sv-delivery-22",
    "Mon assurance est au tiers.": "sv-accident-22",
    "Le chien aboie toute la nuit.": "sv-neighbor-22",
    "Elle est végétarienne depuis l'an dernier.": "sv-kids-22",
    "J'ai une crampe à la jambe !": "sv-beach-22",
    "Nous vous enverrons un devis demain.": "sv3-business-022",
    "Mon chien a peur du bruit, il tremble.": "sv3-vet-021",
    "Faut-il se déshabiller complètement ?": "sv3-spa-021",
    "Le marié est-il prêt ?": "sv3-wedding-021",
    "La visite commence à quelle porte ?": "sv3-church-021",
    "Nous avons loué une camionnette.": "sv3-moving-020",
    "Pouvez-vous remplacer l'ampoule ?": "sv3-garage-020",
    "Pouvez-vous y aller doucement ?": "sv3-dentist-020",
    "Je voudrais essayer des lentilles journalières.": "sv3-optician-020",
    "Je t'ai envoyé une demande.": "sv3-sns-020",
    "Combien coûte le billet de train pour Paris ?": "sv-airport-25",
    "Je suis déjà venu en France.": "sv-immigration-24",
    "Puis-je avoir un oreiller ?": "sv-hotel-24",
    "Je voudrais un plateau à emporter.": "sv-restaurant-26",
    "Merci, gardez la monnaie.": "sv-taxi-25",
    "Je peux payer, s'il vous plaît ?": "sv-cafe-25",
    "J'ai gardé le ticket.": "sv-shopping-25",
    "Merci, docteur.": "sv-hospital-25",
    "Le train pour Paris est-il direct ?": "sv-train-23",
    "Faut-il valider son ticket à chaque changement ?": "sv-metro-23",
    "C'est à deux pas d'ici.": "sv-direction-23",
    "Y a-t-il des effets secondaires ?": "sv-pharmacy-23",
    "J'ai été témoin d'une bagarre.": "sv-police-23",
    "Pouvez-vous débloquer ma carte ?": "sv-bank-23",
    "Où puis-je recharger mon téléphone ?": "sv-phone-24",
    "Faut-il réserver au refuge ?": "sv-outdoor-23",
    "Combien de temps pour visiter le Louvre ?": "sv-sights-26",
    "Coupez les pointes, s'il vous plaît.": "sv-errands-23",
    "Est-ce que je peux le laver en machine ?": "sv-clothes-23",
    "J'ai perdu connaissance.": "sv-doctor-33",
    "À quelle heure le restaurant ferme-t-il ?": "sv-hotelstay-23",
    "Faites le plein sans plomb, s'il vous plaît.": "sv-cardrive-23",
    "Où est l'enregistrement pour mon vol ?": "sv-security-23",
    "Tu as un compte sur les réseaux ?": "sv-friends-23",
    "Je dois partir plus tôt aujourd'hui.": "sv-work-23",
    "Où est le tableau d'affichage ?": "sv-school-23",
    "C'est une averse.": "sv-weather-23",
    "Quelle est la date de votre arrivée ?": "sv-time-23",
    "Y a-t-il une exposition temporaire ?": "sv-culture-23",
    "Où est le court de tennis ?": "sv-sports-23",
    "Qu'est-ce que c'est, le plat du jour ?": "sv-nightlife-23",
    "J'ai changé d'adresse, comment faire suivre mon courrier ?": "sv-post-23",
    "Quand est-ce que le bail commence ?": "sv-rent-32",
    "Quelle couleur me conseillez-vous ?": "sv-salon-23",
    "Je n'ai pas reçu ma carte vitale.": "sv-admin-23",
    "Le livreur a appelé mais je n'ai pas répondu.": "sv-delivery-23",
    "Mon assurance est tous risques.": "sv-accident-23",
    "Votre chien est-il descendu dans la cour ?": "sv-neighbor-23",
    "Est-ce que le menu est affiché à l'entrée ?": "sv-kids-23",
    "Sortez de l'eau, il y a du courant.": "sv-beach-23",
    "Voici notre meilleure offre.": "sv3-business-023",
    "Il est vacciné contre la rage.": "sv3-vet-022",
    "Où puis-je me changer ?": "sv3-spa-022",
    "La mariée arrive dans cinq minutes.": "sv3-wedding-022",
    "Combien coûte la visite des tours ?": "sv3-church-022",
    "Le loueur demande un permis depuis deux ans.": "sv3-moving-021",
    "Je voudrais faire la vidange.": "sv3-garage-021",
    "Je voudrais un blanchiment.": "sv3-dentist-021",
    "Combien coûte une boîte de lentilles ?": "sv3-optician-021",
    "Tu as vu ma story ?": "sv3-sns-021",
    "Où est le distributeur automatique ?": "sv-airport-26",
    "Merci, bonne journée.": "sv-immigration-25",
    "L'ascenseur ne marche pas.": "sv-hotel-25",
    "C'est pour une réservation au nom de Park.": "sv-restaurant-27",
    "Où est la caisse ?": "sv-shopping-26",
    "Faut-il changer de train ?": "sv-train-24",
    "Le bus est-il complet ?": "sv-metro-24",
    "C'est un peu plus loin.": "sv-direction-24",
    "Je préfère quelque chose de naturel.": "sv-pharmacy-24",
    "Pouvez-vous vérifier mes papiers ?": "sv-police-24",
    "J'ai oublié mon code secret.": "sv-bank-24",
    "Ma batterie est déchargée.": "sv-phone-25",
    "Combien coûte la nuit en refuge ?": "sv-outdoor-24",
    "Quelle est la file pour la tour ?": "sv-sights-27",
    "Où est la pharmacie de garde ?": "sv-errands-24",
    "Est-ce qu' il faut le nettoyer à sec ?": "sv-clothes-24",
    "Je suis allergique aux arachides.": "sv-doctor-34",
    "Je voudrais laisser un message pour un ami.": "sv-hotelstay-24",
    "Faites le plein au diesel.": "sv-cardrive-24",
    "La porte a-t-elle changé ?": "sv-security-24",
    "Ça va bien, merci. Et toi ?": "sv-friends-25",
    "Je serai en retard demain matin.": "sv-work-24",
    "Quand sont les vacances ?": "sv-school-24",
    "Il grêle.": "sv-weather-24",
    "Je voudrais réserver pour vendredi.": "sv-time-24",
    "L'entrée est-elle comprise pour les étudiants ?": "sv-culture-24",
    "Puis-je réserver un court ?": "sv-sports-24",
    "Est-ce qu'il y a un happy hour ?": "sv-nightlife-24",
    "Je voudrais une boîte postale.": "sv-post-24",
    "Est-ce que je peux présenter un garant en ligne ?": "sv-rent-24",
    "Je voudrais juste des mèches.": "sv-salon-24",
    "Je voudrais déclarer un changement d'adresse.": "sv-admin-24",
    "Je vais descendre vous ouvrir.": "sv-delivery-24",
    "Je vais prévenir mon assureur.": "sv-accident-24",
    "Il y a une odeur de cigarette dans le couloir.": "sv-neighbor-24",
    "Où est le toboggan du parc ?": "sv-kids-24",
    "Est-ce que la baignade est interdite ?": "sv-beach-24",
    "Le prix comprend la livraison et l'installation.": "sv3-business-024",
    "Le rappel du vaccin est-il à jour ?": "sv3-vet-023",
    "Y a-t-il un peignoir et des tongs ?": "sv3-spa-023",
    "Sa robe est magnifique.": "sv3-wedding-023",
    "Est-ce que la nef est ouverte aux visiteurs ?": "sv3-church-023",
    "Combien coûte la location pour une journée ?": "sv3-moving-022",
    "Quand faut-il changer les pneus ?": "sv3-garage-022",
    "Combien coûte un blanchiment ?": "sv3-dentist-022",
    "Comment entretenir les lentilles ?": "sv3-optician-022",
    "Tu as aimé ma publication ?": "sv3-sns-022",
    "Où est le wifi ?": "sv-airport-27",
    "Je voudrais réserver pour le mois prochain.": "sv-hotel-26",
    "La table près de la fenêtre, c'est possible ?": "sv-restaurant-28",
    "Je peux payer par carte sans contact ?": "sv-shopping-27",
    "Où est la correspondance pour Lille ?": "sv-train-25",
    "À quel arrêt dois-je descendre ?": "sv-metro-25",
    "Vous pouvez prendre le bus numéro sept.": "sv-direction-25",
    "Avez-vous un remède contre les piqûres d'insectes ?": "sv-pharmacy-25",
    "Voici mon passeport.": "sv-police-25",
    "Je voudrais changer mon code.": "sv-bank-25",
    "Mon téléphone s'est éteint.": "sv-phone-26",
    "Y a-t-il une carte des sentiers ?": "sv-outdoor-25",
    "Le sommet est-il ouvert aujourd'hui ?": "sv-sights-28",
    "Où est le kiosque à journaux ?": "sv-errands-25",
    "Ce modèle taille-t-il petit ?": "sv-clothes-25",
    "Je suis allergique à un médicament.": "sv-doctor-35",
    "A-t-on appelé pour moi ?": "sv-hotelstay-25",
    "Je voudrais payer à la pompe numéro quatre.": "sv-cardrive-25",
    "À quelle heure embarque-t-on ?": "sv-security-25",
    "Super, merci !": "sv-friends-26",
    "Je suis en congé la semaine prochaine.": "sv-work-25",
    "Quand a lieu l'examen ?": "sv-school-25",
    "Il gèle cette nuit.": "sv-weather-25",
    "Pourriez-vous venir lundi ?": "sv-time-25",
    "Je voudrais un catalogue de l'exposition.": "sv-culture-25",
    "Combien coûte la location du court ?": "sv-sports-25",
    "À partir de quelle heure commence le happy hour ?": "sv-nightlife-25",
    "Est-ce que je peux acheter une enveloppe prépayée ?": "sv-post-25",
    "Faut-il un justificatif de revenus ?": "sv-rent-25",
    "Un balayage blond, c'est possible ?": "sv-salon-25",
    "Je voudrais déclarer un changement de situation.": "sv-admin-25",
    "Mon immeuble est le numéro 12 bis.": "sv-delivery-25",
    "Pouvez-vous me montrer votre permis ?": "sv-accident-25",
    "Est-ce que vous fumez sur le balcon ?": "sv-neighbor-25",
    "Attention, il y a des enfants qui courent.": "sv-kids-25",
    "Est-ce que je peux laisser mes affaires sur le sable ?": "sv-beach-25",
    "Nous pouvons faire un geste sur le prix.": "sv3-business-025",
    "Voici son carnet de vaccination.": "sv3-vet-024",
    "Où se trouvent les vestiaires ?": "sv3-spa-024",
    "Le bouquet est superbe.": "sv3-wedding-024",
    "Le chœur est interdit au public.": "sv3-church-024",
    "Le plein d'essence est-il compris ?": "sv3-moving-023",
    "Combien coûte la révision ?": "sv3-garage-023",
    "Je voudrais un appareil dentaire.": "sv3-dentist-023",
    "Le produit pour lentilles est-il inclus ?": "sv3-optician-023",
    "Je mets la photo en ligne ce soir.": "sv3-sns-023",
    "Je cherche les toilettes.": "sv-airport-28",
    "Avez-vous une chambre moins chère ?": "sv-hotel-27",
    "Je voudrais un peu plus de temps.": "sv-restaurant-29",
    "C'est offert à partir de cinquante euros ?": "sv-shopping-28",
    "Le train de nuit est-il complet ?": "sv-train-26",
    "Pourriez-vous me dire quand descendre ?": "sv-metro-26",
    "La ligne trois va jusqu'à là-bas.": "sv-direction-26",
    "Je voudrais une crème pour la peau.": "sv-pharmacy-26",
    "Je suis touriste ici.": "sv-police-26",
    "Je voudrais faire opposition sur ma carte.": "sv-bank-26",
    "Puis-je passer un appel international ?": "sv-phone-27",
    "Quel chemin mène à la cascade ?": "sv-outdoor-26",
    "L'exposition est-elle temporaire ?": "sv-sights-29",
    "Je voudrais envoyer une lettre recommandée.": "sv-errands-26",
    "Il taille grand.": "sv-clothes-26",
    "Je prends ce médicament chaque jour.": "sv-doctor-36",
    "Puis-je laisser un bagage à la réception ?": "sv-hotelstay-26",
    "Puis-je payer par carte à la station ?": "sv-cardrive-26",
    "L'embarquement est-il commencé ?": "sv-security-26",
    "Pas mal du tout.": "sv-friends-27",
    "Qui vous remplace pendant votre absence ?": "sv-work-26",
    "L'examen est-il difficile ?": "sv-school-26",
    "Il fait un froid glacial.": "sv-weather-26",
    "On se retrouve le mois prochain ?": "sv-time-26",
    "Puis-je prendre des photos dans le musée ?": "sv-culture-26",
    "Y a-t-il des raquettes à louer ?": "sv-sports-26",
    "Deux verres, c'est combien ?": "sv-nightlife-26",
    "Avez-vous des enveloppes à bulles ?": "sv-post-26",
    "Voici mes trois derniers bulletins de salaire.": "sv-rent-26",
    "Est-ce que la coloration abîme les cheveux ?": "sv-salon-26",
    "Je voudrais demander une allocation.": "sv-admin-26",
    "Le code de la porte est 4A75.": "sv-delivery-26",
    "Voici ma carte grise.": "sv-accident-26",
    "La porte de l'immeuble ne se ferme pas.": "sv-neighbor-26",
    "Est-ce que cette balançoire est libre ?": "sv-kids-26",
    "Il y a du vent, le sable vole.": "sv-beach-26",
    "Quel est votre budget pour ce projet ?": "sv3-business-026",
    "Je viens pour la puce électronique.": "sv3-vet-025",
    "Est-ce que je peux garder mes bijoux ?": "sv3-spa-025",
    "Ils se sont dit oui devant le maire.": "sv3-wedding-025",
    "Pouvons-nous nous asseoir au premier rang ?": "sv3-church-025",
    "Il faut rendre le véhicule avant dix-huit heures.": "sv3-moving-024",
    "Le contrôle technique est-il obligatoire ?": "sv3-garage-024",
    "Combien de temps porte-t-on un appareil ?": "sv3-dentist-024",
    "Je voudrais un rendez-vous pour une adaptation.": "sv3-optician-024",
    "N'oublie pas de mentionner le restaurant.": "sv3-sns-024",
    "Pouvez-vous m'aider à porter ce sac ?": "sv-airport-29",
    "La chambre est propre et confortable.": "sv-hotel-28",
    "Merci, c'était excellent.": "sv-restaurant-30",
    "Merci, au revoir.": "sv-shopping-29",
    "Avez-vous encore des billets pour demain ?": "sv-train-27",
    "Où sommes-nous, s'il vous plaît ?": "sv-metro-27",
    "C'est sur votre droite.": "sv-direction-27",
    "J'ai une entorse à la cheville.": "sv-pharmacy-29",
    "Parlez-vous anglais ?": "sv-police-27",
    "J'ai perdu ma carte bancaire.": "sv-bank-27",
    "Combien coûte une minute ?": "sv-phone-28",
    "Quel est le chemin le plus facile ?": "sv-outdoor-27",
    "Y a-t-il une exposition permanente ?": "sv-sights-30",
    "Combien coûte un timbre pour la Corée ?": "sv-errands-27",
    "Avez-vous ce modèle en laine ?": "sv-clothes-27",
    "J'ai besoin d'un remède contre la douleur.": "sv-doctor-38",
    "Pourriez-vous garder mes bagages après le départ ?": "sv-hotelstay-27",
    "Où laver la voiture ?": "sv-cardrive-27",
    "Mon vol est-il en retard ?": "sv-security-27",
    "Qu'est-ce que tu as fait aujourd'hui ?": "sv-friends-28",
    "Puis-je vous appeler plus tard ?": "sv-work-27",
    "Combien de temps dure l'examen ?": "sv-school-27",
    "Il fait une chaleur étouffante.": "sv-weather-27",
    "À la semaine prochaine !": "sv-time-27",
    "On va voir un spectacle ?": "sv-culture-27",
    "Où se trouve le stade ?": "sv-sports-27",
    "Est-ce que le service est compris ?": "sv-nightlife-27",
    "Je voudrais un carton d'expédition, s'il vous plaît.": "sv-post-27",
    "Voici mon contrat de travail.": "sv-rent-27",
    "Combien de temps dure la pose ?": "sv-salon-27",
    "Je voudrais faire une demande de logement social.": "sv-admin-27",
    "Je suis au troisième étage, porte de droite.": "sv-delivery-27",
    "Le véhicule n'est pas à moi.": "sv-accident-27",
    "Le code de la porte a changé, vous l'avez reçu ?": "sv-neighbor-27",
    "On peut faire la queue pour le manège ?": "sv-kids-27",
    "Est-ce que je peux louer une planche de surf ?": "sv-beach-27",
    "Quand souhaitez-vous recevoir le produit ?": "sv3-business-027",
    "Il faut le pucer ou le tatouer ?": "sv3-vet-026",
    "Il y a un casier avec une clé ?": "sv3-spa-026",
    "Le maire prononce un petit discours.": "sv3-wedding-026",
    "Il faut rester silencieux pendant l'office.": "sv3-church-026",
    "Les cartons sont numérotés par pièce.": "sv3-moving-025",
    "Le contrôle technique expire le mois prochain.": "sv3-garage-025",
    "Il faut changer mes plombages.": "sv3-dentist-025",
    "Quelle est la différence entre ces deux verres ?": "sv3-optician-025",
    "Ajoute un hashtag comme #vacances.": "sv3-sns-025",
    "Je voudrais annuler mon vol.": "sv-airport-30",
    "Je voudrais prolonger mon séjour.": "sv-hotel-29",
    "Je voudrais deux de ces-ci, s'il vous plaît.": "sv-shopping-30",
    "Le tarif réduit s'applique-t-il aux étudiants ?": "sv-train-28",
    "Cette rame va-t-elle dans la bonne direction ?": "sv-metro-28",
    "C'est sur votre gauche.": "sv-direction-28",
    "J'ai attrapé froid.": "sv-pharmacy-30",
    "Puis-je appeler mon ambassade ?": "sv-police-28",
    "On m'a volé ma carte bancaire.": "sv-bank-28",
    "Pouvez-vous appeler le numéro suivant ?": "sv-phone-29",
    "Y a-t-il un point de vue ?": "sv-outdoor-28",
    "Qui est l'artiste exposé ?": "sv-sights-31",
    "Je voudrais cinq timbres.": "sv-errands-28",
    "Est-il en promotion ?": "sv-clothes-28",
    "Combien de temps dure la maladie ?": "sv-doctor-39",
    "Le départ se fait à quelle heure ?": "sv-hotelstay-28",
    "Le lave-auto est-il ouvert ?": "sv-cardrive-28",
    "Mon vol est-il annulé ?": "sv-security-28",
    "Tu as passé un bon week-end ?": "sv-friends-29",
    "Je suis occupé pour l'instant.": "sv-work-28",
    "Est-ce que l'examen est écrit ou oral ?": "sv-school-28",
    "Quelle chaleur !": "sv-weather-28",
    "À l'année prochaine !": "sv-time-28",
    "Quel genre de spectacle est-ce ?": "sv-culture-28",
    "Quand a lieu le match ?": "sv-sports-28",
    "Vous acceptez les tickets restaurant ?": "sv-nightlife-29",
    "Vous pouvez emballer ce colis pour moi ?": "sv-post-28",
    "Voici mon avis d'imposition.": "sv-rent-28",
    "Est-ce que ça tiendra jusqu'aux vacances ?": "sv-salon-28",
    "Est-ce que je peux déposer mon dossier ici ?": "sv-admin-28",
    "L'entrée se trouve dans la ruelle à gauche.": "sv-delivery-28",
    "Je conduis une voiture de location.": "sv-accident-28",
    "Il y a un trou dans la boîte aux lettres.": "sv-neighbor-28",
    "Combien coûte le tour de manège ?": "sv-kids-28",
    "Combien coûte une heure de paddle ?": "sv-beach-28",
    "Nous pouvons livrer en dix jours ouvrés.": "sv3-business-028",
    "Est-ce que le chat est identifié ?": "sv3-vet-027",
    "Le massage se fait sur une table ?": "sv3-spa-027",
    "Les témoins signent le registre.": "sv3-wedding-027",
    "Où sont les cierges ?": "sv3-church-027",
    "Voici le plan des cartons.": "sv3-moving-026",
    "Passez-vous le contrôle technique ?": "sv3-garage-026",
    "Je voudrais poser une couronne.": "sv3-dentist-026",
    "Combien de temps pour recevoir les lunettes ?": "sv3-optician-026",
    "Mon téléphone n'a plus de batterie.": "sv3-sns-026",
    "Merci pour votre accueil.": "sv-hotel-30",
    "Puis-je voyager avec un vélo ?": "sv-train-29",
    "Est-ce que le quai est fermé ?": "sv-metro-29",
    "Vous êtes dans la bonne direction.": "sv-direction-29",
    "J'ai une congestion nasale.": "sv-pharmacy-31",
    "Quel est le numéro de l'ambassade ?": "sv-police-29",
    "Pouvez-vous m'aider à faire opposition ?": "sv-bank-29",
    "Je voudrais appeler mon hôtel.": "sv-phone-30",
    "La plage est-elle surveillée ?": "sv-outdoor-29",
    "Le musée est-il fermé pour travaux ?": "sv-sights-32",
    "Où est la boîte aux lettres ?": "sv-errands-29",
    "Y a-t-il une réduction ?": "sv-clothes-29",
    "Faut-il des antibiotiques ?": "sv-doctor-40",
    "Puis-je partir plus tard ?": "sv-hotelstay-29",
    "La voiture ne démarre pas.": "sv-cardrive-29",
    "Quel est le nouveau numéro de vol ?": "sv-security-29",
    "Qu'est-ce que tu aimes faire ?": "sv-friends-30",
    "Je vous rappelle dans dix minutes.": "sv-work-29",
    "Puis-je utiliser un dictionnaire ?": "sv-school-29",
    "Quel froid !": "sv-weather-29",
    "À tout à l'heure.": "sv-time-29",
    "Est-ce que c'est en français ?": "sv-culture-29",
    "Combien coûtent les billets du match ?": "sv-sports-29",
    "Il n'y a pas de distributeur près d'ici ?": "sv-nightlife-30",
    "Est-ce que le ruban adhésif est fourni ?": "sv-post-29",
    "Quel revenu minimum faut-il pour ce logement ?": "sv-rent-29",
    "Je voudrais éclaircir un peu ma couleur.": "sv-salon-29",
    "Où est le guichet des étrangers ?": "sv-admin-29",
    "Est-ce que le livreur peut monter ?": "sv-delivery-29",
    "Le contrat de location est dans la boîte à gants.": "sv-accident-29",
    "Les ordures se sortent quel jour ?": "sv-neighbor-29",
    "Est-ce que ce jeu est adapté aux tout-petits ?": "sv-kids-29",
    "Est-ce qu'il faut un gilet de sauvetage ?": "sv-beach-29",
    "Y a-t-il une garantie sur ce matériel ?": "sv3-business-029",
    "Je voudrais faire stériliser mon chat.": "sv3-vet-028",
    "Je voudrais une serviette propre.": "sv3-spa-028",
    "Qui est le témoin du marié ?": "sv3-wedding-028",
    "Je voudrais allumer un cierge.": "sv3-church-028",
    "Les ustensiles de cuisine sont dans le carton douze.": "sv3-moving-027",
    "Combien de temps prend la réparation ?": "sv3-garage-027",
    "Combien coûte l'implant ?": "sv3-dentist-027",
    "Puis-je les avoir en une heure ?": "sv3-optician-027",
    "Tu peux me partager ton point d'accès ?": "sv3-sns-027",
    "Où est la salle d'attente ?": "sv-train-30",
    "Il y a une grève du métro demain.": "sv-metro-30",
    "Vous vous êtes trompé de direction.": "sv-direction-30",
    "Je me sens nauséeux.": "sv-pharmacy-33",
    "Je veux contacter mon assurance.": "sv-police-30",
    "Je voudrais un nouveau RIB.": "sv-bank-30",
    "Quel est l'indicatif du pays ?": "sv-phone-31",
    "Peut-on se baigner ici ?": "sv-outdoor-30",
    "Y a-t-il un espace pique-nique ?": "sv-sights-33",
    "Je voudrais envoyer un colis.": "sv-errands-30",
    "Acceptez-vous les chèques de voyage ?": "sv-clothes-30",
    "Avant ou après les repas ?": "sv-doctor-41",
    "Avez-vous une chambre libre pour une nuit de plus ?": "sv-hotelstay-30",
    "La batterie est déchargée.": "sv-cardrive-30",
    "Où est le comptoir de la compagnie ?": "sv-security-30",
    "Moi aussi, j'adore ça !": "sv-friends-31",
    "Je suis disponible à partir de quinze heures.": "sv-work-30",
    "Quels sont les chapitres à réviser ?": "sv-school-30",
    "Je suis trempé.": "sv-weather-30",
    "Pouvez-vous me proposer un autre créneau ?": "sv-time-30",
    "Y a-t-il un spectacle pour enfants ?": "sv-culture-30",
    "Je voudrais deux billets pour le match.": "sv-sports-30",
    "On peut mettre ça sur un seul ticket ?": "sv-nightlife-31",
    "Il faut écrire l'adresse en lettres capitales ?": "sv-post-30",
    "Le dossier doit-il être complet dès la visite ?": "sv-rent-30",
    "Je voudrais foncer un peu ma couleur.": "sv-salon-30",
    "Je voudrais rencontrer un agent.": "sv-admin-30",
    "Vous pouvez laisser le sac devant la porte.": "sv-delivery-30",
    "Prenez une photo des dégâts.": "sv-accident-30",
    "Les poubelles débordent sur le trottoir.": "sv-neighbor-30",
    "Mon enfant a peur du chien, s'il vous plaît.": "sv-kids-30",
    "Vous avez des brassards pour enfants ?": "sv-beach-30",
    "La garantie dure deux ans, pièces et main-d'œuvre.": "sv3-business-030",
    "Mon chien doit être castré.": "sv3-vet-029",
    "L'eau est-elle chaude dans le jacuzzi ?": "sv3-spa-029",
    "La demoiselle d'honneur porte un bouquet.": "sv3-wedding-029",
    "Combien donnez-vous pour un cierge ?": "sv3-church-029",
    "Où mettre les produits d'entretien ?": "sv3-moving-028",
    "Pouvez-vous me faire un devis ?": "sv3-garage-028",
    "Est-ce que l'implant est remboursé ?": "sv3-dentist-028",
    "Ajustez-vous les lunettes ?": "sv3-optician-028",
    "Le wifi ne marche pas ici.": "sv3-sns-028",
    "Le quai est-il indiqué sur l'écran ?": "sv-train-31",
    "Le service est-il perturbé aujourd'hui ?": "sv-metro-31",
    "Faites demi-tour.": "sv-direction-31",
    "Combien de fois par jour ?": "sv-pharmacy-34",
    "Ma carte bancaire a été volée.": "sv-police-31",
    "Pouvez-vous m'envoyer un relevé bancaire ?": "sv-bank-31",
    "Je ne capte pas ici.": "sv-phone-32",
    "La baignade est-elle dangereuse ?": "sv-outdoor-31",
    "Où est le point de rendez-vous ?": "sv-sights-34",
    "Combien coûte l'envoi du colis ?": "sv-errands-31",
    "Je voudrais l'acheter.": "sv-clothes-31",
    "Puis-je conduire avec ce traitement ?": "sv-doctor-42",
    "Je voudrais réserver une nuit supplémentaire.": "sv-hotelstay-31",
    "J'ai un pneu crevé.": "sv-cardrive-31",
    "Combien de portes jusqu'à la porte d'embarquement ?": "sv-security-31",
    "Tu regardes des films coréens ?": "sv-friends-32",
    "On peut se voir à quinze heures ?": "sv-work-31",
    "Pouvez-vous réexpliquer ?": "sv-school-32",
    "Prends un parapluie.": "sv-weather-31",
    "Mardi matin, ça vous va ?": "sv-time-31",
    "Le spectacle est-il interactif ?": "sv-culture-31",
    "Où sont nos places ?": "sv-sports-31",
    "On partage l'addition, c'est plus simple.": "sv-nightlife-32",
    "Où est-ce que je dois coller l'étiquette ?": "sv-post-31",
    "Je voudrais réserver l'appartement aujourd'hui.": "sv-rent-31",
    "Couvrez les cheveux blancs, s'il vous plaît.": "sv-salon-31",
    "Est-ce que je peux parler à quelqu'un en anglais ?": "sv-admin-31",
    "Il manque une boisson dans ma commande.": "sv-delivery-31",
    "Je voudrais photographier votre plaque.": "sv-accident-31",
    "Il faut trier le verre dans le bac vert.": "sv-neighbor-31",
    "Est-ce que la pataugeoire est ouverte aujourd'hui ?": "sv-kids-31",
    "Est-ce que vous louez des masques et des tubas ?": "sv-beach-31",
    "Nous travaillons déjà avec un partenaire local.": "sv3-business-031",
    "Combien coûte la stérilisation ?": "sv3-vet-030",
    "Le hammam est-il mixte ?": "sv3-spa-030",
    "Comment ça va ?": "pt-b-32-ex1",
    "Comment on va à Paris ?": "pt-b-32-ex2",
    "C'est très bon pour moi, merci.": "pt-t-37-ex1",
    "C'est un peu salé pour moi.": "pt-t-37-ex2",
    "À mon avis, c'est la meilleure option.": "pt-p-32-ex1",
    "À mon avis, le prix est raisonnable.": "pt-p-32-ex2",
    "Quelle est la date de départ ?": "pt-qu-038-ex1",
    "Quelle est votre adresse ?": "pt-qu-038-ex2",
    "Je ne suis pas sûr que ce soit possible.": "pt-op-031-ex1",
    "Je ne suis pas sûr qu'il vienne.": "pt-op-031-ex2",
    "Ce matin-là, il neigeait.": "pt-st-031-ex1",
    "Ce matin-là, j'ai oublié mon badge.": "pt-st-031-ex2",
    "Tu es libre pour un déjeuner ?": "pt-so-031-ex1",
    "Tu es libre pour un verre ?": "pt-so-031-ex2",
    "Je vous transmets le dossier.": "pt-wo-033-ex1",
    "Je vous transmets les informations.": "pt-wo-033-ex2",
    "Je suis fâchée.": "pt-em-031-ex1",
    "Je suis vraiment fâchée.": "pt-em-031-ex2",
    "Puis-je avoir la facture ?": "pt-sh-034-ex1",
    "Je peux avoir la facture ?": "pt-sh-034-ex2",
    "J'ai un bleu.": "pt-he-035-ex1",
    "J'ai un hématome.": "pt-he-035-ex2",
    "Je vous appelle au sujet de ma commande.": "pt-ph-032-ex1",
    "Je vous appelle pour la réunion.": "pt-ph-032-ex2",
    "Pouvez-vous m'expliquer le prélèvement automatique ?": "pt-bn-045-ex1",
    "Pouvez-vous m'expliquer la carte virtuelle ?": "pt-bn-045-ex2",
    "la fenêtre fait un bruit bizarre.": "pt-ho-045-ex1",
    "la porte d'entrée fait un bruit bizarre.": "pt-ho-045-ex2",
    "Vous avez le lapin depuis quand ?": "pt-pa-045-ex1",
    "Vous avez la perruche depuis quand ?": "pt-pa-045-ex2",
    "Mon fils adore le vélo.": "pt-sp-045-ex1",
    "Mon fils adore la danse.": "pt-sp-045-ex2",
    "La météo prévoit l'orage ce soir.": "pt-na-045-ex1",
    "La météo prévoit la tempête ce soir.": "pt-na-045-ex2",
    "Je dois rendre le cahier demain.": "pt-ed-045-ex1",
    "Je dois rendre la bibliographie demain.": "pt-ed-045-ex2",
    "Où se trouve le suivi ?": "pt-de-045-ex1",
    "Où se trouve le remboursement ?": "pt-de-045-ex2",
    "Tu fais quoi ce soir ?": "pt-b-36-ex1",
    "Tu veux quoi ?": "pt-b-36-ex2",
    "On peut payer séparément ?": "pt-t-39-ex1",
    "On peut payer par carte ?": "pt-t-39-ex2",
    "Je suis tout à fait d'accord.": "pt-p-33-ex1",
    "Je suis d'accord avec vous.": "pt-p-33-ex2",
    "Quel est le prix ?": "pt-qu-039-ex1",
    "Quel est votre nom ?": "pt-qu-039-ex2",
    "Je ne suis pas certain que ça marche.": "pt-op-032-ex1",
    "Je ne suis pas certain que ce soit la bonne heure.": "pt-op-032-ex2",
    "Ce soir-là, on a beaucoup ri.": "pt-st-032-ex1",
    "Ce soir-là, je n'ai pas dormi.": "pt-st-032-ex2",
    "Tu serais libre samedi ?": "pt-so-032-ex1",
    "Tu serais libre demain soir ?": "pt-so-032-ex2",
    "Je vous fais suivre l'e-mail.": "pt-wo-034-ex1",
    "Je vous fais suivre la demande.": "pt-wo-034-ex2",
    "Je suis en colère.": "pt-em-032-ex1",
    "Je suis très en colère.": "pt-em-032-ex2",
    "Puis-je avoir un sac ?": "pt-sh-035-ex1",
    "Un sac, s'il vous plaît.": "pt-sh-035-ex2",
    "J'ai une éruption.": "pt-he-036-ex1",
    "J'ai des boutons.": "pt-he-036-ex2",
    "L'objet de mon appel est le devis.": "pt-ph-033-ex1",
    "Je vous appelle pour + [infinitif]": "pt-ph-033-ex2",
    "J'ai oublié la carte bancaire.": "pt-bn-051-ex1",
    "J'ai oublié le code secret.": "pt-bn-051-ex2",
    "Il faut réparer la chaudière rapidement.": "pt-ho-051-ex1",
    "Il faut réparer le compteur d'électricité rapidement.": "pt-ho-051-ex2",
    "Vous avez le furet depuis quand ?": "pt-pa-051-ex1",
    "Vous avez la poule depuis quand ?": "pt-pa-051-ex2",
    "Mon fils adore le ski.": "pt-sp-051-ex1",
    "Mon fils adore la boxe.": "pt-sp-051-ex2",
    "La météo prévoit le verglas ce soir.": "pt-na-051-ex1",
    "La météo prévoit l'arc-en-ciel ce soir.": "pt-na-051-ex2",
    "Je dois rendre le mémoire demain.": "pt-ed-051-ex1",
    "Je dois rendre l'exercice demain.": "pt-ed-051-ex2",
    "Où se trouve l'échange ?": "pt-de-051-ex1",
    "Où se trouve l'entrepôt ?": "pt-de-051-ex2",
    "Un café, merci.": "pt-b-38-ex1",
    "Deux billets, merci.": "pt-b-38-ex2",
    "Je voudrais un café à emporter.": "pt-t-40-ex1",
    "Je voudrais un sandwich à emporter.": "pt-t-40-ex2",
    "Je ne suis pas tout à fait d'accord sur ce point.": "pt-p-34-ex1",
    "Je ne suis pas tout à fait d'accord avec ce prix.": "pt-p-34-ex2",
    "Quels sont les horaires d'ouverture ?": "pt-qu-040-ex1",
    "Quels sont vos tarifs ?": "pt-qu-040-ex2",
    "Je ne sais pas si c'est ouvert.": "pt-op-033-ex1",
    "Je ne sais pas si je pourrai venir.": "pt-op-033-ex2",
    "Une fois, j'ai raté mon avion.": "pt-st-033-ex1",
    "Une fois, j'ai oublié mon portefeuille.": "pt-st-033-ex2",
    "Tu aurais un moment demain ?": "pt-so-033-ex1",
    "Tu aurais un moment ce soir ?": "pt-so-033-ex2",
    "Je vous mets en copie mon collègue.": "pt-wo-035-ex1",
    "Je mets Marie en copie.": "pt-wo-035-ex2",
    "Ça m'énerve.": "pt-em-033-ex1",
    "Ça m'énerve vraiment.": "pt-em-033-ex2",
    "C'est un cadeau.": "pt-sh-036-ex1",
    "Pouvez-vous l'emballer ?": "pt-sh-036-ex2",
    "Je suis allergique au lait depuis toujours.": "pt-he-038-ex1",
    "Je suis allergique aux piqûres depuis toujours.": "pt-he-038-ex2",
    "Je vous appelle pour confirmer.": "pt-ph-034-ex1",
    "Je vous appelle pour annuler.": "pt-ph-034-ex2",
    "J'ai oublié le compte courant.": "pt-bn-052-ex1",
    "J'ai oublié l'application bancaire.": "pt-bn-052-ex2",
    "Il faut réparer le radiateur rapidement.": "pt-ho-052-ex1",
    "Il faut réparer le ballon d'eau chaude rapidement.": "pt-ho-052-ex2",
    "Vous avez le cochon d'Inde depuis quand ?": "pt-pa-052-ex1",
    "Vous avez le canard depuis quand ?": "pt-pa-052-ex2",
    "Mon fils adore l'escalade.": "pt-sp-052-ex1",
    "Mon fils adore la gymnastique.": "pt-sp-052-ex2",
    "La météo prévoit la canicule ce soir.": "pt-na-052-ex1",
    "La météo prévoit la brume ce soir.": "pt-na-052-ex2",
    "Je dois rendre la soutenance demain.": "pt-ed-052-ex1",
    "Je dois rendre la fiche de révision demain.": "pt-ed-052-ex2",
    "Où se trouve l'adresse ?": "pt-de-052-ex1",
    "Où se trouve l'article ?": "pt-de-052-ex2",
    "Je suis désolé pour le retard.": "pt-b-39-ex1",
    "Je suis désolé de vous déranger.": "pt-b-39-ex2",
    "Je vais prendre un croissant.": "pt-t-41-ex1",
    "Je vais prendre un thé au citron.": "pt-t-41-ex2",
    "Ce que je veux dire, c'est que nous sommes pressés.": "pt-p-35-ex1",
    "Ce que je veux dire, c'est que c'est trop cher.": "pt-p-35-ex2",
    "C'est ta sœur ?": "pt-qu-041-ex1",
    "C'est le directeur ?": "pt-qu-041-ex2",
    "Je doute qu'il accepte.": "pt-op-034-ex1",
    "Je doute que ce soit vrai.": "pt-op-034-ex2",
    "Une fois, je me suis perdu.": "pt-st-034-ex1",
    "Une fois, je suis resté bloqué à la gare.": "pt-st-034-ex2",
    "Est-ce que tu es libre vendredi ?": "pt-so-034-ex1",
    "Est-ce que tu es libre ce week-end ?": "pt-so-034-ex2",
    "Je suis en copie du message.": "pt-wo-036-ex1",
    "Je suis en copie à ce sujet.": "pt-wo-036-ex2",
    "Ça me met en colère.": "pt-em-034-ex1",
    "Ça me met hors de moi.": "pt-em-034-ex2",
    "Je vais réfléchir.": "pt-sh-039-ex1",
    "Je réfléchis encore un peu.": "pt-sh-039-ex2",
    "Je suis asthmatique.": "pt-he-039-ex1",
    "J'ai de l'asthme.": "pt-he-039-ex2",
    "Vous m'avez appelé ?": "pt-ph-035-ex1",
    "Je vous ai bien rappelé ?": "pt-ph-035-ex2",
    "J'ai oublié le compte épargne.": "pt-bn-053-ex1",
    "J'ai oublié le plafond de paiement.": "pt-bn-053-ex2",
    "Il faut réparer la plomberie rapidement.": "pt-ho-053-ex1",
    "Il faut réparer l'ascenseur rapidement.": "pt-ho-053-ex2",
    "Vous avez la souris depuis quand ?": "pt-pa-053-ex1",
    "Vous avez le mouton depuis quand ?": "pt-pa-053-ex2",
    "Mon fils adore le badminton.": "pt-sp-053-ex1",
    "Mon fils adore le golf.": "pt-sp-053-ex2",
    "La météo prévoit l'averse ce soir.": "pt-na-053-ex1",
    "La météo prévoit le givre ce soir.": "pt-na-053-ex2",
    "Je dois rendre le diplôme demain.": "pt-ed-053-ex1",
    "Je dois rendre le résumé demain.": "pt-ed-053-ex2",
    "Où se trouve le numéro de commande ?": "pt-de-053-ex1",
    "Où se trouve le produit ?": "pt-de-053-ex2",
    "Excusez-moi de vous déranger.": "pt-b-40-ex1",
    "Excusez-moi d'arriver en retard.": "pt-b-40-ex2",
    "Tu peux me passer le pain ?": "pt-t-44-ex1",
    "Tu peux me passer l'eau ?": "pt-t-44-ex2",
    "Pour être honnête, j'ai des doutes.": "pt-p-36-ex1",
    "Pour être honnête, j'aime beaucoup.": "pt-p-36-ex2",
    "Est-ce que c'est loin ?": "pt-qu-042-ex1",
    "Est-ce que c'est à midi ?": "pt-qu-042-ex2",
    "Je ne crois pas que ce soit nécessaire.": "pt-op-035-ex1",
    "Je ne crois pas qu'elle vienne.": "pt-op-035-ex2",
    "Une fois que tout le monde est arrivé, on a commencé.": "pt-st-035-ex1",
    "Une fois que j'ai eu mon billet, je suis parti.": "pt-st-035-ex2",
    "On fait comme d'habitude ?": "pt-so-035-ex1",
    "On se retrouve au même endroit ?": "pt-so-035-ex2",
    "Je viens de vous envoyer le dévis.": "pt-wo-037-ex1",
    "Je viens de vous envoyer le lien.": "pt-wo-037-ex2",
    "Je suis agacé.": "pt-em-035-ex1",
    "Je suis un peu agacé.": "pt-em-035-ex2",
    "Je reviendrai demain.": "pt-sh-040-ex1",
    "Je repasse ce soir.": "pt-sh-040-ex2",
    "Je suis diabétique.": "pt-he-040-ex1",
    "J'ai du diabète.": "pt-he-040-ex2",
    "Je peux vous rappeler demain ?": "pt-ph-036-ex1",
    "Je peux vous rappeler dans une heure ?": "pt-ph-036-ex2",
    "J'ai oublié le virement.": "pt-bn-054-ex1",
    "J'ai oublié le découvert autorisé.": "pt-bn-054-ex2",
    "Il faut réparer la serrure rapidement.": "pt-ho-054-ex1",
    "Il faut réparer la minuterie de l'escalier rapidement.": "pt-ho-054-ex2",
    "Vous avez le canari depuis quand ?": "pt-pa-054-ex1",
    "Vous avez la chèvre depuis quand ?": "pt-pa-054-ex2",
    "Mon fils adore le volley-ball.": "pt-sp-054-ex1",
    "Mon fils adore l'aviron.": "pt-sp-054-ex2",
    "La météo prévoit la brise ce soir.": "pt-na-054-ex1",
    "La météo prévoit la sécheresse ce soir.": "pt-na-054-ex2",
    "Je dois rendre l'emploi du temps demain.": "pt-ed-054-ex1",
    "Je dois rendre la copie demain.": "pt-ed-054-ex2",
    "Où se trouve le délai ?": "pt-de-054-ex1",
    "Où se trouve la boîte ?": "pt-de-054-ex2",
    "Merci pour votre aide.": "pt-b-41-ex1",
    "Merci de votre patience.": "pt-b-41-ex2",
    "Je voudrais cette chemise en bleu.": "pt-t-45-ex1",
    "Je voudrais ce pantalon en taille 40.": "pt-t-45-ex2",
    "Je vous propose un autre créneau.": "pt-p-37-ex1",
    "Je vous propose de passer à 10 %.": "pt-p-37-ex2",
    "Est-ce que c'est bien la rue de la Paix ?": "pt-qu-043-ex1",
    "Est-ce que c'est bien ici ?": "pt-qu-043-ex2",
    "Je ne pense pas que tu aies tort.": "pt-op-036-ex1",
    "Je ne pense pas que ce soit grave.": "pt-op-036-ex2",
    "Après avoir mangé, j'ai pris le bus.": "pt-st-036-ex1",
    "Après avoir fini, j'ai appelé mon patron.": "pt-st-036-ex2",
    "On garde les mêmes horaires ?": "pt-so-036-ex1",
    "On dit huit heures ?": "pt-so-036-ex2",
    "Vous trouverez le formulaire ci-joint.": "pt-wo-038-ex1",
    "Vous trouverez les détails ci-joint.": "pt-wo-038-ex2",
    "Je suis agacée.": "pt-em-036-ex1",
    "Je suis très agacée.": "pt-em-036-ex2",
    "Je passe juste regarder.": "pt-sh-041-ex1",
    "Je regarde seulement, merci.": "pt-sh-041-ex2",
    "Je suis enceinte.": "pt-he-041-ex1",
    "Je suis enceinte de trois mois.": "pt-he-041-ex2",
    "Est-ce un bon moment pour appeler ?": "pt-ph-037-ex1",
    "Je vous dérange ?": "pt-ph-037-ex2",
    "J'ai oublié le prélèvement automatique.": "pt-bn-055-ex1",
    "J'ai oublié la carte virtuelle.": "pt-bn-055-ex2",
    "Il faut réparer la fenêtre rapidement.": "pt-ho-055-ex1",
    "Il faut réparer la porte d'entrée rapidement.": "pt-ho-055-ex2",
    "Vous avez le poney depuis quand ?": "pt-pa-055-ex1",
    "Vous avez l'âne depuis quand ?": "pt-pa-055-ex2",
    "Mon fils adore le rugby.": "pt-sp-055-ex1",
    "Mon fils adore le skateboard.": "pt-sp-055-ex2",
    "La météo prévoit le gel ce soir.": "pt-na-055-ex1",
    "La météo prévoit l'inondation ce soir.": "pt-na-055-ex2",
    "Je dois rendre le devoir demain.": "pt-ed-055-ex1",
    "Je dois rendre l'étudiant demain.": "pt-ed-055-ex2",
    "Où se trouve le livreur ?": "pt-de-055-ex1",
    "Où se trouve le sac ?": "pt-de-055-ex2",
    "De rien.": "pt-b-42-ex1",
    "De rien, c'est normal.": "pt-b-42-ex2",
    "Je peux essayer cette robe ?": "pt-t-47-ex1",
    "Je peux essayer ce sac ?": "pt-t-47-ex2",
    "Est-ce que cela vous va pour mardi ?": "pt-p-38-ex1",
    "Est-ce que cela vous va comme prix ?": "pt-p-38-ex2",
    "Il fait beau, n'est-ce pas ?": "pt-qu-044-ex1",
    "Vous êtes français, n'est-ce pas ?": "pt-qu-044-ex2",
    "Je suppose que tu es d'accord.": "pt-op-037-ex1",
    "Je suppose que c'est lui.": "pt-op-037-ex2",
    "Après être rentré, j'ai dormi.": "pt-st-037-ex1",
    "Après être parti, j'ai téléphoné.": "pt-st-037-ex2",
    "Je passe te chercher à huit heures ?": "pt-so-038-ex1",
    "Je passe te chercher devant chez toi ?": "pt-so-038-ex2",
    "J'attire votre attention sur un point.": "pt-wo-039-ex1",
    "J'attire votre attention sur le retard.": "pt-wo-039-ex2",
    "Je ne suis pas content.": "pt-em-037-ex1",
    "Je ne suis pas content du tout.": "pt-em-037-ex2",
    "Où trouve-t-on le rayon bébé ?": "pt-sh-042-ex1",
    "Où trouve-t-on les bijoux ?": "pt-sh-042-ex2",
    "J'ai une tension élevée.": "pt-he-042-ex1",
    "J'ai de l'hypertension.": "pt-he-042-ex2",
    "Vous êtes disponible pour parler ?": "pt-ph-038-ex1",
    "On peut parler maintenant ?": "pt-ph-038-ex2",
    "Je voudrais modifier la carte bancaire.": "pt-bn-061-ex1",
    "Je voudrais modifier le code secret.": "pt-bn-061-ex2",
    "Quand pouvez-vous réparer la chaudière ?": "pt-ho-061-ex1",
    "Quand pouvez-vous réparer le compteur d'électricité ?": "pt-ho-061-ex2",
    "Pouvez-vous garder le chien ce week-end ?": "pt-pa-061-ex1",
    "Pouvez-vous garder le hamster ce week-end ?": "pt-pa-061-ex2",
    "Le club enseigne le football aux enfants.": "pt-sp-061-ex1",
    "Le club enseigne le jogging aux enfants.": "pt-sp-061-ex2",
    "Nous avons eu le soleil toute la semaine.": "pt-na-061-ex1",
    "Nous avons eu le brouillard toute la semaine.": "pt-na-061-ex2",
    "J'ai perdu le cours.": "pt-ed-061-ex1",
    "J'ai perdu le dictionnaire.": "pt-ed-061-ex2",
    "Pouvez-vous m'envoyer le colis ?": "pt-de-061-ex1",
    "Pouvez-vous m'envoyer le point relais ?": "pt-de-061-ex2",
    "Il est huit heures.": "pt-b-44-ex1",
    "Il est midi et demi.": "pt-b-44-ex2",
    "Ça coûte combien ?": "pt-t-48-ex1",
    "Ça coûte combien avec la carte ?": "pt-t-48-ex2",
    "C'est bien noté, merci.": "pt-p-39-ex1",
    "C'est bien noté, je m'en occupe.": "pt-p-39-ex2",
    "Depuis quand il pleut ?": "pt-qu-046-ex1",
    "Depuis quand êtes-vous à Paris ?": "pt-qu-046-ex2",
    "J'imagine que c'est difficile.": "pt-op-038-ex1",
    "J'imagine que tu as faim.": "pt-op-038-ex2",
    "Avant de partir, j'ai éteint la lumière.": "pt-st-038-ex1",
    "Avant de manger, j'ai appelé ma sœur.": "pt-st-038-ex2",
    "Je peux passer te prendre.": "pt-so-039-ex1",
    "Je peux passer te prendre à huit heures.": "pt-so-039-ex2",
    "Je me permets de vous rappeler que la date limite approche.": "pt-wo-040-ex1",
    "Je me permets de vous rappeler notre rendez-vous.": "pt-wo-040-ex2",
    "Je ne suis pas contente.": "pt-em-038-ex1",
    "Je ne suis pas contente de toi.": "pt-em-038-ex2",
    "Où est le rayon chaussures ?": "pt-sh-043-ex1",
    "Où est le rayon boulangerie ?": "pt-sh-043-ex2",
    "J'ai des vertiges.": "pt-he-043-ex1",
    "J'ai tourné de l'œil.": "pt-he-043-ex2",
    "Je suis occupé.": "pt-ph-039-ex1",
    "Je suis en réunion.": "pt-ph-039-ex2",
    "Je voudrais modifier le compte courant.": "pt-bn-062-ex1",
    "Je voudrais modifier l'application bancaire.": "pt-bn-062-ex2",
    "Quand pouvez-vous réparer le radiateur ?": "pt-ho-062-ex1",
    "Quand pouvez-vous réparer le ballon d'eau chaude ?": "pt-ho-062-ex2",
    "Pouvez-vous garder le chat ce week-end ?": "pt-pa-062-ex1",
    "Pouvez-vous garder la tortue ce week-end ?": "pt-pa-062-ex2",
    "Le club enseigne le tennis aux enfants.": "pt-sp-062-ex1",
    "Le club enseigne le yoga aux enfants.": "pt-sp-062-ex2",
    "Nous avons eu la pluie toute la semaine.": "pt-na-062-ex1",
    "Nous avons eu la chaleur toute la semaine.": "pt-na-062-ex2",
    "J'ai perdu l'examen.": "pt-ed-062-ex1",
    "J'ai perdu la bibliothèque.": "pt-ed-062-ex2",
    "Pouvez-vous m'envoyer la commande ?": "pt-de-062-ex1",
    "Pouvez-vous m'envoyer le carton ?": "pt-de-062-ex2",
    "Il est difficile de choisir.": "pt-b-45-ex1",
    "Il est important de réserver.": "pt-b-45-ex2",
    "C'est trop cher pour moi.": "pt-t-49-ex1",
    "C'est trop cher, vous pouvez baisser ?": "pt-t-49-ex2",
    "Je m'en occupe tout de suite.": "pt-p-40-ex1",
    "Je m'en occupe avant vendredi.": "pt-p-40-ex2",
    "Ça te dit de venir avec nous ?": "pt-qu-047-ex1",
    "Ça te dit de manger un morceau ?": "pt-qu-047-ex2",
    "Je me demande si c'est vrai.": "pt-op-039-ex1",
    "Je me demande si on a le temps.": "pt-op-039-ex2",
    "En ouvrant la porte, j'ai vu un chat.": "pt-st-039-ex1",
    "En sortant, j'ai croisé Marie.": "pt-st-039-ex2",
    "Tu veux que je vienne te chercher ?": "pt-so-040-ex1",
    "Vous voulez que je vienne vous chercher ?": "pt-so-040-ex2",
    "Pourriez-vous me relancer lundi ?": "pt-wo-041-ex1",
    "Pourriez-vous me relancer si je ne réponds pas ?": "pt-wo-041-ex2",
    "J'en ai marre.": "pt-em-039-ex1",
    "J'en ai marre, là.": "pt-em-039-ex2",
    "Je cherche un cadeau.": "pt-sh-044-ex1",
    "Je cherche du pain.": "pt-sh-044-ex2",
    "Je me suis évanoui.": "pt-he-044-ex1",
    "Je me suis évanouie.": "pt-he-044-ex2",
    "Je ne peux pas parler maintenant.": "pt-ph-040-ex1",
    "Je vous rappelle plus tard.": "pt-ph-040-ex2",
    "Je voudrais modifier le compte épargne.": "pt-bn-063-ex1",
    "Je voudrais modifier le plafond de paiement.": "pt-bn-063-ex2",
    "Quand pouvez-vous réparer la plomberie ?": "pt-ho-063-ex1",
    "Quand pouvez-vous réparer l'ascenseur ?": "pt-ho-063-ex2",
    "Pouvez-vous garder le chiot ce week-end ?": "pt-pa-063-ex1",
    "Pouvez-vous garder l'oiseau ce week-end ?": "pt-pa-063-ex2",
    "Le club enseigne le basket-ball aux enfants.": "pt-sp-063-ex1",
    "Le club enseigne la musculation aux enfants.": "pt-sp-063-ex2",
    "Nous avons eu le vent toute la semaine.": "pt-na-063-ex1",
    "Nous avons eu le froid toute la semaine.": "pt-na-063-ex2",
    "J'ai perdu la leçon.": "pt-ed-063-ex1",
    "J'ai perdu le tableau.": "pt-ed-063-ex2",
    "Pouvez-vous m'envoyer la livraison ?": "pt-de-063-ex1",
    "Pouvez-vous m'envoyer le bon de livraison ?": "pt-de-063-ex2",
    "Je vais appeler un taxi.": "pt-b-47-ex1",
    "Je vais prendre un café.": "pt-b-47-ex2",
    "Je le prends, merci.": "pt-t-50-ex1",
    "Je le prends en deux exemplaires.": "pt-t-50-ex2",
    "Laissez-moi vérifier cela.": "pt-p-41-ex1",
    "Laissez-moi vous aider.": "pt-p-41-ex2",
    "Est-ce que ça te dit de voir un film ?": "pt-qu-048-ex1",
    "Est-ce que ça te dit de sortir ce soir ?": "pt-qu-048-ex2",
    "Je me demande pourquoi il est parti.": "pt-op-040-ex1",
    "Je me demande pourquoi c'est si cher.": "pt-op-040-ex2",
    "Tout en marchant, j'ai répondu.": "pt-st-040-ex1",
    "Tout en parlant, j'ai cherché mes clés.": "pt-st-040-ex2",
    "On partage les frais ?": "pt-so-041-ex1",
    "On partage l'addition ?": "pt-so-041-ex2",
    "Je me permets de vous relancer concernant ma candidature.": "pt-wo-042-ex1",
    "Je me permets de vous relancer concernant le paiement.": "pt-wo-042-ex2",
    "Je n'en peux plus.": "pt-em-040-ex1",
    "Je n'en peux plus de ce bruit.": "pt-em-040-ex2",
    "Vous avez des piles en rayon ?": "pt-sh-045-ex1",
    "Vous avez ce livre en rayon ?": "pt-sh-045-ex2",
    "Je me sens vraiment mal.": "pt-he-045-ex1",
    "Je me sens mal, là.": "pt-he-045-ex2",
    "Je suis en voiture, je vous rappelle.": "pt-ph-041-ex1",
    "Je suis dans le métro, je vous rappelle.": "pt-ph-041-ex2",
    "Je voudrais modifier le virement.": "pt-bn-064-ex1",
    "Je voudrais modifier le découvert autorisé.": "pt-bn-064-ex2",
    "Quand pouvez-vous réparer la serrure ?": "pt-ho-064-ex1",
    "Quand pouvez-vous réparer la minuterie de l'escalier ?": "pt-ho-064-ex2",
    "Pouvez-vous garder le chaton ce week-end ?": "pt-pa-064-ex1",
    "Pouvez-vous garder le poisson rouge ce week-end ?": "pt-pa-064-ex2",
    "Le club enseigne la natation aux enfants.": "pt-sp-064-ex1",
    "Le club enseigne la randonnée aux enfants.": "pt-sp-064-ex2",
    "Nous avons eu la neige toute la semaine.": "pt-na-064-ex1",
    "Nous avons eu la grêle toute la semaine.": "pt-na-064-ex2",
    "J'ai perdu le manuel.": "pt-ed-064-ex1",
    "J'ai perdu l'ordinateur.": "pt-ed-064-ex2",
    "Pouvez-vous m'envoyer l'étiquette ?": "pt-de-064-ex1",
    "Pouvez-vous m'envoyer la facture ?": "pt-de-064-ex2",
    "Je suis en train de manger.": "pt-b-48-ex1",
    "Je suis en train de chercher.": "pt-b-48-ex2",
    "Je voudrais un kilo de pommes.": "pt-t-52-ex1",
    "Je voudrais six œufs.": "pt-t-52-ex2",
    "Je vous appelle pour confirmer notre rendez-vous.": "pt-p-42-ex1",
    "Je vous appelle pour demander un devis.": "pt-p-42-ex2",
    "Tu veux un café ?": "pt-qu-049-ex1",
    "Tu veux venir avec moi ?": "pt-qu-049-ex2",
    "J'espère que tout va bien.": "pt-op-041-ex1",
    "J'espère que tu peux venir.": "pt-op-041-ex2",
    "Je venais de sortir quand il a plu.": "pt-st-041-ex1",
    "Je venais de m'asseoir quand on a appelé.": "pt-st-041-ex2",
    "C'est moi qui invite.": "pt-so-042-ex1",
    "C'est moi qui invite, ne discute pas.": "pt-so-042-ex2",
    "Avez-vous eu le temps de regarder mon message ?": "pt-wo-043-ex1",
    "Avez-vous eu le temps de regarder le dossier ?": "pt-wo-043-ex2",
    "J'ai peur.": "pt-em-041-ex1",
    "J'ai un peu peur.": "pt-em-041-ex2",
    "Est-ce que vous vendez des timbres ?": "pt-sh-046-ex1",
    "Est-ce que vous vendez des cartes ?": "pt-sh-046-ex2",
    "Je dors mal.": "pt-he-047-ex1",
    "Je n'arrive pas à dormir.": "pt-he-047-ex2",
    "Je vous envoie un message.": "pt-ph-042-ex1",
    "Je vous envoie un SMS.": "pt-ph-042-ex2",
    "Je voudrais modifier le prélèvement automatique.": "pt-bn-065-ex1",
    "Je voudrais modifier la carte virtuelle.": "pt-bn-065-ex2",
    "Quand pouvez-vous réparer la fenêtre ?": "pt-ho-065-ex1",
    "Quand pouvez-vous réparer la porte d'entrée ?": "pt-ho-065-ex2",
    "Pouvez-vous garder le lapin ce week-end ?": "pt-pa-065-ex1",
    "Pouvez-vous garder la perruche ce week-end ?": "pt-pa-065-ex2",
    "Le club enseigne le vélo aux enfants.": "pt-sp-065-ex1",
    "Le club enseigne la danse aux enfants.": "pt-sp-065-ex2",
    "Nous avons eu l'orage toute la semaine.": "pt-na-065-ex1",
    "Nous avons eu la tempête toute la semaine.": "pt-na-065-ex2",
    "J'ai perdu le cahier.": "pt-ed-065-ex1",
    "J'ai perdu la bibliographie.": "pt-ed-065-ex2",
    "Pouvez-vous m'envoyer le suivi ?": "pt-de-065-ex1",
    "Pouvez-vous m'envoyer le remboursement ?": "pt-de-065-ex2",
    "Je viens d'arriver.": "pt-b-49-ex1",
    "Je viens de finir.": "pt-b-49-ex2",
    "Quelle est la différence entre les deux ?": "pt-t-53-ex1",
    "Quelle est la taille du lit ?": "pt-t-53-ex2",
    "Je voudrais laisser un message à Madame Martin.": "pt-p-43-ex1",
    "Je voudrais laisser un message à votre collègue.": "pt-p-43-ex2",
    "Puis-je entrer ?": "pt-qu-050-ex1",
    "Puis-je essayer cette chemise ?": "pt-qu-050-ex2",
    "J'espère bien que tu viendras.": "pt-op-042-ex1",
    "J'espère bien que oui.": "pt-op-042-ex2",
    "J'étais en train de cuisiner quand on a sonné.": "pt-st-042-ex1",
    "J'étais en train de dormir quand le réveil a sonné.": "pt-st-042-ex2",
    "Je t'invite, c'est tout.": "pt-so-043-ex1",
    "Je t'invite pour une fois.": "pt-so-043-ex2",
    "Je n'ai pas encore reçu la facture.": "pt-wo-044-ex1",
    "Je n'ai pas encore reçu votre réponse.": "pt-wo-044-ex2",
    "J'ai peur de me perdre.": "pt-em-042-ex1",
    "J'ai peur de me tromper.": "pt-em-042-ex2",
    "Je voudrais commander ce livre.": "pt-sh-047-ex1",
    "Je voudrais commander un gâteau.": "pt-sh-047-ex2",
    "Je suis déprimé.": "pt-he-048-ex1",
    "Je suis déprimée.": "pt-he-048-ex2",
    "Je vous envoie un WhatsApp.": "pt-ph-043-ex1",
    "Je vous écris sur WhatsApp.": "pt-ph-043-ex2",
    "Où puis-je trouver la carte bancaire ?": "pt-bn-071-ex1",
    "Où puis-je trouver le code secret ?": "pt-bn-071-ex2",
    "Combien coûte la réparation de la chaudière ?": "pt-ho-071-ex1",
    "Combien coûte la réparation de le compteur d'électricité ?": "pt-ho-071-ex2",
    "Pouvez-vous garder le furet ce week-end ?": "pt-pa-071-ex1",
    "Pouvez-vous garder la poule ce week-end ?": "pt-pa-071-ex2",
    "Le club enseigne le ski aux enfants.": "pt-sp-071-ex1",
    "Le club enseigne la boxe aux enfants.": "pt-sp-071-ex2",
    "Nous avons eu le verglas toute la semaine.": "pt-na-071-ex1",
    "Nous avons eu l'arc-en-ciel toute la semaine.": "pt-na-071-ex2",
    "J'ai perdu le mémoire.": "pt-ed-071-ex1",
    "J'ai perdu l'exercice.": "pt-ed-071-ex2",
    "Pouvez-vous m'envoyer l'échange ?": "pt-de-071-ex1",
    "Pouvez-vous m'envoyer l'entrepôt ?": "pt-de-071-ex2",
    "Je suis à la maison.": "pt-b-50-ex1",
    "Je suis au café.": "pt-b-50-ex2",
    "Je voudrais un cadeau pour ma mère.": "pt-t-55-ex1",
    "Je voudrais un souvenir pour mon fils.": "pt-t-55-ex2",
    "Pourriez-vous lui dire que j'ai appelé ?": "pt-p-44-ex1",
    "Pourriez-vous lui dire que j'arrive à midi ?": "pt-p-44-ex2",
    "Est-ce que je peux sortir ?": "pt-qu-051-ex1",
    "Est-ce que je peux payer par carte ?": "pt-qu-051-ex2",
    "C'est vrai que c'est loin.": "pt-op-043-ex1",
    "C'est vrai que tu avais raison.": "pt-op-043-ex2",
    "Je lisais quand il est arrivé.": "pt-st-043-ex1",
    "Je dormais quand le téléphone a sonné.": "pt-st-043-ex2",
    "Avec grand plaisir !": "pt-so-044-ex1",
    "Avec grand plaisir, quand veut-tu ?": "pt-so-044-ex2",
    "Sauf erreur de ma part, le paiement est en retard.": "pt-wo-045-ex1",
    "Sauf erreur de ma part, nous n'avons rien reçu.": "pt-wo-045-ex2",
    "J'ai peur qu'il soit en retard.": "pt-em-043-ex1",
    "J'ai peur que ce soit trop tard.": "pt-em-043-ex2",
    "Je souhaiterais passer commande.": "pt-sh-048-ex1",
    "J'aimerais passer commande.": "pt-sh-048-ex2",
    "Je me sens anxieux.": "pt-he-049-ex1",
    "Je me sens anxieuse.": "pt-he-049-ex2",
    "Dis-moi quand tu arrives.": "pt-ph-044-ex1",
    "Préviens-moi quand tu arrives.": "pt-ph-044-ex2",
    "Où puis-je trouver le compte courant ?": "pt-bn-072-ex1",
    "Où puis-je trouver l'application bancaire ?": "pt-bn-072-ex2",
    "Combien coûte la réparation de le radiateur ?": "pt-ho-072-ex1",
    "Combien coûte la réparation de le ballon d'eau chaude ?": "pt-ho-072-ex2",
    "Pouvez-vous garder le cochon d'Inde ce week-end ?": "pt-pa-072-ex1",
    "Pouvez-vous garder le canard ce week-end ?": "pt-pa-072-ex2",
    "Le club enseigne l'escalade aux enfants.": "pt-sp-072-ex1",
    "Le club enseigne la gymnastique aux enfants.": "pt-sp-072-ex2",
    "Nous avons eu la canicule toute la semaine.": "pt-na-072-ex1",
    "Nous avons eu la brume toute la semaine.": "pt-na-072-ex2",
    "J'ai perdu la soutenance.": "pt-ed-072-ex1",
    "J'ai perdu la fiche de révision.": "pt-ed-072-ex2",
    "Pouvez-vous m'envoyer l'adresse ?": "pt-de-072-ex1",
    "Pouvez-vous m'envoyer l'article ?": "pt-de-072-ex2",
    "Tu es où ?": "pt-b-51-ex1",
    "Tu es à Paris ?": "pt-b-51-ex2",
    "Près d'ici, il y a un hôtel ?": "pt-t-56-ex1",
    "Près d'ici, il y a un marché ?": "pt-t-56-ex2",
    "Je vous repasse dans dix minutes.": "pt-p-45-ex1",
    "Je vous repasse cet après-midi.": "pt-p-45-ex2",
    "Ce train va-t-il jusqu'à Nice ?": "sv-train-32",
    "Où sont les toilettes dans la station ?": "sv-metro-32",
    "Revenez en arrière jusqu'au feu.": "sv-direction-32",
    "Combien de jours ?": "sv-pharmacy-35",
    "Ma carte a été bloquée.": "sv-police-32",
    "Je voudrais vérifier mon solde.": "sv-bank-32",
    "Est-ce que le roaming est activé ?": "sv-phone-33",
    "Y a-t-il des courants forts ?": "sv-outdoor-32",
    "À quelle heure commence la visite ?": "sv-sights-35",
    "Combien de temps pour que le colis arrive ?": "sv-errands-32",
    "Je voudrais l'échanger.": "sv-clothes-33",
    "Dois-je revenir pour un contrôle ?": "sv-doctor-43",
    "La facture est-elle correcte ?": "sv-hotelstay-32",
    "Pouvez-vous m'aider à changer la roue ?": "sv-cardrive-32",
    "Combien de temps pour aller à la porte ?": "sv-security-32",
    "Tu écoutes du K-pop ?": "sv-friends-33",
    "Quel est votre emploi du temps ?": "sv-work-32",
    "Pouvez-vous m'aider pour cet exercice ?": "sv-school-33",
    "Tu as un parapluie ?": "sv-weather-32",
    "Jeudi après-midi me convient.": "sv-time-32",
    "On peut visiter les coulisses ?": "sv-culture-32",
    "Y a-t-il un parking près du stade ?": "sv-sports-32",
    "Chacun paie sa part, s'il vous plaît.": "sv-nightlife-33",
    "Je voudrais déclarer la valeur du colis.": "sv-post-32",
    "Je peux emménager le premier du mois ?": "sv-rent-33",
    "Vous utilisez des produits sans ammoniaque ?": "sv-salon-32",
    "Est-ce qu'il y a un traducteur disponible ?": "sv-admin-32",
    "Il manque une pizza dans le sac.": "sv-delivery-32",
    "On a besoin d'un témoin.": "sv-accident-32",
    "Où est le local à vélos ?": "sv-neighbor-32",
    "Il y a du sable dans les yeux de mon fils.": "sv-kids-32",
    "Est-ce que les palmes sont fournies ?": "sv-beach-32",
    "Seriez-vous intéressé par une collaboration ?": "sv3-business-032",
    "Est-ce que l'intervention est douloureuse ?": "sv3-vet-031",
    "À quelle heure ferme le spa ?": "sv3-spa-031",
    "Le garçon d'honneur a préparé un discours.": "sv3-wedding-030",
    "Y a-t-il une quête ?": "sv3-church-030",
    "Ne mélangez pas les produits.": "sv3-moving-029",
    "Avez-vous un tarif horaire ?": "sv3-garage-030",
    "J'ai une carie, je crois.": "sv3-dentist-029",
    "Mes lunettes glissent sur mon nez.": "sv3-optician-029",
    "Combien de photos tu as prises ?": "sv3-sns-029",
    "Je voudrais échanger mon billet.": "sv-train-33",
    "L'ascenseur fonctionne-t-il ?": "sv-metro-33",
    "C'est indiqué sur le plan.": "sv-direction-33",
    "Puis-je le donner à mon enfant ?": "sv-pharmacy-36",
    "Je voudrais annuler ma carte.": "sv-police-33",
    "Mon compte est à découvert.": "sv-bank-33",
    "Combien coûte l'itinérance ?": "sv-phone-34",
    "Où peut-on louer un transat ?": "sv-outdoor-33",
    "La visite dure combien de temps ?": "sv-sights-36",
    "Puis-je suivre mon colis ?": "sv-errands-33",
    "Puis-je l'échanger sans le ticket ?": "sv-clothes-34",
    "Y a-t-il une prise en charge par l'assurance ?": "sv-doctor-45",
    "Y a-t-il une erreur sur la note ?": "sv-hotelstay-33",
    "Où est la roue de secours ?": "sv-cardrive-33",
    "Puis-je passer avec l'eau ?": "sv-security-33",
    "Tu es déjà allé en France ?": "sv-friends-34",
    "Je vais vous envoyer une invitation.": "sv-work-33",
    "Je n'arrive pas à finir le devoir.": "sv-school-34",
    "Mets ton manteau.": "sv-weather-33",
    "Lundi ne m'arrange pas.": "sv-time-33",
    "Je voudrais un autographe.": "sv-culture-33",
    "On entre par quelle porte ?": "sv-sports-33",
    "Gardez la monnaie, c'est pour vous.": "sv-nightlife-34",
    "Est-ce que c'est assuré ?": "sv-post-33",
    "L'état des lieux se fait le jour de la remise des clés ?": "sv-rent-34",
    "Je voudrais un shampoing et un soin.": "sv-salon-33",
    "Je ne comprends pas ce document.": "sv-admin-33",
    "J'ai commandé une salade, pas des frites.": "sv-delivery-34",
    "Vous êtes témoin de l'accident ?": "sv-accident-33",
    "Quelqu'un a volé mon vélo dans la cave.": "sv-neighbor-33",
    "J'ai perdu mon fils de vue près du kiosque.": "sv-kids-33",
    "Je voudrais essayer le snorkeling.": "sv-beach-33",
    "Je vous envoie le contrat par courriel.": "sv3-business-033",
    "Combien de temps dure la convalescence ?": "sv3-vet-032",
    "Pouvons-nous rester après le soin ?": "sv3-spa-032",
    "Le discours était très émouvant.": "sv3-wedding-031",
    "Voici un don pour la paroisse.": "sv3-church-031",
    "Les plantes voyagent dans la voiture.": "sv3-moving-030",
    "La pièce doit-elle être commandée ?": "sv3-garage-031",
    "Le sucre me fait mal.": "sv3-dentist-030",
    "Pouvez-vous resserrer les branches ?": "sv3-optician-030",
    "Efface celle-ci, j'ai les yeux fermés.": "sv3-sns-030",
    "Puis-je annuler ma réservation ?": "sv-train-34",
    "Il n'y a pas d'escalator, seulement des escaliers.": "sv-metro-34",
    "Regardez sur votre téléphone.": "sv-direction-34",
    "Quel est l'âge minimum ?": "sv-pharmacy-37",
    "Mon appartement a été cambriolé.": "sv-police-34",
    "Je voudrais faire un virement.": "sv-bank-34",
    "Je voudrais activer les données mobiles.": "sv-phone-35",
    "Combien coûte un parasol ?": "sv-outdoor-34",
    "Y a-t-il une visite en français ?": "sv-sights-37",
    "Je voudrais retirer un colis.": "sv-errands-34",
    "Quel est le délai d'échange ?": "sv-clothes-35",
    "Donnez-moi une ordonnance, s'il vous plaît.": "sv-doctor-46",
    "Puis-je avoir le détail de la note ?": "sv-hotelstay-34",
    "Le moteur fait un drôle de bruit.": "sv-cardrive-34",
    "Où puis-je acheter de l'eau après le contrôle ?": "sv-security-34",
    "Moi, je veux visiter Paris.": "sv-friends-35",
    "L'ordre du jour est prêt.": "sv-work-34",
    "Une question, s'il vous plaît.": "sv-school-35",
    "Couvre-toi bien.": "sv-weather-34",
    "Je dois reporter le rendez-vous.": "sv-time-34",
    "Puis-je prendre une photo avec vous ?": "sv-culture-34",
    "Le match commence à quelle heure ?": "sv-sports-34",
    "C'était très bon, merci.": "sv-nightlife-35",
    "Je voudrais prendre une assurance pour ce colis.": "sv-post-34",
    "Quand est-ce que je peux récupérer les clés ?": "sv-rent-35",
    "Est-ce que vous avez un masque hydratant ?": "sv-salon-34",
    "Pouvez-vous m'expliquer ce formulaire ?": "sv-admin-34",
    "La boîte est ouverte et le plat est froid.": "sv-delivery-35",
    "Pouvez-vous me donner votre nom et votre téléphone ?": "sv-accident-34",
    "Le local à vélos est fermé à clé ?": "sv-neighbor-34",
    "Pouvez-vous appeler la sécurité du parc ?": "sv-kids-34",
    "Est-ce que l'eau est chaude ?": "sv-beach-34",
    "Pouvez-vous relire le contrat avant lundi ?": "sv3-business-034",
    "Il doit prendre un antibiotique ?": "sv3-vet-033",
    "Je voudrais un soin du visage.": "sv3-spa-033",
    "Tout le monde avait les larmes aux yeux.": "sv3-wedding-032",
    "Merci, que Dieu vous bénisse.": "sv3-church-032",
    "Le chat reste dans sa cage pour le trajet.": "sv3-moving-031",
    "Combien de temps pour recevoir la pièce ?": "sv3-garage-032",
    "J'ai la bouche sèche.": "sv3-dentist-031",
    "J'ai une ordonnance.": "sv3-optician-031",
    "Celle-là est parfaite.": "sv3-sns-031",
    "Mon train a été annulé, que faire ?": "sv-train-35",
    "Puis-je monter avec une poussette ?": "sv-metro-35",
    "Je vais vous montrer sur la carte.": "sv-direction-35",
    "Avez-vous un thermomètre ?": "sv-pharmacy-38",
    "On a cassé la vitre de ma voiture.": "sv-police-35",
    "Pouvez-vous m'aider pour le virement ?": "sv-bank-35",
    "J'ai épuisé mon forfait.": "sv-phone-36",
    "Le drapeau est-il rouge ?": "sv-outdoor-35",
    "Y a-t-il une visite en coréen ?": "sv-sights-38",
    "Voici l'avis de passage.": "sv-errands-35",
    "Le remboursement est-il possible ?": "sv-clothes-36",
    "Puis-je avoir un certificat médical ?": "sv-doctor-47",
    "Je voudrais un coffre-fort dans la chambre.": "sv-hotelstay-36",
    "Le voyant moteur est allumé.": "sv-cardrive-35",
    "Où est la salle d'embarquement ?": "sv-security-35",
    "On peut se promener ensemble.": "sv-friends-36",
    "Je vais présenter le projet.": "sv-work-35",
    "Je voudrais poser une question au professeur.": "sv-school-36",
    "N'oublie pas ton écharpe.": "sv-weather-35",
    "Je voudrais annuler le rendez-vous.": "sv-time-35",
    "C'était un excellent spectacle.": "sv-culture-35",
    "L'équipe joue contre qui ?": "sv-sports-35",
    "Est-ce qu'il y a une piste de danse ?": "sv-nightlife-36",
    "Le colis contient des produits fragiles.": "sv-post-35",
    "L'agence est-elle ouverte le samedi ?": "sv-rent-36",
    "J'ai le cuir chevelu sensible.": "sv-salon-35",
    "Quel document manque dans mon dossier ?": "sv-admin-35",
    "Le plat est arrivé renversé.": "sv-delivery-36",
    "J'ai noté le numéro de votre plaque.": "sv-accident-35",
    "L'ascenseur est encore en panne.": "sv-neighbor-35",
    "Avez-vous vu une petite fille en jaune ?": "sv-kids-35",
    "Quelle est la température de l'eau ?": "sv-beach-35",
    "Il reste un point à clarifier.": "sv3-business-035",
    "Combien de fois par jour donner les cachets ?": "sv3-vet-034",
    "Avez-vous un soin hydratant ?": "sv3-spa-034",
    "Nous lançons des pétales de rose.": "sv3-wedding-033",
    "Je voudrais un calendrier paroissial.": "sv3-church-033",
    "J'ai prévenu le syndic du déménagement.": "sv3-moving-032",
    "Est-ce que la garantie couvre cette réparation ?": "sv3-garage-033",
    "J'ai mauvaise haleine.": "sv3-dentist-032",
    "Voici mon ancienne ordonnance.": "sv3-optician-032",
    "Tu peux recadrer un peu ?": "sv3-sns-032",
    "Y a-t-il un autre train ce soir ?": "sv-train-36",
    "Où se trouvent les portiques d'accès ?": "sv-metro-36",
    "Je ne connais pas bien le quartier.": "sv-direction-36",
    "Je voudrais prendre ma température.": "sv-pharmacy-39",
    "Je voudrais une copie du procès-verbal.": "sv-police-36",
    "Je voudrais envoyer de l'argent à l'étranger.": "sv-bank-36",
    "Puis-je envoyer un SMS ?": "sv-phone-37",
    "Y a-t-il un poste de secours ?": "sv-outdoor-36",
    "Y a-t-il une visite de nuit ?": "sv-sights-39",
    "Puis-je faire une photocopie ?": "sv-errands-36",
    "Puis-je échanger sous sept jours ?": "sv-clothes-37",
    "J'ai besoin d'un certificat pour mon assurance.": "sv-doctor-48",
    "Où est la piscine de l'hôtel ?": "sv-hotelstay-37",
    "La voiture surchauffe.": "sv-cardrive-36",
    "Y a-t-il un salon ?": "sv-security-36",
    "Tu connais un bon restaurant ?": "sv-friends-37",
    "Puis-je poser une question ?": "sv-work-36",
    "Je vais être absent demain.": "sv-school-37",
    "Il fait bon aujourd'hui.": "sv-weather-36",
    "Pouvons-nous déplacer le rendez-vous ?": "sv-time-36",
    "La musique était magnifique.": "sv-culture-36",
    "Quel est le score ?": "sv-sports-36",
    "Quelle est la musique ce soir ?": "sv-nightlife-37",
    "Y a-t-il des objets interdits dans ce colis ?": "sv-post-36",
    "Je voudrais revoir l'appartement un autre jour.": "sv-rent-37",
    "Ça me démange depuis quelques jours.": "sv-salon-36",
    "Est-ce que ce document est accepté ?": "sv-admin-36",
    "Je voudrais être remboursé de cette commande.": "sv-delivery-37",
    "Le feu était vert pour moi.": "sv-accident-36",
    "Est-ce que vous avez appelé le syndic ?": "sv-neighbor-36",
    "Elle a un ballon dans les mains.": "sv-kids-36",
    "Est-ce qu'il y a des rochers sous l'eau ?": "sv-beach-36",
    "Nous sommes d'accord sur les grandes lignes.": "sv3-business-036",
    "Il faut lui donner le médicament pendant une semaine.": "sv3-vet-035",
    "Faites-vous des gommages au sel ?": "sv3-spa-035",
    "Faites attention aux confettis.": "sv3-wedding-034",
    "Le bulletin paroissial est sur la table.": "sv3-church-034",
    "L'ancien locataire a rendu les clés.": "sv3-moving-033",
    "La voiture est encore sous garantie.": "sv3-garage-034",
    "Je me brosse les dents deux fois par jour.": "sv3-dentist-033",
    "L'ordonnance est valable combien de temps ?": "sv3-optician-033",
    "Mets un filtre chaud ?": "sv3-sns-033",
    "Où puis-je trouver un taxi à la sortie ?": "sv-train-37",
    "Mon ticket ne passe pas le portique.": "sv-metro-37",
    "Je ne suis pas d'ici.": "sv-direction-37",
    "Avez-vous un tensiomètre ?": "sv-pharmacy-40",
    "Combien de temps prend la déclaration ?": "sv-police-37",
    "Combien de temps pour le virement ?": "sv-bank-37",
    "Je n'arrive pas à envoyer de message.": "sv-phone-38",
    "Puis-je nager jusqu'à la bouée ?": "sv-outdoor-37",
    "Faut-il porter des chaussures adaptées ?": "sv-sights-40",
    "Combien coûte une photocopie ?": "sv-errands-37",
    "Gardez le ticket de caisse.": "sv-clothes-38",
    "Où est la pharmacie ?": "sv-doctor-49",
    "La piscine est-elle ouverte le soir ?": "sv-hotelstay-38",
    "Pouvez-vous appeler une dépanneuse ?": "sv-cardrive-37",
    "Puis-je utiliser le salon avec ce billet ?": "sv-security-37",
    "Je connais un petit café sympa.": "sv-friends-38",
    "Bonne question, je vais vérifier.": "sv-work-37",
    "Puis-je avoir un justificatif d'absence ?": "sv-school-38",
    "Il fait doux ce soir.": "sv-weather-37",
    "Je serai en retard de dix minutes.": "sv-time-37",
    "J'ai adoré l'ambiance.": "sv-culture-37",
    "L'équipe a gagné !": "sv-sports-37",
    "Le DJ commence à quelle heure ?": "sv-nightlife-38",
    "Est-ce que je peux envoyer du liquide ?": "sv-post-37",
    "Est-ce que je peux visiter en fin de journée ?": "sv-rent-38",
    "J'ai les cheveux très secs.": "sv-salon-37",
    "Il faut une photo d'identité récente ?": "sv-admin-37",
    "Je voudrais un avoir sur la prochaine commande.": "sv-delivery-38",
    "Il a grillé le stop.": "sv-accident-37",
    "Le plombier doit passer cet après-midi.": "sv-neighbor-37",
    "Attendez, je crois que c'est mon enfant qui pleure.": "sv-kids-37",
    "Attention aux oursins !": "sv-beach-37",
    "Quand pouvez-vous signer ?": "sv3-business-037",
    "Mon chien refuse de prendre son comprimé.": "sv3-vet-036",
    "Je voudrais un soin pour les mains.": "sv3-spa-036",
    "On prend une photo de groupe ?": "sv3-wedding-035",
    "Quand a lieu la première communion ?": "sv3-church-035",
    "On fait l'état des lieux ensemble.": "sv3-moving-034",
    "Je voudrais prendre rendez-vous pour lundi.": "sv3-garage-035",
    "Quel dentifrice conseillez-vous ?": "sv3-dentist-034",
    "Est-ce que la mutuelle rembourse ?": "sv3-optician-034",
    "On refait la photo ?": "sv3-sns-034",
    "Le train est-il à l'heure à l'arrivée ?": "sv-train-38",
    "Le contrôleur vérifie les billets à la sortie.": "sv-metro-38",
    "Demandez à ce monsieur.": "sv-direction-38",
    "Je voudrais du désinfectant.": "sv-pharmacy-41",
    "Faut-il revenir demain ?": "sv-police-38",
    "Quels sont les frais de virement ?": "sv-bank-38",
    "Mon numéro est le zéro six.": "sv-phone-39",
    "Où sont les toilettes de la plage ?": "sv-outdoor-38",
    "Le lieu est-il adapté aux enfants ?": "sv-sights-41",
    "Je voudrais trois copies de ce document.": "sv-errands-38",
    "J'ai perdu le ticket.": "sv-clothes-39",
    "Où est l'hôpital le plus proche ?": "sv-doctor-50",
    "Y a-t-il une salle de sport ?": "sv-hotelstay-39",
    "Je suis tombé en panne sur l'autoroute.": "sv-cardrive-38",
    "Y a-t-il une prise pour recharger ?": "sv-security-38",
    "On se voit ce week-end ?": "sv-friends-39",
    "Je ne suis pas tout à fait d'accord.": "sv-work-39",
    "J'étais malade hier.": "sv-school-39",
    "Le temps est magnifique.": "sv-weather-38",
    "J'ai rendez-vous à quinze heures.": "sv-time-39",
    "On y va à pied ?": "sv-culture-38",
    "Quel beau but !": "sv-sports-38",
    "C'est trop fort, on peut baisser le son ?": "sv-nightlife-39",
    "Je n'ai pas reçu mon chèque.": "sv-post-38",
    "Le propriétaire habite-t-il dans l'immeuble ?": "sv-rent-39",
    "J'ai les pointes abîmées.": "sv-salon-38",
    "Est-ce que la photo doit être en couleur ?": "sv-admin-38",
    "Je voudrais signaler un problème avec la commande.": "sv-delivery-39",
    "La voiture derrière m'a percuté.": "sv-accident-38",
    "Il y a une fuite chez vous, on voit l'eau au plafond.": "sv-neighbor-38",
    "Ne pleure pas, maman est là.": "sv-kids-38",
    "Je me suis coupé le pied sur un coquillage.": "sv-beach-38",
    "Je dois demander l'accord de mon directeur.": "sv3-business-038",
    "Je peux le mélanger à sa pâtée ?": "sv3-vet-037",
    "Mes pieds sont très secs.": "sv3-spa-037",
    "Tout le monde regarde l'appareil !": "sv3-wedding-036",
    "Le baptême est prévu samedi prochain.": "sv3-church-036",
    "Le propriétaire note les compteurs.": "sv3-moving-035",
    "Pouvez-vous me prêter une voiture ?": "sv3-garage-036",
    "Faut-il utiliser du fil dentaire ?": "sv3-dentist-035",
    "Pouvez-vous m'écrire le prix de ces verres ?": "sv3-optician-035",
    "Je vais l'envoyer au groupe.": "sv3-sns-035",
    "Est-ce que cette rame va au centre-ville ?": "sv-train-39",
    "Je voudrais recharger ma carte.": "sv-metro-39",
    "Demandez au policier, il saura.": "sv-direction-39",
    "Avez-vous de l'alcool à 70 degrés ?": "sv-pharmacy-42",
    "Puis-je avoir confirmation écrite ?": "sv-police-39",
    "Je voudrais déposer des espèces.": "sv-bank-39",
    "Pouvez-vous me rappeler ?": "sv-phone-40",
    "Est-ce que la mer est froide ?": "sv-outdoor-39",
    "Y a-t-il une réduction pour les familles ?": "sv-sights-42",
    "Avez-vous une imprimante ?": "sv-errands-40",
    "Puis-je avoir une facture ?": "sv-clothes-40",
    "J'ai besoin de soins immédiats.": "sv-doctor-51",
    "Le parking est-il compris ?": "sv-hotelstay-40",
    "Où est le garage le plus proche ?": "sv-cardrive-39",
    "Le Wi-Fi de l'aéroport fonctionne-t-il ?": "sv-security-39",
    "À quelle heure ?": "sv-friends-40",
    "Je vois ce que vous voulez dire.": "sv-work-40",
    "Je vais rattraper le cours.": "sv-school-40",
    "Le temps change vite.": "sv-weather-39",
    "Pouvez-vous me le confirmer ?": "sv-time-40",
    "Le théâtre est-il loin ?": "sv-culture-39",
    "On va faire une randonnée ?": "sv-sports-39",
    "On peut réserver une table près de la scène ?": "sv-nightlife-40",
    "Je voudrais faire opposition sur un chèque perdu.": "sv-post-39",
    "Y a-t-il un règlement de copropriété ?": "sv-rent-40",
    "Vous pouvez couper les fourches ?": "sv-salon-39",
    "Il faut combien de photos ?": "sv-admin-39",
    "Puis-je parler au responsable ?": "sv-delivery-40",
    "Je n'ai pas vu le cycliste arriver.": "sv-accident-39",
    "Je vais couper l'eau tout de suite.": "sv-neighbor-39",
    "Tu veux un câlin ?": "sv-kids-39",
    "Est-ce qu'il y a une douche sur la plage ?": "sv-beach-39",
    "Je vous donne une réponse définitive vendredi.": "sv3-business-039",
    "Changez-vous les croquettes ?": "sv3-vet-038",
    "Pouvez-vous enlever le vernis ?": "sv3-spa-038",
    "Placez-vous devant la cathédrale.": "sv3-wedding-037",
    "Nous venons pour le catéchisme.": "sv3-church-037",
    "Le compteur d'électricité est dans la cave.": "sv3-moving-036",
    "Y a-t-il une voiture de courtoisie ?": "sv3-garage-037",
    "Je grince des dents la nuit.": "sv3-dentist-036",
    "Ce modèle existe en plusieurs couleurs ?": "sv3-optician-036",
    "Tu as reçu mon lien ?": "sv3-sns-036",
    "Je cherche le quai des trains internationaux.": "sv-train-40",
    "Où est la borne de recharge ?": "sv-metro-40",
    "La rue est-elle piétonne ?": "sv-direction-40",
    "Je voudrais une bande élastique.": "sv-pharmacy-43",
    "Je ne me souviens pas de l'heure exacte.": "sv-police-40",
    "Je voudrais déposer un chèque.": "sv-bank-40",
    "Laissez-moi un message vocal.": "sv-phone-41",
    "L'eau est-elle chaude ?": "sv-outdoor-40",
    "Puis-je entrer avec un sac à dos ?": "sv-sights-43",
    "Où trouver un serrurier ?": "sv-errands-41",
    "Je voudrais un sac.": "sv-clothes-41",
    "Le cabinet est-il ouvert le samedi ?": "sv-doctor-52",
    "Combien coûte le parking ?": "sv-hotelstay-41",
    "Combien coûte le dépannage ?": "sv-cardrive-40",
    "Mon passeport est-il vérifié ?": "sv-security-40",
    "C'est parfait pour moi.": "sv-friends-41",
    "Nous sommes sur la même longueur d'onde.": "sv-work-41",
    "Où sont les cours de niveau intermédiaire ?": "sv-school-41",
    "Il fait un temps magnifique pour marcher.": "sv-weather-40",
    "Rappelez-moi la veille.": "sv-time-41",
    "Je voudrais réserver une table pour deux.": "sv-culture-40",
    "Tu fais du sport régulièrement ?": "sv-sports-40",
    "Il y a un spectacle ce soir ?": "sv-nightlife-41",
    "Est-ce que mon mandat est arrivé ?": "sv-post-40",
    "Est-ce que les soirées entre amis sont tolérées ?": "sv-rent-41",
    "Je voudrais une permanente.": "sv-salon-40",
    "Je dois fournir une copie de chaque page ?": "sv-admin-40",
    "Je voudrais annuler ma commande.": "sv-delivery-41",
    "Le piéton a traversé sans regarder.": "sv-accident-40",
    "Il faut prévenir le gardien.": "sv-neighbor-40",
    "Tu as soif ? Tiens, prends de l'eau.": "sv-kids-40",
    "Où est le vestiaire ?": "sv-beach-40",
    "Parfait, nous avons un accord.": "sv3-business-040",
    "Quelle quantité de croquettes par jour ?": "sv3-vet-039",
    "Je voudrais une manucure et une pédicure.": "sv3-spa-039",
    "Le photographe va nous suivre au parc.": "sv3-wedding-038",
    "Les enfants vont au catéchisme le mercredi.": "sv3-church-038",
    "Voici le numéro du compteur.": "sv3-moving-037",
    "Je peux attendre sur place ?": "sv3-garage-038",
    "J'ai une dent dévitalisée.": "sv3-dentist-037",
    "Avez-vous un étui pour les lunettes ?": "sv3-optician-037",
    "Je ne veux pas qu'on me reconnaisse.": "sv3-sns-037",
    "Pouvez-vous vérifier mon billet ?": "sv-train-41",
    "Le distributeur rend-il la monnaie ?": "sv-metro-41",
    "Puis-je y aller à pied ?": "sv-direction-41",
    "Avez-vous de la glace pour une poche froide ?": "sv-pharmacy-44",
    "C'était vers vingt-deux heures.": "sv-police-41",
    "Le chèque est en euros.": "sv-bank-41",
    "Je n'ai pas de message.": "sv-phone-42",
    "À quelle heure est la marée haute ?": "sv-outdoor-41",
    "Où déposer les sacs ?": "sv-sights-44",
    "Je me suis enfermé dehors.": "sv-errands-42",
    "Puis-je avoir un sac en papier ?": "sv-clothes-42",
    "Je voudrais un rendez-vous demain.": "sv-doctor-53",
    "Puis-je garer la voiture devant l'hôtel ?": "sv-hotelstay-42",
    "Puis-je stationner ici ?": "sv-cardrive-41",
    "Où est le contrôle des passeports ?": "sv-security-41",
    "On se retrouve devant la gare.": "sv-friends-42",
    "Pouvez-vous préciser ?": "sv-work-42",
    "Je suis débutant en français.": "sv-school-42",
    "On va à la plage ?": "sv-weather-41",
    "Ça prend combien de temps ?": "sv-time-42",
    "Puis-je avoir un programme ?": "sv-culture-41",
    "Moi, je cours tous les matins.": "sv-sports-41",
    "L'entrée est payante ?": "sv-nightlife-42",
    "Je voudrais encaisser ce mandat.": "sv-post-41",
    "La peinture a été refaite récemment ?": "sv-rent-42",
    "Je voudrais défriser mes cheveux.": "sv-salon-41",
    "Je voudrais faire certifier conforme une copie.": "sv-admin-41",
    "Est-ce que la commande est déjà en préparation ?": "sv-delivery-42",
    "Je roulais à trente kilomètres heure.": "sv-accident-41",
    "Est-ce que vous avez les clés de la cave ?": "sv-neighbor-41",
    "Tu veux un petit gâteau ?": "sv-kids-41",
    "Est-ce qu'il y a des cabines pour se changer ?": "sv-beach-41",
    "Trinquons à notre collaboration !": "sv3-business-041",
    "Est-ce que ce sac de croquettes convient aux chiots ?": "sv3-vet-040",
    "Combien coûte la pose de faux ongles ?": "sv3-spa-040",
    "Sourire, s'il vous plaît !": "sv3-wedding-039",
    "Y a-t-il une école du dimanche ?": "sv3-church-039",
    "Il faut ouvrir le contrat d'électricité.": "sv3-moving-038",
    "Combien de temps pour changer un pneu ?": "sv3-garage-039",
    "Je voudrais faire un contrôle.": "sv3-dentist-038",
    "J'ai besoin d'un cordon pour les lunettes.": "sv3-optician-038",
    "Change la confidentialité en privé.": "sv3-sns-038",
    "Je n'ai pas eu le temps de composter.": "sv-train-42",
    "Quel est le temps d'attente pour le prochain bus ?": "sv-metro-42",
    "Y a-t-il un raccourci ?": "sv-direction-42",
    "Je voudrais des vitamines.": "sv-pharmacy-45",
    "Cela s'est passé près de la gare.": "sv-police-42",
    "Puis-je payer par chèque ?": "sv-bank-42",
    "J'ai un appel manqué de ce numéro.": "sv-phone-44",
    "Combien de temps reste-t-on à marée basse ?": "sv-outdoor-42",
    "Y a-t-il une consigne ?": "sv-sights-45",
    "Ma clé est cassée dans la serrure.": "sv-errands-43",
    "Je cherche le rayon des chaussures.": "sv-clothes-43",
    "Le médecin fait-il des visites à domicile ?": "sv-doctor-54",
    "Où trouver un ascenseur ?": "sv-hotelstay-43",
    "Le stationnement est-il payant ?": "sv-cardrive-42",
    "Je suis en transit.": "sv-security-42",
    "Je serai là à huit heures.": "sv-friends-43",
    "Je n'ai pas bien compris.": "sv-work-43",
    "Quel est votre niveau ?": "sv-school-43",
    "Il fait trop chaud pour sortir.": "sv-weather-42",
    "Ça dure une heure.": "sv-time-43",
    "Y a-t-il un bar dans la salle ?": "sv-culture-42",
    "On va courir au parc ?": "sv-sports-42",
    "L'entrée coûte combien par personne ?": "sv-nightlife-43",
    "Je voudrais acheter un carnet de timbres.": "sv-post-42",
    "Il y a de l'humidité sur ce mur ?": "sv-rent-43",
    "Un lissage coûte combien ?": "sv-salon-42",
    "Où est-ce que je peux faire une photocopie ?": "sv-admin-42",
    "Je voudrais modifier ma commande.": "sv-delivery-43",
    "Il pleuvait et la route était glissante.": "sv-accident-42",
    "Le compteur d'eau est dans le local technique.": "sv-neighbor-42",
    "On va manger après le parc.": "sv-kids-42",
    "Est-ce que les toilettes sont payantes ?": "sv-beach-42",
    "Merci, ce fut une réunion très utile.": "sv3-business-042",
    "Mon chat est allergique au poulet.": "sv3-vet-041",
    "Est-ce que le vernis est compris dans le prix ?": "sv3-spa-041",
    "On peut faire une photo avec les mariés ?": "sv3-wedding-040",
    "Je voudrais parler au responsable de la chorale.": "sv3-church-040",
    "Le fournisseur demande un justificatif de domicile.": "sv3-moving-039",
    "La roue de secours est dans le coffre.": "sv3-garage-040",
    "Une radio est-elle nécessaire ?": "sv3-dentist-039",
    "Réparez-vous les lunettes achetées ailleurs ?": "sv3-optician-039",
    "Je peux supprimer mon commentaire ?": "sv3-sns-039",
    "Voici mon billet électronique.": "sv-train-43",
    "Y a-t-il un bus de nuit ?": "sv-metro-43",
    "Quel est le chemin le plus court ?": "sv-direction-43",
    "Avez-vous un spray antimoustique ?": "sv-pharmacy-46",
    "Je cherche mon sac, je l'ai peut-être égaré.": "sv-police-44",
    "Acceptez-vous les cartes de crédit ?": "sv-bank-43",
    "Pouvez-vous répéter plus lentement ?": "sv-phone-45",
    "Où peut-on garer la voiture près de la plage ?": "sv-outdoor-43",
    "Je voudrais deux places pour ce soir.": "sv-sights-46",
    "Pouvez-vous ouvrir la porte ?": "sv-errands-44",
    "Où sont les soldes ?": "sv-clothes-44",
    "Je peux décrire mes symptômes ?": "sv-doctor-55",
    "L'ascenseur ne fonctionne pas.": "sv-hotelstay-44",
    "J'ai pris un PV.": "sv-cardrive-43",
    "Je ne suis pas resté dans le pays.": "sv-security-43",
    "Excuse-moi du retard.": "sv-friends-44",
    "Parlez un peu plus lentement, s'il vous plaît.": "sv-work-44",
    "Où se trouve l'amphithéâtre ?": "sv-school-44",
    "On reste à l'intérieur.": "sv-weather-43",
    "Est-ce que c'est urgent ?": "sv-time-44",
    "Le parking est-il près du théâtre ?": "sv-culture-43",
    "Tu veux jouer au foot ?": "sv-sports-43",
    "Il y a un vestiaire ?": "sv-nightlife-44",
    "Avez-vous des timbres à collection ?": "sv-post-43",
    "Ce sont des fenêtres à double vitrage ?": "sv-rent-44",
    "Combien coûte une coupe femme ?": "sv-salon-43",
    "Je voudrais un formulaire de demande d'asile.": "sv-admin-43",
    "Vous avez oublié la sauce.": "sv-delivery-44",
    "Je ne suis pas d'accord avec votre version.": "sv-accident-43",
    "Vous pouvez arroser mes plantes pendant mes vacances ?": "sv-neighbor-43",
    "Est-ce que tu as envie de faire pipi ?": "sv-kids-43",
    "Où est le distributeur de boissons ?": "sv-beach-43",
    "Je vous raccompagne jusqu'à l'ascenseur.": "sv3-business-043",
    "Y a-t-il un aliment spécial pour les reins ?": "sv3-vet-042",
    "Je préfère une couleur claire.": "sv3-spa-042",
    "Le vin d'honneur est servi dans le jardin.": "sv3-wedding-041",
    "La chorale répète le jeudi soir.": "sv3-church-041",
    "Le contrat de gaz prend effet lundi.": "sv3-moving-040",
    "Je vais à la gare.": "pt-b-52-ex1",
    "Je vais chez Paul.": "pt-b-52-ex2",
    "Je voudrais un taxi pour la gare, s'il vous plaît.": "pt-t-57-ex1",
    "Je voudrais un taxi pour l'aéroport.": "pt-t-57-ex2",
    "Vous êtes bien le restaurant Le Sud ?": "pt-p-46-ex1",
    "Vous êtes bien Madame Laurent ?": "pt-p-46-ex2",
    "Est-ce que vous pourriez répéter ?": "pt-qu-052-ex1",
    "Est-ce que vous pourriez parler moins vite ?": "pt-qu-052-ex2",
    "C'est pas vrai !": "pt-op-044-ex1",
    "C'est pas vrai, c'est pas possible !": "pt-op-044-ex2",
    "Il a cuisiné pendant que je travaillais.": "pt-st-044-ex1",
    "Il est sorti pendant que je dormais.": "pt-st-044-ex2",
    "Volontiers !": "pt-so-045-ex1",
    "Très volontiers !": "pt-so-045-ex2",
    "Je vous envoie un rappel.": "pt-wo-046-ex1",
    "Un petit rappel pour la réunion.": "pt-wo-046-ex2",
    "Ça me fait peur.": "pt-em-044-ex1",
    "Ça me fait un peu peur.": "pt-em-044-ex2",
    "Quand sera-t-il disponible ?": "pt-sh-049-ex1",
    "Quand arrive le prochain lot ?": "pt-sh-049-ex2",
    "Je fais des crises de panique.": "pt-he-050-ex1",
    "Je stresse beaucoup.": "pt-he-050-ex2",
    "Tu peux m'envoyer le lien ?": "pt-ph-045-ex1",
    "Envoie-moi le lien, s'il te plaît.": "pt-ph-045-ex2",
    "Où puis-je trouver le compte épargne ?": "pt-bn-073-ex1",
    "Où puis-je trouver le plafond de paiement ?": "pt-bn-073-ex2",
    "Combien coûte la réparation de la plomberie ?": "pt-ho-073-ex1",
    "Combien coûte la réparation de l'ascenseur ?": "pt-ho-073-ex2",
    "Pouvez-vous garder la souris ce week-end ?": "pt-pa-073-ex1",
    "Pouvez-vous garder le mouton ce week-end ?": "pt-pa-073-ex2",
    "Le club enseigne le badminton aux enfants.": "pt-sp-073-ex1",
    "Le club enseigne le golf aux enfants.": "pt-sp-073-ex2",
    "Nous avons eu l'averse toute la semaine.": "pt-na-073-ex1",
    "Nous avons eu le givre toute la semaine.": "pt-na-073-ex2",
    "J'ai perdu le diplôme.": "pt-ed-073-ex1",
    "J'ai perdu le résumé.": "pt-ed-073-ex2",
    "Pouvez-vous m'envoyer le numéro de commande ?": "pt-de-073-ex1",
    "Pouvez-vous m'envoyer le produit ?": "pt-de-073-ex2",
    "Tu vas où ?": "pt-b-53-ex1",
    "Tu vas au marché ?": "pt-b-53-ex2",
    "Pour aller à la tour Eiffel, s'il vous plaît ?": "pt-t-58-ex1",
    "Pour aller à l'hôtel du Louvre, s'il vous plaît ?": "pt-t-58-ex2",
    "J'ai un problème avec ma commande.": "pt-p-47-ex1",
    "J'ai un problème avec la carte bancaire.": "pt-p-47-ex2",
    "Qu'est-ce que tu penses de ce film ?": "pt-qu-053-ex1",
    "Qu'est-ce que tu penses de mon idée ?": "pt-qu-053-ex2",
    "C'est faux.": "pt-op-045-ex1",
    "Non, c'est faux.": "pt-op-045-ex2",
    "Pendant que je cherchais, il est parti.": "pt-st-045-ex1",
    "Pendant qu'elle parlait, j'ai compris.": "pt-st-045-ex2",
    "Oui, bien sûr !": "pt-so-046-ex1",
    "Oui, bien sûr, avec plaisir.": "pt-so-046-ex2",
    "Je vous remercie de votre compréhension.": "pt-wo-047-ex1",
    "Merci pour votre compréhension.": "pt-wo-047-ex2",
    "Ça m'inquiète.": "pt-em-045-ex1",
    "Ça m'inquiète un peu.": "pt-em-045-ex2",
    "Combien de temps pour la commande ?": "pt-sh-050-ex1",
    "Ça arrive dans combien de temps ?": "pt-sh-050-ex2",
    "J'ai besoin de voir un médecin.": "pt-he-051-ex1",
    "Je dois consulter un médecin.": "pt-he-051-ex2",
    "Envoie-moi la photo.": "pt-ph-046-ex1",
    "Tu peux m'envoyer la photo ?": "pt-ph-046-ex2",
    "Où puis-je trouver le virement ?": "pt-bn-074-ex1",
    "Où puis-je trouver le découvert autorisé ?": "pt-bn-074-ex2",
    "Combien coûte la réparation de la serrure ?": "pt-ho-074-ex1",
    "Combien coûte la réparation de la minuterie de l'escalier ?": "pt-ho-074-ex2",
    "Pouvez-vous garder le canari ce week-end ?": "pt-pa-074-ex1",
    "Pouvez-vous garder la chèvre ce week-end ?": "pt-pa-074-ex2",
    "Le club enseigne le volley-ball aux enfants.": "pt-sp-074-ex1",
    "Le club enseigne l'aviron aux enfants.": "pt-sp-074-ex2",
    "Nous avons eu la brise toute la semaine.": "pt-na-074-ex1",
    "Nous avons eu la sécheresse toute la semaine.": "pt-na-074-ex2",
    "J'ai perdu l'emploi du temps.": "pt-ed-074-ex1",
    "J'ai perdu la copie.": "pt-ed-074-ex2",
    "Pouvez-vous m'envoyer le délai ?": "pt-de-074-ex1",
    "Pouvez-vous m'envoyer la boîte ?": "pt-de-074-ex2",
    "Je reste deux jours.": "pt-b-54-ex1",
    "Je reste ici.": "pt-b-54-ex2",
    "C'est combien jusqu'à la gare ?": "pt-t-59-ex1",
    "C'est combien pour deux ?": "pt-t-59-ex2",
    "Ma commande n'est pas arrivée.": "pt-p-48-ex1",
    "Ma commande n'est pas complète.": "pt-p-48-ex2",
    "Tu trouves ce resto sympa ?": "pt-qu-054-ex1",
    "Tu trouves ça cher ?": "pt-qu-054-ex2",
    "C'est complètement faux.": "pt-op-046-ex1",
    "Mais c'est complètement faux !": "pt-op-046-ex2",
    "Quand il est arrivé, on a mangé.": "pt-st-046-ex1",
    "Quand j'ai vu la voiture, j'ai souri.": "pt-st-046-ex2",
    "Carrément !": "pt-so-047-ex1",
    "Carrément, ça me fait plaisir.": "pt-so-047-ex2",
    "Excusez-moi pour ce retard.": "pt-wo-048-ex1",
    "Je vous présente mes excuses pour ce retard.": "pt-wo-048-ex2",
    "Je suis inquiet.": "pt-em-046-ex1",
    "Je suis inquiet pour lui.": "pt-em-046-ex2",
    "Livrez-vous à domicile ?": "pt-sh-051-ex1",
    "Vous livrez à l'étranger ?": "pt-sh-051-ex2",
    "Je voudrais prendre rendez-vous.": "pt-he-052-ex1",
    "Je voudrais un rendez-vous.": "pt-he-052-ex2",
    "Je t'envoie tout de suite.": "pt-ph-047-ex1",
    "Je te l'envoie dans une seconde.": "pt-ph-047-ex2",
    "Où puis-je trouver le prélèvement automatique ?": "pt-bn-075-ex1",
    "Où puis-je trouver la carte virtuelle ?": "pt-bn-075-ex2",
    "Combien coûte la réparation de la fenêtre ?": "pt-ho-075-ex1",
    "Combien coûte la réparation de la porte d'entrée ?": "pt-ho-075-ex2",
    "Pouvez-vous garder le poney ce week-end ?": "pt-pa-075-ex1",
    "Pouvez-vous garder l'âne ce week-end ?": "pt-pa-075-ex2",
    "Le club enseigne le rugby aux enfants.": "pt-sp-075-ex1",
    "Le club enseigne le skateboard aux enfants.": "pt-sp-075-ex2",
    "Nous avons eu le gel toute la semaine.": "pt-na-075-ex1",
    "Nous avons eu l'inondation toute la semaine.": "pt-na-075-ex2",
    "J'ai perdu le devoir.": "pt-ed-075-ex1",
    "J'ai perdu l'étudiant.": "pt-ed-075-ex2",
    "Pouvez-vous m'envoyer le livreur ?": "pt-de-075-ex1",
    "Pouvez-vous m'envoyer le sac ?": "pt-de-075-ex2",
    "Je prends le menu.": "pt-b-55-ex1",
    "Je prends le métro.": "pt-b-55-ex2",
    "Arrêtez-vous ici, s'il vous plaît.": "pt-t-60-ex1",
    "Arrêtez-vous à la prochaine place.": "pt-t-60-ex2",
    "Je voudrais un remboursement, s'il vous plaît.": "pt-p-49-ex1",
    "Je voudrais un remboursement partiel.": "pt-p-49-ex2",
    "Comment tu trouves ma nouvelle coupe ?": "pt-qu-055-ex1",
    "Comment tu trouves ce quartier ?": "pt-qu-055-ex2",
    "C'est exact.": "pt-op-047-ex1",
    "Oui, c'est exact.": "pt-op-047-ex2",
    "Dès qu'il est arrivé, on est partis.": "pt-st-047-ex1",
    "Dès que j'ai eu le message, j'ai appelé.": "pt-st-047-ex2",
    "Ça me fait très plaisir.": "pt-so-048-ex1",
    "Ça me ferait très plaisir.": "pt-so-048-ex2",
    "Désolé de répondre si tard.": "pt-wo-049-ex1",
    "Veuillez m'excuser pour ma réponse tardive.": "pt-wo-049-ex2",
    "Je suis inquiète.": "pt-em-047-ex1",
    "Je suis inquiète pour mon fils.": "pt-em-047-ex2",
    "Je voudrais la livraison à domicile.": "pt-sh-052-ex1",
    "Vous pouvez livrer chez moi ?": "pt-sh-052-ex2",
    "Avez-vous un créneau aujourd'hui ?": "pt-he-053-ex1",
    "Vous avez de la place aujourd'hui ?": "pt-he-053-ex2",
    "Tu as reçu mon message ?": "pt-ph-048-ex1",
    "Tu as vu mon message ?": "pt-ph-048-ex2",
    "Je voudrais résilier la carte bancaire.": "pt-bn-081-ex1",
    "Je voudrais résilier le code secret.": "pt-bn-081-ex2",
    "Le technicien viendra examiner la chaudière.": "pt-ho-081-ex1",
    "Le technicien viendra examiner le compteur d'électricité.": "pt-ho-081-ex2",
    "Mon voisin m'a offert le chien.": "pt-pa-081-ex1",
    "Mon voisin m'a offert le hamster.": "pt-pa-081-ex2",
    "Je voudrais essayer le football.": "pt-sp-081-ex1",
    "Je voudrais essayer le jogging.": "pt-sp-081-ex2",
    "Les enfants adorent le soleil.": "pt-na-081-ex1",
    "Les enfants adorent le brouillard.": "pt-na-081-ex2",
    "Pouvez-vous vérifier le cours ?": "pt-ed-081-ex1",
    "Pouvez-vous vérifier le dictionnaire ?": "pt-ed-081-ex2",
    "Il faut confirmer le colis avant l'expédition.": "pt-de-081-ex1",
    "Il faut confirmer le point relais avant l'expédition.": "pt-de-081-ex2",
    "Je cherche un hôtel.": "pt-b-56-ex1",
    "Je cherche mon téléphone.": "pt-b-56-ex2",
    "Vous pouvez parler plus lentement ?": "pt-t-61-ex1",
    "Vous pouvez conduire plus lentement ?": "pt-t-61-ex2",
    "Je voudrais déposer une réclamation.": "pt-p-50-ex1",
    "Je voudrais déposer une réclamation par email.": "pt-p-50-ex2",
    "Comment vous trouvez la ville ?": "pt-qu-056-ex1",
    "Comment vous trouvez ce plat ?": "pt-qu-056-ex2",
    "C'est exactement ça.": "pt-op-048-ex1",
    "Voilà, c'est exactement ça.": "pt-op-048-ex2",
    "Aussitôt qu'il a ouvert la porte, il a ri.": "pt-st-048-ex1",
    "Aussitôt que j'ai vu le prix, j'ai renoncé.": "pt-st-048-ex2",
    "J'accepte avec joie.": "pt-so-049-ex1",
    "Nous acceptons avec joie.": "pt-so-049-ex2",
    "Je vous prie de m'excuser pour ce malentendu.": "pt-wo-050-ex1",
    "Je vous prie de m'excuser pour le dérangement.": "pt-wo-050-ex2",
    "Je m'inquiète pour ma mère.": "pt-em-048-ex1",
    "Je m'inquiète pour toi.": "pt-em-048-ex2",
    "La livraison est-elle comprise ?": "pt-sh-053-ex1",
    "Les frais de port sont compris ?": "pt-sh-053-ex2",
    "Le médecin peut-il me recevoir maintenant ?": "pt-he-054-ex1",
    "C'est urgent, pouvez-vous me recevoir ?": "pt-he-054-ex2",
    "Je t'ai répondu.": "pt-ph-049-ex1",
    "Je viens de répondre.": "pt-ph-049-ex2",
    "Je voudrais résilier le compte courant.": "pt-bn-082-ex1",
    "Je voudrais résilier l'application bancaire.": "pt-bn-082-ex2",
    "Le technicien viendra examiner le radiateur.": "pt-ho-082-ex1",
    "Le technicien viendra examiner le ballon d'eau chaude.": "pt-ho-082-ex2",
    "Mon voisin m'a offert le chat.": "pt-pa-082-ex1",
    "Mon voisin m'a offert la tortue.": "pt-pa-082-ex2",
    "Je voudrais essayer le tennis.": "pt-sp-082-ex1",
    "Je voudrais essayer le yoga.": "pt-sp-082-ex2",
    "Les enfants adorent la pluie.": "pt-na-082-ex1",
    "Les enfants adorent la chaleur.": "pt-na-082-ex2",
    "Pouvez-vous vérifier l'examen ?": "pt-ed-082-ex1",
    "Pouvez-vous vérifier la bibliothèque ?": "pt-ed-082-ex2",
    "Il faut confirmer la commande avant l'expédition.": "pt-de-082-ex1",
    "Il faut confirmer le carton avant l'expédition.": "pt-de-082-ex2",
    "Je commence à comprendre.": "pt-b-57-ex1",
    "Je commence le travail à neuf heures.": "pt-b-57-ex2",
    "Ici, c'est bon, merci.": "pt-t-62-ex1",
    "À droite, c'est bon, merci.": "pt-t-62-ex2",
    "Pouvez-vous faire un geste commercial ?": "pt-p-51-ex1",
    "Pouvez-vous faire un geste sur le prix ?": "pt-p-51-ex2",
    "Qu'est-ce que ça veut dire ?": "pt-qu-057-ex1",
    "Ça veut dire quoi ?": "pt-qu-057-ex2",
    "Tout à fait.": "pt-op-049-ex1",
    "Tout à fait d'accord.": "pt-op-049-ex2",
    "À peine étais-je entré qu'on m'a appelé.": "pt-st-049-ex1",
    "À peine a-t-il fini qu'il est parti.": "pt-st-049-ex2",
    "Je veux bien.": "pt-so-050-ex1",
    "Je veux bien, merci.": "pt-so-050-ex2",
    "Ce sera corrigé tout de suite.": "pt-wo-052-ex1",
    "Je corrige ça immédiatement.": "pt-wo-052-ex2",
    "Je suis stressé.": "pt-em-049-ex1",
    "Je suis très stressé.": "pt-em-049-ex2",
    "Combien coûtent les frais de port ?": "pt-sh-054-ex1",
    "La livraison coûte combien ?": "pt-sh-054-ex2",
    "Je voudrais voir un médecin généraliste.": "pt-he-055-ex1",
    "Je voudrais consulter un généraliste.": "pt-he-055-ex2",
    "Tu ne m'as pas répondu.": "pt-ph-050-ex1",
    "Je n'ai pas eu de réponse.": "pt-ph-050-ex2",
    "Je voudrais résilier le compte épargne.": "pt-bn-083-ex1",
    "Je voudrais résilier le plafond de paiement.": "pt-bn-083-ex2",
    "Le technicien viendra examiner la plomberie.": "pt-ho-083-ex1",
    "Le technicien viendra examiner l'ascenseur.": "pt-ho-083-ex2",
    "Mon voisin m'a offert le chiot.": "pt-pa-083-ex1",
    "Mon voisin m'a offert l'oiseau.": "pt-pa-083-ex2",
    "Je voudrais essayer le basket-ball.": "pt-sp-083-ex1",
    "Je voudrais essayer la musculation.": "pt-sp-083-ex2",
    "Les enfants adorent le vent.": "pt-na-083-ex1",
    "Les enfants adorent le froid.": "pt-na-083-ex2",
    "Pouvez-vous vérifier la leçon ?": "pt-ed-083-ex1",
    "Pouvez-vous vérifier le tableau ?": "pt-ed-083-ex2",
    "Il faut confirmer la livraison avant l'expédition.": "pt-de-083-ex1",
    "Il faut confirmer le bon de livraison avant l'expédition.": "pt-de-083-ex2",
    "Je termine mon café.": "pt-b-58-ex1",
    "Je termine le rapport.": "pt-b-58-ex2",
    "Je voudrais aller à l'aéroport.": "pt-t-63-ex1",
    "Je voudrais aller au centre-ville.": "pt-t-63-ex2",
    "Je vais y réfléchir et je vous rappelle.": "pt-p-52-ex1",
    "Je vais y réfléchir avant de décider.": "pt-p-52-ex2",
    "Qu'est-ce que ça signifie exactement ?": "pt-qu-058-ex1",
    "Qu'est-ce que ça signifie pour vous ?": "pt-qu-058-ex2",
    "Exactement.": "pt-op-050-ex1",
    "Exactement, c'est ça.": "pt-op-050-ex2",
    "Chaque fois que je venais, il était là.": "pt-st-050-ex1",
    "Chaque fois qu'il pleuvait, on restait.": "pt-st-050-ex2",
    "Oui, ça me dit bien.": "pt-so-051-ex1",
    "Oui, ça me dirait bien.": "pt-so-051-ex2",
    "Je vais voir ce que je peux faire.": "pt-wo-054-ex1",
    "Je vais regarder ça.": "pt-wo-054-ex2",
    "Je suis stressée.": "pt-em-050-ex1",
    "Je suis stressée pour l'examen.": "pt-em-050-ex2",
    "Quand arrivera le colis ?": "pt-sh-055-ex1",
    "Quand sera livré le colis ?": "pt-sh-055-ex2",
    "Je voudrais voir un spécialiste.": "pt-he-056-ex1",
    "Je voudrais voir un cardiologue.": "pt-he-056-ex2",
    "Je t'enverrai ça ce soir.": "pt-ph-051-ex1",
    "Je te l'envoie après.": "pt-ph-051-ex2",
    "Je voudrais résilier le virement.": "pt-bn-084-ex1",
    "Je voudrais résilier le découvert autorisé.": "pt-bn-084-ex2",
    "Le technicien viendra examiner la serrure.": "pt-ho-084-ex1",
    "Le technicien viendra examiner la minuterie de l'escalier.": "pt-ho-084-ex2",
    "Mon voisin m'a offert le chaton.": "pt-pa-084-ex1",
    "Mon voisin m'a offert le poisson rouge.": "pt-pa-084-ex2",
    "Je voudrais essayer la natation.": "pt-sp-084-ex1",
    "Je voudrais essayer la randonnée.": "pt-sp-084-ex2",
    "Les enfants adorent la neige.": "pt-na-084-ex1",
    "Les enfants adorent la grêle.": "pt-na-084-ex2",
    "Pouvez-vous vérifier le manuel ?": "pt-ed-084-ex1",
    "Pouvez-vous vérifier l'ordinateur ?": "pt-ed-084-ex2",
    "Il faut confirmer l'étiquette avant l'expédition.": "pt-de-084-ex1",
    "Il faut confirmer la facture avant l'expédition.": "pt-de-084-ex2",
    "J'attends mon ami.": "pt-b-59-ex1",
    "J'attends le bus.": "pt-b-59-ex2",
    "Combien de temps pour aller à Lyon ?": "pt-t-64-ex1",
    "Combien de temps pour aller à Versailles ?": "pt-t-64-ex2",
    "Faites-moi une offre pour le service.": "pt-p-53-ex1",
    "Faites-moi une offre intéressante.": "pt-p-53-ex2",
    "Ça te va ?": "pt-qu-059-ex1",
    "Ça te va si on y va à huit heures ?": "pt-qu-059-ex2",
    "Absolument.": "pt-op-051-ex1",
    "Absolument, je suis d'accord.": "pt-op-051-ex2",
    "Tous les jours, je prenais le bus.": "pt-st-051-ex1",
    "Tous les jours, on jouait aux cartes.": "pt-st-051-ex2",
    "Ça me tente beaucoup.": "pt-so-052-ex1",
    "Ça me tente bien.": "pt-so-052-ex2",
    "Je vous tiens informé demain.": "pt-wo-055-ex1",
    "Je vous tiens informé de la suite.": "pt-wo-055-ex2",
    "Ça me stresse.": "pt-em-051-ex1",
    "Ça me stresse beaucoup.": "pt-em-051-ex2",
    "Je peux retirer en magasin ?": "pt-sh-056-ex1",
    "Le retrait en magasin est possible ?": "pt-sh-056-ex2",
    "Où est le cabinet médical ?": "pt-he-058-ex1",
    "Le cabinet est à quel étage ?": "pt-he-058-ex2",
    "Je vais te textoter.": "pt-ph-052-ex1",
    "Je te fais un petit message.": "pt-ph-052-ex2",
    "Je voudrais résilier le prélèvement automatique.": "pt-bn-085-ex1",
    "Je voudrais résilier la carte virtuelle.": "pt-bn-085-ex2",
    "Le technicien viendra examiner la fenêtre.": "pt-ho-085-ex1",
    "Le technicien viendra examiner la porte d'entrée.": "pt-ho-085-ex2",
    "Mon voisin m'a offert le lapin.": "pt-pa-085-ex1",
    "Mon voisin m'a offert la perruche.": "pt-pa-085-ex2",
    "Je voudrais essayer le vélo.": "pt-sp-085-ex1",
    "Je voudrais essayer la danse.": "pt-sp-085-ex2",
    "Les enfants adorent l'orage.": "pt-na-085-ex1",
    "Les enfants adorent la tempête.": "pt-na-085-ex2",
    "Pouvez-vous vérifier le cahier ?": "pt-ed-085-ex1",
    "Pouvez-vous vérifier la bibliographie ?": "pt-ed-085-ex2",
    "Il faut confirmer le suivi avant l'expédition.": "pt-de-085-ex1",
    "Il faut confirmer le remboursement avant l'expédition.": "pt-de-085-ex2",
    "J'habite à Lyon.": "pt-b-60-ex1",
    "J'habite en France.": "pt-b-60-ex2",
    "Est-ce que ce train va à Marseille ?": "pt-t-65-ex1",
    "Est-ce que ce train va à Bordeaux ?": "pt-t-65-ex2",
    "Quel est votre meilleur prix ?": "pt-p-54-ex1",
    "Quel est votre tarif pour un groupe ?": "pt-p-54-ex2",
    "C'est d'accord ?": "pt-qu-060-ex1",
    "Rendez-vous à midi, c'est d'accord ?": "pt-qu-060-ex2",
    "C'est juste.": "pt-op-052-ex1",
    "C'est juste, ce que tu dis.": "pt-op-052-ex2",
    "Souvent, on allait à la plage.": "pt-st-052-ex1",
    "Souvent, il venait chez nous.": "pt-st-052-ex2",
    "Je suis partant.": "pt-so-053-ex1",
    "Je suis partante.": "pt-so-053-ex2",
    "Je vous tiens au courant de l'avancement.": "pt-wo-056-ex1",
    "Je vous tiens informé de l'avancement du projet.": "pt-wo-056-ex2",
    "Je suis paniqué.": "pt-em-052-ex1",
    "Je suis complètement paniqué.": "pt-em-052-ex2",
    "Je voudrais suivre ma commande.": "pt-sh-058-ex1",
    "Où en est ma commande ?": "pt-sh-058-ex2",
    "J'ai rendez-vous à dix heures.": "pt-he-059-ex1",
    "J'ai rendez-vous à quinze heures trente.": "pt-he-059-ex2",
    "Je te tiens au courant.": "pt-ph-053-ex1",
    "Je t'envoie des nouvelles.": "pt-ph-053-ex2",
    "Il faut confirmer la carte bancaire sur l'application.": "pt-bn-091-ex1",
    "Il faut confirmer le code secret sur l'application.": "pt-bn-091-ex2",
    "Il faut changer la chaudière.": "pt-ho-091-ex1",
    "Il faut changer le compteur d'électricité.": "pt-ho-091-ex2",
    "Mon voisin m'a offert le furet.": "pt-pa-091-ex1",
    "Mon voisin m'a offert la poule.": "pt-pa-091-ex2",
    "Je voudrais essayer le ski.": "pt-sp-091-ex1",
    "Je voudrais essayer la boxe.": "pt-sp-091-ex2",
    "Les enfants adorent le verglas.": "pt-na-091-ex1",
    "Les enfants adorent l'arc-en-ciel.": "pt-na-091-ex2",
    "Pouvez-vous vérifier le mémoire ?": "pt-ed-091-ex1",
    "Pouvez-vous vérifier l'exercice ?": "pt-ed-091-ex2",
    "Il faut confirmer l'échange avant l'expédition.": "pt-de-091-ex1",
    "Il faut confirmer l'entrepôt avant l'expédition.": "pt-de-091-ex2",
    "Je travaille dans un hôtel.": "pt-b-61-ex1",
    "Je travaille beaucoup.": "pt-b-61-ex2",
    "Le TGV part de quel quai ?": "pt-t-66-ex1",
    "Le train de nuit part de quel quai ?": "pt-t-66-ex2",
    "C'est trop cher pour notre budget.": "pt-p-55-ex1",
    "C'est trop cher, avez-vous une autre option ?": "pt-p-55-ex2",
    "On est d'accord ?": "pt-qu-061-ex1",
    "On est d'accord sur le prix ?": "pt-qu-061-ex2",
    "C'est juste, ça.": "pt-op-053-ex1",
    "C'est vrai, ça.": "pt-op-053-ex2",
    "Parfois, je pleurais.": "pt-st-053-ex1",
    "Parfois, je ne comprenais pas.": "pt-st-053-ex2",
    "Je suis carrément partant.": "pt-so-054-ex1",
    "Je suis à fond partant.": "pt-so-054-ex2",
    "Je vous donne des nouvelles lundi.": "pt-wo-057-ex1",
    "Je vous donne des nouvelles dès que possible.": "pt-wo-057-ex2",
    "Je suis paniquée.": "pt-em-053-ex1",
    "Je suis paniquée, je ne trouve pas mon passeport.": "pt-em-053-ex2",
    "Il manque un article dans ma commande.": "pt-sh-060-ex1",
    "Il manque la moitié de la commande.": "pt-sh-060-ex2",
    "Voici ma carte d'assurance maladie.": "pt-he-060-ex1",
    "Voici ma carte vitale.": "pt-he-060-ex2",
    "Bon, je te laisse.": "pt-ph-055-ex1",
    "Allez, je te laisse.": "pt-ph-055-ex2",
    "Il faut confirmer le compte courant sur l'application.": "pt-bn-092-ex1",
    "Il faut confirmer l'application bancaire sur l'application.": "pt-bn-092-ex2",
    "Il faut changer le radiateur.": "pt-ho-092-ex1",
    "Il faut changer le ballon d'eau chaude.": "pt-ho-092-ex2",
    "Mon voisin m'a offert le cochon d'Inde.": "pt-pa-092-ex1",
    "Mon voisin m'a offert le canard.": "pt-pa-092-ex2",
    "Je voudrais essayer l'escalade.": "pt-sp-092-ex1",
    "Je voudrais essayer la gymnastique.": "pt-sp-092-ex2",
    "Les enfants adorent la canicule.": "pt-na-092-ex1",
    "Les enfants adorent la brume.": "pt-na-092-ex2",
    "Pouvez-vous vérifier la soutenance ?": "pt-ed-092-ex1",
    "Pouvez-vous vérifier la fiche de révision ?": "pt-ed-092-ex2",
    "Il faut confirmer l'adresse avant l'expédition.": "pt-de-092-ex1",
    "Il faut confirmer l'article avant l'expédition.": "pt-de-092-ex2",
    "J'étudie le français.": "pt-b-62-ex1",
    "J'étudie le design.": "pt-b-62-ex2",
    "C'est le bon arrêt pour le Louvre ?": "pt-t-67-ex1",
    "C'est le bon arrêt pour la tour ?": "pt-t-67-ex2",
    "Nous pouvons accepter si vous livrez en mai.": "pt-p-56-ex1",
    "Nous pouvons accepter avec un paiement en deux fois.": "pt-p-56-ex2",
    "Tu es sûr ?": "pt-qu-062-ex1",
    "Tu es sûr de toi ?": "pt-qu-062-ex2",
    "Tu as raison.": "pt-op-054-ex1",
    "Oui, tu as raison.": "pt-op-054-ex2",
    "Autrefois, le village était petit.": "pt-st-054-ex1",
    "Autrefois, on écrivait des lettres.": "pt-st-054-ex2",
    "On y va !": "pt-so-055-ex1",
    "On y va ensemble ?": "pt-so-055-ex2",
    "Je reviens vers vous demain.": "pt-wo-058-ex1",
    "Je reviens vers vous dès que j'ai une réponse.": "pt-wo-058-ex2",
    "Je panique.": "pt-em-054-ex1",
    "Je panique un peu.": "pt-em-054-ex2",
    "Ce n'est pas ce que j'ai commandé.": "pt-sh-061-ex1",
    "Ce n'est pas la bonne taille.": "pt-sh-061-ex2",
    "Je n'ai pas de carte d'assurance.": "pt-he-061-ex1",
    "Je suis touriste, je paie la consultation.": "pt-he-061-ex2",
    "Je te laisse, on se rappelle.": "pt-ph-056-ex1",
    "Je te laisse, à tout à l'heure.": "pt-ph-056-ex2",
    "Il faut confirmer le compte épargne sur l'application.": "pt-bn-093-ex1",
    "Il faut confirmer le plafond de paiement sur l'application.": "pt-bn-093-ex2",
    "Il faut changer la plomberie.": "pt-ho-093-ex1",
    "Il faut changer l'ascenseur.": "pt-ho-093-ex2",
    "Mon voisin m'a offert la souris.": "pt-pa-093-ex1",
    "Mon voisin m'a offert le mouton.": "pt-pa-093-ex2",
    "Je voudrais essayer le badminton.": "pt-sp-093-ex1",
    "Je voudrais essayer le golf.": "pt-sp-093-ex2",
    "Les enfants adorent l'averse.": "pt-na-093-ex1",
    "Les enfants adorent le givre.": "pt-na-093-ex2",
    "Pouvez-vous vérifier le diplôme ?": "pt-ed-093-ex1",
    "Pouvez-vous vérifier le résumé ?": "pt-ed-093-ex2",
    "Il faut confirmer le numéro de commande avant l'expédition.": "pt-de-093-ex1",
    "Il faut confirmer le produit avant l'expédition.": "pt-de-093-ex2",
    "Je regarde un film.": "pt-b-63-ex1",
    "Je regarde par la fenêtre.": "pt-b-63-ex2",
    "Je voudrais descendre ici, s'il vous plaît.": "pt-t-68-ex1",
    "Je voudrais descendre au prochain arrêt.": "pt-t-68-ex2",
    "Que pensez-vous de cette idée ?": "pt-p-57-ex1",
    "Que pensez-vous de notre proposition ?": "pt-p-57-ex2",
    "Vous êtes sûr ?": "pt-qu-063-ex1",
    "Vous êtes sûr que c'est ici ?": "pt-qu-063-ex2",
    "Tu n'as pas tort.": "pt-op-055-ex1",
    "Tu n'as pas complètement tort.": "pt-op-055-ex2",
    "Il y avait un petit café sur la place.": "pt-st-055-ex1",
    "Il y avait beaucoup de monde.": "pt-st-055-ex2",
    "C'est une excellente idée.": "pt-so-056-ex1",
    "C'est une très bonne idée.": "pt-so-056-ex2",
    "Je vous réponds avant midi.": "pt-wo-059-ex1",
    "Je vous réponds dans la journée.": "pt-wo-059-ex2",
    "Ne t'inquiète surtout pas.": "pt-em-055-ex1",
    "Ne t'inquiète surtout pas, ça va aller.": "pt-em-055-ex2",
    "L'article est arrivé abîmé.": "pt-sh-062-ex1",
    "Le colis est arrivé ouvert.": "pt-sh-062-ex2",
    "Combien coûte la consultation ?": "pt-he-062-ex1",
    "La consultation est à combien ?": "pt-he-062-ex2",
    "C'était Marie.": "pt-ph-058-ex1",
    "C'était le médecin.": "pt-ph-058-ex2",
    "Il faut confirmer le virement sur l'application.": "pt-bn-094-ex1",
    "Il faut confirmer le découvert autorisé sur l'application.": "pt-bn-094-ex2",
    "Il faut changer la serrure.": "pt-ho-094-ex1",
    "Il faut changer la minuterie de l'escalier.": "pt-ho-094-ex2",
    "Mon voisin m'a offert le canari.": "pt-pa-094-ex1",
    "Mon voisin m'a offert la chèvre.": "pt-pa-094-ex2",
    "Je voudrais essayer le volley-ball.": "pt-sp-094-ex1",
    "Je voudrais essayer l'aviron.": "pt-sp-094-ex2",
    "Les enfants adorent la brise.": "pt-na-094-ex1",
    "Les enfants adorent la sécheresse.": "pt-na-094-ex2",
    "Pouvez-vous vérifier l'emploi du temps ?": "pt-ed-094-ex1",
    "Pouvez-vous vérifier la copie ?": "pt-ed-094-ex2",
    "Il faut confirmer le délai avant l'expédition.": "pt-de-094-ex1",
    "Il faut confirmer la boîte avant l'expédition.": "pt-de-094-ex2",
    "J'écoute de la musique.": "pt-b-64-ex1",
    "J'écoute le professeur.": "pt-b-64-ex2",
    "Où est le comptoir des billets ?": "pt-t-69-ex1",
    "Où est le quai numéro trois ?": "pt-t-69-ex2",
    "Revenons à la question du prix.": "pt-p-58-ex1",
    "Revenons à notre point de départ.": "pt-p-58-ex2",
    "C'est vrai ?": "pt-qu-064-ex1",
    "C'est vrai qu'il est parti ?": "pt-qu-064-ex2",
    "Tu as tout à fait raison.": "pt-op-056-ex1",
    "Vous avez tout à fait raison.": "pt-op-056-ex2",
    "Il y avait une fois un roi.": "pt-st-056-ex1",
    "Il y avait une fois une petite fille.": "pt-st-056-ex2",
    "Ça tombe bien !": "pt-so-057-ex1",
    "Ça tombe bien, j'étais libre.": "pt-so-057-ex2",
    "On se tient au courant.": "pt-wo-061-ex1",
    "On se tient informés.": "pt-wo-061-ex2",
    "Ne t'en fais pas.": "pt-em-056-ex1",
    "Ne t'en fais pas pour ça.": "pt-em-056-ex2",
    "Je voudrais échanger ce pull.": "pt-sh-063-ex1",
    "Je voudrais échanger cet article.": "pt-sh-063-ex2",
    "Dois-je payer maintenant ?": "pt-he-063-ex1",
    "On paie à la fin ?": "pt-he-063-ex2",
    "Je t'appelle de l'hôtel.": "pt-ph-059-ex1",
    "Je vous appelle de la gare.": "pt-ph-059-ex2",
    "Il faut confirmer le prélèvement automatique sur l'application.": "pt-bn-095-ex1",
    "Il faut confirmer la carte virtuelle sur l'application.": "pt-bn-095-ex2",
    "Il faut changer la fenêtre.": "pt-ho-095-ex1",
    "Il faut changer la porte d'entrée.": "pt-ho-095-ex2",
    "Mon voisin m'a offert le poney.": "pt-pa-095-ex1",
    "Mon voisin m'a offert l'âne.": "pt-pa-095-ex2",
    "Je voudrais essayer le rugby.": "pt-sp-095-ex1",
    "Je voudrais essayer le skateboard.": "pt-sp-095-ex2",
    "Les enfants adorent le gel.": "pt-na-095-ex1",
    "Les enfants adorent l'inondation.": "pt-na-095-ex2",
    "Pouvez-vous vérifier le devoir ?": "pt-ed-095-ex1",
    "Pouvez-vous vérifier l'étudiant ?": "pt-ed-095-ex2",
    "Il faut confirmer le livreur avant l'expédition.": "pt-de-095-ex1",
    "Il faut confirmer le sac avant l'expédition.": "pt-de-095-ex2",
    "Je lis un livre.": "pt-b-65-ex1",
    "Je lis le journal.": "pt-b-65-ex2",
    "Le vol pour Séoul est à quelle heure ?": "pt-t-70-ex1",
    "Le vol est retardé ?": "pt-t-70-ex2",
    "Passons au deuxième point.": "pt-p-59-ex1",
    "Passons à la question du temps.": "pt-p-59-ex2",
    "Où se trouve la sortie de la gare ?": "sv-train-44",
    "Ce bus s'arrête-il devant l'hôtel ?": "sv-metro-44",
    "Où est l'entrée du parc ?": "sv-direction-44",
    "Je voudrais du gel hydroalcoolique.": "sv-pharmacy-47",
    "Y a-t-il un bureau des objets trouvés ?": "sv-police-45",
    "Le paiement sans contact fonctionne-t-il ?": "sv-bank-44",
    "Il y a beaucoup de bruit, je n'entends pas.": "sv-phone-46",
    "Le parking est-il payant ?": "sv-outdoor-44",
    "Avez-vous des places pour demain ?": "sv-sights-47",
    "Combien coûte l'intervention ?": "sv-errands-45",
    "Avez-vous ce pantalon en trente-huit ?": "sv-clothes-45",
    "Ce n'est pas grave ?": "sv-doctor-59",
    "Pourriez-vous m'aider avec mes valises ?": "sv-hotelstay-45",
    "Où payer l'amende ?": "sv-cardrive-44",
    "Je dois faire un contrôle de sécurité.": "sv-security-44",
    "Ce n'est pas grave, ne t'inquiète pas.": "sv-friends-45",
    "Pouvez-vous répéter s'il vous plaît ?": "sv-work-45",
    "Le cours se passe salle douze.": "sv-school-45",
    "Il y a du soleil demain.": "sv-weather-44",
    "Je n'ai pas beaucoup de temps.": "sv-time-45",
    "On va danser ce soir ?": "sv-culture-44",
    "On a besoin d'un joueur en plus.": "sv-sports-44",
    "Je peux laisser mon manteau au vestiaire ?": "sv-nightlife-45",
    "Je voudrais affranchir cette carte postale pour le Japon.": "sv-post-44",
    "Est-ce que les volets fonctionnent ?": "sv-rent-45",
    "Le prix inclut-il le shampoing ?": "sv-salon-44",
    "Je voudrais déposer une demande de visa.": "sv-admin-44",
    "Vous avez oublié mon dessert.": "sv-delivery-45",
    "Nous ferons ça avec l'assurance.": "sv-accident-44",
    "Je pars trois semaines en juillet.": "sv-neighbor-44",
    "Où sont les toilettes pour enfants ?": "sv-kids-44",
    "Est-ce qu'il y a un marchand de glaces ?": "sv-beach-44",
    "Je vous appelle la semaine prochaine pour faire le point.": "sv3-business-044",
    "Mon chien prend du poids, faut-il un régime ?": "sv3-vet-043",
    "Avez-vous du thé ou de l'eau fraîche ?": "sv3-spa-043",
    "Prenez-vous un verre de champagne ?": "sv3-wedding-042",
    "Puis-je chanter avec la chorale ?": "sv3-church-042",
    "L'eau est déjà rouverte.": "sv3-moving-041",
    "Il n'y a plus de cric dans le coffre.": "sv3-garage-041",
    "Montrez-moi sur l'écran, s'il vous plaît.": "sv3-dentist-040",
    "Je ne vois pas bien avec ce verre.": "sv3-optician-040",
    "Qui a écrit ce commentaire ?": "sv3-sns-040",
    "Y a-t-il un ascenseur pour le quai ?": "sv-train-45",
    "Où peut-on louer un vélo ?": "sv-metro-45",
    "L'entrée se trouve sur le côté.": "sv-direction-45",
    "Avez-vous un masque médical ?": "sv-pharmacy-48",
    "Avez-vous vu un sac noir ?": "sv-police-46",
    "La transaction a échoué.": "sv-bank-45",
    "Je vais vous rappeler dans cinq minutes.": "sv-phone-47",
    "Pouvons-nous louer des vélos ?": "sv-outdoor-45",
    "Combien coûtent les places au premier rang ?": "sv-sights-48",
    "Y a-t-il un plombier disponible ?": "sv-errands-46",
    "Puis-je essayer une autre paire ?": "sv-clothes-46",
    "J'ai peur des aiguilles.": "sv-doctor-60",
    "Puis-je louer un fer à repasser ?": "sv-hotelstay-46",
    "La rue est-elle à sens unique ?": "sv-cardrive-45",
    "Puis-je avoir un reçu pour le bagage ?": "sv-security-45",
    "C'était super, merci beaucoup !": "sv-friends-47",
    "Je vais prendre des notes.": "sv-work-46",
    "Le professeur est-il absent ?": "sv-school-46",
    "Le week-end sera ensoleillé.": "sv-weather-45",
    "Je suis pressé.": "sv-time-46",
    "Vous connaissez un bon club ?": "sv-culture-45",
    "On se retrouve sur le terrain à dix heures.": "sv-sports-45",
    "Les toilettes sont au sous-sol ?": "sv-nightlife-46",
    "Combien coûte la lettre suivie ?": "sv-post-45",
    "La chaudière a été entretenue cette année ?": "sv-rent-46",
    "Est-ce que le brushing est compris ?": "sv-salon-45",
    "Est-ce que je peux prolonger mon visa ?": "sv-admin-45",
    "Il n'y a pas de couverts dans le sac.": "sv-delivery-46",
    "J'appelle mon assurance maintenant.": "sv-accident-45",
    "Je peux vous confier un double des clés ?": "sv-neighbor-45",
    "Est-ce qu'il y a une table à langer ici ?": "sv-kids-45",
    "Je voudrais une glace à la vanille.": "sv-beach-45",
    "Pouvons-nous organiser une visioconférence ?": "sv3-business-045",
    "Il a mauvaise haleine depuis quelque temps.": "sv3-vet-044",
    "Y a-t-il une salle de repos ?": "sv3-spa-044",
    "À la santé des mariés !": "sv3-wedding-043",
    "Les chants sont en latin ou en français ?": "sv3-church-043",
    "La chaudière a été révisée.": "sv3-moving-042",
    "L'embrayage patine.": "sv3-garage-042",
    "Cette dent peut-elle être sauvée ?": "sv3-dentist-041",
    "Le verre droit me fatigue.": "sv3-optician-041",
    "Ne réponds pas aux messages méchants.": "sv3-sns-041",
    "Le train pour Genève part-il de cette voie ?": "sv-train-46",
    "La station de vélos est-elle pleine ?": "sv-metro-46",
    "C'est indiqué par un panneau bleu.": "sv-direction-46",
    "Je voudrais une crème solaire pour le visage.": "sv-pharmacy-49",
    "J'ai laissé ma valise dans le train.": "sv-police-47",
    "Le paiement a été refusé.": "sv-bank-46",
    "Je suis dans une zone blanche.": "sv-phone-50",
    "Où est la piste cyclable ?": "sv-outdoor-46",
    "Y a-t-il encore des billets ?": "sv-sights-49",
    "Le robinet fuit.": "sv-errands-47",
    "J'ai besoin d'une ceinture en cuir.": "sv-clothes-47",
    "Dois-je prendre du repos ?": "sv-doctor-61",
    "Auriez-vous un adaptateur de prise ?": "sv-hotelstay-47",
    "Puis-je tourner à droite ici ?": "sv-cardrive-46",
    "Où est le service des bagages ?": "sv-security-46",
    "On se revoit bientôt ?": "sv-friends-48",
    "Je vais vous envoyer un compte rendu.": "sv-work-47",
    "Qui remplace le professeur ?": "sv-school-47",
    "Il va faire froid.": "sv-weather-46",
    "Prenez votre temps.": "sv-time-47",
    "Y a-t-il une soirée étudiante ?": "sv-culture-46",
    "Je voudrais louer un ballon.": "sv-sports-46",
    "Quel est le code des toilettes ?": "sv-nightlife-47",
    "Quelle est la différence entre recommandé et suivi ?": "sv-post-46",
    "Le ballon d'eau chaude a quel âge ?": "sv-rent-47",
    "Est-ce que vous prenez la carte ?": "sv-salon-46",
    "Il faut prendre rendez-vous au consulat.": "sv-admin-46",
    "Est-ce que vous livrez le dimanche ?": "sv-delivery-47",
    "Je voudrais ouvrir un dossier de sinistre.": "sv-accident-46",
    "Merci de récupérer mon courrier pendant mon absence.": "sv-neighbor-46",
    "Il faut changer la couche du petit frère.": "sv-kids-46",
    "Est-ce que vous avez de l'eau fraîche ?": "sv-beach-46",
    "Le décalage horaire vous convient-il ?": "sv3-business-046",
    "Ses dents ont du tartre.": "sv3-vet-045",
    "Est-ce que je peux prendre une douche après ?": "sv3-spa-045",
    "Trinquons à leur bonheur !": "sv3-wedding-044",
    "Où peut-on trouver les paroles des chants ?": "sv3-church-044",
    "Le serrurier passe demain matin.": "sv3-moving-044",
    "La boîte de vitesses craque.": "sv3-garage-043",
    "Combien de séances faudra-t-il ?": "sv3-dentist-042",
    "J'ai mal à la tête après une heure de lecture.": "sv3-optician-042",
    "Signale ce compte, il t'envoie du spam.": "sv3-sns-042",
    "Est-ce qu'il faut réserver le siège ?": "sv-train-47",
    "Combien coûte le taxi jusqu'au centre ?": "sv-metro-47",
    "Il y a un grand panneau à l'angle.": "sv-direction-47",
    "Faut-il une ordonnance pour ce traitement ?": "sv-pharmacy-50",
    "Où est la fourrière ?": "sv-police-48",
    "Pouvez-vous réessayer ?": "sv-bank-47",
    "Pouvez-vous m'envoyer un texto ?": "sv-phone-51",
    "Le vélo a une crevaison.": "sv-outdoor-47",
    "Les billets sont-ils nominatifs ?": "sv-sights-50",
    "Les toilettes sont bouchées.": "sv-errands-48",
    "Je voudrais un bonnet en laine.": "sv-clothes-48",
    "Puis-je continuer à travailler ?": "sv-doctor-62",
    "Puis-je avoir un sèche-cheveux ?": "sv-hotelstay-48",
    "La vitesse est limitée à combien ?": "sv-cardrive-47",
    "Je voudrais déclarer un bagage manquant.": "sv-security-47",
    "À bientôt, prends soin de toi.": "sv-friends-49",
    "Le client a demandé un changement.": "sv-work-48",
    "Je voudrais changer de groupe.": "sv-school-48",
    "Le temps se couvre.": "sv-weather-47",
    "On a encore du temps.": "sv-time-48",
    "Est-ce qu'il y a un droit d'entrée ?": "sv-culture-47",
    "Puis-je jouer avec vous ?": "sv-sports-47",
    "Vous avez des jeux de société ?": "sv-nightlife-48",
    "Je voudrais un accusé de réception.": "sv-post-47",
    "Les compteurs sont-ils individuels ?": "sv-rent-48",
    "Vous acceptez les chèques ?": "sv-salon-47",
    "Je voudrais faire une déclaration de perte.": "sv-admin-47",
    "Vous ouvrez à quelle heure ?": "sv-delivery-48",
    "Je viens de déclarer un accident.": "sv-accident-47",
    "Je vais chercher votre courrier chaque samedi.": "sv-neighbor-47",
    "Est-ce que vous avez des lingettes ?": "sv-kids-47",
    "Est-ce que vous vendez de la crème solaire ?": "sv-beach-47",
    "Nous pouvons nous retrouver à quinze heures aujourd'hui.": "sv3-business-047",
    "Faut-il un détartrage ?": "sv3-vet-046",
    "Le soin comprend-il le démaquillage ?": "sv3-spa-046",
    "Le repas est servi dans la grande salle.": "sv3-wedding-045",
    "Le prêtre a-t-il célébré la messe en français ?": "sv3-church-045",
    "J'ai fait une copie des clés.": "sv3-moving-045",
    "Le pot d'échappement est percé.": "sv3-garage-044",
    "Est-ce que ça va me faire mal ?": "sv3-dentist-043",
    "Je vois des halos autour des lampes.": "sv3-optician-043",
    "Bloque cette personne, s'il te plaît.": "sv3-sns-043",
    "Combien coûte le supplément de réservation ?": "sv-train-48",
    "Le tramway passe-t-il souvent ?": "sv-metro-48",
    "Vous ne pouvez pas le manquer.": "sv-direction-48",
    "Combien de temps avant d'être guéri ?": "sv-pharmacy-51",
    "On a enlevé ma voiture.": "sv-police-49",
    "Je voudrais l'annuler.": "sv-bank-48",
    "Je vous envoie un message tout de suite.": "sv-phone-52",
    "Pouvez-vous réparer le vélo ?": "sv-outdoor-48",
    "Puis-je acheter les billets en ligne ?": "sv-sights-51",
    "Le chauffage ne fonctionne pas.": "sv-errands-49",
    "Avez-vous des écharpes ?": "sv-clothes-49",
    "Combien de jours de repos ?": "sv-doctor-63",
    "Y a-t-il un distributeur près de l'hôtel ?": "sv-hotelstay-49",
    "Le péage est-il loin ?": "sv-cardrive-48",
    "Voici mon étiquette de bagage.": "sv-security-48",
    "Bonne soirée !": "sv-friends-50",
    "Le client est satisfait.": "sv-work-49",
    "Quel est l'horaire du cours ?": "sv-school-49",
    "Le temps se lève.": "sv-weather-48",
    "Il est déjà tard.": "sv-time-49",
    "On se retrouve devant l'entrée.": "sv-culture-48",
    "Je suis débutant.": "sv-sports-48",
    "On peut jouer au billard ?": "sv-nightlife-49",
    "Le facteur est-il déjà passé ?": "sv-post-48",
    "Je voudrais faire rédiger le bail par un notaire.": "sv-rent-49",
    "Je voudrais payer par carte bancaire.": "sv-salon-48",
    "J'ai perdu mon portefeuille dans le métro.": "sv-admin-48",
    "Est-ce que la cuisine est encore ouverte ?": "sv-delivery-49",
    "Voici le numéro de dossier.": "sv-accident-48",
    "Est-ce que je peux garer ma voiture devant l'entrée ?": "sv-neighbor-48",
    "Vous pouvez garder mon sac une minute ?": "sv-kids-48",
    "Quelle est la protection de cette crème ?": "sv-beach-48",
    "Pouvez-vous me confirmer par écrit ?": "sv3-business-048",
    "Mon chat se cache et ne joue plus.": "sv3-vet-047",
    "J'ai la peau sensible.": "sv3-spa-047",
    "Où est le plan de table ?": "sv3-wedding-046",
    "La foule sort de l'église par la porte principale.": "sv3-church-046",
    "La boîte aux lettres porte mon nom.": "sv3-moving-046",
    "La courroie de distribution est à changer.": "sv3-garage-045",
    "Je voudrais changer de dentiste.": "sv3-dentist-044",
    "J'ai l'impression que ma vision est déformée.": "sv3-optician-044",
    "Comment supprimer une photo ?": "sv3-sns-044",
    "Le petit-déjeuner est-il servi dans le train ?": "sv-train-49",
    "Quel tram va à la gare centrale ?": "sv-metro-49",
    "C'est juste après la pharmacie.": "sv-direction-49",
    "Dois-je revenir demain ?": "sv-pharmacy-52",
    "Je dois payer une amende ?": "sv-police-50",
    "Je n'ai pas reçu l'argent.": "sv-bank-49",
    "Avez-vous reçu mon message ?": "sv-phone-53",
    "Combien coûte la location pour la journée ?": "sv-outdoor-49",
    "Le spectacle commence à quelle heure ?": "sv-sights-52",
    "Il n'y a plus d'eau chaude.": "sv-errands-50",
    "Combien coûte ce sac à main ?": "sv-clothes-50",
    "Où puis-je acheter ce médicament ?": "sv-doctor-64",
    "À quelle heure part la navette ?": "sv-hotelstay-50",
    "Combien coûte le péage ?": "sv-cardrive-49",
    "Où récupérer les bagages ?": "sv-security-49",
    "Tu es très sympathique.": "sv-friends-51",
    "J'ai fini le rapport.": "sv-work-50",
    "Puis-je avoir le syllabus ?": "sv-school-50",
    "La pluie s'arrête.": "sv-weather-49",
    "Il est trop tôt.": "sv-time-50",
    "Je vais réserver les billets en ligne.": "sv-culture-49",
    "Pouvez-vous m'apprendre ?": "sv-sports-49",
    "Vous avez un baby-foot ?": "sv-nightlife-50",
    "À quelle heure passe le facteur dans ce quartier ?": "sv-post-49",
    "L'agence demande-t-elle des frais de dossier ?": "sv-rent-50",
    "Est-ce que je peux payer en espèces ?": "sv-salon-49",
    "Je voudrais déclarer un vol de papiers.": "sv-admin-49",
    "Je voudrais commander pour ce soir vers vingt heures.": "sv-delivery-50",
    "Quels papiers dois-je envoyer ?": "sv-accident-49",
    "La place de parking 12 est libre ?": "sv-neighbor-49",
    "Est-ce que je peux laisser la poussette ici ?": "sv-kids-49",
    "Je voudrais de la crème indice cinquante.": "sv-beach-49",
    "Voici le compte rendu de notre réunion.": "sv3-business-049",
    "Mon chien est très agité le soir.": "sv3-vet-048",
    "Ce produit pique un peu.": "sv3-spa-048",
    "Je suis à la table numéro sept.": "sv3-wedding-047",
    "Où est le bénitier ?": "sv3-church-047",
    "Faut-il mettre une étiquette sur la porte ?": "sv3-moving-047",
    "Les plaquettes de frein sont usées.": "sv3-garage-046",
    "Voici mon dossier dentaire.": "sv3-dentist-045",
    "Pouvez-vous mesurer l'écart entre les pupilles ?": "sv3-optician-045",
    "Je ne trouve plus mon mot de passe.": "sv3-sns-045",
    "Pourriez-vous m'appeler à l'arrivée ?": "sv-train-50",
    "Est-ce que le tram s'arrête à la cathédrale ?": "sv-metro-50",
    "Tournez à droite après le feu.": "sv-direction-50",
    "Puis-je acheter ce médicament sans ordonnance ?": "sv-pharmacy-53",
    "Comment régler cette amende ?": "sv-police-51",
    "L'argent est-il arrivé ?": "sv-bank-50",
    "Je voudrais télécharger une application.": "sv-phone-54",
    "Faut-il une caution pour le matériel ?": "sv-outdoor-50",
    "Le théâtre est-il loin d'ici ?": "sv-sights-53",
    "La lumière ne s'allume pas.": "sv-errands-51",
    "Est-ce que ce sac est en cuir véritable ?": "sv-clothes-51",
    "Puis-je boire de l'alcool ?": "sv-doctor-65",
    "Pouvez-vous recommander un restaurant ?": "sv-hotelstay-51",
    "Puis-je payer le péage par carte ?": "sv-cardrive-50",
    "Est-ce que le tapis est le numéro trois ?": "sv-security-50",
    "On s'amuse bien avec toi.": "sv-friends-52",
    "Je vais relire le contrat.": "sv-work-51",
    "Quel est le manuel du cours ?": "sv-school-51",
    "Il y a un arc-en-ciel.": "sv-weather-50",
    "Je me lève tôt demain.": "sv-time-51",
    "Les billets sont-ils moins chers en ligne ?": "sv-culture-50",
    "Tu joues bien !": "sv-sports-50",
    "Les fléchettes sont libres ?": "sv-nightlife-51",
    "Je n'ai pas reçu le courrier d'hier.": "sv-post-50",
    "Combien sont les frais d'agence ?": "sv-rent-51",
    "Combien je vous dois ?": "sv-salon-50",
    "Le commissariat est-il ouvert maintenant ?": "sv-admin-50",
    "Est-ce que je peux réserver une table pour huit heures ?": "sv-delivery-51",
    "Il faut envoyer le constat signé par les deux parties.": "sv-accident-50",
    "Vous avez une place de parking à louer ?": "sv-neighbor-50",
    "La poussette ne passe pas dans l'escalier.": "sv-kids-50",
    "Est-ce que vous avez un chapeau ?": "sv-beach-50",
    "J'ai noté les points importants.": "sv3-business-050",
    "Il n'arrive plus à monter les escaliers.": "sv3-vet-049",
    "Le lait corporel sent très bon.": "sv3-spa-049",
    "Vous êtes à côté de la famille du marié.": "sv3-wedding-048",
    "Je voudrais faire bénir cette croix.": "sv3-church-048",
    "Le gardien demande une photo d'identité.": "sv3-moving-048",
    "Les disques de frein sont rayés.": "sv3-garage-047",
    "J'apporte mes radios précédentes.": "sv3-dentist-046",
    "Est-ce que je dois prendre une ordonnance avant ?": "sv3-optician-046",
    "Je me connecte avec mon adresse électronique.": "sv3-sns-046",
    "Mon bagage est resté dans le train.": "sv-train-51",
    "Où est le distributeur de tickets ?": "sv-metro-51",
    "C'est en haut de la rue.": "sv-direction-51",
    "Avez-vous des génériques moins chers ?": "sv-pharmacy-54",
    "Je conteste cette amende.": "sv-police-52",
    "Je voudrais récupérer ma caution.": "sv-bank-51",
    "Quelle est la meilleure application de métro ?": "sv-phone-55",
    "Puis-je louer un kayak ?": "sv-outdoor-51",
    "Quelle est la durée du spectacle ?": "sv-sights-54",
    "Pouvez-vous réparer aujourd'hui ?": "sv-errands-52",
    "Je mesure un mètre soixante-dix.": "sv-clothes-54",
    "Puis-je faire du sport ?": "sv-doctor-66",
    "Je voudrais un plan de la ville.": "sv-hotelstay-52",
    "Où se trouve la borne de recharge ?": "sv-cardrive-51",
    "Mon bagage a été endommagé.": "sv-security-51",
    "Tu parles très bien français !": "sv-friends-53",
    "Pouvez-vous signer ici ?": "sv-work-52",
    "Faut-il acheter le manuel ?": "sv-school-52",
    "Regarde ce ciel !": "sv-weather-51",
    "Je dois partir maintenant.": "sv-time-52",
    "Y a-t-il une réduction pour les jeunes ?": "sv-culture-51",
    "Bien joué !": "sv-sports-51",
    "Est-ce que je peux charger mon téléphone ?": "sv-nightlife-52",
    "Comment porter plainte pour un colis perdu ?": "sv-post-52",
    "Je dois payer une commission à l'agence ?": "sv-rent-52",
    "Je voudrais un rendez-vous pour ma fille.": "sv-salon-51",
    "Il faut porter plainte avant de refaire le passeport ?": "sv-admin-51",
    "Je voudrais un plat à emporter pour deux personnes.": "sv-delivery-52",
    "Le constat n'est pas signé par l'autre conducteur.": "sv-accident-51",
    "Vous utilisez votre place de parking cet hiver ?": "sv-neighbor-51",
    "Est-ce qu'il y a un ascenseur pour les poussettes ?": "sv-kids-51",
    "Je voudrais une casquette pour mon fils.": "sv-beach-51",
    "Qui s'occupe de ce dossier de votre côté ?": "sv3-business-051",
    "Est-ce que c'est l'arthrose ?": "sv3-vet-050",
    "Je voudrais acheter cette huile.": "sv3-spa-050",
    "Le service commence par un apéritif.": "sv3-wedding-049",
    "Est-ce qu'on peut prier ici ?": "sv3-church-049",
    "Le règlement de l'immeuble interdit le bruit le soir.": "sv3-moving-049",
    "Le liquide de refroidissement est bas.": "sv3-garage-048",
    "Mon fils a peur, soyez gentil.": "sv3-dentist-047",
    "L'ophtalmologue m'a donné cette ordonnance.": "sv3-optician-047",
    "Mon compte a été piraté.": "sv3-sns-047",
    "J'ai oublié mon sac à dos dans le wagon.": "sv-train-52",
    "Le guichet est fermé le dimanche.": "sv-metro-52",
    "C'est en bas de la rue.": "sv-direction-52",
    "Le médicament est-il remboursé ?": "sv-pharmacy-55",
    "Mon ami est blessé.": "sv-police-53",
    "Quand sera-t-elle remboursée ?": "sv-bank-52",
    "Comment partager un lien ?": "sv-phone-56",
    "Y a-t-il un gilet de sauvetage ?": "sv-outdoor-52",
    "Y a-t-il un entracte ?": "sv-sights-55",
    "Où puis-je louer un appareil photo ?": "sv-errands-53",
    "Je voudrais un t-shirt à manches courtes.": "sv-clothes-55",
    "Je voudrais un avis médical.": "sv-doctor-67",
    "Quels sont les sites à voir ?": "sv-hotelstay-53",
    "La voiture est-elle électrique ?": "sv-cardrive-52",
    "Puis-je faire une réclamation ?": "sv-security-52",
    "Tu fais du sport ?": "sv-friends-54",
    "Voici le contrat signé.": "sv-work-53",
    "Où acheter le manuel ?": "sv-school-53",
    "Quelle belle journée !": "sv-weather-52",
    "Il faut y aller.": "sv-time-53",
    "Je voudrais deux billets à tarif réduit.": "sv-culture-52",
    "C'est à moi de jouer ?": "sv-sports-52",
    "Il y a du wifi ? Quel est le mot de passe ?": "sv-nightlife-53",
    "Mon colis a été livré à la mauvaise adresse.": "sv-post-53",
    "Le bail doit-il obligatoirement être écrit ?": "sv-rent-53",
    "Vous coupez les cheveux des enfants ?": "sv-salon-52",
    "Je voudrais demander un passeport.": "sv-admin-52",
    "Est-ce que vous avez des emballages isothermes ?": "sv-delivery-53",
    "Je voudrais prendre rendez-vous avec un expert.": "sv-accident-52",
    "Ma voiture a été rayée dans le parking.": "sv-neighbor-52",
    "Vous avez un rehausseur pour la voiture ?": "sv-kids-52",
    "Est-ce que vous vendez des lunettes de soleil ?": "sv-beach-52",
    "Voici le nom de la personne à contacter.": "sv3-business-052",
    "Mon chat âgé maigrit.": "sv3-vet-051",
    "Vendez-vous des bougies parfumées ?": "sv3-spa-051",
    "Le plat principal arrive dans un instant.": "sv3-wedding-050",
    "Y a-t-il un endroit calme pour prier ?": "sv3-church-050",
    "Les travaux commencent à huit heures.": "sv3-moving-050",
    "L'huile moteur est presque vide.": "sv3-garage-049",
    "Quand doit-il venir la première fois ?": "sv3-dentist-048",
    "Je voudrais essayer des lunettes à verres teintés.": "sv3-optician-048",
    "Active la double authentification.": "sv3-sns-048",
    "Où est le bureau des objets trouvés ?": "sv-train-53",
    "Je cherche la ligne qui va vers le nord.": "sv-metro-53",
    "Prenez l'escalier à droite.": "sv-direction-53",
    "Vous pouvez m'appeler un médecin ?": "sv-pharmacy-56",
    "Il faut des secours.": "sv-police-54",
    "Pouvez-vous écrire le numéro de compte ?": "sv-bank-53",
    "Pouvez-vous me montrer votre profil ?": "sv-phone-57",
    "Combien de temps dure la sortie en mer ?": "sv-outdoor-53",
    "Le film est-il en version originale ?": "sv-sights-56",
    "Je voudrais acheter une carte prépayée.": "sv-errands-54",
    "Puis-je essayer ces lunettes ?": "sv-clothes-56",
    "Pouvez-vous appeler un interprète ?": "sv-doctor-68",
    "Puis-je laisser mon adresse pour un colis ?": "sv-hotelstay-54",
    "Combien de temps pour recharger ?": "sv-cardrive-53",
    "Où est le bureau des réclamations ?": "sv-security-53",
    "Quel est ton sport préféré ?": "sv-friends-55",
    "La facture est prête.": "sv-work-54",
    "Je vais à l'école à pied.": "sv-school-54",
    "Quel temps horrible !": "sv-weather-53",
    "On y va ?": "sv-time-54",
    "On peut acheter les billets sur place ?": "sv-culture-53",
    "À toi !": "sv-sports-53",
    "Vous avez un chargeur à prêter ?": "sv-nightlife-54",
    "Le livreur a laissé un avis dans ma boîte.": "sv-post-54",
    "Est-ce que le bail est enregistré ?": "sv-rent-54",
    "Elle a peur de la tondeuse.": "sv-salon-53",
    "Quel est le délai pour un passeport ?": "sv-admin-53",
    "Je voudrais commander en click and collect.": "sv-delivery-54",
    "L'expert doit voir le véhicule.": "sv-accident-53",
    "Il y a une caméra dans le parking ?": "sv-neighbor-53",
    "Est-ce que le musée accepte les enfants ?": "sv-kids-53",
    "J'ai oublié mon maillot de bain.": "sv-beach-53",
    "Mon collègue vous enverra les échantillons.": "sv3-business-053",
    "Mon chien a eu une convulsion.": "sv3-vet-052",
    "Avez-vous des cartes cadeaux ?": "sv3-spa-052",
    "Voulez-vous encore du pain ?": "sv3-wedding-051",
    "Les bancs sont pleins le dimanche matin.": "sv3-church-051",
    "Le voisin du dessous s'est plaint.": "sv3-moving-051",
    "Comment vérifier le niveau d'huile ?": "sv3-garage-050",
    "Un brossage trop fort abîme l'émail.": "sv3-dentist-049",
    "Combien coûte la teinte ?": "sv3-optician-049",
    "Qui peut voir mon profil ?": "sv3-sns-049",
    "Le train pour Nantes est-il supprimé ?": "sv-train-54",
    "Cette sortie donne-t-elle sur la place ?": "sv-metro-54",
    "Montez au premier étage.": "sv-direction-54",
    "Où est le cabinet médical le plus proche ?": "sv-pharmacy-57",
    "Ma famille ne répond pas au téléphone.": "sv-police-55",
    "Je voudrais un prêt.": "sv-bank-54",
    "Je voudrais un partage de connexion.": "sv-phone-58",
    "Le bateau part-il à quelle heure ?": "sv-outdoor-54",
    "Est-ce qu'il y a des sous-titres ?": "sv-sights-57",
    "Où acheter une carte de transport ?": "sv-errands-55",
    "Y a-t-il un miroir ?": "sv-clothes-57",
    "Je me sens mieux, merci.": "sv-doctor-69",
    "Je voudrais laver une chemise.": "sv-hotelstay-55",
    "Faut-il un permis international ?": "sv-cardrive-54",
    "Puis-je avoir un formulaire ?": "sv-security-54",
    "J'aime beaucoup la musique.": "sv-friends-56",
    "Le paiement est en attente.": "sv-work-55",
    "Je prends le bus scolaire.": "sv-school-55",
    "La route est mouillée.": "sv-weather-54",
    "On se dépêche ?": "sv-time-55",
    "Le musée est ouvert le mardi ?": "sv-culture-54",
    "Passe-moi le ballon.": "sv-sports-54",
    "On peut fumer à l'extérieur ?": "sv-nightlife-55",
    "Je voudrais retourner un colis à l'expéditeur.": "sv-post-55",
    "Je voudrais une quittance de loyer chaque mois.": "sv-rent-55",
    "Est-ce que vous faites des tresses ?": "sv-salon-54",
    "Je voudrais faire une carte d'identité.": "sv-admin-54",
    "À quelle heure puis-je venir chercher la commande ?": "sv-delivery-55",
    "Est-ce que le véhicule est réparable ?": "sv-accident-54",
    "Le portail ne s'ouvre plus avec la télécommande.": "sv-neighbor-54",
    "À partir de quel âge faut-il un billet ?": "sv-kids-54",
    "Est-ce que vous avez des maillots à vendre ?": "sv-beach-54",
    "Avez-vous reçu notre courriel avec les documents ?": "sv3-business-054",
    "Il a mangé du chocolat, est-ce dangereux ?": "sv3-vet-053",
    "Je voudrais offrir ce soin à ma mère.": "sv3-spa-053",
    "C'est délicieux, qui a cuisiné ?": "sv3-wedding-052",
    "Il faut éteindre son téléphone.": "sv3-church-052",
    "Je vais m'excuser auprès des voisins.": "sv3-moving-052",
    "Où est le bouchon du radiateur ?": "sv3-garage-051",
    "Faut-il un dentifrice pour gencives sensibles ?": "sv3-dentist-050",
    "Faut-il un verre incassable pour le sport ?": "sv3-optician-050",
    "Mes photos sont visibles par tous.": "sv3-sns-050",
    "À quelle voie se trouve le TER ?": "sv-train-55",
    "Comment rejoindre le quartier latin ?": "sv-metro-55",
    "L'ascenseur est au fond du couloir.": "sv-direction-55",
    "Pouvez-vous me donner un justificatif ?": "sv-pharmacy-58",
    "Pouvez-vous prévenir ma famille ?": "sv-police-56",
    "Quel est le taux d'intérêt ?": "sv-bank-55",
    "Puis-je utiliser votre téléphone ?": "sv-phone-59",
    "Peut-on pêcher dans le lac ?": "sv-outdoor-55",
    "Le film est-il doublé en français ?": "sv-sights-58",
    "Puis-je acheter un billet au guichet ?": "sv-errands-56",
    "Il manque un bouton.": "sv-clothes-58",
    "Où est le service des urgences ?": "sv-doctor-70",
    "Le lit est-il fait chaque jour ?": "sv-hotelstay-56",
    "Voici mon permis de conduire.": "sv-cardrive-55",
    "Que faire en cas de perte de passeport ?": "sv-security-55",
    "Tu joues d'un instrument ?": "sv-friends-57",
    "Nous attendons votre paiement.": "sv-work-56",
    "Comment s'appelle ton professeur ?": "sv-school-56",
    "Attention, ça glisse.": "sv-weather-55",
    "Attends-moi une minute.": "sv-time-56",
    "Le concert dure combien de temps ?": "sv-culture-55",
    "On fait une pause ?": "sv-sports-56",
    "Où est l'espace fumeurs ?": "sv-nightlife-56",
    "Est-ce que je peux refuser un colis ?": "sv-post-56",
    "Y a-t-il une assurance obligatoire ?": "sv-rent-56",
    "Je voudrais des nattes africaines.": "sv-salon-55",
    "Je voudrais renouveler ma carte grise.": "sv-admin-55",
    "Je viens chercher la commande au nom de Martin.": "sv-delivery-56",
    "Combien de temps pour la réparation ?": "sv-accident-55",
    "Vous pouvez me prêter votre télécommande ?": "sv-neighbor-55",
    "Est-ce que les enfants paient demi-tarif ?": "sv-kids-55",
    "Est-ce qu'il y a une cabine d'essayage ?": "sv-beach-55",
    "Je vous joins la facture en pièce jointe.": "sv3-business-055",
    "Il a mangé des fleurs du jardin.": "sv3-vet-054",
    "Combien de temps avant pour annuler ?": "sv3-spa-054",
    "Le gâteau arrive à minuit.": "sv3-wedding-053",
    "Excusez-moi, je dois passer.": "sv3-church-053",
    "Nous avons laissé un mot dans le hall.": "sv3-moving-053",
    "J'écris un message.": "pt-b-66-ex1",
    "J'écris une lettre.": "pt-b-66-ex2",
    "J'ai un sac en bagage cabine.": "pt-t-71-ex1",
    "J'ai une valise en soute.": "pt-t-71-ex2",
    "Je vais résumer nos points d'accord.": "pt-p-60-ex1",
    "Je vais résumer la situation.": "pt-p-60-ex2",
    "Ah bon ?": "pt-qu-065-ex1",
    "Ah bon ? Je ne savais pas.": "pt-qu-065-ex2",
    "Tu as tort.": "pt-op-057-ex1",
    "Non, tu as tort.": "pt-op-057-ex2",
    "C'était magnifique.": "pt-st-057-ex1",
    "C'était très bizarre.": "pt-st-057-ex2",
    "J'allais justement te le proposer.": "pt-so-058-ex1",
    "J'allais te le demander.": "pt-so-058-ex2",
    "Pourriez-vous me faire un point sur le dossier ?": "pt-wo-062-ex1",
    "Pourriez-vous me faire un point sur l'avancement ?": "pt-wo-062-ex2",
    "Ça va aller.": "pt-em-057-ex1",
    "Ça va aller, tu verras.": "pt-em-057-ex2",
    "Puis-je l'échanger contre un autre modèle ?": "pt-sh-064-ex1",
    "Puis-je l'échanger contre une autre taille ?": "pt-sh-064-ex2",
    "Puis-je régler par carte ?": "pt-he-064-ex1",
    "Je peux régler par carte ?": "pt-he-064-ex2",
    "Mon téléphone est en panne.": "pt-ph-060-ex1",
    "Mon portable ne fonctionne plus.": "pt-ph-060-ex2",
    "Pouvez-vous désactiver la carte bancaire ?": "pt-bn-101-ex1",
    "Pouvez-vous désactiver le code secret ?": "pt-bn-101-ex2",
    "Je voudrais signaler un problème de la chaudière.": "pt-ho-101-ex1",
    "Je voudrais signaler un problème de le compteur d'électricité.": "pt-ho-101-ex2",
    "Où avez-vous acheté le chien ?": "pt-pa-101-ex1",
    "Où avez-vous acheté le hamster ?": "pt-pa-101-ex2",
    "Tu connais le football ?": "pt-sp-101-ex1",
    "Tu connais le jogging ?": "pt-sp-101-ex2",
    "Le bulletin météo signale le soleil dans la région.": "pt-na-101-ex1",
    "Le bulletin météo signale le brouillard dans la région.": "pt-na-101-ex2",
    "J'ai oublié le cours à la maison.": "pt-ed-101-ex1",
    "J'ai oublié le dictionnaire à la maison.": "pt-ed-101-ex2",
    "Pouvez-vous modifier le colis ?": "pt-de-101-ex1",
    "Pouvez-vous modifier le point relais ?": "pt-de-101-ex2",
    "Je mange une pomme.": "pt-b-67-ex1",
    "Je mange au restaurant.": "pt-b-67-ex2",
    "Ma valise n'est pas arrivée.": "pt-t-72-ex1",
    "Ma valise est perdue, que faire ?": "pt-t-72-ex2",
    "Nous sommes d'accord sur le prix.": "pt-p-61-ex1",
    "Nous sommes d'accord sur la date.": "pt-p-61-ex2",
    "Vraiment ?": "pt-qu-066-ex1",
    "Vraiment ? C'est incroyable.": "pt-qu-066-ex2",
    "Je suis d'accord avec cette idée.": "pt-op-058-ex1",
    "Je suis d'accord avec ce plan.": "pt-op-058-ex2",
    "C'était un dimanche matin.": "pt-st-058-ex1",
    "C'était la première fois.": "pt-st-058-ex2",
    "Tu lis dans mes pensées.": "pt-so-059-ex1",
    "Tu lis dans mes pensées, j'y pensais.": "pt-so-059-ex2",
    "Où en sommes-nous concernant le contrat ?": "pt-wo-063-ex1",
    "Où en est le projet ?": "pt-wo-063-ex2",
    "Ça va bien se passer.": "pt-em-058-ex1",
    "Ça va bien se passer, ne t'inquiète pas.": "pt-em-058-ex2",
    "Je voudrais me faire rembourser.": "pt-sh-065-ex1",
    "Je voudrais être remboursé.": "pt-sh-065-ex2",
    "Je voudrais une ordonnance.": "pt-he-065-ex1",
    "Pouvez-vous me faire une ordonnance ?": "pt-he-065-ex2",
    "Pouvez-vous m'envoyer un SMS au 06 12 34 56 78 ?": "pt-ph-063-ex1",
    "Contactez-moi au + [numéro]": "pt-ph-063-ex2",
    "Pouvez-vous désactiver le compte courant ?": "pt-bn-102-ex1",
    "Pouvez-vous désactiver l'application bancaire ?": "pt-bn-102-ex2",
    "Je voudrais signaler un problème de le radiateur.": "pt-ho-102-ex1",
    "Je voudrais signaler un problème de le ballon d'eau chaude.": "pt-ho-102-ex2",
    "Où avez-vous acheté le chat ?": "pt-pa-102-ex1",
    "Où avez-vous acheté la tortue ?": "pt-pa-102-ex2",
    "Tu connais le tennis ?": "pt-sp-102-ex1",
    "Tu connais le yoga ?": "pt-sp-102-ex2",
    "Le bulletin météo signale la pluie dans la région.": "pt-na-102-ex1",
    "Le bulletin météo signale la chaleur dans la région.": "pt-na-102-ex2",
    "J'ai oublié l'examen à la maison.": "pt-ed-102-ex1",
    "J'ai oublié la bibliothèque à la maison.": "pt-ed-102-ex2",
    "Pouvez-vous modifier la commande ?": "pt-de-102-ex1",
    "Pouvez-vous modifier le carton ?": "pt-de-102-ex2",
    "Je bois de l'eau.": "pt-b-68-ex1",
    "Je bois un thé.": "pt-b-68-ex2",
    "Je suis là pour le tourisme.": "pt-t-73-ex1",
    "Je suis là pour deux semaines.": "pt-t-73-ex2",
    "Je vous envoie le devis par email.": "pt-p-62-ex1",
    "Je vous envoie mon CV par email.": "pt-p-62-ex2",
    "C'est quoi, le kebab ?": "pt-qu-067-ex1",
    "C'est quoi ce truc ?": "pt-qu-067-ex2",
    "Je suis d'accord avec toi.": "pt-op-059-ex1",
    "Je suis d'accord avec toi sur ce point.": "pt-op-059-ex2",
    "C'était il y a cinq ans.": "pt-st-059-ex1",
    "C'était il y a deux semaines.": "pt-st-059-ex2",
    "Je me réjouis d'avance.": "pt-so-060-ex1",
    "Je m'en réjouis d'avance.": "pt-so-060-ex2",
    "Nous sommes en retard sur le planning.": "pt-wo-065-ex1",
    "Nous sommes un peu en retard sur le budget.": "pt-wo-065-ex2",
    "Tout va bien se passer.": "pt-em-059-ex1",
    "Tout va bien se passer, j'en suis sûr.": "pt-em-059-ex2",
    "Puis-je avoir un remboursement ?": "pt-sh-066-ex1",
    "Vous me remboursez ?": "pt-sh-066-ex2",
    "Je prends déjà du paracétamol.": "pt-he-067-ex1",
    "Je prends un traitement pour la tension.": "pt-he-067-ex2",
    "Quel est votre numéro ?": "pt-ph-064-ex1",
    "Vous avez un numéro ?": "pt-ph-064-ex2",
    "Pouvez-vous désactiver le compte épargne ?": "pt-bn-103-ex1",
    "Pouvez-vous désactiver le plafond de paiement ?": "pt-bn-103-ex2",
    "Je voudrais signaler un problème de la plomberie.": "pt-ho-103-ex1",
    "Je voudrais signaler un problème de l'ascenseur.": "pt-ho-103-ex2",
    "Où avez-vous acheté le chiot ?": "pt-pa-103-ex1",
    "Où avez-vous acheté l'oiseau ?": "pt-pa-103-ex2",
    "Tu connais le basket-ball ?": "pt-sp-103-ex1",
    "Tu connais la musculation ?": "pt-sp-103-ex2",
    "Le bulletin météo signale le vent dans la région.": "pt-na-103-ex1",
    "Le bulletin météo signale le froid dans la région.": "pt-na-103-ex2",
    "J'ai oublié la leçon à la maison.": "pt-ed-103-ex1",
    "J'ai oublié le tableau à la maison.": "pt-ed-103-ex2",
    "Pouvez-vous modifier la livraison ?": "pt-de-103-ex1",
    "Pouvez-vous modifier le bon de livraison ?": "pt-de-103-ex2",
    "Je sors ce soir.": "pt-b-70-ex1",
    "Je sors du métro.": "pt-b-70-ex2",
    "Je loge à l'hôtel.": "pt-t-74-ex1",
    "Je loge chez un ami.": "pt-t-74-ex2",
    "Pouvez-vous me confirmer l'heure par écrit ?": "pt-p-63-ex1",
    "Pouvez-vous me confirmer le devis par écrit ?": "pt-p-63-ex2",
    "C'est qui ce monsieur ?": "pt-qu-069-ex1",
    "C'est qui, ta prof ?": "pt-qu-069-ex2",
    "Je suis entièrement d'accord avec toi.": "pt-op-061-ex1",
    "Je suis entièrement de ton avis.": "pt-op-061-ex2",
    "Ça s'est passé à la gare.": "pt-st-060-ex1",
    "Ça s'est passé devant chez moi.": "pt-st-060-ex2",
    "J'ai hâte !": "pt-so-061-ex1",
    "J'ai trop hâte !": "pt-so-061-ex2",
    "Le projet est terminé.": "pt-wo-066-ex1",
    "Le travail est terminé.": "pt-wo-066-ex2",
    "Je te rassure.": "pt-em-060-ex1",
    "Je vous rassure, ce n'est pas grave.": "pt-em-060-ex2",
    "Combien de temps pour le remboursement ?": "pt-sh-067-ex1",
    "Le remboursement prend combien de temps ?": "pt-sh-067-ex2",
    "Je suis allergique à l'iode aussi.": "pt-he-068-ex1",
    "Je suis allergique aux antibiotiques.": "pt-he-068-ex2",
    "Voici mon numéro de téléphone.": "pt-ph-065-ex1",
    "Voici mon numéro de portable.": "pt-ph-065-ex2",
    "Pouvez-vous désactiver le virement ?": "pt-bn-104-ex1",
    "Pouvez-vous désactiver le découvert autorisé ?": "pt-bn-104-ex2",
    "Je voudrais signaler un problème de la serrure.": "pt-ho-104-ex1",
    "Je voudrais signaler un problème de la minuterie de l'escalier.": "pt-ho-104-ex2",
    "Où avez-vous acheté le chaton ?": "pt-pa-104-ex1",
    "Où avez-vous acheté le poisson rouge ?": "pt-pa-104-ex2",
    "Tu connais la natation ?": "pt-sp-104-ex1",
    "Tu connais la randonnée ?": "pt-sp-104-ex2",
    "Le bulletin météo signale la neige dans la région.": "pt-na-104-ex1",
    "Le bulletin météo signale la grêle dans la région.": "pt-na-104-ex2",
    "J'ai oublié le manuel à la maison.": "pt-ed-104-ex1",
    "J'ai oublié l'ordinateur à la maison.": "pt-ed-104-ex2",
    "Pouvez-vous modifier l'étiquette ?": "pt-de-104-ex1",
    "Pouvez-vous modifier la facture ?": "pt-de-104-ex2",
    "J'entre dans le magasin.": "pt-b-71-ex1",
    "J'entre dans le train.": "pt-b-71-ex2",
    "C'est pour un séjour de dix jours.": "pt-t-76-ex1",
    "C'est pour un voyage d'affaires.": "pt-t-76-ex2",
    "J'ai bien noté votre demande.": "pt-p-64-ex1",
    "J'ai bien noté votre réservation.": "pt-p-64-ex2",
    "À qui est ce sac ?": "pt-qu-070-ex1",
    "À qui est la voiture ?": "pt-qu-070-ex2",
    "Je partage ton avis.": "pt-op-062-ex1",
    "Je partage ton point de vue.": "pt-op-062-ex2",
    "Ça s'est passé il y a un mois.": "pt-st-061-ex1",
    "Ça s'est passé hier soir.": "pt-st-061-ex2",
    "À quelle heure je viens ?": "pt-so-062-ex1",
    "À quelle heure on commence ?": "pt-so-062-ex2",
    "C'est en cours de traitement.": "pt-wo-067-ex1",
    "C'est en cours d'examen.": "pt-wo-067-ex2",
    "Ça me rassure.": "pt-em-061-ex1",
    "Ça me rassure beaucoup.": "pt-em-061-ex2",
    "Je n'ai pas reçu le remboursement.": "pt-sh-068-ex1",
    "Le remboursement n'est pas arrivé.": "pt-sh-068-ex2",
    "Depuis quand avez-vous ces symptômes ?": "pt-he-069-ex1",
    "Depuis combien de temps ?": "pt-he-069-ex2",
    "Je n'ai pas votre numéro.": "pt-ph-066-ex1",
    "Vous pouvez me le redonner ?": "pt-ph-066-ex2",
    "Pouvez-vous désactiver le prélèvement automatique ?": "pt-bn-105-ex1",
    "Pouvez-vous désactiver la carte virtuelle ?": "pt-bn-105-ex2",
    "Je voudrais signaler un problème de la fenêtre.": "pt-ho-105-ex1",
    "Je voudrais signaler un problème de la porte d'entrée.": "pt-ho-105-ex2",
    "Où avez-vous acheté le lapin ?": "pt-pa-105-ex1",
    "Où avez-vous acheté la perruche ?": "pt-pa-105-ex2",
    "Tu connais le vélo ?": "pt-sp-105-ex1",
    "Tu connais la danse ?": "pt-sp-105-ex2",
    "Le bulletin météo signale l'orage dans la région.": "pt-na-105-ex1",
    "Le bulletin météo signale la tempête dans la région.": "pt-na-105-ex2",
    "J'ai oublié le cahier à la maison.": "pt-ed-105-ex1",
    "J'ai oublié la bibliographie à la maison.": "pt-ed-105-ex2",
    "Pouvez-vous modifier le suivi ?": "pt-de-105-ex1",
    "Pouvez-vous modifier le remboursement ?": "pt-de-105-ex2",
    "Je pars demain.": "pt-b-73-ex1",
    "Je pars à huit heures.": "pt-b-73-ex2",
    "Je voudrais appeler un médecin.": "pt-t-77-ex1",
    "Je voudrais appeler mon ambassade.": "pt-t-77-ex2",
    "Je vous réponds sous 24 heures.": "pt-p-65-ex1",
    "Je vous réponds demain matin.": "pt-p-65-ex2",
    "À qui parlez-vous ?": "pt-qu-071-ex1",
    "À qui as-tu donné les clés ?": "pt-qu-071-ex2",
    "Je te rejoins sur ce point.": "pt-op-064-ex1",
    "Je vous rejoins sur ce point.": "pt-op-064-ex2",
    "Ça a commencé quand il est entré.": "pt-st-062-ex1",
    "Ça a commencé quand on a emménagé.": "pt-st-062-ex2",
    "Qu'est-ce que je peux apporter ?": "pt-so-063-ex1",
    "Je peux apporter quelque chose ?": "pt-so-063-ex2",
    "C'est entre les mains de mon chef.": "pt-wo-068-ex1",
    "C'est entre les mains du service juridique.": "pt-wo-068-ex2",
    "Je suis rassuré.": "pt-em-062-ex1",
    "Je suis rassuré maintenant.": "pt-em-062-ex2",
    "Sans le ticket, est-ce possible ?": "pt-sh-070-ex1",
    "Je n'ai plus le ticket.": "pt-sh-070-ex2",
    "Depuis hier.": "pt-he-070-ex1",
    "Depuis trois jours.": "pt-he-070-ex2",
    "Je vous rappelle sur ce numéro.": "pt-ph-067-ex1",
    "Je vous rappelle sur votre fixe ?": "pt-ph-067-ex2",
    "La banque a refusé la carte bancaire.": "pt-bn-111-ex1",
    "La banque a refusé le code secret.": "pt-bn-111-ex2",
    "Pouvez-vous venir voir la chaudière ?": "pt-ho-111-ex1",
    "Pouvez-vous venir voir le compteur d'électricité ?": "pt-ho-111-ex2",
    "Où avez-vous acheté le furet ?": "pt-pa-111-ex1",
    "Où avez-vous acheté la poule ?": "pt-pa-111-ex2",
    "Tu connais le ski ?": "pt-sp-111-ex1",
    "Tu connais la boxe ?": "pt-sp-111-ex2",
    "Le bulletin météo signale le verglas dans la région.": "pt-na-111-ex1",
    "Le bulletin météo signale l'arc-en-ciel dans la région.": "pt-na-111-ex2",
    "J'ai oublié le mémoire à la maison.": "pt-ed-111-ex1",
    "J'ai oublié l'exercice à la maison.": "pt-ed-111-ex2",
    "Pouvez-vous modifier l'échange ?": "pt-de-111-ex1",
    "Pouvez-vous modifier l'entrepôt ?": "pt-de-111-ex2",
    "Je rentre à dix heures.": "pt-b-74-ex1",
    "Je rentre tout de suite.": "pt-b-74-ex2",
    "J'ai de la fièvre depuis deux jours.": "pt-t-80-ex1",
    "J'ai de la fièvre depuis ce matin.": "pt-t-80-ex2",
    "Désolé pour la gêne occasionnée.": "pt-p-66-ex1",
    "Désolé pour la gêne occasionnée et merci de votre patience.": "pt-p-66-ex2",
    "Avec qui tu travailles ?": "pt-qu-072-ex1",
    "Avec qui est-ce que tu viens ?": "pt-qu-072-ex2",
    "Je ne suis pas d'accord.": "pt-op-065-ex1",
    "Je ne suis pas d'accord, désolé.": "pt-op-065-ex2",
    "Ça a duré deux heures.": "pt-st-063-ex1",
    "Ça a duré toute la soirée.": "pt-st-063-ex2",
    "Je peux venir avec quelqu'un ?": "pt-so-064-ex1",
    "J'peux venir accompagné ?": "pt-so-064-ex2",
    "Je m'en charge.": "pt-wo-069-ex1",
    "Je m'en occupe personnellement.": "pt-wo-069-ex2",
    "Je suis rassurée.": "pt-em-063-ex1",
    "Je suis rassurée de te voir.": "pt-em-063-ex2",
    "L'article est en solde, il n'est ni repris ni échangé ?": "pt-sh-071-ex1",
    "Les articles soldés sont-ils repris ?": "pt-sh-071-ex2",
    "Ça a commencé il y a deux jours.": "pt-he-071-ex1",
    "Ça a commencé hier soir.": "pt-he-071-ex2",
    "Il n'y a pas de tonalité.": "pt-ph-068-ex1",
    "Le téléphone ne fonctionne pas.": "pt-ph-068-ex2",
    "La banque a refusé le compte courant.": "pt-bn-112-ex1",
    "La banque a refusé l'application bancaire.": "pt-bn-112-ex2",
    "Pouvez-vous venir voir le radiateur ?": "pt-ho-112-ex1",
    "Pouvez-vous venir voir le ballon d'eau chaude ?": "pt-ho-112-ex2",
    "Où avez-vous acheté le cochon d'Inde ?": "pt-pa-112-ex1",
    "Où avez-vous acheté le canard ?": "pt-pa-112-ex2",
    "Tu connais l'escalade ?": "pt-sp-112-ex1",
    "Tu connais la gymnastique ?": "pt-sp-112-ex2",
    "Le bulletin météo signale la canicule dans la région.": "pt-na-112-ex1",
    "Le bulletin météo signale la brume dans la région.": "pt-na-112-ex2",
    "J'ai oublié la soutenance à la maison.": "pt-ed-112-ex1",
    "J'ai oublié la fiche de révision à la maison.": "pt-ed-112-ex2",
    "Pouvez-vous modifier l'adresse ?": "pt-de-112-ex1",
    "Pouvez-vous modifier l'article ?": "pt-de-112-ex2",
    "Je passe deux heures à travailler.": "pt-b-75-ex1",
    "Je passe une semaine à Paris.": "pt-b-75-ex2",
    "Je voudrais voir un médecin, s'il vous plaît.": "pt-t-81-ex1",
    "Je voudrais voir un dentiste.": "pt-t-81-ex2",
    "Merci de votre compréhension.": "pt-p-67-ex1",
    "Merci de votre compréhension et de votre patience.": "pt-p-67-ex2",
    "De quoi tu parles ?": "pt-qu-073-ex1",
    "De quoi avez-vous besoin ?": "pt-qu-073-ex2",
    "Je ne suis pas d'accord avec toi.": "pt-op-066-ex1",
    "Je ne suis pas d'accord avec toi là-dessus.": "pt-op-066-ex2",
    "Ça a fini à minuit.": "pt-st-064-ex1",
    "Ça a fini tard.": "pt-st-064-ex2",
    "Ça me ferait vraiment plaisir.": "pt-so-065-ex1",
    "Ça me ferait plaisir de venir.": "pt-so-065-ex2",
    "Je vous laisse gérer ça.": "pt-wo-070-ex1",
    "Je vous laisse voir avec le service concerné.": "pt-wo-070-ex2",
    "Je suis soulagé.": "pt-em-064-ex1",
    "Je suis soulagé de te le dire.": "pt-em-064-ex2",
    "Je voudrais faire une réclamation.": "pt-sh-072-ex1",
    "Je souhaite déposer une réclamation.": "pt-sh-072-ex2",
    "Ça s'aggrave.": "pt-he-072-ex1",
    "Ça s'aggrave depuis hier.": "pt-he-072-ex2",
    "Ça coupe.": "pt-ph-069-ex1",
    "La ligne coupe sans arrêt.": "pt-ph-069-ex2",
    "La banque a refusé le compte épargne.": "pt-bn-113-ex1",
    "La banque a refusé le plafond de paiement.": "pt-bn-113-ex2",
    "Pouvez-vous venir voir la plomberie ?": "pt-ho-113-ex1",
    "Pouvez-vous venir voir l'ascenseur ?": "pt-ho-113-ex2",
    "Où avez-vous acheté la souris ?": "pt-pa-113-ex1",
    "Où avez-vous acheté le mouton ?": "pt-pa-113-ex2",
    "Tu connais le badminton ?": "pt-sp-113-ex1",
    "Tu connais le golf ?": "pt-sp-113-ex2",
    "Le bulletin météo signale l'averse dans la région.": "pt-na-113-ex1",
    "Le bulletin météo signale le givre dans la région.": "pt-na-113-ex2",
    "J'ai oublié le diplôme à la maison.": "pt-ed-113-ex1",
    "J'ai oublié le résumé à la maison.": "pt-ed-113-ex2",
    "Pouvez-vous modifier le numéro de commande ?": "pt-de-113-ex1",
    "Pouvez-vous modifier le produit ?": "pt-de-113-ex2",
    "J'achète une baguette.": "pt-b-76-ex1",
    "J'achète deux billets.": "pt-b-76-ex2",
    "Est-ce que je peux m'asseoir ?": "pt-t-82-ex1",
    "Est-ce que je peux ouvrir la fenêtre ?": "pt-t-82-ex2",
    "Je reste disponible pour toute question.": "pt-p-68-ex1",
    "Je reste disponible si besoin.": "pt-p-68-ex2",
    "À quoi ça sert ?": "pt-qu-074-ex1",
    "Ça sert à quoi ?": "pt-qu-074-ex2",
    "Je ne suis pas tout à fait du même avis.": "pt-op-067-ex1",
    "Je ne suis pas tout à fait de cet avis.": "pt-op-067-ex2",
    "On a passé une bonne soirée.": "pt-st-065-ex1",
    "On a ri pendant une heure.": "pt-st-065-ex2",
    "Merci de m'avoir invité.": "pt-so-066-ex1",
    "Merci de votre invitation.": "pt-so-066-ex2",
    "Je ne suis pas la personne compétente.": "pt-wo-071-ex1",
    "Ce n'est pas de mon ressort.": "pt-wo-071-ex2",
    "Je suis soulagée.": "pt-em-065-ex1",
    "Je suis soulagée, merci.": "pt-em-065-ex2",
    "Je voudrais parler à un responsable.": "pt-sh-073-ex1",
    "Puis-je voir le responsable ?": "pt-sh-073-ex2",
    "Ça va mieux.": "pt-he-073-ex1",
    "Ça va un peu mieux.": "pt-he-073-ex2",
    "On perd la connexion.": "pt-ph-070-ex1",
    "La connexion coupe.": "pt-ph-070-ex2",
    "La banque a refusé le virement.": "pt-bn-114-ex1",
    "La banque a refusé le découvert autorisé.": "pt-bn-114-ex2",
    "Pouvez-vous venir voir la serrure ?": "pt-ho-114-ex1",
    "Pouvez-vous venir voir la minuterie de l'escalier ?": "pt-ho-114-ex2",
    "Où avez-vous acheté le canari ?": "pt-pa-114-ex1",
    "Où avez-vous acheté la chèvre ?": "pt-pa-114-ex2",
    "Tu connais le volley-ball ?": "pt-sp-114-ex1",
    "Tu connais l'aviron ?": "pt-sp-114-ex2",
    "Le bulletin météo signale la brise dans la région.": "pt-na-114-ex1",
    "Le bulletin météo signale la sécheresse dans la région.": "pt-na-114-ex2",
    "J'ai oublié l'emploi du temps à la maison.": "pt-ed-114-ex1",
    "J'ai oublié la copie à la maison.": "pt-ed-114-ex2",
    "Pouvez-vous modifier le délai ?": "pt-de-114-ex1",
    "Pouvez-vous modifier la boîte ?": "pt-de-114-ex2",
    "Ça coûte dix euros.": "pt-b-78-ex1",
    "Ça coûte trop cher.": "pt-b-78-ex2",
    "Il faut prendre ce médicament.": "pt-t-85-ex1",
    "Il faut attendre ici.": "pt-t-85-ex2",
    "Au plaisir de vous rencontrer bientôt.": "pt-p-69-ex1",
    "Au plaisir de collaborer avec vous.": "pt-p-69-ex2",
    "Qu'est-ce qu'il faut faire ?": "pt-qu-075-ex1",
    "Qu'est-ce qu'il faut prendre ?": "pt-qu-075-ex2",
    "Je vois les choses autrement.": "pt-op-068-ex1",
    "Je vois les choses différemment.": "pt-op-068-ex2",
    "Nous avons visité le musée.": "pt-st-066-ex1",
    "Nous avons décidé de partir.": "pt-st-066-ex2",
    "Désolé, je suis déjà pris.": "pt-so-067-ex1",
    "Désolée, je suis déjà prise.": "pt-so-067-ex2",
    "Adressez-vous à Madame Martin.": "pt-wo-072-ex1",
    "Adressez-vous au service client.": "pt-wo-072-ex2",
    "Quel soulagement !": "pt-em-066-ex1",
    "Quel soulagement d'être arrivé !": "pt-em-066-ex2",
    "Le service est très lent.": "pt-sh-074-ex1",
    "On attend depuis une heure.": "pt-sh-074-ex2",
    "Ça ne passe pas.": "pt-he-074-ex1",
    "Ça dure depuis une semaine.": "pt-he-074-ex2",
    "Je vous entends mais on ne m'entend pas.": "pt-ph-071-ex1",
    "Vous m'entendez ?": "pt-ph-071-ex2",
    "La banque a refusé le prélèvement automatique.": "pt-bn-115-ex1",
    "La banque a refusé la carte virtuelle.": "pt-bn-115-ex2",
    "Pouvez-vous venir voir la fenêtre ?": "pt-ho-115-ex1",
    "Pouvez-vous venir voir la porte d'entrée ?": "pt-ho-115-ex2",
    "Où avez-vous acheté le poney ?": "pt-pa-115-ex1",
    "Où avez-vous acheté l'âne ?": "pt-pa-115-ex2",
    "Tu connais le rugby ?": "pt-sp-115-ex1",
    "Tu connais le skateboard ?": "pt-sp-115-ex2",
    "Le bulletin météo signale le gel dans la région.": "pt-na-115-ex1",
    "Le bulletin météo signale l'inondation dans la région.": "pt-na-115-ex2",
    "J'ai oublié le devoir à la maison.": "pt-ed-115-ex1",
    "J'ai oublié l'étudiant à la maison.": "pt-ed-115-ex2",
    "Pouvez-vous modifier le livreur ?": "pt-de-115-ex1",
    "Pouvez-vous modifier le sac ?": "pt-de-115-ex2",
    "Ça fait quatorze euros.": "pt-b-79-ex1",
    "Ça fait vingt euros, merci.": "pt-b-79-ex2",
    "Je suis Kim et je viens de Corée.": "pt-t-90-ex1",
    "Je suis ici pour trois jours.": "pt-t-90-ex2",
    "Dans l'attente de votre réponse, cordialement.": "pt-p-70-ex1",
    "Dans l'attente de votre confirmation, cordialement.": "pt-p-70-ex2",
    "Il faut réserver ?": "pt-qu-076-ex1",
    "Il faut un ticket ?": "pt-qu-076-ex2",
    "Je ne vois pas les choses comme ça.": "pt-op-069-ex1",
    "Moi, je ne vois pas les choses comme ça.": "pt-op-069-ex2",
    "Il est arrivé à huit heures.": "pt-st-067-ex1",
    "Il est arrivé en retard.": "pt-st-067-ex2",
    "Je ne peux pas, je suis désolé.": "pt-so-068-ex1",
    "Je ne peux pas, je suis désolée.": "pt-so-068-ex2",
    "Je vous mets en relation avec mon collègue.": "pt-wo-073-ex1",
    "Je vous mets en contact avec le responsable.": "pt-wo-073-ex2",
    "Je suis surpris.": "pt-em-067-ex1",
    "Je suis très surpris.": "pt-em-067-ex2",
    "Ce n'est pas acceptable.": "pt-sh-075-ex1",
    "C'est inadmissible.": "pt-sh-075-ex2",
    "J'ai déjà eu ça.": "pt-he-075-ex1",
    "C'est la première fois.": "pt-he-075-ex2",
    "La visioconférence commence à dix heures.": "pt-ph-072-ex1",
    "Le Zoom commence dans cinq minutes.": "pt-ph-072-ex2",
    "Pouvez-vous me montrer comment marche la carte bancaire ?": "pt-bn-121-ex1",
    "Pouvez-vous me montrer comment marche le code secret ?": "pt-bn-121-ex2",
    "L'agence doit s'occuper de la chaudière.": "pt-ho-121-ex1",
    "L'agence doit s'occuper de le compteur d'électricité.": "pt-ho-121-ex2",
    "Il faut emmener le chien chez le vétérinaire.": "pt-pa-121-ex1",
    "Il faut emmener le hamster chez le vétérinaire.": "pt-pa-121-ex2",
    "Nous avons choisi le football pour cette année.": "pt-sp-121-ex1",
    "Nous avons choisi le jogging pour cette année.": "pt-sp-121-ex2",
    "Il faut s'habiller pour le soleil.": "pt-na-121-ex1",
    "Il faut s'habiller pour le brouillard.": "pt-na-121-ex2",
    "Tu peux me prêter le cours ?": "pt-ed-121-ex1",
    "Tu peux me prêter le dictionnaire ?": "pt-ed-121-ex2",
    "J'ai reçu le colis abîmé.": "pt-de-121-ex1",
    "J'ai reçu le point relais abîmé.": "pt-de-121-ex2",
    "Quelle taille faites-vous ?": "pt-b-81-ex1",
    "Quelle pointure faites-vous ?": "pt-b-81-ex2",
    "Vous pouvez m'aider, s'il vous plaît ?": "pt-t-91-ex1",
    "Vous pouvez m'aider à trouver un taxi ?": "pt-t-91-ex2",
    "Je vous prie d'agréer, Madame, mes salutations distinguées.": "pt-p-71-ex1",
    "Je vous prie d'agréer, Monsieur, mes salutations distinguées.": "pt-p-71-ex2",
    "Est-ce qu'il faut payer ?": "pt-qu-077-ex1",
    "Est-ce qu'il faut réserver à l'avance ?": "pt-qu-077-ex2",
    "Je ne suis pas convaincu.": "pt-op-070-ex1",
    "Je ne suis pas convaincu par cet argument.": "pt-op-070-ex2",
    "Elle est partie tôt.": "pt-st-068-ex1",
    "Elle est partie en courant.": "pt-st-068-ex2",
    "Je suis désolé, ce n'est pas possible pour moi.": "pt-so-069-ex1",
    "Je suis désolé, ça ne m'est pas possible.": "pt-so-069-ex2",
    "Je vais vous mettre en contact.": "pt-wo-074-ex1",
    "Je vous mets en contact avec elle.": "pt-wo-074-ex2",
    "Je suis surprise.": "pt-em-068-ex1",
    "Je suis un peu surprise.": "pt-em-068-ex2",
    "Je suis mécontent du service.": "pt-sh-076-ex1",
    "Je suis très déçu du service.": "pt-sh-076-ex2",
    "Où avez-vous mal exactement ?": "pt-he-076-ex1",
    "Montrez-moi où ça fait mal.": "pt-he-076-ex2",
    "Tu peux te connecter à la visio ?": "pt-ph-073-ex1",
    "Tu peux te connecter au lien ?": "pt-ph-073-ex2",
    "Pouvez-vous me montrer comment marche le compte courant ?": "pt-bn-122-ex1",
    "Pouvez-vous me montrer comment marche l'application bancaire ?": "pt-bn-122-ex2",
    "L'agence doit s'occuper de le radiateur.": "pt-ho-122-ex1",
    "L'agence doit s'occuper de le ballon d'eau chaude.": "pt-ho-122-ex2",
    "Il faut emmener le chat chez le vétérinaire.": "pt-pa-122-ex1",
    "Il faut emmener la tortue chez le vétérinaire.": "pt-pa-122-ex2",
    "Nous avons choisi le tennis pour cette année.": "pt-sp-122-ex1",
    "Nous avons choisi le yoga pour cette année.": "pt-sp-122-ex2",
    "Il faut s'habiller pour la pluie.": "pt-na-122-ex1",
    "Il faut s'habiller pour la chaleur.": "pt-na-122-ex2",
    "Tu peux me prêter l'examen ?": "pt-ed-122-ex1",
    "Tu peux me prêter la bibliothèque ?": "pt-ed-122-ex2",
    "J'ai reçu la commande abîmé.": "pt-de-122-ex1",
    "J'ai reçu le carton abîmé.": "pt-de-122-ex2",
    "Tu aimes le café ?": "pt-b-82-ex1",
    "Tu aimes cuisiner ?": "pt-b-82-ex2",
    "Vous pouvez répéter, s'il vous plaît ?": "pt-t-94-ex1",
    "Vous pouvez répéter plus lentement ?": "pt-t-94-ex2",
    "J'ai l'honneur de vous annoncer ma candidature.": "pt-p-72-ex1",
    "J'ai l'honneur de vous inviter à notre événement.": "pt-p-72-ex2",
    "Qu'est-ce que tu préfères ?": "pt-qu-078-ex1",
    "Tu préfères quoi ?": "pt-qu-078-ex2",
    "Ça se discute.": "pt-op-071-ex1",
    "Ça peut se discuter.": "pt-op-071-ex2",
    "Je suis allé à la banque.": "pt-st-069-ex1",
    "Je suis allé chez le médecin.": "pt-st-069-ex2",
    "Je ne pourrai pas venir, je m'excuse.": "pt-so-070-ex1",
    "Je ne pourrai malheureusement pas venir.": "pt-so-070-ex2",
    "Je transfère votre message au service concerné.": "pt-wo-075-ex1",
    "Je transfère ça à mon collègue.": "pt-wo-075-ex2",
    "Ça m'étonne.": "pt-em-069-ex1",
    "Ça m'étonne beaucoup.": "pt-em-069-ex2",
    "J'aimerais une solution.": "pt-sh-077-ex1",
    "Que proposez-vous ?": "pt-sh-077-ex2",
    "Ici, ça fait mal.": "pt-he-077-ex1",
    "Quand j'appuie, ça fait mal.": "pt-he-077-ex2",
    "Le lien est bon ?": "pt-ph-074-ex1",
    "Le lien fonctionne ?": "pt-ph-074-ex2",
    "Pouvez-vous me montrer comment marche le compte épargne ?": "pt-bn-123-ex1",
    "Pouvez-vous me montrer comment marche le plafond de paiement ?": "pt-bn-123-ex2",
    "L'agence doit s'occuper de la plomberie.": "pt-ho-123-ex1",
    "L'agence doit s'occuper de l'ascenseur.": "pt-ho-123-ex2",
    "Il faut emmener le chiot chez le vétérinaire.": "pt-pa-123-ex1",
    "Il faut emmener l'oiseau chez le vétérinaire.": "pt-pa-123-ex2",
    "Nous avons choisi le basket-ball pour cette année.": "pt-sp-123-ex1",
    "Nous avons choisi la musculation pour cette année.": "pt-sp-123-ex2",
    "Il faut s'habiller pour le vent.": "pt-na-123-ex1",
    "Il faut s'habiller pour le froid.": "pt-na-123-ex2",
    "Tu peux me prêter la leçon ?": "pt-ed-123-ex1",
    "Tu peux me prêter le tableau ?": "pt-ed-123-ex2",
    "J'ai reçu la livraison abîmé.": "pt-de-123-ex1",
    "J'ai reçu le bon de livraison abîmé.": "pt-de-123-ex2",
    "Qu'est-ce que tu fais ce week-end ?": "pt-b-84-ex1",
    "Qu'est-ce que tu fais comme travail ?": "pt-b-84-ex2",
    "Comment ça s'écrit, s'il vous plaît ?": "pt-t-95-ex1",
    "Comment ça s'appelle en français ?": "pt-t-95-ex2",
    "Vous êtes invité à dîner jeudi soir.": "pt-p-73-ex1",
    "Vous êtes invité à la réunion de lundi.": "pt-p-73-ex2",
    "Ce siège est-il réservé ?": "sv-train-56",
    "Le bus dessert-il l'université ?": "sv-metro-56",
    "C'est dans le bâtiment B.": "sv-direction-56",
    "Je voudrais une copie de l'ordonnance.": "sv-pharmacy-59",
    "J'ai peur pour ma sécurité.": "sv-police-57",
    "Je voudrais parler à un conseiller.": "sv-bank-56",
    "C'est urgent, s'il vous plaît.": "sv-phone-60",
    "Faut-il un permis de pêche ?": "sv-outdoor-56",
    "Combien de temps dure le film ?": "sv-sights-59",
    "Où est le guichet automatique ?": "sv-errands-57",
    "La couture est décousue.": "sv-clothes-59",
    "Avez-vous des allergies connues ?": "sv-doctor-73",
    "Le ménage est-il compris ?": "sv-hotelstay-57",
    "La carte grise est dans la boîte à gants.": "sv-cardrive-56",
    "Puis-je avoir un exemplaire de la déclaration ?": "sv-security-56",
    "Tu as des frères et sœurs ?": "sv-friends-58",
    "Merci pour votre collaboration.": "sv-work-57",
    "Tu as quel cours maintenant ?": "sv-school-57",
    "Fais attention au verglas.": "sv-weather-56",
    "Dans une minute !": "sv-time-57",
    "Je préfère les places au centre.": "sv-culture-56",
    "J'ai soif.": "sv-sports-57",
    "Il fait un peu froid, on peut fermer la porte ?": "sv-nightlife-57",
    "Le colis est arrivé abîmé.": "sv-post-57",
    "Je voudrais souscrire une assurance habitation.": "sv-rent-57",
    "Est-ce que vous faites un chignon ?": "sv-salon-56",
    "Je voudrais déclarer une naissance.": "sv-admin-56",
    "Voici mon justificatif de commande.": "sv-delivery-57",
    "Est-ce que j'ai droit à un véhicule de prêt ?": "sv-accident-56",
    "J'ai oublié mes clés à l'intérieur.": "sv-neighbor-56",
    "Y a-t-il un tarif famille ?": "sv-kids-56",
    "Est-ce que je peux nager jusqu'à la bouée ?": "sv-beach-56",
    "Le paiement se fait à trente jours.": "sv3-business-056",
    "Je crois qu'il a avalé un jouet.": "sv3-vet-055",
    "Je dois malheureusement annuler mon rendez-vous.": "sv3-spa-055",
    "On coupe la pièce montée ?": "sv3-wedding-054",
    "Est-ce que la cathédrale est classée monument historique ?": "sv3-church-054",
    "L'ancien appartement doit être nettoyé.": "sv3-moving-054",
    "Le ralenti est instable.": "sv3-garage-052",
    "Je saigne après l'extraction.": "sv3-dentist-051",
    "Je fais du vélo tous les jours.": "sv3-optician-051",
    "Je veux changer mon pseudo.": "sv3-sns-051",
    "Puis-je vous demander de garder ma place ?": "sv-train-57",
    "Combien d'arrêts jusqu'au terminus ?": "sv-metro-57",
    "Je cherche le numéro douze.": "sv-direction-57",
    "Dois-je le prendre avec de l'eau ?": "sv-pharmacy-60",
    "Je veux changer d'hôtel.": "sv-police-58",
    "Le conseiller est-il disponible ?": "sv-bank-57",
    "Quelle est votre adresse e-mail ?": "sv-phone-61",
    "Où puis-je acheter l'appât ?": "sv-outdoor-57",
    "Où se trouve la salle numéro trois ?": "sv-sights-60",
    "Je voudrais changer de l'argent.": "sv-errands-58",
    "Ça a été lavé trop chaud.": "sv-clothes-60",
    "Prenez un comprimé matin et soir.": "sv-doctor-74",
    "Puis-je avoir une chambre non-fumeur ?": "sv-hotelstay-58",
    "Où est la sortie de la ville ?": "sv-cardrive-57",
    "Je dois contacter mon ambassade.": "sv-security-57",
    "J'ai une sœur et un frère.": "sv-friends-59",
    "Je vais vous mettre en relation avec mon collègue.": "sv-work-58",
    "J'ai cours de français.": "sv-school-58",
    "La visibilité est mauvaise.": "sv-weather-57",
    "Je reviens tout de suite.": "sv-time-58",
    "Y a-t-il des sous-titres en anglais ?": "sv-culture-57",
    "Où puis-je acheter de l'eau ?": "sv-sports-58",
    "Vous avez des plaids pour la terrasse ?": "sv-nightlife-58",
    "Le carton est ouvert, je voudrais le signaler.": "sv-post-58",
    "Le locataire doit-il assurer le logement ?": "sv-rent-58",
    "Un chignon de mariée, c'est possible ?": "sv-salon-57",
    "Je voudrais déclarer un mariage.": "sv-admin-57",
    "Mon plat est déjà prêt ?": "sv-delivery-58",
    "L'assurance prend-elle en charge le remorquage ?": "sv-accident-57",
    "Est-ce que vous avez un double de la clé ?": "sv-neighbor-57",
    "Est-ce que la visite est adaptée aux enfants ?": "sv-kids-57",
    "Il est interdit de nager au-delà des bouées ?": "sv-beach-57",
    "Voici nos coordonnées bancaires pour le virement.": "sv3-business-057",
    "Il tousse comme s'il avait quelque chose dans la gorge.": "sv3-vet-056",
    "Puis-je déplacer le rendez-vous à samedi ?": "sv3-spa-056",
    "Les dragées sont sur la table.": "sv3-wedding-055",
    "La façade date du douzième siècle.": "sv3-church-055",
    "Le dépôt de garantie sera rendu après.": "sv3-moving-055",
    "La voiture consomme beaucoup en ville.": "sv3-garage-053",
    "Le pansement est tombé.": "sv3-dentist-052",
    "Je voudrais des lunettes qui tiennent bien.": "sv3-optician-052",
    "Comment publier une vidéo ?": "sv3-sns-052",
    "Y a-t-il une prise électrique près du siège ?": "sv-train-58",
    "Je crois que je me suis trompé de direction.": "sv-metro-58",
    "C'est la maison avec le portail vert.": "sv-direction-58",
    "Est-ce que ça se prend à jeun ?": "sv-pharmacy-61",
    "Pouvez-vous m'accompagner ?": "sv-police-59",
    "Y a-t-il des intérêts ?": "sv-bank-60",
    "Je vais vous écrire un e-mail.": "sv-phone-62",
    "Y a-t-il un abri en cas d'orage ?": "sv-outdoor-58",
    "Puis-je choisir ma place ?": "sv-sights-61",
    "Où trouver un médecin de garde ?": "sv-errands-59",
    "Puis-je le faire retoucher ?": "sv-clothes-61",
    "Revenez dans une semaine.": "sv-doctor-75",
    "Y a-t-il une chambre familiale ?": "sv-hotelstay-59",
    "Comment aller à l'autoroute ?": "sv-cardrive-58",
    "Avez-vous vu mon sac noir ?": "sv-security-58",
    "Tu as un animal de compagnie ?": "sv-friends-60",
    "Je vous souhaite une bonne journée de travail.": "sv-work-59",
    "Tu as fait tes devoirs ?": "sv-school-59",
    "Le vent est fort sur la côte.": "sv-weather-58",
    "C'est pour quand ?": "sv-time-59",
    "Le film a eu un prix.": "sv-culture-58",
    "Je voudrais un maillot de bain.": "sv-sports-59",
    "Vous fermez à quelle heure en semaine ?": "sv-nightlife-59",
    "Il manque un article dans mon colis.": "sv-post-59",
    "La serrure a été changée récemment ?": "sv-rent-59",
    "Je voudrais une queue-de-cheval.": "sv-salon-58",
    "Je voudrais demander un extrait d'acte de naissance.": "sv-admin-58",
    "Je voudrais ajouter une boisson à ma commande.": "sv-delivery-59",
    "Mon véhicule a été remorqué à la fourrière.": "sv-accident-58",
    "Le serrurier est déjà passé ?": "sv-neighbor-58",
    "Est-ce qu'il y a un livret de jeu pour eux ?": "sv-kids-58",
    "Est-ce qu'il y a un courant dangereux ?": "sv-beach-58",
    "Pouvez-vous confirmer la réception de la commande ?": "sv3-business-058",
    "Mon chat a la gueule enflammée.": "sv3-vet-057",
    "Y a-t-il une liste d'attente ?": "sv3-spa-057",
    "La soirée continue avec un bal.": "sv3-wedding-056",
    "Les vitraux sont magnifiques.": "sv3-church-056",
    "Il y a une tache sur le mur du salon.": "sv3-moving-056",
    "Le rétroviseur gauche est cassé.": "sv3-garage-054",
    "Je peux manger chaud ce soir ?": "sv3-dentist-053",
    "Avez-vous des montures pour enfants ?": "sv3-optician-053",
    "La vidéo est trop longue.": "sv3-sns-053",
    "Le Wi-Fi est-il disponible à bord ?": "sv-train-59",
    "Où puis-je trouver un plan du quartier ?": "sv-metro-59",
    "Est-ce que c'est ouvert le dimanche ?": "sv-direction-59",
    "Je voudrais une boîte plus petite.": "sv-pharmacy-64",
    "Je ne veux pas porter plainte.": "sv-police-60",
    "Je voudrais fermer mon compte.": "sv-bank-61",
    "Mon téléphone n'a plus de crédit.": "sv-phone-63",
    "L'orage arrive dans une heure.": "sv-outdoor-59",
    "Y a-t-il de la place au balcon ?": "sv-sights-62",
    "Je voudrais emprunter un parapluie.": "sv-errands-60",
    "Je voudrais raccourcir les manches.": "sv-clothes-62",
    "Votre tension est normale.": "sv-doctor-76",
    "Le lit supplémentaire est-il payant ?": "sv-hotelstay-60",
    "Je cherche le chemin de la plage.": "sv-cardrive-59",
    "Le détecteur de métaux sonne encore.": "sv-security-59",
    "Moi j'ai un chat.": "sv-friends-61",
    "Je suis en télétravail.": "sv-work-61",
    "Je dois réviser pour l'examen.": "sv-school-60",
    "Il y a des vagues.": "sv-weather-59",
    "C'est pour demain.": "sv-time-60",
    "C'est un film d'animation.": "sv-culture-59",
    "Combien coûte la location du matériel ?": "sv-sports-60",
    "Le dernier métro est à quelle heure ?": "sv-nightlife-60",
    "Je voudrais ouvrir le colis devant vous.": "sv-post-60",
    "Combien de clés aurai-je ?": "sv-rent-60",
    "Vous pouvez couper une frange ?": "sv-salon-59",
    "Est-ce que je peux commander un acte en ligne ?": "sv-admin-59",
    "Je voudrais deux menus identiques.": "sv-delivery-60",
    "Où est la fourrière la plus proche ?": "sv-accident-59",
    "Vous connaissez un bon plombier dans le quartier ?": "sv-neighbor-59",
    "Est-ce que je peux prendre une photo de mon fils ?": "sv-kids-59",
    "Je ne sais pas très bien nager.": "sv-beach-59",
    "La commande est prête à être expédiée.": "sv3-business-059",
    "Il bave beaucoup.": "sv3-vet-058",
    "Le forfait inclut-il deux massages ?": "sv3-spa-058",
    "On danse tous ensemble ?": "sv3-wedding-057",
    "Pouvons-nous monter à la tour du clocher ?": "sv3-church-057",
    "Le propriétaire dit que c'était déjà là.": "sv3-moving-057",
    "Le pare-brise a un impact.": "sv3-garage-055",
    "Je peux boire avec une paille ?": "sv3-dentist-054",
    "Mon fils a cassé ses lunettes.": "sv3-optician-054",
    "Coupe le son de la vidéo.": "sv3-sns-054",
    "Combien de temps dure l'arrêt en gare ?": "sv-train-60",
    "Le prochain train pour l'aéroport est à quelle heure ?": "sv-metro-60",
    "Quelle est l'adresse exacte ?": "sv-direction-60",
    "Avez-vous des comprimés effervescents ?": "sv-pharmacy-65",
    "Je retire ma plainte.": "sv-police-61",
    "Pouvez-vous me donner une attestation ?": "sv-bank-62",
    "La carte SIM est-elle bloquée ?": "sv-phone-64",
    "Le temps va-t-il se gâcher ?": "sv-outdoor-60",
    "Le musée est-il ouvert aux moins de dix-huit ans sans billet ?": "sv-sights-63",
    "Pouvez-vous me prêter un chargeur ?": "sv-errands-61",
    "Combien de temps pour la retouche ?": "sv-clothes-63",
    "Pouvez-vous prescrire des analyses ?": "sv-doctor-77",
    "Je voudrais annuler ma réservation.": "sv-hotelstay-61",
    "La route est-elle dégagée ?": "sv-cardrive-60",
    "Excusez-moi, je n'ai pas compris.": "sv-security-60",
    "Quel âge as-tu ?": "sv-friends-62",
    "J'ai une pause dans dix minutes.": "sv-work-62",
    "On va étudier à la bibliothèque ?": "sv-school-61",
    "La mer est agitée.": "sv-weather-60",
    "C'est pour cette semaine ?": "sv-time-61",
    "C'est une comédie musicale.": "sv-culture-60",
    "Le matériel est-il de bonne qualité ?": "sv-sports-61",
    "Il y a un taxi à proximité ?": "sv-nightlife-61",
    "Pouvez-vous peser ce paquet ?": "sv-post-61",
    "Je voudrais un état des lieux détaillé.": "sv-rent-61",
    "Une frange droite, s'il vous plaît.": "sv-salon-60",
    "Je voudrais un justificatif de domicile.": "sv-admin-60",
    "Est-ce que vous faites des plateaux à partager ?": "sv-delivery-61",
    "Je voudrais récupérer mon véhicule.": "sv-accident-60",
    "Vous avez un électricien à me conseiller ?": "sv-neighbor-60",
    "Est-ce qu'il est interdit de courir ici ?": "sv-kids-60",
    "Est-ce que la piscine municipale est ouverte ?": "sv-beach-60",
    "Quand part le prochain envoi ?": "sv3-business-060",
    "Mon chien se mordille la queue.": "sv3-vet-059",
    "Je peux régler par carte bancaire ?": "sv3-spa-059",
    "La musique est un peu trop forte.": "sv3-wedding-058",
    "Les cloches sonnent midi.": "sv3-church-058",
    "Nous avons pris des photos avant.": "sv3-moving-058",
    "Pouvez-vous réparer le pare-brise ?": "sv3-garage-056",
    "Je fume, est-ce un problème ?": "sv3-dentist-055",
    "En combien de jours pouvez-vous réparer mes lunettes ?": "sv3-optician-055",
    "Mets des sous-titres, s'il te plaît.": "sv3-sns-055",
    "Puis-je fumer dans le train ?": "sv-train-61",
    "Où se trouve la navette pour le centre ?": "sv-metro-61",
    "Pouvez-vous me l'écrire ?": "sv-direction-61",
    "Avez-vous un sirop apaisant pour la gorge ?": "sv-pharmacy-66",
    "Où puis-je trouver un avocat ?": "sv-police-62",
    "Je voudrais une carte de crédit internationale.": "sv-bank-63",
    "Pouvez-vous débloquer la SIM ?": "sv-phone-65",
    "La visibilité est-elle bonne ?": "sv-outdoor-61",
    "Y a-t-il un bureau d'information touristique ?": "sv-sights-64",
    "Où puis-je acheter une pile ?": "sv-errands-62",
    "Je reviens chercher la robe demain.": "sv-clothes-64",
    "Où puis-je faire une prise de sang ?": "sv-doctor-78",
    "Y a-t-il des frais d'annulation ?": "sv-hotelstay-62",
    "Il y a des travaux sur la route.": "sv-cardrive-61",
    "Je ne parle qu'un peu français.": "sv-security-61",
    "J'ai vingt-cinq ans.": "sv-friends-63",
    "On déjeune ensemble ?": "sv-work-63",
    "Puis-je avoir une fiche de révision ?": "sv-school-62",
    "Il fait froid dans la montagne.": "sv-weather-61",
    "Quelle est l'heure d'ouverture ?": "sv-time-62",
    "L'acteur est très connu.": "sv-culture-61",
    "Je voudrais faire de l'escalade.": "sv-sports-62",
    "Pouvez-vous appeler un taxi, s'il vous plaît ?": "sv-nightlife-62",
    "Est-ce que ce colis dépasse le poids autorisé ?": "sv-post-62",
    "Est-ce que la moquette sera remplacée ?": "sv-rent-62",
    "Est-ce que vous vendez des produits ?": "sv-salon-61",
    "Est-ce que le bail suffit comme justificatif ?": "sv-admin-61",
    "Est-ce que vous faites aussi la livraison de courses ?": "sv-delivery-62",
    "Quels documents pour récupérer le véhicule ?": "sv-accident-61",
    "Est-ce que vous êtes disponible ce soir pour en parler ?": "sv-neighbor-61",
    "Est-ce que vous avez une chaise haute ?": "sv-kids-61",
    "Est-ce qu'il y a un bassin pour les petits ?": "sv-beach-61",
    "Où se trouve votre entrepôt ?": "sv3-business-061",
    "Mon chat fait pipi partout dans la maison.": "sv3-vet-060",
    "Avez-vous un tarif étudiant ?": "sv3-spa-060",
    "Pouvez-vous baisser le son ?": "sv3-wedding-059",
    "Combien de marches pour monter ?": "sv3-church-059",
    "Combien de cartons avez-vous utilisés ?": "sv3-moving-059",
    "La portière ne s'ouvre plus de l'intérieur.": "sv3-garage-057",
    "Le café tache les dents.": "sv3-dentist-056",
    "Je dois les récupérer avant vendredi.": "sv3-optician-056",
    "Le son est mauvais, on n'entend rien.": "sv3-sns-056",
    "Le contrôleur est-il passé ?": "sv-train-62",
    "Est-ce que la navette est payante ?": "sv-metro-62",
    "Pouvez-vous me montrer sur le téléphone ?": "sv-direction-62",
    "Le prix est de combien ?": "sv-pharmacy-67",
    "Je voudrais parler à un avocat.": "sv-police-63",
    "Mon compte est fermé.": "sv-bank-64",
    "Comment appeler l'étranger ?": "sv-phone-66",
    "Y a-t-il du brouillard en montagne ?": "sv-outdoor-62",
    "Pouvez-vous me recommander une visite ?": "sv-sights-65",
    "Je voudrais faire réparer mon sac.": "sv-errands-63",
    "La robe est parfaite pour le mariage.": "sv-clothes-65",
    "Cette douleur est-elle normale ?": "sv-doctor-79",
    "Je voudrais modifier la date.": "sv-hotelstay-63",
    "La route est fermée.": "sv-cardrive-62",
    "Je suis pressé, mon avion part dans une heure.": "sv-security-62",
    "Tu es d'ici ?": "sv-friends-64",
    "Je dois assister à une formation.": "sv-work-64",
    "Je voudrais des cours particuliers.": "sv-school-63",
    "Il neige en altitude.": "sv-weather-62",
    "Quelle est l'heure de fermeture ?": "sv-time-63",
    "J'ai lu le livre avant le film.": "sv-culture-62",
    "Y a-t-il un mur d'escalade ?": "sv-sports-63",
    "Vous connaissez un club ouvert après deux heures ?": "sv-nightlife-63",
    "Je voudrais envoyer ce colis en contre-remboursement.": "sv-post-63",
    "Le radiateur fait du bruit depuis hier.": "sv-rent-63",
    "Quel shampoing me conseillez-vous ?": "sv-salon-62",
    "Je voudrais faire une attestation d'accueil.": "sv-admin-62",
    "Le livreur peut-il prévenir par SMS ?": "sv-delivery-63",
    "Je voudrais faire une déclaration d'assurance.": "sv-accident-62",
    "On peut en discuter calmement dans l'entrée ?": "sv-neighbor-62",
    "Est-ce que vous avez un menu enfant ?": "sv-kids-62",
    "Est-ce que le toboggan aquatique est ouvert ?": "sv-beach-62",
    "Nous pouvons organiser une visite de l'usine.": "sv3-business-062",
    "C'est peut-être du stress ?": "sv3-vet-061",
    "Le spa est-il ouvert le dimanche ?": "sv3-spa-061",
    "Les enfants s'amusent sur la piste.": "sv3-wedding-060",
    "La vue depuis la tour est superbe.": "sv3-church-060",
    "On peut donner les cartons ?": "sv3-moving-060",
    "La poignée est cassée.": "sv3-garage-058",
    "Je voudrais une protection la nuit.": "sv3-dentist-057",
    "Puis-je laisser mes lunettes pour la nuit ?": "sv3-optician-057",
    "Tourne le téléphone comme ça.": "sv3-sns-057",
    "Je voudrais changer de place.": "sv-train-63",
    "La ligne est-elle coupée ce week-end ?": "sv-metro-63",
    "Je suis arrivé, merci beaucoup.": "sv-direction-63",
    "Merci, je reviendrai si ça ne va pas mieux.": "sv-pharmacy-69",
    "Quels sont mes droits ?": "sv-police-64",
    "Je ne trouve pas le distributeur.": "sv-bank-65",
    "Je voudrais utiliser une borne Wi-Fi publique.": "sv-phone-67",
    "Quelle est la météo pour demain ?": "sv-outdoor-63",
    "Quels sont les monuments à ne pas manquer ?": "sv-sights-66",
    "Le fermoir est cassé.": "sv-errands-64",
    "Je vais prendre les deux.": "sv-clothes-66",
    "Je vais vous ausculter.": "sv-doctor-80",
    "Puis-je changer de chambre demain ?": "sv-hotelstay-64",
    "Il y a un bouchon.": "sv-cardrive-63",
    "Puis-je passer plus vite ?": "sv-security-63",
    "Non, je suis ici pour le travail.": "sv-friends-65",
    "J'ai oublié mon badge.": "sv-work-67",
    "Combien coûte une heure de cours ?": "sv-school-64",
    "La neige fond.": "sv-weather-63",
    "Le magasin ouvre à dix heures.": "sv-time-64",
    "Le livre est meilleur que le film.": "sv-culture-63",
    "Faut-il un moniteur ?": "sv-sports-64",
    "Je peux laisser ma carte pour un dernier verre ?": "sv-nightlife-64",
    "Est-ce que le paiement par carte est accepté au guichet ?": "sv-post-64",
    "Le robinet fuit sous la douche.": "sv-rent-64",
    "J'ai acheté ce soin chez vous la dernière fois.": "sv-salon-63",
    "Je voudrais m'inscrire sur les listes électorales.": "sv-admin-63",
    "Est-ce qu'il y a un code promo en ce moment ?": "sv-delivery-64",
    "L'assurance m'a demandé un devis.": "sv-accident-63",
    "Je voudrais régler ça à l'amiable.": "sv-neighbor-63",
    "Est-ce que vous avez des dessins à colorier ?": "sv-kids-63",
    "Est-ce que le bonnet de bain est obligatoire ?": "sv-beach-63",
    "La visite durera une heure environ.": "sv3-business-063",
    "Mon chien a peur quand je le laisse seul.": "sv3-vet-062",
    "Je voudrais réserver pour mon anniversaire.": "sv3-spa-062",
    "Qui a lancé le bouquet ?": "sv3-wedding-061",
    "Est-ce qu'il y a une tombe célèbre ici ?": "sv3-church-061",
    "Les cartons sont à prendre devant l'entrée.": "sv3-moving-061",
    "La fermeture centralisée ne marche plus.": "sv3-garage-059",
    "Mes dents sont très sensibles.": "sv3-dentist-058",
    "Le verre est-il garanti ?": "sv3-optician-058",
    "Filme en vertical.": "sv3-sns-058",
    "Excusez-moi, je dois descendre à la prochaine gare.": "sv-train-64",
    "J'ai perdu ma carte de transport.": "sv-metro-64",
    "Vous êtes très aimable.": "sv-direction-64",
    "Avez-vous besoin de mon passeport ?": "sv-pharmacy-70",
    "Je suis resté enfermé dehors.": "sv-police-65",
    "Le distributeur est en panne.": "sv-bank-66",
    "Puis-je payer par le téléphone ?": "sv-phone-68",
    "Faut-il prévoir un pull ?": "sv-outdoor-64",
    "Y a-t-il un bus touristique ?": "sv-sights-67",
    "Pouvez-vous changer la fermeture éclair ?": "sv-errands-65",
    "Non merci, je regarde seulement.": "sv-clothes-67",
    "Merci, tout est parfait.": "sv-hotelstay-65",
    "Combien de temps dure le bouchon ?": "sv-cardrive-64",
    "Où est la sortie rapide ?": "sv-security-64",
    "Tu viens souvent ici ?": "sv-friends-66",
    "Je n'ai pas accès au compte.": "sv-work-68",
    "Y a-t-il un soutien scolaire ?": "sv-school-65",
    "Les températures montent.": "sv-weather-64",
    "Le musée ferme à dix-huit heures.": "sv-time-65",
    "On va à la fête du village ?": "sv-culture-64",
    "Pouvez-vous me montrer les règles ?": "sv-sports-65",
    "Un dernier verre pour la route ?": "sv-nightlife-65",
    "Je voudrais un reçu, s'il vous plaît.": "sv-post-65",
    "Il y a une fuite d'eau au plafond.": "sv-rent-65",
    "Est-ce que vous vendez de l'huile d'argan ?": "sv-salon-64",
    "Je voudrais demander une aide au logement.": "sv-admin-64",
    "Je voudrais utiliser un code promo.": "sv-delivery-65",
    "Le garagiste m'a envoyé un devis.": "sv-accident-64",
    "Je ne voudrais pas qu'on se fâche.": "sv-neighbor-64",
    "Est-ce qu'on peut avoir un peu de pain pour l'enfant ?": "sv-kids-64",
    "Est-ce que le short de bain est autorisé ?": "sv-beach-64",
    "Il faut porter un casque dans l'atelier.": "sv3-business-064",
    "Il aboie sur tous les visiteurs.": "sv3-vet-063",
    "Faites-vous une réduction pour les groupes ?": "sv3-spa-063",
    "C'est ma cousine qui l'a attrapé !": "sv3-wedding-062",
    "Le cimetière est derrière l'église.": "sv3-church-062",
    "J'ai acheté du ruban adhésif et un marqueur.": "sv3-moving-062",
    "La clé ne verrouille plus la voiture.": "sv3-garage-060",
    "Le froid me fait mal aux dents.": "sv3-dentist-059",
    "J'ai acheté mes lunettes il y a six mois.": "sv3-optician-059",
    "Tiens le téléphone à l'horizontal.": "sv3-sns-059",
    "Pourriez-vous ouvrir la fenêtre ?": "sv-train-65",
    "Que faire si j'ai oublié de valider ?": "sv-metro-65",
    "Bonne journée !": "sv-direction-65",
    "Où puis-je trouver une pharmacie de garde ?": "sv-pharmacy-71",
    "On a volé le vélo que j'avais loué.": "sv-police-66",
    "Le distributeur ne prend pas ma carte.": "sv-bank-67",
    "Le paiement mobile est-il accepté ?": "sv-phone-69",
    "Y a-t-il du vent aujourd'hui ?": "sv-outdoor-65",
    "Combien coûte le pass touristique ?": "sv-sights-68",
    "Combien coûte la retouche ?": "sv-errands-66",
    "Puis-je vous aider ?": "sv-clothes-68",
    "Je vous recommanderai cet hôtel.": "sv-hotelstay-66",
    "Je voudrais éviter les péages.": "sv-cardrive-65",
    "Combien de temps avant l'embarquement ?": "sv-security-65",
    "Oui, presque tous les jours.": "sv-friends-67",
    "Pouvez-vous m'envoyer les identifiants ?": "sv-work-69",
    "Je voudrais un tuteur en mathématiques.": "sv-school-66",
    "Les températures baissent.": "sv-weather-65",
    "Ça ferme le dimanche ?": "sv-time-66",
    "Il y a un feu d'artifice ce soir.": "sv-culture-65",
    "J'ai gagné.": "sv-sports-66",
    "On remet ça, la même chose pour tous.": "sv-nightlife-66",
    "Pouvez-vous m'imprimer la preuve de dépôt ?": "sv-post-66",
    "Le chauffe-eau est en panne.": "sv-rent-66",
    "Je voudrais un rendez-vous pour la barbe.": "sv-salon-65",
    "Je voudrais déclarer mes revenus en ligne.": "sv-admin-65",
    "Est-ce que les frais de service sont inclus ?": "sv-delivery-66",
    "Le montant du devis me paraît élevé.": "sv-accident-65",
    "Est-ce que vous voulez bien descendre les poubelles ?": "sv-neighbor-65",
    "Est-ce que vous avez des verres en plastique ?": "sv-kids-65",
    "Est-ce que les lunettes de piscine sont obligatoires ?": "sv-beach-65",
    "Merci pour le temps que vous nous avez accordé.": "sv3-business-065",
    "Comment lui apprendre la propreté ?": "sv3-vet-064",
    "Le massage dure une heure, c'est bien cela ?": "sv3-spa-064",
    "Le bouquet de la mariée est lancé après le dessert.": "sv3-wedding-063",
    "Les visites s'arrêtent à dix-sept heures.": "sv3-church-063",
    "Il me faut des sacs poubelle.": "sv3-moving-063",
    "Il faut changer la pile de la clé.": "sv3-garage-061",
    "J'ai une dent qui a changé de couleur.": "sv3-dentist-060",
    "Je voudrais une deuxième paire.": "sv3-optician-060",
    "Fais attention au reflet.": "sv3-sns-060",
    "Le train s'arrête-t-il à toutes les gares ?": "sv-train-66",
    "Le prix du ticket est de deux euros.": "sv-metro-66",
    "Continuez tout droit pendant cinq minutes.": "sv-direction-66",
    "La pharmacie de garde est-elle loin ?": "sv-pharmacy-72",
    "La société de location est au courant.": "sv-police-67",
    "Le distributeur a rendu une carte inexacte.": "sv-bank-68",
    "Pouvez-vous le réparer ?": "sv-phone-71",
    "Combien de degrés fait-il ?": "sv-outdoor-66",
    "Y a-t-il une réduction avec ce pass ?": "sv-sights-69",
    "Je voudrais raccourcir ce pantalon.": "sv-errands-67",
    "Où trouver les tailles plus grandes ?": "sv-clothes-69",
    "Avez-vous une chambre pour une personne ?": "sv-hotelstay-67",
    "Faites-moi la route la plus courte.": "sv-cardrive-66",
    "Est-ce que je dois passer la douane ?": "sv-security-66",
    "Qu'est-ce que tu recommandes ?": "sv-friends-68",
    "Je vais mettre à jour le document.": "sv-work-70",
    "Le professeur corrige les copies.": "sv-school-67",
    "Le printemps arrive.": "sv-weather-66",
    "Le dernier service est à quelle heure ?": "sv-time-67",
    "On va regarder le défilé ?": "sv-culture-66",
    "J'ai perdu.": "sv-sports-67",
    "Je voudrais goûter un alcool local.": "sv-nightlife-67",
    "Le distributeur de timbres est en panne ?": "sv-post-67",
    "L'ascenseur ne fonctionne plus.": "sv-rent-67",
    "Une taille de barbe, s'il vous plaît.": "sv-salon-66",
    "Je n'arrive pas à me connecter sur le site.": "sv-admin-66",
    "Le pourboire est-il compris dans le prix ?": "sv-delivery-67",
    "Je voudrais faire venir un expert indépendant.": "sv-accident-66",
    "C'est votre tour de sortir les poubelles cette semaine.": "sv-neighbor-66",
    "Il a renversé son verre sur la table.": "sv-kids-66",
    "Est-ce qu'il y a des cours de natation ?": "sv-beach-66",
    "Je vous enverrai les informations demandées ce soir.": "sv3-business-066",
    "Mon chiot mordille tout.": "sv3-vet-065",
    "Je me sens beaucoup plus léger, merci.": "sv3-spa-065",
    "Où se trouvent les toilettes de la salle ?": "sv3-wedding-064",
    "Avez-vous une petite boutique à la sortie ?": "sv3-church-064",
    "Le vieux canapé part à la déchetterie.": "sv3-moving-064",
    "Le tapis côté passager est mouillé.": "sv3-garage-062",
    "Ma gencive est gonflée.": "sv3-dentist-061",
    "Est-ce que vous vendez des loupes ?": "sv3-optician-061",
    "Attends, je me prépare.": "sv3-sns-061",
    "Je cherche le wagon numéro douze.": "sv-train-67",
    "Où est le point d'information ?": "sv-metro-67",
    "Au feu, traversez et tournez à gauche.": "sv-direction-67",
    "Puis-je vous laisser mon numéro de téléphone ?": "sv-pharmacy-73",
    "Voici le contrat de location.": "sv-police-68",
    "J'ai été débité deux fois.": "sv-bank-69",
    "J'ai acheté ce téléphone hier.": "sv-phone-72",
    "Le soleil se couche à quelle heure ?": "sv-outdoor-67",
    "Puis-je visiter le quartier à pied ?": "sv-sights-70",
    "Où est le pressing le plus proche du métro ?": "sv-errands-68",
    "Avez-vous des vêtements pour enfants ?": "sv-clothes-70",
    "La salle de bains est-elle privée ?": "sv-hotelstay-68",
    "Pouvez-vous me montrer sur la carte ?": "sv-cardrive-67",
    "J'ai des cadeaux dans ma valise.": "sv-security-67",
    "C'est délicieux, goûte !": "sv-friends-69",
    "Le logiciel ne fonctionne pas.": "sv-work-71",
    "J'ai eu une bonne note.": "sv-school-68",
    "L'été est arrivé.": "sv-weather-67",
    "On se retrouve dans une heure ?": "sv-time-68",
    "La fête commence à quelle heure ?": "sv-culture-67",
    "C'était un bon match.": "sv-sports-68",
    "Qu'est-ce que c'est, ce digestif ?": "sv-nightlife-68",
    "Où est la boîte aux lettres la plus proche ?": "sv-post-68",
    "La porte ne se ferme plus correctement.": "sv-rent-68",
    "Dégagez bien les contours de la barbe.": "sv-salon-67",
    "Mon mot de passe ne fonctionne plus.": "sv-admin-67",
    "Je voudrais laisser un pourboire au livreur.": "sv-delivery-68",
    "Le choc a été à faible vitesse.": "sv-accident-67",
    "Les poubelles sont restées devant la porte.": "sv-neighbor-67",
    "Excusez-moi pour le désordre, je vais nettoyer.": "sv-kids-67",
    "Est-ce que je peux réserver un créneau ?": "sv-beach-67",
    "Pouvez-vous m'envoyer votre plaquette commerciale ?": "sv3-business-067",
    "Prenez-vous les animaux en pension ?": "sv3-vet-066",
    "C'était très agréable, je reviendrai.": "sv3-spa-066",
    "Je vais chercher une boisson fraîche.": "sv3-wedding-065",
    "Je voudrais acheter une médaille.": "sv3-church-065",
    "La déchetterie est ouverte le samedi.": "sv3-moving-065",
    "La fuite vient du joint.": "sv3-garage-063",
    "J'ai un aphte douloureux.": "sv3-dentist-062",
    "Je voudrais une loupe pour lire.": "sv3-optician-062",
    "Prépare ta pose, trois, deux, un !": "sv3-sns-062",
    "Tu viens avec nous ?": "pt-b-85-ex1",
    "Tu viens à la fête ?": "pt-b-85-ex2",
    "Je prends cinq minutes pour arriver.": "pt-t-96-ex1",
    "Je prends une heure pour visiter.": "pt-t-96-ex2",
    "Je vous invite à découvrir notre nouveau menu.": "pt-p-74-ex1",
    "Je vous invite à prendre un café.": "pt-p-74-ex2",
    "Tu aimes mieux partir tôt ?": "pt-qu-079-ex1",
    "Tu aimes mieux le thé ou le café ?": "pt-qu-079-ex2",
    "C'est discutable.": "pt-op-072-ex1",
    "C'est très discutable.": "pt-op-072-ex2",
    "Je suis allée au marché.": "pt-st-070-ex1",
    "Je suis allée chez ma sœur.": "pt-st-070-ex2",
    "Je te remercie, mais je ne peux pas.": "pt-so-071-ex1",
    "Je vous remercie, mais je ne peux pas.": "pt-so-071-ex2",
    "Je vous ai mis en copie.": "pt-wo-076-ex1",
    "Je vous ai mis en copie du message.": "pt-wo-076-ex2",
    "Je n'en reviens pas.": "pt-em-070-ex1",
    "Je n'en reviens toujours pas.": "pt-em-070-ex2",
    "Pourriez-vous faire un geste commercial ?": "pt-sh-078-ex1",
    "Un geste commercial serait apprécié.": "pt-sh-078-ex2",
    "Ça fait mal quand je marche.": "pt-he-078-ex1",
    "Ça fait mal quand je respire.": "pt-he-078-ex2",
    "Le lien ne s'ouvre pas.": "pt-ph-075-ex1",
    "Le lien est cassé.": "pt-ph-075-ex2",
    "Pouvez-vous me montrer comment marche le virement ?": "pt-bn-124-ex1",
    "Pouvez-vous me montrer comment marche le découvert autorisé ?": "pt-bn-124-ex2",
    "L'agence doit s'occuper de la serrure.": "pt-ho-124-ex1",
    "L'agence doit s'occuper de la minuterie de l'escalier.": "pt-ho-124-ex2",
    "Il faut emmener le chaton chez le vétérinaire.": "pt-pa-124-ex1",
    "Il faut emmener le poisson rouge chez le vétérinaire.": "pt-pa-124-ex2",
    "Nous avons choisi la natation pour cette année.": "pt-sp-124-ex1",
    "Nous avons choisi la randonnée pour cette année.": "pt-sp-124-ex2",
    "Il faut s'habiller pour la neige.": "pt-na-124-ex1",
    "Il faut s'habiller pour la grêle.": "pt-na-124-ex2",
    "Tu peux me prêter le manuel ?": "pt-ed-124-ex1",
    "Tu peux me prêter l'ordinateur ?": "pt-ed-124-ex2",
    "J'ai reçu l'étiquette abîmé.": "pt-de-124-ex1",
    "J'ai reçu la facture abîmé.": "pt-de-124-ex2",
    "Allons-y !": "pt-b-87-ex1",
    "Allons-y, on est en retard.": "pt-b-87-ex2",
    "On se retrouve devant la gare ?": "pt-t-97-ex1",
    "On se retrouve à huit heures ?": "pt-t-97-ex2",
    "Vous trouverez ci-joint le contrat.": "pt-p-75-ex1",
    "Vous trouverez ci-joint les informations demandées.": "pt-p-75-ex2",
    "Tu préfères le thé ou le café ?": "pt-qu-080-ex1",
    "Tu préfères ici ou dehors ?": "pt-qu-080-ex2",
    "C'est une question de point de vue.": "pt-op-073-ex1",
    "C'est une question de goût.": "pt-op-073-ex2",
    "Je me suis levé tôt.": "pt-st-071-ex1",
    "Je me suis perdu.": "pt-st-071-ex2",
    "C'est très gentil, mais je ne peux pas.": "pt-so-072-ex1",
    "C'est adorable, mais je ne peux pas.": "pt-so-072-ex2",
    "Je suis en déplacement.": "pt-wo-078-ex1",
    "Je suis en congé cette semaine.": "pt-wo-078-ex2",
    "C'est fou !": "pt-em-071-ex1",
    "C'est complètement fou !": "pt-em-071-ex2",
    "C'est noté, merci.": "pt-sh-079-ex1",
    "Très bien, merci.": "pt-sh-079-ex2",
    "J'ai mal en avalant.": "pt-he-079-ex1",
    "J'ai du mal à avaler.": "pt-he-079-ex2",
    "Mon mot de passe ne fonctionne pas.": "pt-ph-077-ex1",
    "Le mot de passe est refusé.": "pt-ph-077-ex2",
    "Pouvez-vous me montrer comment marche le prélèvement automatique ?": "pt-bn-125-ex1",
    "Pouvez-vous me montrer comment marche la carte virtuelle ?": "pt-bn-125-ex2",
    "L'agence doit s'occuper de la fenêtre.": "pt-ho-125-ex1",
    "L'agence doit s'occuper de la porte d'entrée.": "pt-ho-125-ex2",
    "Il faut emmener le lapin chez le vétérinaire.": "pt-pa-125-ex1",
    "Il faut emmener la perruche chez le vétérinaire.": "pt-pa-125-ex2",
    "Nous avons choisi le vélo pour cette année.": "pt-sp-125-ex1",
    "Nous avons choisi la danse pour cette année.": "pt-sp-125-ex2",
    "Il faut s'habiller pour l'orage.": "pt-na-125-ex1",
    "Il faut s'habiller pour la tempête.": "pt-na-125-ex2",
    "Tu peux me prêter le cahier ?": "pt-ed-125-ex1",
    "Tu peux me prêter la bibliographie ?": "pt-ed-125-ex2",
    "J'ai reçu le suivi abîmé.": "pt-de-125-ex1",
    "J'ai reçu le remboursement abîmé.": "pt-de-125-ex2",
    "Attends une seconde.": "pt-b-88-ex1",
    "Attends-moi !": "pt-b-88-ex2",
    "Je te montre le chemin.": "pt-t-98-ex1",
    "Je te montre la carte.": "pt-t-98-ex2",
    "Comme convenu, je vous envoie le document.": "pt-p-76-ex1",
    "Comme convenu, la réunion est à dix heures.": "pt-p-76-ex2",
    "On y va ou pas ?": "pt-qu-081-ex1",
    "On commande ou pas ?": "pt-qu-081-ex2",
    "Chacun son avis.": "pt-op-074-ex1",
    "Chacun son point de vue.": "pt-op-074-ex2",
    "Je me rappelle ce jour-là.": "pt-st-072-ex1",
    "Je me rappelle qu'il pleuvait.": "pt-st-072-ex2",
    "Une autre fois, avec plaisir.": "pt-so-073-ex1",
    "La prochaine fois, si tu veux.": "pt-so-073-ex2",
    "Je suis en télétravail aujourd'hui.": "pt-wo-079-ex1",
    "Je travaille à distance aujourd'hui.": "pt-wo-079-ex2",
    "C'est dingue !": "pt-em-072-ex1",
    "C'est dingue, ça.": "pt-em-072-ex2",
    "Je reviendrai plus tard.": "pt-sh-080-ex1",
    "Je repasse dans une heure.": "pt-sh-080-ex2",
    "Je n'arrive pas à respirer.": "pt-he-080-ex1",
    "J'ai du mal à respirer.": "pt-he-080-ex2",
    "J'ai oublié mon mot de passe.": "pt-ph-078-ex1",
    "Je dois réinitialiser mon mot de passe.": "pt-ph-078-ex2",
    "Je dois renouveler la carte bancaire.": "pt-bn-131-ex1",
    "Je dois renouveler le code secret.": "pt-bn-131-ex2",
    "Le propriétaire refuse de réparer la chaudière.": "pt-ho-131-ex1",
    "Le propriétaire refuse de réparer le compteur d'électricité.": "pt-ho-131-ex2",
    "Il faut emmener le furet chez le vétérinaire.": "pt-pa-131-ex1",
    "Il faut emmener la poule chez le vétérinaire.": "pt-pa-131-ex2",
    "Nous avons choisi le ski pour cette année.": "pt-sp-131-ex1",
    "Nous avons choisi la boxe pour cette année.": "pt-sp-131-ex2",
    "Il faut s'habiller pour le verglas.": "pt-na-131-ex1",
    "Il faut s'habiller pour l'arc-en-ciel.": "pt-na-131-ex2",
    "Tu peux me prêter le mémoire ?": "pt-ed-131-ex1",
    "Tu peux me prêter l'exercice ?": "pt-ed-131-ex2",
    "J'ai reçu l'échange abîmé.": "pt-de-131-ex1",
    "J'ai reçu l'entrepôt abîmé.": "pt-de-131-ex2",
    "Donne-moi le sel.": "pt-b-89-ex1",
    "Donne-moi ton avis.": "pt-b-89-ex2",
    "Tu as un briquet ?": "pt-t-99-ex1",
    "Tu as ton chargeur ?": "pt-t-99-ex2",
    "Suite à notre conversation, je vous confirme.": "pt-p-77-ex1",
    "Suite à votre email, voici ma réponse.": "pt-p-77-ex2",
    "Ça te plaît ?": "pt-qu-082-ex1",
    "Ça te plaît, ce restaurant ?": "pt-qu-082-ex2",
    "Chacun voit les choses à sa façon.": "pt-op-075-ex1",
    "Chacun fait comme il veut.": "pt-op-075-ex2",
    "Je me souviens de cette nuit.": "pt-st-073-ex1",
    "Je me souviens de sa voix.": "pt-st-073-ex2",
    "La prochaine fois, sans faute.": "pt-so-074-ex1",
    "La prochaine fois, promis.": "pt-so-074-ex2",
    "Puis-je vous appeler demain matin ?": "pt-wo-080-ex1",
    "Puis-je vous appeler dans l'après-midi ?": "pt-wo-080-ex2",
    "C'est incroyable !": "pt-em-073-ex1",
    "C'est incroyable, ce qu'il dit.": "pt-em-073-ex2",
    "C'est ouvert le dimanche ?": "pt-sh-081-ex1",
    "C'est ouvert maintenant ?": "pt-sh-081-ex2",
    "J'ai des palpitations.": "pt-he-081-ex1",
    "Mon cœur bat vite.": "pt-he-081-ex2",
    "Comment réinitialiser mon mot de passe ?": "pt-ph-079-ex1",
    "Je peux le récupérer ?": "pt-ph-079-ex2",
    "Je dois renouveler le compte courant.": "pt-bn-132-ex1",
    "Je dois renouveler l'application bancaire.": "pt-bn-132-ex2",
    "Le propriétaire refuse de réparer le radiateur.": "pt-ho-132-ex1",
    "Le propriétaire refuse de réparer le ballon d'eau chaude.": "pt-ho-132-ex2",
    "Il faut emmener le cochon d'Inde chez le vétérinaire.": "pt-pa-132-ex1",
    "Il faut emmener le canard chez le vétérinaire.": "pt-pa-132-ex2",
    "Nous avons choisi l'escalade pour cette année.": "pt-sp-132-ex1",
    "Nous avons choisi la gymnastique pour cette année.": "pt-sp-132-ex2",
    "Il faut s'habiller pour la canicule.": "pt-na-132-ex1",
    "Il faut s'habiller pour la brume.": "pt-na-132-ex2",
    "Tu peux me prêter la soutenance ?": "pt-ed-132-ex1",
    "Tu peux me prêter la fiche de révision ?": "pt-ed-132-ex2",
    "J'ai reçu l'adresse abîmé.": "pt-de-132-ex1",
    "J'ai reçu l'article abîmé.": "pt-de-132-ex2",
    "Passe-moi le pain.": "pt-b-90-ex1",
    "Passe-moi ton stylo.": "pt-b-90-ex2",
    "C'est dix minutes de marche.": "pt-t-100-ex1",
    "C'est cinq minutes à pied.": "pt-t-100-ex2",
    "Je fais suite à votre demande de devis.": "pt-p-78-ex1",
    "Je fais suite à notre rendez-vous.": "pt-p-78-ex2",
    "Tu aimes ça ?": "pt-qu-083-ex1",
    "Tu aimes la cuisine française ?": "pt-qu-083-ex2",
    "Les goûts et les couleurs, ça ne se discute pas.": "pt-op-076-ex1",
    "On ne discute pas les goûts.": "pt-op-076-ex2",
    "Je me souviens que tu étais là.": "pt-st-074-ex1",
    "Je me souviens qu'on a beaucoup ri.": "pt-st-074-ex2",
    "Ce sera pour une autre fois.": "pt-so-075-ex1",
    "Ce sera pour une prochaine fois.": "pt-so-075-ex2",
    "On peut faire un point demain ?": "pt-wo-081-ex1",
    "On peut faire un point rapide ?": "pt-wo-081-ex2",
    "C'est pas possible !": "pt-em-074-ex1",
    "C'est pas possible, il a encore gagné !": "pt-em-074-ex2",
    "Vous fermez à quelle heure ?": "pt-sh-082-ex1",
    "Ça ferme à quelle heure ?": "pt-sh-082-ex2",
    "Je transpire beaucoup.": "pt-he-082-ex1",
    "J'ai des sueurs froides.": "pt-he-082-ex2",
    "Recevez-vous mon code de vérification ?": "pt-ph-080-ex1",
    "Le code est envoyé ?": "pt-ph-080-ex2",
    "Je dois renouveler le compte épargne.": "pt-bn-133-ex1",
    "Je dois renouveler le plafond de paiement.": "pt-bn-133-ex2",
    "Le propriétaire refuse de réparer la plomberie.": "pt-ho-133-ex1",
    "Le propriétaire refuse de réparer l'ascenseur.": "pt-ho-133-ex2",
    "Il faut emmener la souris chez le vétérinaire.": "pt-pa-133-ex1",
    "Il faut emmener le mouton chez le vétérinaire.": "pt-pa-133-ex2",
    "Nous avons choisi le badminton pour cette année.": "pt-sp-133-ex1",
    "Nous avons choisi le golf pour cette année.": "pt-sp-133-ex2",
    "Il faut s'habiller pour l'averse.": "pt-na-133-ex1",
    "Il faut s'habiller pour le givre.": "pt-na-133-ex2",
    "Tu peux me prêter le diplôme ?": "pt-ed-133-ex1",
    "Tu peux me prêter le résumé ?": "pt-ed-133-ex2",
    "J'ai reçu le numéro de commande abîmé.": "pt-de-133-ex1",
    "J'ai reçu le produit abîmé.": "pt-de-133-ex2",
    "Montre-moi ton billet.": "pt-b-91-ex1",
    "Montre-moi la photo.": "pt-b-91-ex2",
    "Si vous avez des questions, n'hésitez pas.": "pt-p-79-ex1",
    "Si vous avez des questions, je suis là.": "pt-p-79-ex2",
    "Est-ce que tu aimes le poisson ?": "pt-qu-084-ex1",
    "Est-ce que tu aimes danser ?": "pt-qu-084-ex2",
    "Je comprends ton point de vue.": "pt-op-077-ex1",
    "Je comprends ton point de vue, mais…": "pt-op-077-ex2",
    "Tu te rappelles ce voyage ?": "pt-st-075-ex1",
    "Tu te rappelles quand on s'est rencontrés ?": "pt-st-075-ex2",
    "Je ne suis pas libre ce soir-là.": "pt-so-076-ex1",
    "Je ne suis pas disponible ce jour-là.": "pt-so-076-ex2",
    "Quand êtes-vous disponible pour une réunion ?": "pt-wo-082-ex1",
    "Quand êtes-vous disponible pour un appel ?": "pt-wo-082-ex2",
    "Oh là là !": "pt-em-075-ex1",
    "Oh là là, quelle galère !": "pt-em-075-ex2",
    "Avez-vous une table en terrasse ?": "pt-sh-086-ex1",
    "On peut s'asseoir dehors ?": "pt-sh-086-ex2",
    "J'ai perdu du poids.": "pt-he-083-ex1",
    "J'ai pris du poids.": "pt-he-083-ex2",
    "Je n'ai pas reçu le code.": "pt-ph-081-ex1",
    "Le code n'arrive pas.": "pt-ph-081-ex2",
    "Je dois renouveler le virement.": "pt-bn-134-ex1",
    "Je dois renouveler le découvert autorisé.": "pt-bn-134-ex2",
    "Le propriétaire refuse de réparer la serrure.": "pt-ho-134-ex1",
    "Le propriétaire refuse de réparer la minuterie de l'escalier.": "pt-ho-134-ex2",
    "Il faut emmener le canari chez le vétérinaire.": "pt-pa-134-ex1",
    "Il faut emmener la chèvre chez le vétérinaire.": "pt-pa-134-ex2",
    "Nous avons choisi le volley-ball pour cette année.": "pt-sp-134-ex1",
    "Nous avons choisi l'aviron pour cette année.": "pt-sp-134-ex2",
    "Il faut s'habiller pour la brise.": "pt-na-134-ex1",
    "Il faut s'habiller pour la sécheresse.": "pt-na-134-ex2",
    "Tu peux me prêter l'emploi du temps ?": "pt-ed-134-ex1",
    "Tu peux me prêter la copie ?": "pt-ed-134-ex2",
    "J'ai reçu le délai abîmé.": "pt-de-134-ex1",
    "J'ai reçu la boîte abîmé.": "pt-de-134-ex2",
    "Aide-moi à porter le sac.": "pt-b-92-ex1",
    "Aide-moi à choisir.": "pt-b-92-ex2",
    "Je me tiens à votre disposition.": "pt-p-80-ex1",
    "Je me tiens à votre disposition pour une réunion.": "pt-p-80-ex2",
    "Quel genre de musique tu écoutes ?": "pt-qu-085-ex1",
    "Quel genre de film tu aimes ?": "pt-qu-085-ex2",
    "Je comprends ce que tu veux dire.": "pt-op-078-ex1",
    "Je comprends ce que tu veux dire, mais j'ai un doute.": "pt-op-078-ex2",
    "Tu te souviens quand on a dansé ?": "pt-st-076-ex1",
    "Tu te souviens quand il pleuvait ?": "pt-st-076-ex2",
    "Je dois garder les enfants.": "pt-so-078-ex1",
    "Je dois travailler ce soir-là.": "pt-so-078-ex2",
    "Pouvez-vous m'indiquer vos disponibilités ?": "pt-wo-083-ex1",
    "Quelles sont vos disponibilités ?": "pt-wo-083-ex2",
    "Quelle surprise !": "pt-em-076-ex1",
    "Quelle belle surprise !": "pt-em-076-ex2",
    "Qu'est-ce que vous me recommandez ?": "pt-sh-088-ex1",
    "Vous me conseillez quoi ?": "pt-sh-088-ex2",
    "Je n'ai pas d'appétit.": "pt-he-084-ex1",
    "Je mange peu.": "pt-he-084-ex2",
    "Le code ne fonctionne pas.": "pt-ph-082-ex1",
    "Le code est expiré.": "pt-ph-082-ex2",
    "Je dois renouveler le prélèvement automatique.": "pt-bn-135-ex1",
    "Je dois renouveler la carte virtuelle.": "pt-bn-135-ex2",
    "Le propriétaire refuse de réparer la fenêtre.": "pt-ho-135-ex1",
    "Le propriétaire refuse de réparer la porte d'entrée.": "pt-ho-135-ex2",
    "Il faut emmener le poney chez le vétérinaire.": "pt-pa-135-ex1",
    "Il faut emmener l'âne chez le vétérinaire.": "pt-pa-135-ex2",
    "Nous avons choisi le rugby pour cette année.": "pt-sp-135-ex1",
    "Nous avons choisi le skateboard pour cette année.": "pt-sp-135-ex2",
    "Il faut s'habiller pour le gel.": "pt-na-135-ex1",
    "Il faut s'habiller pour l'inondation.": "pt-na-135-ex2",
    "Tu peux me prêter le devoir ?": "pt-ed-135-ex1",
    "Tu peux me prêter l'étudiant ?": "pt-ed-135-ex2",
    "J'ai reçu le livreur abîmé.": "pt-de-135-ex1",
    "J'ai reçu le sac abîmé.": "pt-de-135-ex2",
    "Viens avec moi au marché.": "pt-b-93-ex1",
    "Viens avec moi, c'est rapide.": "pt-b-93-ex2",
    "Pourriez-vous me tenir informé de l'avancement ?": "pt-p-81-ex1",
    "Pourriez-vous me tenir informé avant vendredi ?": "pt-p-81-ex2",
    "Tu fais quoi comme métier ?": "pt-qu-086-ex1",
    "Tu fais quoi comme sport ?": "pt-qu-086-ex2",
    "Je vois ce que tu veux dire.": "pt-op-079-ex1",
    "Je vois ce que tu veux dire, oui.": "pt-op-079-ex2",
    "Devine ce qui s'est passé.": "pt-st-077-ex1",
    "Tu devines ce qui s'est passé ?": "pt-st-077-ex2",
    "Je ne me sens pas très bien.": "pt-so-079-ex1",
    "Je ne suis pas très en forme.": "pt-so-079-ex2",
    "Je vous propose mardi à dix heures.": "pt-wo-084-ex1",
    "Je vous propose deux créneaux.": "pt-wo-084-ex2",
    "Je ne m'attendais pas du tout à ça.": "pt-em-077-ex1",
    "Je ne m'y attendais vraiment pas.": "pt-em-077-ex2",
    "Quel est le plat du jour ?": "pt-sh-089-ex1",
    "Il y a un menu du jour ?": "pt-sh-089-ex2",
    "Je bois beaucoup d'eau.": "pt-he-085-ex1",
    "Je fume.": "pt-he-085-ex2",
    "Je voudrais créer un compte.": "pt-ph-083-ex1",
    "Comment créer un compte ?": "pt-ph-083-ex2",
    "Pouvez-vous me donner des détails sur la carte bancaire ?": "pt-bn-141-ex1",
    "Pouvez-vous me donner des détails sur le code secret ?": "pt-bn-141-ex2",
    "Le gardien connaît bien la chaudière.": "pt-ho-141-ex1",
    "Le gardien connaît bien le compteur d'électricité.": "pt-ho-141-ex2",
    "Le vétérinaire doit examiner le chien demain.": "pt-pa-141-ex1",
    "Le vétérinaire doit examiner le hamster demain.": "pt-pa-141-ex2",
    "Je regarde le football à la télé.": "pt-sp-141-ex1",
    "Je regarde le jogging à la télé.": "pt-sp-141-ex2",
    "Tout le monde attend le soleil.": "pt-na-141-ex1",
    "Tout le monde attend le brouillard.": "pt-na-141-ex2",
    "L'enseignant a corrigé le cours.": "pt-ed-141-ex1",
    "L'enseignant a corrigé le dictionnaire.": "pt-ed-141-ex2",
    "Je voudrais retourner le colis.": "pt-de-141-ex1",
    "Je voudrais retourner le point relais.": "pt-de-141-ex2",
    "Ne t'inquiète pas, je suis là.": "pt-b-94-ex1",
    "Ne t'inquiète pas, ça va passer.": "pt-b-94-ex2",
    "Je vous rappelle que la réunion est lundi.": "pt-p-82-ex1",
    "Je vous rappelle que le paiement est dû vendredi.": "pt-p-82-ex2",
    "Tu travailles dans quoi ?": "pt-qu-087-ex1",
    "Tu fais quoi dans la vie ?": "pt-qu-087-ex2",
    "Je vois ce que tu veux dire, mais c'est risqué.": "pt-op-080-ex1",
    "Je vois ce que tu veux dire, mais je préfère attendre.": "pt-op-080-ex2",
    "Tu ne vas pas me croire.": "pt-st-078-ex1",
    "Vous n'allez pas me croire.": "pt-st-078-ex2",
    "Je préfère rester à la maison.": "pt-so-080-ex1",
    "Je préfère rester tranquille ce soir.": "pt-so-080-ex2",
    "Ça vous convient si on se voit jeudi ?": "pt-wo-085-ex1",
    "Ça vous convient si on se voit à onze heures ?": "pt-wo-085-ex2",
    "Ça alors !": "pt-em-078-ex1",
    "Ça alors, quelle coincidence !": "pt-em-078-ex2",
    "Je prends l'entrecôte.": "pt-sh-091-ex1",
    "Je prends un dessert.": "pt-sh-091-ex2",
    "Je ne fume pas.": "pt-he-086-ex1",
    "Je bois un peu d'alcool.": "pt-he-086-ex2",
    "Je voudrais me connecter.": "pt-ph-084-ex1",
    "Où est le bouton « Se connecter » ?": "pt-ph-084-ex2",
    "Pouvez-vous me donner des détails sur le compte courant ?": "pt-bn-142-ex1",
    "Pouvez-vous me donner des détails sur l'application bancaire ?": "pt-bn-142-ex2",
    "Le gardien connaît bien le radiateur.": "pt-ho-142-ex1",
    "Le gardien connaît bien le ballon d'eau chaude.": "pt-ho-142-ex2",
    "Le vétérinaire doit examiner le chat demain.": "pt-pa-142-ex1",
    "Le vétérinaire doit examiner la tortue demain.": "pt-pa-142-ex2",
    "Je regarde le tennis à la télé.": "pt-sp-142-ex1",
    "Je regarde le yoga à la télé.": "pt-sp-142-ex2",
    "Tout le monde attend la pluie.": "pt-na-142-ex1",
    "Tout le monde attend la chaleur.": "pt-na-142-ex2",
    "L'enseignant a corrigé l'examen.": "pt-ed-142-ex1",
    "L'enseignant a corrigé la bibliothèque.": "pt-ed-142-ex2",
    "Je voudrais retourner la commande.": "pt-de-142-ex1",
    "Je voudrais retourner le carton.": "pt-de-142-ex2",
    "Ce n'est pas grave, merci.": "pt-b-95-ex1",
    "Ce n'est pas grave du tout.": "pt-b-95-ex2",
    "Merci de votre accueil chaleureux.": "pt-p-83-ex1",
    "Merci de votre aide précieuse.": "pt-p-83-ex2",
    "Tu es d'où ?": "pt-qu-088-ex1",
    "Vous êtes d'où ?": "pt-qu-088-ex2",
    "D'accord, mais il faut vérifier.": "pt-op-081-ex1",
    "D'accord, mais ça coûte cher.": "pt-op-081-ex2",
    "Il s'est passé un truc de fou.": "pt-st-079-ex1",
    "Il s'est passé un truc de dingue.": "pt-st-079-ex2",
    "Je suis un peu fatigué.": "pt-so-081-ex1",
    "Je suis un peu fatiguée.": "pt-so-081-ex2",
    "Ce créneau vous convient-il ?": "pt-wo-086-ex1",
    "Cet horaire vous convient-il ?": "pt-wo-086-ex2",
    "Ce n'est pas vrai !": "pt-em-079-ex1",
    "Ce n'est pas vrai, tu plaisantes ?": "pt-em-079-ex2",
    "Pour moi, une salade.": "pt-sh-092-ex1",
    "Pour moi, la même chose.": "pt-sh-092-ex2",
    "Je fais du sport régulièrement.": "pt-he-087-ex1",
    "Je ne fais pas de sport.": "pt-he-087-ex2",
    "Je voudrais me déconnecter.": "pt-ph-085-ex1",
    "Comment se déconnecter ?": "pt-ph-085-ex2",
    "Pouvez-vous me donner des détails sur le compte épargne ?": "pt-bn-143-ex1",
    "Pouvez-vous me donner des détails sur le plafond de paiement ?": "pt-bn-143-ex2",
    "Le gardien connaît bien la plomberie.": "pt-ho-143-ex1",
    "Le gardien connaît bien l'ascenseur.": "pt-ho-143-ex2",
    "Le vétérinaire doit examiner le chiot demain.": "pt-pa-143-ex1",
    "Le vétérinaire doit examiner l'oiseau demain.": "pt-pa-143-ex2",
    "Je regarde le basket-ball à la télé.": "pt-sp-143-ex1",
    "Je regarde la musculation à la télé.": "pt-sp-143-ex2",
    "Tout le monde attend le vent.": "pt-na-143-ex1",
    "Tout le monde attend le froid.": "pt-na-143-ex2",
    "L'enseignant a corrigé la leçon.": "pt-ed-143-ex1",
    "L'enseignant a corrigé le tableau.": "pt-ed-143-ex2",
    "Je voudrais retourner la livraison.": "pt-de-143-ex1",
    "Je voudrais retourner le bon de livraison.": "pt-de-143-ex2",
    "C'est bien, bravo !": "pt-b-96-ex1",
    "C'est bon, merci.": "pt-b-96-ex2",
    "Je suis très satisfait de votre service.": "pt-p-84-ex1",
    "Je suis très satisfait de la livraison.": "pt-p-84-ex2",
    "D'où tu viens ?": "pt-qu-089-ex1",
    "D'où venez-vous ?": "pt-qu-089-ex2",
    "Oui, mais c'est pas si simple.": "pt-op-082-ex1",
    "Oui, mais on n'a pas le choix.": "pt-op-082-ex2",
    "Tu sais quoi ?": "pt-st-080-ex1",
    "Tu sais pas quoi ?": "pt-st-080-ex2",
    "Merci quand même.": "pt-so-082-ex1",
    "Merci quand même, c'est gentil.": "pt-so-082-ex2",
    "La réunion est fixée à jeudi dix heures.": "pt-wo-087-ex1",
    "La réunion est fixée à vendredi.": "pt-wo-087-ex2",
    "Je suis choqué.": "pt-em-080-ex1",
    "Je suis complètement choqué.": "pt-em-080-ex2",
    "Sans oignons, s'il vous plaît.": "pt-sh-093-ex1",
    "Sans sel, s'il vous plaît.": "pt-sh-093-ex2",
    "Avez-vous de la fièvre ?": "pt-he-088-ex1",
    "Vous avez pris votre température ?": "pt-he-088-ex2",
    "Je me suis déconnecté.": "pt-ph-086-ex1",
    "Ma session a expiré.": "pt-ph-086-ex2",
    "Pouvez-vous me donner des détails sur le virement ?": "pt-bn-144-ex1",
    "Pouvez-vous me donner des détails sur le découvert autorisé ?": "pt-bn-144-ex2",
    "Le gardien connaît bien la serrure.": "pt-ho-144-ex1",
    "Le gardien connaît bien la minuterie de l'escalier.": "pt-ho-144-ex2",
    "Le vétérinaire doit examiner le chaton demain.": "pt-pa-144-ex1",
    "Le vétérinaire doit examiner le poisson rouge demain.": "pt-pa-144-ex2",
    "Je regarde la natation à la télé.": "pt-sp-144-ex1",
    "Je regarde la randonnée à la télé.": "pt-sp-144-ex2",
    "Tout le monde attend la neige.": "pt-na-144-ex1",
    "Tout le monde attend la grêle.": "pt-na-144-ex2",
    "L'enseignant a corrigé le manuel.": "pt-ed-144-ex1",
    "L'enseignant a corrigé l'ordinateur.": "pt-ed-144-ex2",
    "Je voudrais retourner l'étiquette.": "pt-de-144-ex1",
    "Je voudrais retourner la facture.": "pt-de-144-ex2",
    "C'est plus facile que ça.": "pt-b-97-ex1",
    "C'est moins cher ici.": "pt-b-97-ex2",
    "Je voudrais modifier la date de mon rendez-vous.": "pt-p-86-ex1",
    "Je voudrais modifier ma réservation.": "pt-p-86-ex2",
    "Tu habites où ?": "pt-qu-090-ex1",
    "Il habite où ?": "pt-qu-090-ex2",
    "Certes, c'est cher.": "pt-op-083-ex1",
    "Certes, il a raison, mais…": "pt-op-083-ex2",
    "Attends, je te raconte.": "pt-st-081-ex1",
    "Attendez, je vais vous raconter.": "pt-st-081-ex2",
    "Je te le dis à l'avance, je ne pourrai peut-être pas.": "pt-so-083-ex1",
    "Je te préviens, je ne suis pas sûr de venir.": "pt-so-083-ex2",
    "La réunion est reportée à lundi.": "pt-wo-088-ex1",
    "La réunion est reportée à demain.": "pt-wo-088-ex2",
    "Je suis choquée.": "pt-em-081-ex1",
    "Je suis très choquée.": "pt-em-081-ex2",
    "Est-ce que ce plat contient des œufs ?": "pt-sh-095-ex1",
    "Est-ce que ce plat contient du porc ?": "pt-sh-095-ex2",
    "Prenez ce médicament trois fois par jour.": "pt-he-089-ex1",
    "Prenez un comprimé le matin.": "pt-he-089-ex2",
    "Mon compte a été bloqué.": "pt-ph-087-ex1",
    "Je ne peux plus accéder à mon compte.": "pt-ph-087-ex2",
    "Pouvez-vous me donner des détails sur le prélèvement automatique ?": "pt-bn-145-ex1",
    "Pouvez-vous me donner des détails sur la carte virtuelle ?": "pt-bn-145-ex2",
    "Le gardien connaît bien la fenêtre.": "pt-ho-145-ex1",
    "Le gardien connaît bien la porte d'entrée.": "pt-ho-145-ex2",
    "Le vétérinaire doit examiner le lapin demain.": "pt-pa-145-ex1",
    "Le vétérinaire doit examiner la perruche demain.": "pt-pa-145-ex2",
    "Je regarde le vélo à la télé.": "pt-sp-145-ex1",
    "Je regarde la danse à la télé.": "pt-sp-145-ex2",
    "Tout le monde attend l'orage.": "pt-na-145-ex1",
    "Tout le monde attend la tempête.": "pt-na-145-ex2",
    "L'enseignant a corrigé le cahier.": "pt-ed-145-ex1",
    "L'enseignant a corrigé la bibliographie.": "pt-ed-145-ex2",
    "Je voudrais retourner le suivi.": "pt-de-145-ex1",
    "Je voudrais retourner le remboursement.": "pt-de-145-ex2",
    "Je préfère le thé.": "pt-b-98-ex1",
    "Je préfère marcher.": "pt-b-98-ex2",
    "Est-ce que je peux décaler ma réservation ?": "pt-p-87-ex1",
    "Est-ce que je peux changer ma réservation ?": "pt-p-87-ex2",
    "C'est quand ?": "pt-qu-091-ex1",
    "C'est quand ton anniversaire ?": "pt-qu-091-ex2",
    "Cependant, il reste un problème.": "pt-op-084-ex1",
    "Cependant, je ne suis pas d'accord.": "pt-op-084-ex2",
    "En vrai, c'était fermé.": "pt-st-082-ex1",
    "En vrai, ce n'était pas lui.": "pt-st-082-ex2",
    "Je te confirme demain.": "pt-so-084-ex1",
    "Je te dis demain si je peux.": "pt-so-084-ex2",
    "La réunion est annulée.": "pt-wo-089-ex1",
    "La réunion de ce matin est annulée.": "pt-wo-089-ex2",
    "Quelle horreur !": "pt-em-082-ex1",
    "Quelle horreur, ce film !": "pt-em-082-ex2",
    "Est-ce que c'est épicé ?": "pt-sh-096-ex1",
    "C'est très épicé ?": "pt-sh-096-ex2",
    "Un comprimé matin et soir.": "pt-he-090-ex1",
    "Un comprimé toutes les six heures.": "pt-he-090-ex2",
    "Je voudrais supprimer mon compte.": "pt-ph-089-ex1",
    "Comment supprimer mon compte ?": "pt-ph-089-ex2",
    "Je voudrais me renseigner sur la carte bancaire.": "pt-bn-151-ex1",
    "Je voudrais me renseigner sur le code secret.": "pt-bn-151-ex2",
    "Il faut isoler la chaudière avant l'hiver.": "pt-ho-151-ex1",
    "Il faut isoler le compteur d'électricité avant l'hiver.": "pt-ho-151-ex2",
    "Le vétérinaire doit examiner le furet demain.": "pt-pa-151-ex1",
    "Le vétérinaire doit examiner la poule demain.": "pt-pa-151-ex2",
    "Je regarde le ski à la télé.": "pt-sp-151-ex1",
    "Je regarde la boxe à la télé.": "pt-sp-151-ex2",
    "Tout le monde attend le verglas.": "pt-na-151-ex1",
    "Tout le monde attend l'arc-en-ciel.": "pt-na-151-ex2",
    "L'enseignant a corrigé le mémoire.": "pt-ed-151-ex1",
    "L'enseignant a corrigé l'exercice.": "pt-ed-151-ex2",
    "Je voudrais retourner l'échange.": "pt-de-151-ex1",
    "Je voudrais retourner l'entrepôt.": "pt-de-151-ex2",
    "Je sais nager.": "pt-b-100-ex1",
    "Je sais où c'est.": "pt-b-100-ex2",
    "Je vous souhaite une excellente journée.": "pt-p-88-ex1",
    "Je vous souhaite bonne chance.": "pt-p-88-ex2",
    "C'est à quelle heure ?": "pt-qu-092-ex1",
    "Le film, c'est à quelle heure ?": "pt-qu-092-ex2",
    "Par contre, c'est plus long.": "pt-op-085-ex1",
    "Par contre, je ne peux pas venir.": "pt-op-085-ex2",
    "En fait, ce jour-là, j'étais malade.": "pt-st-083-ex1",
    "En fait, ce jour-là, tout a changé.": "pt-st-083-ex2",
    "Je vérifie mon agenda et je te dis.": "pt-so-085-ex1",
    "Je regarde et je te tiens au courant.": "pt-so-085-ex2",
    "Je ne pourrai pas assister à la réunion.": "pt-wo-090-ex1",
    "Je ne pourrai pas assister au rendez-vous.": "pt-wo-090-ex2",
    "C'est horrible !": "pt-em-083-ex1",
    "C'est horrible, ce qu'il s'est passé.": "pt-em-083-ex2",
    "Je voudrais saignant, s'il vous plaît.": "pt-sh-097-ex1",
    "Je voudrais à point.": "pt-sh-097-ex2",
    "Avant les repas.": "pt-he-091-ex1",
    "Après les repas.": "pt-he-091-ex2",
    "Je voudrais changer mon adresse e-mail.": "pt-ph-090-ex1",
    "Je voudrais modifier mon profil.": "pt-ph-090-ex2",
    "Où est le distributeur automatique de billets ?": "sv-train-68",
    "Pouvez-vous m'écrire le nom de l'arrêt ?": "sv-metro-68",
    "Longez le canal sur deux cents mètres.": "sv-direction-68",
    "Puis-je échanger ce produit ?": "sv-pharmacy-75",
    "Je voudrais faire une déclaration pour mon assurance.": "sv-police-69",
    "Je voudrais le remboursement immédiat.": "sv-bank-70",
    "Je voudrais le faire réparer.": "sv-phone-73",
    "Où peut-on admirer le coucher du soleil ?": "sv-outdoor-68",
    "Le quartier est-il sûr la nuit ?": "sv-sights-71",
    "Je reviens dans une heure.": "sv-errands-69",
    "C'est un cadeau, pouvez-vous l'emballer ?": "sv-clothes-71",
    "Le petit-déjeuner est-il buffet ?": "sv-hotelstay-69",
    "La voiture a-t-elle un cric ?": "sv-cardrive-68",
    "Je n'ai rien à déclarer, s'il vous plaît.": "sv-security-68",
    "Tu veux goûter ?": "sv-friends-70",
    "Pouvez-vous m'aider à le configurer ?": "sv-work-72",
    "J'ai raté mon contrôle.": "sv-school-69",
    "L'automne est là.": "sv-weather-68",
    "Je voudrais changer l'heure du rendez-vous.": "sv-time-69",
    "Est-ce qu'il y a un marché de Noël ?": "sv-culture-68",
    "On fait match nul.": "sv-sports-69",
    "Vous avez du pastis ?": "sv-nightlife-69",
    "Est-ce que la levée a déjà eu lieu aujourd'hui ?": "sv-post-69",
    "Le volet de la chambre est bloqué.": "sv-rent-69",
    "Je voudrais une barbe de trois jours.": "sv-salon-68",
    "Je voudrais un rendez-vous pour le permis de conduire.": "sv-admin-68",
    "Le livreur a été très rapide, merci.": "sv-delivery-69",
    "J'ai mal au dos depuis l'accident.": "sv-accident-68",
    "Vous avez une échelle que je peux emprunter ?": "sv-neighbor-68",
    "Est-ce que le cinéma a une séance pour enfants ?": "sv-kids-68",
    "Combien coûte l'entrée de la piscine ?": "sv-beach-68",
    "Nous proposons aussi une formation à l'installation.": "sv3-business-068",
    "Je pars en voyage, pouvez-vous le garder ?": "sv3-vet-067",
    "La musique est très relaxante.": "sv3-spa-067",
    "Il y a du café et des tisanes.": "sv3-wedding-066",
    "Avez-vous des cartes postales de la cathédrale ?": "sv3-church-066",
    "Le camion peut-il passer par la cour ?": "sv3-moving-066",
    "Le carrossier doit réparer l'aile.": "sv3-garage-064",
    "J'ai une rougeur sous la langue.": "sv3-dentist-063",
    "Avez-vous des lunettes pour la lecture ?": "sv3-optician-063",
    "C'est publié, tu peux regarder.": "sv3-sns-063",
    "Le distributeur accepte-t-il la carte bancaire ?": "sv-train-69",
    "Est-ce que ce bus accepte les billets ?": "sv-metro-69",
    "Prenez la passerelle piétonne.": "sv-direction-69",
    "Avez-vous un sirop pour la toux sèche ?": "sv-pharmacy-76",
    "Pouvez-vous m'aider à trouver un interprète ?": "sv-police-70",
    "Je voudrais le numéro de téléphone de la banque.": "sv-bank-71",
    "Combien coûte la réparation ?": "sv-phone-74",
    "Y a-t-il des animaux sauvages ?": "sv-outdoor-69",
    "Où trouve-t-on les meilleures vues ?": "sv-sights-72",
    "Je voudrais laisser un message.": "sv-errands-70",
    "Puis-je payer à la caisse numéro deux ?": "sv-clothes-72",
    "J'aimerais une chambre au dernier étage.": "sv-hotelstay-70",
    "Y a-t-il un gilet jaune ?": "sv-cardrive-69",
    "Merci, je vais chercher ma valise.": "sv-security-69",
    "Je t'invite.": "sv-friends-71",
    "Pouvez-vous appeler le service informatique ?": "sv-work-73",
    "Je peux repasser l'examen ?": "sv-school-70",
    "L'hiver approche.": "sv-weather-69",
    "Est-ce que quinze heures vous convient ?": "sv-time-70",
    "On visite le château ?": "sv-culture-69",
    "Je suis blessé.": "sv-sports-70",
    "Un pastis, s'il vous plaît, avec beaucoup d'eau.": "sv-nightlife-70",
    "Je voudrais poster cette lettre urgente.": "sv-post-70",
    "Le propriétaire peut-il faire venir un plombier ?": "sv-rent-70",
    "Un rasage de près, s'il vous plaît.": "sv-salon-69",
    "Il faut passer un examen de code ?": "sv-admin-70",
    "Est-ce que je peux avoir un reçu ?": "sv-delivery-70",
    "Je voudrais consulter un médecin.": "sv-accident-69",
    "Je peux vous emprunter une perceuse ?": "sv-neighbor-69",
    "Est-ce que le film dure longtemps ?": "sv-kids-69",
    "Est-ce que les enfants ont un tarif réduit ?": "sv-beach-69",
    "Combien de personnes travaillent dans votre société ?": "sv3-business-069",
    "Combien coûte une nuit en pension ?": "sv3-vet-068",
    "La température de la pièce est parfaite.": "sv3-spa-068",
    "Le photographe veut une photo des enfants.": "sv3-wedding-067",
    "Une messe est dite pour les défunts.": "sv3-church-067",
    "Le trottoir est occupé, demandez un permis.": "sv3-moving-067",
    "Il y a une bosse sur le capot.": "sv3-garage-065",
    "Je sens un trou du côté de la molaire.": "sv3-dentist-064",
    "Je voudrais une monture sans vis.": "sv3-optician-064",
    "Beaucoup de gens ont partagé ma photo.": "sv3-sns-064",
    "Il y a une grève du rail aujourd'hui.": "sv-train-70",
    "Le chauffeur peut-il me prévenir à l'arrivée ?": "sv-metro-70",
    "Le musée est sur votre gauche.": "sv-direction-70",
    "Je voudrais un soulagement rapide pour le dos.": "sv-pharmacy-77",
    "Le consulat peut-il m'aider ?": "sv-police-71",
    "Quel est l'IBAN ?": "sv-bank-72",
    "Combien de temps cela prend ?": "sv-phone-75",
    "Est-ce que c'est dangereux la nuit ?": "sv-outdoor-70",
    "Le belvédère est-il ouvert ?": "sv-sights-73",
    "Rappelez-moi à ce numéro.": "sv-errands-71",
    "Merci, je vais réfléchir encore un peu.": "sv-clothes-73",
    "La chambre donne-t-elle sur la mer ?": "sv-hotelstay-71",
    "Où est le triangle de signalisation ?": "sv-cardrive-70",
    "Pouvez-vous m'indiquer la sortie ?": "sv-security-70",
    "Oh merci, c'est gentil !": "sv-friends-72",
    "Je cherche une solution.": "sv-work-74",
    "Comment améliorer mon français ?": "sv-school-71",
    "Il fait nuit tôt.": "sv-weather-70",
    "Je vous rappelle pour confirmer.": "sv-time-71",
    "Le château est ouvert au public ?": "sv-culture-70",
    "J'ai mal à la cheville.": "sv-sports-71",
    "Vous avez du vin chaud ?": "sv-nightlife-71",
    "Est-ce qu'il y a un service de livraison express ?": "sv-post-71",
    "Je voudrais signaler une panne par écrit.": "sv-rent-71",
    "Est-ce que vous faites la serviette chaude ?": "sv-salon-70",
    "Je voudrais demander un casier judiciaire.": "sv-admin-71",
    "Je voudrais la facture avec mon numéro de TVA.": "sv-delivery-71",
    "Le médecin a prescrit un arrêt de travail.": "sv-accident-70",
    "Vous pouvez arroser mes fleurs en août ?": "sv-neighbor-70",
    "Est-ce que le volume est adapté ?": "sv-kids-70",
    "Est-ce qu'il y a un casier pour les affaires ?": "sv-beach-70",
    "Nous avons vingt employés et deux agences.": "sv3-business-070",
    "Faut-il apporter ses croquettes ?": "sv3-vet-069",
    "Est-ce que je peux boire de l'eau après le sauna ?": "sv3-spa-069",
    "Les témoins préparent une surprise.": "sv3-wedding-068",
    "Pouvons-nous allumer un cierge pour notre famille ?": "sv3-church-068",
    "Le voisin m'a proposé son chariot.": "sv3-moving-068",
    "La peinture s'écaille.": "sv3-garage-066",
    "Est-ce que c'est une carie profonde ?": "sv3-dentist-065",
    "Pouvez-vous nettoyer les verres ?": "sv3-optician-065",
    "Je vais répondre à tous les messages.": "sv3-sns-065",
    "Que dit le panneau d'affichage ?": "sv-train-71",
    "Le bus est en retard de dix minutes.": "sv-metro-71",
    "Le marché est derrière la cathédrale.": "sv-direction-71",
    "Avez-vous des comprimés contre le mal des transports ?": "sv-pharmacy-78",
    "Puis-je avoir le nom de l'agent ?": "sv-police-72",
    "Pouvez-vous vérifier mon adresse ?": "sv-bank-73",
    "Merci, je vais tester le réseau.": "sv-phone-76",
    "Pouvons-nous faire du feu de camp ?": "sv-outdoor-71",
    "Y a-t-il un ascenseur pour monter ?": "sv-sights-74",
    "Merci, tout est prêt ?": "sv-errands-72",
    "Puis-je l'essayer avec les chaussures ?": "sv-clothes-74",
    "Y a-t-il un minibar ?": "sv-hotelstay-72",
    "Je voudrais rendre la voiture maintenant.": "sv-cardrive-71",
    "Où trouver un chariot ?": "sv-security-71",
    "On se fait des amis partout.": "sv-friends-73",
    "Je pense que c'est une bonne idée.": "sv-work-75",
    "Parlez français avec moi, s'il vous plaît.": "sv-school-72",
    "Le soleil se couche tôt.": "sv-weather-71",
    "Merci, à tout à l'heure.": "sv-time-72",
    "Puis-je visiter avec un guide ?": "sv-culture-71",
    "Merci, c'était très amusant.": "sv-sports-72",
    "Un rhum arrangé, vous en avez ?": "sv-nightlife-72",
    "Combien coûte l'express pour demain matin ?": "sv-post-72",
    "Combien de temps avez-vous pour réparer ?": "sv-rent-72",
    "Attention, j'ai un grain de beauté ici.": "sv-salon-71",
    "Je voudrais demander une aide juridictionnelle.": "sv-admin-72",
    "Mon adresse est 24 rue des Lilas.": "sv-delivery-72",
    "Je voudrais déclarer mon préjudice corporel.": "sv-accident-71",
    "Ma serrure a été forcée cette nuit.": "sv-neighbor-71",
    "Mon enfant a peur du noir dans la salle.": "sv-kids-71",
    "Est-ce que les casiers sont payants ?": "sv-beach-71",
    "Notre siège est à Busan, en Corée du Sud.": "sv3-business-071",
    "Mon chat supporte mal la cage de transport.": "sv3-vet-070",
    "Combien de temps rester dans le hammam ?": "sv3-spa-070",
    "Ils partent en voyage de noces au Japon.": "sv3-wedding-069",
    "Je voudrais demander une intention de prière.": "sv3-church-069",
    "Merci de votre aide, c'est très gentil.": "sv3-moving-069",
    "Combien coûte la retouche de peinture ?": "sv3-garage-067",
    "Faut-il dévitaliser la dent ?": "sv3-dentist-066",
    "Quel produit utiliser pour nettoyer les verres ?": "sv3-optician-066",
    "Elle m'a envoyé un message privé.": "sv3-sns-066",
    "Le train pour Bruxelles est-il à quai ?": "sv-train-72",
    "Y a-t-il un métro direct pour l'opéra ?": "sv-metro-72",
    "La plage est à quinze minutes en bus.": "sv-direction-72",
    "Combien de comprimés dans la boîte ?": "sv-pharmacy-79",
    "Puis-je avoir un numéro de dossier ?": "sv-police-73",
    "J'ai changé d'adresse.": "sv-bank-74",
    "Je vous rappelle demain.": "sv-phone-77",
    "Où jeter nos déchets ?": "sv-outdoor-72",
    "Faut-il beaucoup marcher ?": "sv-sights-75",
    "J'ai besoin d'un service urgent.": "sv-errands-73",
    "La robe est-elle en solde ?": "sv-clothes-75",
    "Puis-je avoir le code de la porte ?": "sv-hotelstay-73",
    "La restitution est-elle au même endroit ?": "sv-cardrive-72",
    "Je voudrais un chariot à bagages.": "sv-security-72",
    "Tu es très ouvert.": "sv-friends-74",
    "Je vais y réfléchir.": "sv-work-76",
    "Comment dit-on ça en français ?": "sv-school-74",
    "À quelle heure le soleil se lève-t-il ?": "sv-weather-72",
    "Bonne journée et à demain !": "sv-time-73",
    "Je voudrais une visite guidée en anglais.": "sv-culture-72",
    "On recommence demain ?": "sv-sports-73",
    "Il y a une soirée karaoké ce soir ?": "sv-nightlife-73",
    "Le bureau de poste ferme à quelle heure ?": "sv-post-74",
    "Les réparations sont-elles à ma charge ?": "sv-rent-73",
    "Ça brûle un peu sur le cou.": "sv-salon-72",
    "Je voudrais saisir le médiateur.": "sv-admin-73",
    "Je suis en face du parc, près de la pharmacie.": "sv-delivery-73",
    "L'assurance me demande un certificat médical.": "sv-accident-72",
    "Est-ce que vous avez entendu du bruit hier soir ?": "sv-neighbor-72",
    "Est-ce qu'il y a une séance en version française ?": "sv-kids-72",
    "J'ai perdu la clé de mon casier.": "sv-beach-72",
    "Je voyage souvent entre la Corée et la France.": "sv3-business-072",
    "Je voudrais une coupe d'ongles.": "sv3-vet-071",
    "Je me sens un peu étourdi.": "sv3-spa-071",
    "Leurs bagages sont déjà dans la voiture.": "sv3-wedding-070",
    "L'évêque visite la paroisse dimanche.": "sv3-church-070",
    "C'est le dernier carton !": "sv3-moving-070",
    "Est-ce que vous polissez la carrosserie ?": "sv3-garage-068",
    "Combien de temps dure le traitement de racine ?": "sv3-dentist-067",
    "Un chiffon en microfibre suffit.": "sv3-optician-067",
    "On se fait une photo de groupe ?": "sv3-sns-067",
    "Je voudrais un horaire des trains.": "sv-train-73",
    "Quelle est la sortie pour le musée ?": "sv-metro-73",
    "Suivez les panneaux bleus.": "sv-direction-73",
    "Avez-vous un antiseptique pour la plaie ?": "sv-pharmacy-80",
    "Merci, je suis soulagé.": "sv-police-74",
    "Je voudrais la carte bancaire la plus simple.": "sv-bank-75",
    "Pouvez-vous vérifier si le réseau couvre la campagne ?": "sv-phone-78",
    "Il faut rapporter nos déchets.": "sv-outdoor-73",
    "Y a-t-il une visite pour les enfants ?": "sv-sights-76",
    "Y a-t-il des frais supplémentaires ?": "sv-errands-74",
    "Avez-vous des vêtements en coton ?": "sv-clothes-76",
    "L'hôtel est-il près de la gare ?": "sv-hotelstay-74",
    "Le plein est fait.": "sv-cardrive-73",
    "Le chariot est-il payant ?": "sv-security-73",
    "Je suis un peu timide.": "sv-friends-75",
    "Je vous tiens au courant.": "sv-work-77",
    "Comment ça s'écrit ?": "sv-school-75",
    "Il fait déjà jour.": "sv-weather-73",
    "Vous êtes disponible quand ?": "sv-time-74",
    "C'était une journée culturelle parfaite.": "sv-culture-73",
    "Je vais m'inscrire au club.": "sv-sports-74",
    "À quelle heure passe ma chanson ?": "sv-nightlife-74",
    "Est-ce qu'il y a un guichet pour les entreprises ?": "sv-post-75",
    "Je voudrais demander un délai pour payer le loyer.": "sv-rent-74",
    "Vous pouvez raser aussi la moustache ?": "sv-salon-73",
    "Je voudrais déposer une réclamation écrite.": "sv-admin-74",
    "Attention, il faut sonner à l'interphone.": "sv-delivery-74",
    "Je voudrais être indemnisé.": "sv-accident-73",
    "Est-ce que vous avez vu quelqu'un devant l'immeuble ?": "sv-neighbor-73",
    "Vous pouvez garder les enfants pendant que je cherche la voiture ?": "sv-kids-73",
    "Est-ce que vous pouvez m'ouvrir le casier ?": "sv-beach-73",
    "Cet hôtel est pratique pour les voyages d'affaires.": "sv3-business-073",
    "Ses griffes sont trop longues.": "sv3-vet-072",
    "Puis-je m'asseoir un instant ?": "sv3-spa-072",
    "Le lendemain, il y a un brunch.": "sv3-wedding-071",
    "Le prêtre bénit les enfants à la fin.": "sv3-church-071",
    "On commande des pizzas pour l'équipe ?": "sv3-moving-071",
    "La rouille attaque le bas de caisse.": "sv3-garage-069",
    "Le dentiste m'a prescrit un antibiotique.": "sv3-dentist-068",
    "Ne posez pas les lunettes sur le visage baissé.": "sv3-optician-068",
    "Envoie la photo à ta mère aussi.": "sv3-sns-068",
    "Le train dessert-il l'aéroport ?": "sv-train-74",
    "Je prends le métro tous les jours.": "sv-metro-74",
    "C'est la deuxième porte.": "sv-direction-74",
    "Je reviendrai demain avec mes papiers.": "sv-police-75",
    "Puis-je utiliser la carte à l'étranger ?": "sv-bank-76",
    "Puis-je envoyer une photo par message ?": "sv-phone-79",
    "Où est la source d'eau ?": "sv-outdoor-74",
    "Le personnel parle-t-il anglais ?": "sv-sights-77",
    "Est-ce que c'est ouvert maintenant ?": "sv-errands-75",
    "Est-ce que ce pantalon est délavé ?": "sv-clothes-77",
    "Avez-vous une chambre avec balcon ?": "sv-hotelstay-75",
    "Le carburant est-il compris ?": "sv-cardrive-76",
    "Où est le contrôle des bagages ?": "sv-security-74",
    "Prends ton temps.": "sv-friends-76",
    "Je vous envoie le lien.": "sv-work-80",
    "Pouvez-vous l'écrire au tableau ?": "sv-school-76",
    "Il fait encore nuit.": "sv-weather-74",
    "Je suis disponible mardi matin.": "sv-time-75",
    "Merci pour cette belle soirée.": "sv-culture-74",
    "Où puis-je avoir plus d'informations ?": "sv-sports-75",
    "Vous avez la liste des chansons ?": "sv-nightlife-75",
    "Je voudrais retirer de l'argent au distributeur.": "sv-post-76",
    "Le loyer peut-il être payé par prélèvement ?": "sv-rent-75",
    "Je voudrais la moustache un peu plus fine.": "sv-salon-74",
    "Qui est responsable de ce dossier ?": "sv-admin-75",
    "Le portail bleu est celui de gauche.": "sv-delivery-75",
    "L'indemnisation ne couvre pas la franchise.": "sv-accident-74",
    "Le couloir a été repeint cette semaine.": "sv-neighbor-74",
    "Je vais vous laisser mon numéro de portable.": "sv-kids-74",
    "Est-ce que le sauna est inclus ?": "sv-beach-74",
    "Pouvons-nous déjeuner ensemble demain midi ?": "sv3-business-074",
    "Il faut lui nettoyer les oreilles.": "sv3-vet-073",
    "Le sauna est-il déconseillé en cas de problème cardiaque ?": "sv3-spa-073",
    "Pouvons-nous aider à ranger la salle ?": "sv3-wedding-072",
    "La procession traverse le quartier.": "sv3-church-072",
    "Le repas est offert aux déménageurs.": "sv3-moving-072",
    "Je voudrais laver la voiture.": "sv3-garage-070",
    "Je dois prendre un antidouleur ?": "sv3-dentist-069",
    "Cette monture est trop fine pour mes verres.": "sv3-optician-069",
    "Je vais imprimer cette photo.": "sv3-sns-069",
    "Combien de bagages puis-je emporter ?": "sv-train-75",
    "Le trajet dure environ vingt minutes.": "sv-metro-75",
    "Sonnez à l'interphone.": "sv-direction-75",
    "Je voudrais signaler un accident de la route.": "sv-police-76",
    "Merci, c'est réglé.": "sv-bank-77",
    "Le Wi-Fi du café est-il accessible ?": "sv-phone-80",
    "Le ruisseau est-il potable ?": "sv-outdoor-75",
    "Puis-je avoir un dépliant ?": "sv-sights-78",
    "Pouvez-vous garder mon colis jusqu'à demain ?": "sv-errands-76",
    "Cette chemise est-elle repassée ?": "sv-clothes-78",
    "Le lit peut-il être séparé ?": "sv-hotelstay-76",
    "Puis-je conduire avec mon permis coréen ?": "sv-cardrive-77",
    "Puis-je garder mon manteau et mes chaussures ?": "sv-security-75",
    "C'était vraiment agréable.": "sv-friends-77",
    "Merci pour le cours.": "sv-school-77",
    "La météo est fiable ?": "sv-weather-75",
    "Ça me convient parfaitement.": "sv-time-76",
    "On remet ça la semaine prochaine ?": "sv-culture-75",
    "Y a-t-il un cours pour débutants ?": "sv-sports-76",
    "Je peux réserver le micro pour deux titres ?": "sv-nightlife-76",
    "Ce distributeur prend-il les cartes étrangères ?": "sv-post-77",
    "La taxe d'habitation figure-t-elle sur l'avis ?": "sv-rent-76",
    "Est-ce que je peux avoir une photo de cette coupe ?": "sv-salon-75",
    "Pouvez-vous me donner un numéro de dossier ?": "sv-admin-76",
    "Est-ce que vous livrez aux alentours de onze heures ?": "sv-delivery-76",
    "Quel est le montant de la franchise ?": "sv-accident-75",
    "L'escalier est encore mouillé, attention.": "sv-neighbor-75",
    "Pouvez-vous m'envoyer un SMS quand il sort ?": "sv-kids-75",
    "La piscine ferme à quelle heure ?": "sv-beach-75",
    "Je connais un bon restaurant près du bureau.": "sv3-business-075",
    "Le toiletteur fait-il aussi les bains ?": "sv3-vet-074",
    "Je voudrais un massage sportif après la course.": "sv3-spa-074",
    "Nous devons rendre les chaises demain matin.": "sv3-wedding-073",
    "Les fidèles s'inclinent en entrant.": "sv3-church-073",
    "Vous voulez boire quelque chose ?": "sv3-moving-073",
    "Le lavage intérieur est-il compris ?": "sv3-garage-071",
    "La douleur a disparu depuis hier.": "sv3-dentist-070",
    "Le pont de mon nez est étroit.": "sv3-optician-070",
    "Fais-moi un album partagé.": "sv3-sns-070",
    "Puis-je prendre ce sac comme bagage à main ?": "sv-train-76",
    "Le métro est bondé à cette heure-ci.": "sv-metro-76",
    "L'immeuble est jaune.": "sv-direction-76",
    "Mon passeport est resté à l'hôtel.": "sv-police-77",
    "Puis-je retirer au guichet ?": "sv-bank-78",
    "Combien de kilomètres jusqu'au sommet ?": "sv-outdoor-76",
    "Merci, la visite était passionnante.": "sv-sights-79",
    "Où est le service client ?": "sv-errands-77",
    "Je voudrais une ceinture noire.": "sv-clothes-79",
    "Puis-je avoir une chaise supplémentaire ?": "sv-hotelstay-77",
    "Y a-t-il une boîte automatique ?": "sv-cardrive-78",
    "Y a-t-il une file prioritaire ?": "sv-security-76",
    "Bonne journée, à la prochaine !": "sv-friends-79",
    "À demain, professeur.": "sv-school-78",
    "Où puis-je consulter la météo ?": "sv-weather-76",
    "Je ne peux pas cette semaine.": "sv-time-77",
    "Y a-t-il un cinéma en plein air ?": "sv-culture-76",
    "Je voudrais réserver un court pour demain.": "sv-sports-77",
    "Cette table est déjà prise ?": "sv-nightlife-77",
    "Je voudrais changer une adresse sur mon courrier.": "sv-post-78",
    "Je voudrais mettre le compteur d'électricité à mon nom.": "sv-rent-77",
    "C'est plus court que ce que je voulais.": "sv-salon-76",
    "Je voudrais une attestation de présence.": "sv-admin-77",
    "Je voudrais une commande pour six personnes.": "sv-delivery-77",
    "J'ai reçu la proposition d'indemnisation.": "sv-accident-76",
    "Est-ce que vous avez reçu la lettre du syndic ?": "sv-neighbor-76",
    "Est-ce que vous avez un parent à contacter en urgence ?": "sv-kids-76",
    "Est-ce que la plage est propre ?": "sv-beach-76",
    "C'est moi qui invite, bien sûr.": "sv3-business-076",
    "Mon chien perd ses poils sur le canapé.": "sv3-vet-075",
    "Pouvez-vous travailler le haut du dos ?": "sv3-spa-075",
    "Le traiteur récupère les plats.": "sv3-wedding-074",
    "Il faut faire la queue pour entrer.": "sv3-church-074",
    "On a fini plus vite que prévu.": "sv3-moving-074",
    "Pouvez-vous aspirer l'intérieur ?": "sv3-garage-072",
    "Je reviens dans une semaine.": "sv3-dentist-071",
    "Les branches me font mal derrière l'oreille.": "sv3-optician-071",
    "Recharge ton téléphone avant de partir.": "sv3-sns-072",
    "Le train est complet pour aujourd'hui.": "sv-train-77",
    "Puis-je acheter le ticket à bord ?": "sv-metro-77",
    "Où est le parking le plus proche ?": "sv-direction-77",
    "On a forcé la portière de ma voiture.": "sv-police-78",
    "Puis-je changer des billets usés ?": "sv-bank-79",
    "Le sommet est-il accessible ?": "sv-outdoor-77",
    "Y a-t-il une réduction pour les groupes ?": "sv-sights-80",
    "Je voudrais nettoyer ce manteau.": "sv-errands-78",
    "Y a-t-il une tenue de soirée ?": "sv-clothes-80",
    "Puis-je fumer sur le balcon ?": "sv-hotelstay-78",
    "La voiture est-elle assurée tous risques ?": "sv-cardrive-79",
    "Le contrôle est-il rapide ?": "sv-security-77",
    "Qu'est-ce que tu aimes comme musique ?": "sv-friends-80",
    "Puis-je m'asseoir ici ?": "sv-school-79",
    "Tu as vu la météo ?": "sv-weather-77",
    "On se voit dans quinze jours ?": "sv-time-78",
    "Le musée propose-t-il des visites en famille ?": "sv-culture-77",
    "Le gymnase est-il ouvert le lundi ?": "sv-sports-78",
    "On peut décaler cette chaise ?": "sv-nightlife-78",
    "Je voudrais faire garder mon courrier pendant les vacances.": "sv-post-79",
    "Comment activer le compteur d'électricité ?": "sv-rent-78",
    "En fait, je préférais la longueur d'avant.": "sv-salon-77",
    "Je voudrais un justificatif de dépôt de dossier.": "sv-admin-78",
    "Est-ce que vous faites des pizzas au four à bois ?": "sv-delivery-78",
    "Je ne suis pas d'accord avec cette somme.": "sv-accident-77",
    "La chaudière de l'immeuble sera réparée lundi.": "sv-neighbor-77",
    "Voici le numéro de mon mari.": "sv-kids-77",
    "Est-ce que les chiens sont interdits sur la plage ?": "sv-beach-77",
    "Qu'est-ce que vous ne mangez pas ?": "sv3-business-077",
    "Y a-t-il un traitement contre les puces ?": "sv3-vet-076",
    "Mes épaules sont très tendues.": "sv3-spa-076",
    "Merci de nous avoir invités.": "sv3-wedding-075",
    "Est-ce que c'est ouvert le lundi ?": "sv3-church-075",
    "Le lit est monté dans la chambre.": "sv3-moving-075",
    "Les tapis sont tachés.": "sv3-garage-073",
    "Faut-il revenir pour les points de suture ?": "sv3-dentist-072",
    "Pouvez-vous chauffer la monture pour l'ajuster ?": "sv3-optician-072",
    "Mets le mode avion dans l'avion.": "sv3-sns-073",
    "Je dois prendre un autre train, merci.": "sv-train-78",
    "Le bus s'arrête-t-il de l'autre côté de la rue ?": "sv-metro-78",
    "Le parking est sous la place.": "sv-direction-78",
    "Je ne sais pas où j'ai perdu mon sac.": "sv-police-79",
    "Avez-vous un distributeur dans la banque ?": "sv-bank-80",
    "Il faut faire attention aux pierres.": "sv-outdoor-78",
    "Combien de temps faut-il pour la réparation ?": "sv-errands-79",
    "Le petit-déjeuner commence à quelle heure ?": "sv-hotelstay-79",
    "Où est le frein à main ?": "sv-cardrive-80",
    "Je dois retirer mes bijoux ?": "sv-security-78",
    "Le cours dure combien de temps ?": "sv-school-80",
    "La météo ne s'est pas trompée.": "sv-weather-78",
    "Tu as cinq minutes ?": "sv-time-79",
    "Je voudrais louer un audioguide.": "sv-culture-78",
    "Tu veux faire une partie ?": "sv-sports-80",
    "Excusez-moi, vous voulez bien danser ?": "sv-nightlife-79",
    "Pouvez-vous imprimer une étiquette d'expédition ?": "sv-post-80",
    "Je voudrais ouvrir un contrat d'eau.": "sv-rent-79",
    "Vous pouvez raccourcir encore un peu ?": "sv-salon-78",
    "Combien de temps faut-il pour avoir une réponse ?": "sv-admin-79",
    "Quelles sont vos spécialités ?": "sv-delivery-79",
    "Je voudrais contester l'offre de l'assurance.": "sv-accident-78",
    "L'eau chaude sera coupée demain matin.": "sv-neighbor-78",
    "Mon fils a fait une chute à l'école.": "sv-kids-78",
    "Est-ce qu'il y a une zone pour les fumeurs ?": "sv-beach-78",
    "Pour moi, ce sera une salade et un café.": "sv3-business-078",
    "Je voudrais un collier antipuces.": "sv3-vet-077",
    "Est-ce que vous utilisez des pierres chaudes ?": "sv3-spa-077",
    "Ce mariage était inoubliable.": "sv3-wedding-076",
    "Le musée est fermé le mardi.": "sv3-church-076",
    "Où est le chargeur du téléphone ?": "sv3-moving-076",
    "Le gaz de climatisation a fui.": "sv3-garage-075",
    "Le dentiste travaille avec une assistante.": "sv3-dentist-073",
    "Mes lentilles me sèchent les yeux.": "sv3-optician-073",
    "Je coupe les notifications pour le repas.": "sv3-sns-074",
    "Le guichet est-il à droite en entrant ?": "sv-train-79",
    "Où est la station de taxis la plus proche ?": "sv-metro-79",
    "Je cherche la sortie nord.": "sv-direction-79",
    "Combien de temps faut-il attendre ?": "sv-police-80",
    "Merci, la vue est magnifique.": "sv-outdoor-79",
    "Où puis-je faire réparer une montre ?": "sv-errands-80",
    "Pouvez-vous m'apporter un plateau de petit-déjeuner ?": "sv-hotelstay-80",
    "Puis-je passer avec mon ordinateur dans le sac ?": "sv-security-79",
    "Le temps est parfait pour un pique-nique.": "sv-weather-79",
    "Je suis libre après dix-sept heures.": "sv-time-80",
    "Le spectacle est complet ce soir.": "sv-culture-79",
    "Il y a un droit d'entrée pour la soirée ?": "sv-nightlife-80",
    "J'ai oublié le code de mon casier.": "sv-post-81",
    "Je voudrais donner mon préavis de départ.": "sv-rent-80",
    "Ça va, c'est très bien comme ça.": "sv-salon-79",
    "Est-ce que je recevrai une réponse par courrier ?": "sv-admin-80",
    "Qu'est-ce que vous conseillez ?": "sv-delivery-80",
    "Je voudrais saisir le médiateur des assurances.": "sv-accident-79",
    "Est-ce que vous savez qui gère la copropriété ?": "sv-neighbor-79",
    "Est-ce qu'il est blessé ?": "sv-kids-79",
    "Où est la poubelle la plus proche ?": "sv-beach-79",
    "Merci pour ce déjeuner très agréable.": "sv3-business-079",
    "Quel est le tarif d'une consultation ?": "sv3-vet-078",
    "J'aimerais essayer le massage thaïlandais.": "sv3-spa-078",
    "Ils ont l'air très heureux.": "sv3-wedding-077",
    "Combien de personnes tient l'église ?": "sv3-church-077",
    "La salle de bains est déjà installée.": "sv3-moving-077",
    "Le filtre à air est sale.": "sv3-garage-076",
    "La fraise fait un bruit désagréable.": "sv3-dentist-074",
    "Puis-je porter les lentilles toute la journée ?": "sv3-optician-074",
    "Combien de likes a ma photo ?": "sv3-sns-075",
    "Le train est-il direct ou faut-il changer ?": "sv-train-80",
    "Merci, je descends ici.": "sv-metro-80",
    "La sortie sud est par là.": "sv-direction-80",
    "Le sentier est-il fermé en hiver ?": "sv-outdoor-80",
    "Où est le tapis de livraison des bagages ?": "sv-security-80",
    "Le temps se rafraîchit.": "sv-weather-80",
    "Y a-t-il une visite nocturne du musée ?": "sv-culture-80",
    "Est-ce qu'il y a un thème ce soir ?": "sv-nightlife-81",
    "Mon colis est dans le point relais depuis trois jours.": "sv-post-82",
    "Le préavis est de combien de temps ?": "sv-rent-81",
    "J'aime beaucoup, merci !": "sv-salon-80",
    "Est-ce que je peux avoir une réponse par courriel ?": "sv-admin-81",
    "Est-ce que le plat est fait maison ?": "sv-delivery-81",
    "Je voudrais signaler un accident de travail.": "sv-accident-80",
    "Est-ce que vous venez à la fête des voisins ?": "sv-neighbor-80",
    "Est-ce qu'il a besoin d'un médecin ?": "sv-kids-80",
    "Est-ce qu'il y a des algues sur la plage ?": "sv-beach-80",
    "Reprenons la réunion à quatorze heures.": "sv3-business-080",
    "Est-ce que l'assurance couvre les soins ?": "sv3-vet-080",
    "Le massage fait mal parfois, c'est normal ?": "sv3-spa-079",
    "Le couple part en lune de miel.": "sv3-wedding-078",
    "Y a-t-il des messes pour les touristes ?": "sv3-church-078",
    "Il manque une étagère.": "sv3-moving-078",
    "Le filtre à pollen est à changer.": "sv3-garage-077",
    "Pouvez-vous vaporiser de l'eau ?": "sv3-dentist-075",
    "Je voudrais des lentilles mensuelles.": "sv3-optician-075",
    "Mon message a été supprimé.": "sv3-sns-076",
    "Vous avez un programme des concerts ?": "sv-nightlife-82",
    "Où est le point relais le plus proche ?": "sv-post-83",
    "Je voudrais rédiger une lettre de préavis.": "sv-rent-82",
    "Vous avez des conseils pour l'entretien ?": "sv-salon-81",
    "Je voudrais connaître les horaires d'ouverture.": "sv-admin-82",
    "Est-ce que les pâtes contiennent du gluten ?": "sv-delivery-82",
    "Bonne réunion à tous !": "pt-p-89-ex1",
    "Bonne réunion et à tout à l'heure.": "pt-p-89-ex2",
    "C'est combien ?": "pt-qu-093-ex1",
    "C'est combien la nuit ?": "pt-qu-093-ex2",
    "En revanche, le service est lent.": "pt-op-086-ex1",
    "En revanche, c'est moins cher.": "pt-op-086-ex2",
    "Pour faire court, on a gagné.": "pt-st-084-ex1",
    "Pour faire court, c'est fini.": "pt-st-084-ex2",
    "Laisse-moi vérifier.": "pt-so-086-ex1",
    "Laisse-moi voir, je te réponds.": "pt-so-086-ex2",
    "Excusez-moi de ne pas pouvoir être là.": "pt-wo-091-ex1",
    "Je suis désolé de ne pas pouvoir être présent.": "pt-wo-091-ex2",
    "Quel dommage !": "pt-em-084-ex1",
    "Quel dommage que tu partes !": "pt-em-084-ex2",
    "Encore un peu de pain, s'il vous plaît.": "pt-sh-100-ex1",
    "Vous pouvez nous apporter du pain ?": "pt-sh-100-ex2",
    "À jeun.": "pt-he-092-ex1",
    "Pendant les repas.": "pt-he-092-ex2",
    "Je voudrais mettre à jour mes informations.": "pt-ph-091-ex1",
    "Où je peux modifier mes données ?": "pt-ph-091-ex2",
    "Je voudrais me renseigner sur le compte courant.": "pt-bn-152-ex1",
    "Je voudrais me renseigner sur l'application bancaire.": "pt-bn-152-ex2",
    "Il faut isoler le radiateur avant l'hiver.": "pt-ho-152-ex1",
    "Il faut isoler le ballon d'eau chaude avant l'hiver.": "pt-ho-152-ex2",
    "Le vétérinaire doit examiner le cochon d'Inde demain.": "pt-pa-152-ex1",
    "Le vétérinaire doit examiner le canard demain.": "pt-pa-152-ex2",
    "Je regarde l'escalade à la télé.": "pt-sp-152-ex1",
    "Je regarde la gymnastique à la télé.": "pt-sp-152-ex2",
    "Tout le monde attend la canicule.": "pt-na-152-ex1",
    "Tout le monde attend la brume.": "pt-na-152-ex2",
    "L'enseignant a corrigé la soutenance.": "pt-ed-152-ex1",
    "L'enseignant a corrigé la fiche de révision.": "pt-ed-152-ex2",
    "Je voudrais retourner l'adresse.": "pt-de-152-ex1",
    "Je voudrais retourner l'article.": "pt-de-152-ex2",
    "À votre disposition pour un devis.": "pt-p-90-ex1",
    "À votre disposition pour tout renseignement.": "pt-p-90-ex2",
    "C'est qui ?": "pt-qu-095-ex1",
    "C'est qui à l'appareil ?": "pt-qu-095-ex2",
    "Néanmoins, je reste prudent.": "pt-op-087-ex1",
    "Néanmoins, la question reste ouverte.": "pt-op-087-ex2",
    "Bref, en deux mots, on a attendu.": "pt-st-085-ex1",
    "Bref, en deux mots, c'était génial.": "pt-st-085-ex2",
    "On se tient au courant ?": "pt-so-087-ex1",
    "On se tient au courant pour samedi ?": "pt-so-087-ex2",
    "Vous pouvez me remplacer ?": "pt-wo-092-ex1",
    "Tu peux me remplacer ?": "pt-wo-092-ex2",
    "C'est dommage.": "pt-em-085-ex1",
    "C'est vraiment dommage.": "pt-em-085-ex2",
    "C'est parfait, merci.": "pt-sh-103-ex1",
    "Tout était parfait, merci.": "pt-sh-103-ex2",
    "Si ça ne va pas mieux d'ici trois jours, revenez.": "pt-he-094-ex1",
    "Si ça persiste, consultez.": "pt-he-094-ex2",
    "Où est le bouton « Suivant » ?": "pt-ph-092-ex1",
    "Où est le bouton « Valider » ?": "pt-ph-092-ex2",
    "Je voudrais me renseigner sur le compte épargne.": "pt-bn-153-ex1",
    "Je voudrais me renseigner sur le plafond de paiement.": "pt-bn-153-ex2",
    "Il faut isoler la plomberie avant l'hiver.": "pt-ho-153-ex1",
    "Il faut isoler l'ascenseur avant l'hiver.": "pt-ho-153-ex2",
    "Le vétérinaire doit examiner la souris demain.": "pt-pa-153-ex1",
    "Le vétérinaire doit examiner le mouton demain.": "pt-pa-153-ex2",
    "Je regarde le badminton à la télé.": "pt-sp-153-ex1",
    "Je regarde le golf à la télé.": "pt-sp-153-ex2",
    "Tout le monde attend l'averse.": "pt-na-153-ex1",
    "Tout le monde attend le givre.": "pt-na-153-ex2",
    "L'enseignant a corrigé le diplôme.": "pt-ed-153-ex1",
    "L'enseignant a corrigé le résumé.": "pt-ed-153-ex2",
    "Je voudrais retourner le numéro de commande.": "pt-de-153-ex1",
    "Je voudrais retourner le produit.": "pt-de-153-ex2",
    "Je vous prie de bien vouloir confirmer votre présence.": "pt-p-91-ex1",
    "Je vous prie de bien vouloir patienter.": "pt-p-91-ex2",
    "Ça va ?": "pt-qu-096-ex1",
    "Ça va mieux ?": "pt-qu-096-ex2",
    "Toutefois, il faut noter ce point.": "pt-op-088-ex1",
    "Toutefois, ce n'est pas certain.": "pt-op-088-ex2",
    "Et voilà.": "pt-st-086-ex1",
    "Et voilà, c'est toute l'histoire.": "pt-st-086-ex2",
    "Je te redis ça ce soir.": "pt-so-088-ex1",
    "Je te réponds ce soir.": "pt-so-088-ex2",
    "Je peux vous remplacer.": "pt-wo-093-ex1",
    "Je vous remplace sans problème.": "pt-wo-093-ex2",
    "Je regrette.": "pt-em-086-ex1",
    "Je regrette ce choix.": "pt-em-086-ex2",
    "C'était délicieux, merci.": "pt-sh-104-ex1",
    "On reviendra, merci.": "pt-sh-104-ex2",
    "Je vais vous prescrire des antibiotiques.": "pt-he-096-ex1",
    "Je vais vous prescrire un sirop.": "pt-he-096-ex2",
    "Je ne trouve pas le bouton.": "pt-ph-093-ex1",
    "Je ne vois pas le bouton.": "pt-ph-093-ex2",
    "Je voudrais me renseigner sur le virement.": "pt-bn-154-ex1",
    "Je voudrais me renseigner sur le découvert autorisé.": "pt-bn-154-ex2",
    "Il faut isoler la serrure avant l'hiver.": "pt-ho-154-ex1",
    "Il faut isoler la minuterie de l'escalier avant l'hiver.": "pt-ho-154-ex2",
    "Le vétérinaire doit examiner le canari demain.": "pt-pa-154-ex1",
    "Le vétérinaire doit examiner la chèvre demain.": "pt-pa-154-ex2",
    "Je regarde le volley-ball à la télé.": "pt-sp-154-ex1",
    "Je regarde l'aviron à la télé.": "pt-sp-154-ex2",
    "Tout le monde attend la brise.": "pt-na-154-ex1",
    "Tout le monde attend la sécheresse.": "pt-na-154-ex2",
    "L'enseignant a corrigé l'emploi du temps.": "pt-ed-154-ex1",
    "L'enseignant a corrigé la copie.": "pt-ed-154-ex2",
    "Je voudrais retourner le délai.": "pt-de-154-ex1",
    "Je voudrais retourner la boîte.": "pt-de-154-ex2",
    "Merci de bien vouloir me répondre.": "pt-p-92-ex1",
    "Merci de bien vouloir respecter l'horaire.": "pt-p-92-ex2",
    "Ça vous va ?": "pt-qu-097-ex1",
    "Ça vous va comme ça ?": "pt-qu-097-ex2",
    "D'un côté, c'est pratique.": "pt-op-089-ex1",
    "D'un côté, ça fait gagner du temps.": "pt-op-089-ex2",
    "Et voilà l'histoire.": "pt-st-087-ex1",
    "Voilà l'histoire.": "pt-st-087-ex2",
    "Finalement, je peux venir.": "pt-so-089-ex1",
    "Finalement, je suis libre.": "pt-so-089-ex2",
    "Je vous envoie l'ordre du jour.": "pt-wo-094-ex1",
    "Voici l'ordre du jour.": "pt-wo-094-ex2",
    "Je regrette de ne pas être venu.": "pt-em-087-ex1",
    "Je regrette de partir si tôt.": "pt-em-087-ex2",
    "Un café à emporter, s'il vous plaît.": "pt-sh-107-ex1",
    "Un café sur place.": "pt-sh-107-ex2",
    "Faites une prise de sang.": "pt-he-097-ex1",
    "Il faut faire des analyses.": "pt-he-097-ex2",
    "La page ne charge pas.": "pt-ph-094-ex1",
    "La page est bloquée.": "pt-ph-094-ex2",
    "Je voudrais me renseigner sur le prélèvement automatique.": "pt-bn-155-ex1",
    "Je voudrais me renseigner sur la carte virtuelle.": "pt-bn-155-ex2",
    "Il faut isoler la fenêtre avant l'hiver.": "pt-ho-155-ex1",
    "Il faut isoler la porte d'entrée avant l'hiver.": "pt-ho-155-ex2",
    "Le vétérinaire doit examiner le poney demain.": "pt-pa-155-ex1",
    "Le vétérinaire doit examiner l'âne demain.": "pt-pa-155-ex2",
    "Je regarde le rugby à la télé.": "pt-sp-155-ex1",
    "Je regarde le skateboard à la télé.": "pt-sp-155-ex2",
    "Tout le monde attend le gel.": "pt-na-155-ex1",
    "Tout le monde attend l'inondation.": "pt-na-155-ex2",
    "L'enseignant a corrigé le devoir.": "pt-ed-155-ex1",
    "L'enseignant a corrigé l'étudiant.": "pt-ed-155-ex2",
    "Je voudrais retourner le livreur.": "pt-de-155-ex1",
    "Je voudrais retourner le sac.": "pt-de-155-ex2",
    "Je suis désolé de vous annoncer que c'est complet.": "pt-p-93-ex1",
    "Je suis désolé de vous annoncer un retard.": "pt-p-93-ex2",
    "Tu as déjà visité Paris ?": "pt-qu-098-ex1",
    "Tu as déjà mangé des escargots ?": "pt-qu-098-ex2",
    "De l'autre côté, c'est cher.": "pt-op-090-ex1",
    "De l'autre côté, c'est fatigant.": "pt-op-090-ex2",
    "Fin de l'histoire.": "pt-st-088-ex1",
    "Et fin de l'histoire.": "pt-st-088-ex2",
    "Je peux finalement venir.": "pt-so-090-ex1",
    "Je peux venir, finalement.": "pt-so-090-ex2",
    "Pouvons-nous ajouter ce point à l'ordre du jour ?": "pt-wo-096-ex1",
    "Pouvons-nous ajouter la question du budget ?": "pt-wo-096-ex2",
    "J'aurais dû t'appeler.": "pt-em-088-ex1",
    "J'aurais dû écouter.": "pt-em-088-ex2",
    "Je voudrais payer.": "pt-sh-108-ex1",
    "Je peux payer ?": "pt-sh-108-ex2",
    "Où est le laboratoire d'analyses ?": "pt-he-098-ex1",
    "Je voudrais faire une prise de sang.": "pt-he-098-ex2",
    "Ça ne fonctionne pas.": "pt-ph-095-ex1",
    "Ça ne marche pas.": "pt-ph-095-ex2",
    "Ma banque propose la carte bancaire.": "pt-bn-161-ex1",
    "Ma banque propose le code secret.": "pt-bn-161-ex2",
    "L'assurance ne couvre pas la chaudière.": "pt-ho-161-ex1",
    "L'assurance ne couvre pas le compteur d'électricité.": "pt-ho-161-ex2",
    "Je voudrais adopter le chien.": "pt-pa-161-ex1",
    "Je voudrais adopter le hamster.": "pt-pa-161-ex2",
    "J'ai arrêté le football après une blessure.": "pt-sp-161-ex1",
    "J'ai arrêté le jogging après une blessure.": "pt-sp-161-ex2",
    "Ce matin, il y avait le soleil.": "pt-na-161-ex1",
    "Ce matin, il y avait le brouillard.": "pt-na-161-ex2",
    "Je révise le cours ce soir.": "pt-ed-161-ex1",
    "Je révise le dictionnaire ce soir.": "pt-ed-161-ex2",
    "Pouvez-vous suivre le colis ?": "pt-de-161-ex1",
    "Pouvez-vous suivre le point relais ?": "pt-de-161-ex2",
    "Malheureusement, ce n'est pas possible.": "pt-p-94-ex1",
    "Malheureusement, nous n'avons plus de place.": "pt-p-94-ex2",
    "Vous êtes déjà allé en France ?": "pt-qu-099-ex1",
    "Vous êtes déjà allé à Nice ?": "pt-qu-099-ex2",
    "D'une part, le prix est correct.": "pt-op-091-ex1",
    "D'une part, ce n'est pas urgent.": "pt-op-091-ex2",
    "Tout est bien qui finit bien.": "pt-st-089-ex1",
    "Tout finit bien.": "pt-st-089-ex2",
    "Je suis désolé, je dois annuler.": "pt-so-091-ex1",
    "Je suis désolé, je dois me décommander.": "pt-so-091-ex2",
    "J'ai une question sur le planning.": "pt-wo-097-ex1",
    "J'ai une question sur le contrat.": "pt-wo-097-ex2",
    "J'aurais voulu venir.": "pt-em-089-ex1",
    "J'aurais voulu te voir.": "pt-em-089-ex2",
    "Puis-je avoir un plateau ?": "pt-sh-110-ex1",
    "Un plateau, s'il vous plaît.": "pt-sh-110-ex2",
    "Il faut une radio.": "pt-he-099-ex1",
    "Il faut faire une échographie.": "pt-he-099-ex2",
    "J'ai une erreur 404.": "pt-ph-096-ex1",
    "Un message d'erreur s'affiche.": "pt-ph-096-ex2",
    "Ma banque propose le compte courant.": "pt-bn-162-ex1",
    "Ma banque propose l'application bancaire.": "pt-bn-162-ex2",
    "L'assurance ne couvre pas le radiateur.": "pt-ho-162-ex1",
    "L'assurance ne couvre pas le ballon d'eau chaude.": "pt-ho-162-ex2",
    "Je voudrais adopter le chat.": "pt-pa-162-ex1",
    "Je voudrais adopter la tortue.": "pt-pa-162-ex2",
    "J'ai arrêté le tennis après une blessure.": "pt-sp-162-ex1",
    "J'ai arrêté le yoga après une blessure.": "pt-sp-162-ex2",
    "Ce matin, il y avait la pluie.": "pt-na-162-ex1",
    "Ce matin, il y avait la chaleur.": "pt-na-162-ex2",
    "Je révise l'examen ce soir.": "pt-ed-162-ex1",
    "Je révise la bibliothèque ce soir.": "pt-ed-162-ex2",
    "Pouvez-vous suivre la commande ?": "pt-de-162-ex1",
    "Pouvez-vous suivre le carton ?": "pt-de-162-ex2",
    "Je comprends votre point de vue.": "pt-p-95-ex1",
    "Je comprends votre point de vue, merci.": "pt-p-95-ex2",
    "Tu es déjà allé au Japon ?": "pt-qu-100-ex1",
    "Tu es déjà monté dans un avion ?": "pt-qu-100-ex2",
    "D'autre part, il faut du temps.": "pt-op-092-ex1",
    "D'autre part, je n'ai pas le matériel.": "pt-op-092-ex2",
    "Et depuis, il va bien.": "pt-st-090-ex1",
    "Et depuis, on est amis.": "pt-st-090-ex2",
    "Je ne peux plus venir, excuse-moi.": "pt-so-092-ex1",
    "Je ne peux malheureusement plus venir.": "pt-so-092-ex2",
    "Je voudrais revenir sur le budget.": "pt-wo-098-ex1",
    "Je voudrais revenir sur un point.": "pt-wo-098-ex2",
    "Si seulement j'avais su.": "pt-em-090-ex1",
    "Si seulement il était là.": "pt-em-090-ex2",
    "Je voudrais un sac en papier.": "pt-sh-111-ex1",
    "Je voudrais un sac réutilisable.": "pt-sh-111-ex2",
    "Où se trouve le service des urgences ?": "pt-he-100-ex1",
    "Les urgences sont où ?": "pt-he-100-ex2",
    "Le site est en panne.": "pt-ph-097-ex1",
    "Le site est inaccessible.": "pt-ph-097-ex2",
    "Ma banque propose le compte épargne.": "pt-bn-163-ex1",
    "Ma banque propose le plafond de paiement.": "pt-bn-163-ex2",
    "L'assurance ne couvre pas la plomberie.": "pt-ho-163-ex1",
    "L'assurance ne couvre pas l'ascenseur.": "pt-ho-163-ex2",
    "Je voudrais adopter le chiot.": "pt-pa-163-ex1",
    "Je voudrais adopter l'oiseau.": "pt-pa-163-ex2",
    "J'ai arrêté le basket-ball après une blessure.": "pt-sp-163-ex1",
    "J'ai arrêté la musculation après une blessure.": "pt-sp-163-ex2",
    "Ce matin, il y avait le vent.": "pt-na-163-ex1",
    "Ce matin, il y avait le froid.": "pt-na-163-ex2",
    "Je révise la leçon ce soir.": "pt-ed-163-ex1",
    "Je révise le tableau ce soir.": "pt-ed-163-ex2",
    "Pouvez-vous suivre la livraison ?": "pt-de-163-ex1",
    "Pouvez-vous suivre le bon de livraison ?": "pt-de-163-ex2",
    "Je vais faire le nécessaire aujourd'hui.": "pt-p-96-ex1",
    "Je vais faire le nécessaire au plus vite.": "pt-p-96-ex2",
    "Ça t'a plu ?": "pt-qu-101-ex1",
    "Le film t'a plu ?": "pt-qu-101-ex2",
    "D'abord, c'est trop loin.": "pt-op-093-ex1",
    "D'abord, on manque d'info.": "pt-op-093-ex2",
    "Depuis ce jour, je n'y vais plus.": "pt-st-091-ex1",
    "Depuis ce jour, tout a changé.": "pt-st-091-ex2",
    "On peut décaler à demain ?": "pt-so-093-ex1",
    "On peut décaler au week-end ?": "pt-so-093-ex2",
    "Comme je disais, il faut décider.": "pt-wo-099-ex1",
    "Comme je disais tout à l'heure, c'est urgent.": "pt-wo-099-ex2",
    "Si j'avais su, je serais venu.": "pt-em-091-ex1",
    "Si j'avais su, j'aurais attendu.": "pt-em-091-ex2",
    "C'est tout, merci.": "pt-sh-112-ex1",
    "Ce sera tout.": "pt-sh-112-ex2",
    "Je vais aux urgences.": "pt-he-101-ex1",
    "Il faut que j'aille aux urgences.": "pt-he-101-ex2",
    "L'application ne s'ouvre pas.": "pt-ph-098-ex1",
    "L'appli plante.": "pt-ph-098-ex2",
    "Ma banque propose le virement.": "pt-bn-164-ex1",
    "Ma banque propose le découvert autorisé.": "pt-bn-164-ex2",
    "L'assurance ne couvre pas la serrure.": "pt-ho-164-ex1",
    "L'assurance ne couvre pas la minuterie de l'escalier.": "pt-ho-164-ex2",
    "Je voudrais adopter le chaton.": "pt-pa-164-ex1",
    "Je voudrais adopter le poisson rouge.": "pt-pa-164-ex2",
    "J'ai arrêté la natation après une blessure.": "pt-sp-164-ex1",
    "J'ai arrêté la randonnée après une blessure.": "pt-sp-164-ex2",
    "Ce matin, il y avait la neige.": "pt-na-164-ex1",
    "Ce matin, il y avait la grêle.": "pt-na-164-ex2",
    "Je révise le manuel ce soir.": "pt-ed-164-ex1",
    "Je révise l'ordinateur ce soir.": "pt-ed-164-ex2",
    "Pouvez-vous suivre l'étiquette ?": "pt-de-164-ex1",
    "Pouvez-vous suivre la facture ?": "pt-de-164-ex2",
    "Je vous prie de patienter une minute.": "pt-p-97-ex1",
    "Je vous prie de patienter un instant, je vérifie.": "pt-p-97-ex2",
    "C'était bien ?": "pt-qu-102-ex1",
    "C'était bien, le concert ?": "pt-qu-102-ex2",
    "Ensuite, il faut choisir.": "pt-op-094-ex1",
    "Ensuite, on verra.": "pt-op-094-ex2",
    "Depuis, je n'ai rien dit.": "pt-st-092-ex1",
    "Depuis, j'ai déménagé.": "pt-st-092-ex2",
    "On peut reporter ?": "pt-so-094-ex1",
    "On peut remettre ça à plus tard ?": "pt-so-094-ex2",
    "Si vous me permettez d'intervenir, j'ai une remarque.": "pt-wo-100-ex1",
    "Si je peux me permettre, + [phrase]": "pt-wo-100-ex2",
    "Tant pis.": "pt-em-092-ex1",
    "Tant pis pour lui.": "pt-em-092-ex2",
    "Puis-je avoir la monnaie de vingt euros ?": "pt-sh-113-ex1",
    "Vous pouvez me changer vingt euros ?": "pt-sh-113-ex2",
    "Appelez une ambulance !": "pt-he-102-ex1",
    "Appelez le SAMU !": "pt-he-102-ex2",
    "L'application plante.": "pt-ph-099-ex1",
    "L'application se ferme toute seule.": "pt-ph-099-ex2",
    "Ma banque propose le prélèvement automatique.": "pt-bn-165-ex1",
    "Ma banque propose la carte virtuelle.": "pt-bn-165-ex2",
    "L'assurance ne couvre pas la fenêtre.": "pt-ho-165-ex1",
    "L'assurance ne couvre pas la porte d'entrée.": "pt-ho-165-ex2",
    "Je voudrais adopter le lapin.": "pt-pa-165-ex1",
    "Je voudrais adopter la perruche.": "pt-pa-165-ex2",
    "J'ai arrêté le vélo après une blessure.": "pt-sp-165-ex1",
    "J'ai arrêté la danse après une blessure.": "pt-sp-165-ex2",
    "Ce matin, il y avait l'orage.": "pt-na-165-ex1",
    "Ce matin, il y avait la tempête.": "pt-na-165-ex2",
    "Je révise le cahier ce soir.": "pt-ed-165-ex1",
    "Je révise la bibliographie ce soir.": "pt-ed-165-ex2",
    "Pouvez-vous suivre le suivi ?": "pt-de-165-ex1",
    "Pouvez-vous suivre le remboursement ?": "pt-de-165-ex2",
    "Nous vous remercions de votre confiance.": "pt-p-98-ex1",
    "Nous vous remercions de votre confiance et de votre soutien.": "pt-p-98-ex2",
    "Comment c'était ?": "pt-qu-103-ex1",
    "Comment c'était, ton voyage ?": "pt-qu-103-ex2",
    "Enfin, c'est plus simple.": "pt-op-095-ex1",
    "Enfin, ça dépend de toi.": "pt-op-095-ex2",
    "Encore aujourd'hui, je m'en souviens.": "pt-st-093-ex1",
    "Encore aujourd'hui, ça me fait rire.": "pt-st-093-ex2",
    "Rendez-vous devant la gare.": "pt-so-096-ex1",
    "Rendez-vous devant chez moi.": "pt-so-096-ex2",
    "Je suis tout à fait d'accord avec ce point.": "pt-wo-101-ex1",
    "Je suis tout à fait d'accord avec vous.": "pt-wo-101-ex2",
    "Tant mieux.": "pt-em-093-ex1",
    "Tant mieux pour toi.": "pt-em-093-ex2",
    "Quel est le taux de change ?": "pt-sh-115-ex1",
    "Le taux est de combien ?": "pt-sh-115-ex2",
    "Appelez un médecin !": "pt-he-103-ex1",
    "Il faut appeler un médecin.": "pt-he-103-ex2",
    "J'ai mis à jour l'application.": "pt-ph-100-ex1",
    "Je dois mettre à jour l'application ?": "pt-ph-100-ex2",
    "Pouvez-vous consulter la carte bancaire pour moi ?": "pt-bn-171-ex1",
    "Pouvez-vous consulter le code secret pour moi ?": "pt-bn-171-ex2",
    "Le devis pour la chaudière est trop élevé.": "pt-ho-171-ex1",
    "Le devis pour le compteur d'électricité est trop élevé.": "pt-ho-171-ex2",
    "Je voudrais adopter le furet.": "pt-pa-171-ex1",
    "Je voudrais adopter la poule.": "pt-pa-171-ex2",
    "J'ai arrêté le ski après une blessure.": "pt-sp-171-ex1",
    "J'ai arrêté la boxe après une blessure.": "pt-sp-171-ex2",
    "Ce matin, il y avait le verglas.": "pt-na-171-ex1",
    "Ce matin, il y avait l'arc-en-ciel.": "pt-na-171-ex2",
    "Je révise le mémoire ce soir.": "pt-ed-171-ex1",
    "Je révise l'exercice ce soir.": "pt-ed-171-ex2",
    "Pouvez-vous suivre l'échange ?": "pt-de-171-ex1",
    "Pouvez-vous suivre l'entrepôt ?": "pt-de-171-ex2",
    "Je reste à votre écoute pour toute question.": "pt-p-99-ex1",
    "Je reste à votre écoute, n'hésitez pas.": "pt-p-99-ex2",
    "Tu as aimé ?": "pt-qu-104-ex1",
    "Tu as aimé le repas ?": "pt-qu-104-ex2",
    "Premièrement, vérifions le budget.": "pt-op-096-ex1",
    "Premièrement, il faut l'accord du chef.": "pt-op-096-ex2",
    "J'en ai gardé un bon souvenir.": "pt-st-094-ex1",
    "J'en garde un excellent souvenir.": "pt-st-094-ex2",
    "Je t'attends devant le cinéma.": "pt-so-097-ex1",
    "Je t'attends en bas.": "pt-so-097-ex2",
    "Je ne vois pas d'objection.": "pt-wo-102-ex1",
    "Je n'ai pas d'objection.": "pt-wo-102-ex2",
    "Tant mieux pour toi !": "pt-em-094-ex1",
    "Tant mieux pour vous !": "pt-em-094-ex2",
    "Le distributeur a gardé ma carte.": "pt-sh-118-ex1",
    "Ma carte est bloquée.": "pt-sh-118-ex2",
    "Appelez le 15.": "pt-he-104-ex1",
    "Il faut appeler le 15.": "pt-he-104-ex2",
    "Je voudrais télécharger l'application.": "pt-ph-101-ex1",
    "Je voudrais télécharger le document.": "pt-ph-101-ex2",
    "Pouvez-vous consulter le compte courant pour moi ?": "pt-bn-172-ex1",
    "Pouvez-vous consulter l'application bancaire pour moi ?": "pt-bn-172-ex2",
    "Le devis pour le radiateur est trop élevé.": "pt-ho-172-ex1",
    "Le devis pour le ballon d'eau chaude est trop élevé.": "pt-ho-172-ex2",
    "Je voudrais adopter le cochon d'Inde.": "pt-pa-172-ex1",
    "Je voudrais adopter le canard.": "pt-pa-172-ex2",
    "J'ai arrêté l'escalade après une blessure.": "pt-sp-172-ex1",
    "J'ai arrêté la gymnastique après une blessure.": "pt-sp-172-ex2",
    "Ce matin, il y avait la canicule.": "pt-na-172-ex1",
    "Ce matin, il y avait la brume.": "pt-na-172-ex2",
    "Je révise la soutenance ce soir.": "pt-ed-172-ex1",
    "Je révise la fiche de révision ce soir.": "pt-ed-172-ex2",
    "Pouvez-vous suivre l'adresse ?": "pt-de-172-ex1",
    "Pouvez-vous suivre l'article ?": "pt-de-172-ex2",
    "Très bonne journée à vous.": "pt-p-100-ex1",
    "Très bonne journée à vous et à votre équipe.": "pt-p-100-ex2",
    "Encore une fois ?": "pt-qu-105-ex1",
    "Tu veux que je répète ?": "pt-qu-105-ex2",
    "Deuxièmement, le délai est court.": "pt-op-097-ex1",
    "Deuxièmement, ça coûte cher.": "pt-op-097-ex2",
    "J'en ai un mauvais souvenir.": "pt-st-095-ex1",
    "J'en garde un mauvais souvenir.": "pt-st-095-ex2",
    "Je t'attendrai à l'entrée.": "pt-so-098-ex1",
    "Je t'attendrai à la sortie.": "pt-so-098-ex2",
    "Cela me paraît tout à fait raisonnable.": "pt-wo-103-ex1",
    "Cela me semble raisonnable.": "pt-wo-103-ex2",
    "Je suis fier.": "pt-em-095-ex1",
    "Je suis fier de toi.": "pt-em-095-ex2",
    "Je voudrais faire opposition.": "pt-sh-119-ex1",
    "Ma carte a été volée.": "pt-sh-119-ex2",
    "C'est urgent !": "pt-he-106-ex1",
    "Venez vite !": "pt-he-106-ex2",
    "Comment télécharger la pièce jointe ?": "pt-ph-102-ex1",
    "Où est la pièce jointe ?": "pt-ph-102-ex2",
    "Pouvez-vous consulter le compte épargne pour moi ?": "pt-bn-173-ex1",
    "Pouvez-vous consulter le plafond de paiement pour moi ?": "pt-bn-173-ex2",
    "Le devis pour la plomberie est trop élevé.": "pt-ho-173-ex1",
    "Le devis pour l'ascenseur est trop élevé.": "pt-ho-173-ex2",
    "Je voudrais adopter la souris.": "pt-pa-173-ex1",
    "Je voudrais adopter le mouton.": "pt-pa-173-ex2",
    "J'ai arrêté le badminton après une blessure.": "pt-sp-173-ex1",
    "J'ai arrêté le golf après une blessure.": "pt-sp-173-ex2",
    "Ce matin, il y avait l'averse.": "pt-na-173-ex1",
    "Ce matin, il y avait le givre.": "pt-na-173-ex2",
    "Je révise le diplôme ce soir.": "pt-ed-173-ex1",
    "Je révise le résumé ce soir.": "pt-ed-173-ex2",
    "Pouvez-vous suivre le numéro de commande ?": "pt-de-173-ex1",
    "Pouvez-vous suivre le produit ?": "pt-de-173-ex2",
    "Tu peux répéter, s'il te plaît ?": "pt-qu-106-ex1",
    "Vous pouvez répéter ?": "pt-qu-106-ex2",
    "Troisièmement, c'est risqué.": "pt-op-098-ex1",
    "Troisièmement, il faut décider.": "pt-op-098-ex2",
    "Ça m'a marqué.": "pt-st-096-ex1",
    "Ça m'a vraiment marqué.": "pt-st-096-ex2",
    "J'essaierai d'être à l'heure.": "pt-so-100-ex1",
    "Je ferai de mon mieux pour être là.": "pt-so-100-ex2",
    "Je suis dubitatif sur cette solution.": "pt-wo-104-ex1",
    "Je suis un peu réservé sur ce point.": "pt-wo-104-ex2",
    "Je suis fière.": "pt-em-096-ex1",
    "Je suis fière de ce que tu as fait.": "pt-em-096-ex2",
    "Je voudrais une coupe.": "pt-sh-120-ex1",
    "Je voudrais couper mes cheveux.": "pt-sh-120-ex2",
    "J'ai besoin de soins.": "pt-he-107-ex1",
    "J'ai besoin de soins urgents.": "pt-he-107-ex2",
    "Où puis-je télécharger le formulaire ?": "pt-ph-103-ex1",
    "Le formulaire est en ligne ?": "pt-ph-103-ex2",
    "Pouvez-vous consulter le virement pour moi ?": "pt-bn-174-ex1",
    "Pouvez-vous consulter le découvert autorisé pour moi ?": "pt-bn-174-ex2",
    "Le devis pour la serrure est trop élevé.": "pt-ho-174-ex1",
    "Le devis pour la minuterie de l'escalier est trop élevé.": "pt-ho-174-ex2",
    "Je voudrais adopter le canari.": "pt-pa-174-ex1",
    "Je voudrais adopter la chèvre.": "pt-pa-174-ex2",
    "J'ai arrêté le volley-ball après une blessure.": "pt-sp-174-ex1",
    "J'ai arrêté l'aviron après une blessure.": "pt-sp-174-ex2",
    "Ce matin, il y avait la brise.": "pt-na-174-ex1",
    "Ce matin, il y avait la sécheresse.": "pt-na-174-ex2",
    "Je révise l'emploi du temps ce soir.": "pt-ed-174-ex1",
    "Je révise la copie ce soir.": "pt-ed-174-ex2",
    "Pouvez-vous suivre le délai ?": "pt-de-174-ex1",
    "Pouvez-vous suivre la boîte ?": "pt-de-174-ex2",
    "Tu peux écrire ça ?": "pt-qu-108-ex1",
    "Vous pouvez me l'écrire ?": "pt-qu-108-ex2",
    "Pour commencer, parlons du prix.": "pt-op-099-ex1",
    "Pour commencer, je voudrais un café.": "pt-op-099-ex2",
    "Ça m'a fait rire.": "pt-st-097-ex1",
    "Ça m'a bien fait rire.": "pt-st-097-ex2",
    "Je risque d'être un peu en retard.": "pt-so-101-ex1",
    "Je serai peut-être un peu en retard.": "pt-so-101-ex2",
    "Il faudrait approfondir cette question.": "pt-wo-105-ex1",
    "Il faudrait creuser ce point.": "pt-wo-105-ex2",
    "Je suis fier de mon travail.": "pt-em-097-ex1",
    "Je suis fier de cette équipe.": "pt-em-097-ex2",
    "Comme ça, c'est bien.": "pt-sh-123-ex1",
    "C'est parfait comme ça.": "pt-sh-123-ex2",
    "On m'a renversé.": "pt-he-108-ex1",
    "J'ai eu un accident.": "pt-he-108-ex2",
    "Je voudrais envoyer la photo.": "pt-ph-104-ex1",
    "Je voudrais envoyer le fichier.": "pt-ph-104-ex2",
    "Pouvez-vous consulter le prélèvement automatique pour moi ?": "pt-bn-175-ex1",
    "Pouvez-vous consulter la carte virtuelle pour moi ?": "pt-bn-175-ex2",
    "Le devis pour la fenêtre est trop élevé.": "pt-ho-175-ex1",
    "Le devis pour la porte d'entrée est trop élevé.": "pt-ho-175-ex2",
    "Je voudrais adopter le poney.": "pt-pa-175-ex1",
    "Je voudrais adopter l'âne.": "pt-pa-175-ex2",
    "J'ai arrêté le rugby après une blessure.": "pt-sp-175-ex1",
    "J'ai arrêté le skateboard après une blessure.": "pt-sp-175-ex2",
    "Ce matin, il y avait le gel.": "pt-na-175-ex1",
    "Ce matin, il y avait l'inondation.": "pt-na-175-ex2",
    "Je révise le devoir ce soir.": "pt-ed-175-ex1",
    "Je révise l'étudiant ce soir.": "pt-ed-175-ex2",
    "Pouvez-vous suivre le livreur ?": "pt-de-175-ex1",
    "Pouvez-vous suivre le sac ?": "pt-de-175-ex2",
    "Tu veux dire demain ?": "pt-qu-109-ex1",
    "Tu veux dire que tu refuses ?": "pt-qu-109-ex2",
    "Pour finir, je vous remercie.": "pt-op-100-ex1",
    "Pour finir, un dernier point.": "pt-op-100-ex2",
    "Ça m'a fait peur.": "pt-st-098-ex1",
    "Ça m'a fait très peur.": "pt-st-098-ex2",
    "Ne m'attends pas si je suis en retard.": "pt-so-102-ex1",
    "Commencez sans moi si je suis en retard.": "pt-so-102-ex2",
    "Je propose de repousser la décision.": "pt-wo-106-ex1",
    "Je propose de réfléchir ensemble.": "pt-wo-106-ex2",
    "J'ai honte.": "pt-em-099-ex1",
    "J'ai un peu honte.": "pt-em-099-ex2",
    "Je voudrais faire réparer ma montre.": "pt-sh-124-ex1",
    "Je voudrais faire réparer mon ordinateur.": "pt-sh-124-ex2",
    "Je ne peux pas bouger.": "pt-he-109-ex1",
    "Je ne sens plus mes jambes.": "pt-he-109-ex2",
    "Je n'arrive pas à envoyer la photo.": "pt-ph-105-ex1",
    "L'envoi a échoué.": "pt-ph-105-ex2",
    "Mon conseiller m'a recommandé la carte bancaire.": "pt-bn-181-ex1",
    "Mon conseiller m'a recommandé le code secret.": "pt-bn-181-ex2",
    "Je voudrais un devis pour la chaudière.": "pt-ho-181-ex1",
    "Je voudrais un devis pour le compteur d'électricité.": "pt-ho-181-ex2",
    "Tout le monde adore le chien.": "pt-pa-181-ex1",
    "Tout le monde adore le hamster.": "pt-pa-181-ex2",
    "Faire le football demande beaucoup d'énergie.": "pt-sp-181-ex1",
    "Faire le jogging demande beaucoup d'énergie.": "pt-sp-181-ex2",
    "L'été apporte souvent le soleil.": "pt-na-181-ex1",
    "L'été apporte souvent le brouillard.": "pt-na-181-ex2",
    "Est-ce que le groupe joue en acoustique ?": "sv-nightlife-83",
    "Est-ce que je peux venir chercher mon colis demain ?": "sv-post-84",
    "Le préavis se compte à partir de quand ?": "sv-rent-83",
    "Il faut laver les cheveux tous les combien ?": "sv-salon-82",
    "Est-ce que la file d'attente est longue ?": "sv-admin-83",
    "Je fais une allergie aux fruits de mer.": "sv-delivery-83",
    "Je me suis blessé au travail hier.": "sv-accident-81",
    "On fait un petit apéritif dans la cour vendredi.": "sv-neighbor-81",
    "Est-ce que vous avez prévenu les secours ?": "sv-kids-81",
    "Est-ce que le sable est chaud ?": "sv-beach-81",
    "Excusez-moi, je dois répondre à un appel urgent.": "sv3-business-081",
    "Je n'ai pas compris le diagnostic.": "sv3-vet-081",
    "Je voudrais arrêter, s'il vous plaît.": "sv3-spa-080",
    "On se retrouve au baptême du petit.": "sv3-wedding-079",
    "Je ne comprends pas la lecture.": "sv3-church-079",
    "Le trou dans le mur sera rebouché.": "sv3-moving-079",
    "Pouvez-vous changer les balais d'essuie-glace ?": "sv3-garage-078",
    "J'ai besoin d'une pause.": "sv3-dentist-076",
    "Combien de temps dure une boîte ?": "sv3-optician-076",
    "L'application plante quand je l'ouvre.": "sv3-sns-077",
    "On peut prendre une photo ?": "sv-nightlife-84",
    "Je n'ai pas reçu de code de retrait.": "sv-post-85",
    "Je dois rendre l'appartement propre ?": "sv-rent-84",
    "Je dois utiliser un après-shampoing ?": "sv-salon-83",
    "Je voudrais un numéro de ticket.": "sv-admin-84",
    "Est-ce qu'il y a des noix dans ce plat ?": "sv-delivery-84",
    "Mon employeur doit remplir une déclaration.": "sv-accident-82",
    "Vous voulez prendre un café chez moi ?": "sv-neighbor-82",
    "Je voudrais voir le directeur.": "sv-kids-82",
    "Est-ce qu'il y a de l'ombre sous les pins ?": "sv-beach-82",
    "Je dois partir à seize heures pour prendre mon avion.": "sv3-business-082",
    "Pouvez-vous expliquer plus simplement ?": "sv3-vet-082",
    "Y a-t-il des produits sans parfum ?": "sv3-spa-082",
    "Nous fêterons le prochain anniversaire ensemble.": "sv3-wedding-080",
    "Pouvez-vous m'expliquer la cérémonie ?": "sv3-church-080",
    "On met les cadres plus tard.": "sv3-moving-080",
    "Je voudrais acheter un bidon d'huile.": "sv3-garage-079",
    "On peut faire une pause ?": "sv3-dentist-077",
    "J'ai déchiré une lentille.": "sv3-optician-077",
    "Il faut mettre à jour l'application.": "sv3-sns-078",
    "Attention à mon verre, s'il vous plaît !": "sv-nightlife-85",
    "Pouvez-vous renvoyer le code par SMS ?": "sv-post-86",
    "Quand se fait l'état des lieux de sortie ?": "sv-rent-85",
    "Est-ce que vous faites aussi les sourcils ?": "sv-salon-84",
    "Il faut retirer un ticket à l'accueil ?": "sv-admin-85",
    "Est-ce que la soupe contient du lait ?": "sv-delivery-85",
    "Je voudrais déclarer un accident à l'école.": "sv-accident-83",
    "Je vous apporte une part de gâteau.": "sv-neighbor-83",
    "Est-ce que je peux écrire un mot au maître ?": "sv-kids-83",
    "Est-ce qu'on peut louer une barque ?": "sv-beach-83",
    "Pouvez-vous me déposer à mon hôtel en voiture ?": "sv3-business-083",
    "Est-ce que c'est sérieux, docteur ?": "sv3-vet-083",
    "Je voudrais un bracelet pour le casier.": "sv3-spa-083",
    "Joyeux anniversaire de mariage !": "sv3-wedding-081",
    "Pourquoi les gens se signent-ils ?": "sv3-church-081",
    "L'ampoule du couloir est grillée.": "sv3-moving-081",
    "Quelle huile il faut pour ce moteur ?": "sv3-garage-080",
    "La douleur est beaucoup moins forte maintenant.": "sv3-dentist-078",
    "Je voudrais une ordonnance renouvelée.": "sv3-optician-078",
    "Je vais changer ma photo de profil.": "sv3-sns-079",
    "Excusez-moi, vous m'avez bousculé.": "sv-nightlife-86",
    "Je voudrais envoyer un colis à l'étranger.": "sv-post-87",
    "Je voudrais récupérer la caution.": "sv-rent-86",
    "Est-ce que vous épilez les sourcils ?": "sv-salon-85",
    "Je voudrais payer une taxe de séjour.": "sv-admin-86",
    "Je voudrais une portion plus petite.": "sv-delivery-86",
    "Mon enfant est tombé du toboggan.": "sv-accident-84",
    "Vos fleurs sont magnifiques sur le balcon.": "sv-neighbor-84",
    "Mon enfant a oublié son manteau à l'école.": "sv-kids-84",
    "Combien coûte la sortie en mer ?": "sv-beach-84",
    "Le taxi arrivera dans dix minutes.": "sv3-business-084",
    "Il va guérir, vous pensez ?": "sv3-vet-084",
    "Est-ce que je dois laisser un pourboire ?": "sv3-spa-084",
    "Cinq ans déjà, félicitations !": "sv3-wedding-082",
    "Que veut dire ce symbole ?": "sv3-church-082",
    "Où est le tableau électrique ?": "sv3-moving-082",
    "Le niveau du liquide de frein est bas.": "sv3-garage-081",
    "À quelle heure fermez-vous ?": "sv3-dentist-079",
    "Je viens de loin, c'est possible aujourd'hui ?": "sv3-optician-079",
    "Cette photo de profil est ancienne.": "sv3-sns-080",
    "C'est ma tournée, qu'est-ce que vous prenez ?": "sv-nightlife-87",
    "Quels sont les documents à fournir pour l'international ?": "sv-post-88",
    "Le dépôt de garantie est rendu sous un mois ?": "sv-rent-87",
    "Une manucure, vous faites ?": "sv-salon-86",
    "Où est-ce que je peux payer la taxe ?": "sv-admin-87",
    "Je voudrais une portion pour deux.": "sv-delivery-87",
    "Il s'est coupé au bras sur le trottoir.": "sv-accident-85",
    "Je peux vous laisser un mot dans la boîte aux lettres ?": "sv-neighbor-85",
    "Est-ce que le cartable est dans le casier ?": "sv-kids-85",
    "Est-ce que la sortie est annulée si le vent se lève ?": "sv-beach-85",
    "J'ai laissé mes affaires à l'hôtel.": "sv3-business-085",
    "Combien de temps pour les résultats de l'analyse ?": "sv3-vet-085",
    "Le pourboire est déjà inclus dans le prix.": "sv3-spa-085",
    "Quand est le repas de famille ?": "sv3-wedding-083",
    "Le prêtre porte une aube blanche.": "sv3-church-083",
    "Le disjoncteur a sauté.": "sv3-moving-083",
    "La voiture tire à droite.": "sv3-garage-082",
    "Prenez-vous les urgences le week-end ?": "sv3-dentist-080",
    "Le magasin est-il ouvert le dimanche ?": "sv3-optician-080",
    "Qui est cette personne sur la photo ?": "sv3-sns-081",
    "Merci, c'était une super soirée !": "sv-nightlife-88",
    "Il faut une déclaration en douane ?": "sv-post-89",
    "Le propriétaire retient une somme sur la caution.": "sv-rent-88",
    "Est-ce que je peux avoir un rendez-vous tôt le matin ?": "sv-salon-87",
    "Je voudrais une preuve de paiement.": "sv-admin-88",
    "Est-ce que le plat est servi bien chaud ?": "sv-delivery-88",
    "La mairie est-elle responsable du trottoir abîmé ?": "sv-accident-86",
    "Est-ce que vous avez un chat ?": "sv-neighbor-86",
    "Est-ce qu'il y a des devoirs aujourd'hui ?": "sv-kids-86",
    "Est-ce que le bateau part à dix heures ?": "sv-beach-86",
    "Voici mon adresse électronique professionnelle.": "sv3-business-086",
    "Faut-il revenir pour un contrôle ?": "sv3-vet-086",
    "Je voudrais prendre rendez-vous pour vendredi.": "sv3-spa-086",
    "Faut-il apporter quelque chose ?": "sv3-wedding-084",
    "Les enfants portent des cierges.": "sv3-church-084",
    "Il faut appeler un électricien.": "sv3-moving-084",
    "Il faut faire un équilibrage des roues.": "sv3-garage-083",
    "Je dois annuler le rendez-vous prévu demain matin.": "sv3-dentist-081",
    "Je voudrais payer en plusieurs fois.": "sv3-optician-081",
    "Je peux reposter ta photo ?": "sv3-sns-082",
    "Je crois que j'ai trop bu, je vais rentrer.": "sv-nightlife-89",
    "Je voudrais remplir le formulaire de douane.": "sv-post-90",
    "Je ne suis pas d'accord avec cette retenue.": "sv-rent-89",
    "Vous êtes ouvert le lundi ?": "sv-salon-88",
    "Est-ce que je dois payer des frais de dossier ?": "sv-admin-89",
    "Le sac est percé, la sauce a coulé.": "sv-delivery-89",
    "J'ai glissé sur le sol mouillé du magasin.": "sv-accident-87",
    "Votre chat est entré chez moi par la fenêtre.": "sv-neighbor-87",
    "Vous pouvez m'expliquer ce qu'il a appris ?": "sv-kids-87",
    "Est-ce que vous louez des kayaks ?": "sv-beach-88",
    "Pouvez-vous m'ajouter à votre liste de diffusion ?": "sv3-business-087",
    "Je dois noter les heures des médicaments.": "sv3-vet-087",
    "Avez-vous un créneau le matin ?": "sv3-spa-087",
    "J'apporte un dessert maison.": "sv3-wedding-085",
    "La messe de minuit est très suivie.": "sv3-church-085",
    "Le radiateur ne chauffe pas.": "sv3-moving-085",
    "La géométrie est à régler.": "sv3-garage-084",
    "Puis-je déplacer le rendez-vous à jeudi ?": "sv3-dentist-082",
    "Est-ce que je peux régler par téléphone ?": "sv3-optician-082",
    "Donne-moi le crédit sur la photo.": "sv3-sns-083",
    "Vous pouvez m'appeler un taxi ?": "sv-nightlife-90",
    "Le colis contient un cadeau, faut-il le déclarer ?": "sv-post-91",
    "La cave est-elle incluse dans le bail ?": "sv-rent-90",
    "Je peux décaler mon rendez-vous à jeudi ?": "sv-salon-90",
    "Est-ce que la carte est payante ?": "sv-admin-90",
    "Le livreur a été très poli, merci de le saluer.": "sv-delivery-90",
    "Je voudrais signaler un dommage à la mairie.": "sv-accident-88",
    "Il a dormi sur mon canapé toute la matinée.": "sv-neighbor-88",
    "Est-ce que vous avez le planning de la semaine ?": "sv-kids-88",
    "Est-ce que le kayak est stable ?": "sv-beach-89",
    "Je vous tiendrai informé des prochaines étapes.": "sv3-business-088",
    "Est-ce que je peux le promener après la piqûre ?": "sv3-vet-088",
    "Est-ce que la réservation se fait en ligne ?": "sv3-spa-088",
    "Où met-on les manteaux ?": "sv3-wedding-086",
    "Il y a une crèche à Noël dans l'église.": "sv3-church-086",
    "La fenêtre ferme mal.": "sv3-moving-086",
    "La voiture a eu un choc à l'avant.": "sv3-garage-085",
    "Êtes-vous ouvert le samedi matin ?": "sv3-dentist-083",
    "Avez-vous un service de livraison à domicile ?": "sv3-optician-083",
    "Le cadre est parfait pour une story.": "sv3-sns-084",
    "Où est la sortie, s'il vous plaît ?": "sv-nightlife-91",
    "Est-ce que ce produit est soumis à des droits ?": "sv-post-92",
    "Est-ce que je peux installer une étagère ?": "sv-rent-91",
    "Je voudrais annuler mon rendez-vous de demain.": "sv-salon-91",
    "Je n'ai pas reçu de réponse depuis deux mois.": "sv-admin-91",
    "Est-ce que je peux commander pour demain ?": "sv-delivery-91",
    "Un arbre est tombé sur le toit.": "sv-accident-89",
    "Je vous ramène votre chat maintenant.": "sv-neighbor-89",
    "Est-ce que la sortie scolaire de demain est maintenue ?": "sv-kids-89",
    "Est-ce que la sortie dure une heure ?": "sv-beach-90",
    "Les prochaines étapes sont simples.": "sv3-business-089",
    "Il doit rester au calme combien de temps ?": "sv3-vet-089",
    "Je vous confirme par téléphone demain matin.": "sv3-spa-089",
    "Le vestiaire est à l'entrée.": "sv3-wedding-087",
    "Je voudrais inscrire mon enfant au catéchisme.": "sv3-church-087",
    "Le voisin est venu nous prêter une perceuse.": "sv3-moving-087",
    "L'airbag s'est déclenché.": "sv3-garage-086",
    "Y a-t-il du stationnement près du cabinet ?": "sv3-dentist-084",
    "Je peux faire une photo de mes lunettes ?": "sv3-optician-084",
    "Poste la photo après le dîner.": "sv3-sns-085",
    "Vous avez une terrasse chauffée ?": "sv-nightlife-92",
    "Je voudrais envoyer une lettre recommandée avec avis.": "sv-post-93",
    "Est-ce que je peux peindre les murs ?": "sv-rent-92",
    "Je suis désolé, je vais être en retard.": "sv-salon-92",
    "Je voudrais faire appel d'une décision.": "sv-admin-92",
    "Est-ce que je peux être livré à une autre adresse ?": "sv-delivery-92",
    "La tempête a cassé les tuiles.": "sv-accident-90",
    "Est-ce que vous déménagez bientôt ?": "sv-neighbor-90",
    "Il faut signer l'autorisation de sortie ?": "sv-kids-90",
    "Est-ce que les enfants peuvent monter à bord ?": "sv-beach-91",
    "Nous devons fixer une date pour le lancement.": "sv3-business-090",
    "Mon chien est très stressé chez le vétérinaire.": "sv3-vet-090",
    "Ma peau est rouge après le massage.": "sv3-spa-090",
    "Je ne trouve pas ma place.": "sv3-wedding-088",
    "Le secrétariat est ouvert de neuf heures à midi.": "sv3-church-088",
    "On perce un trou pour le rideau.": "sv3-moving-088",
    "Faut-il déclarer l'accident à l'assurance ?": "sv3-garage-087",
    "Combien coûte une consultation ?": "sv3-dentist-085",
    "Combien de temps pour un examen de la vue ?": "sv3-optician-085",
    "On fait une vidéo ensemble ?": "sv3-sns-086",
    "Est-ce qu'on peut commander sans réserver ?": "sv-nightlife-93",
    "Le délai pour l'outre-mer est de combien de temps ?": "sv-post-94",
    "Y a-t-il des voisins bruyants dans l'immeuble ?": "sv-rent-93",
    "Je voudrais retoucher la coupe.": "sv-salon-93",
    "Je voudrais écrire une lettre de recours.": "sv-admin-93",
    "Je voudrais changer l'adresse de livraison.": "sv-delivery-93",
    "Il y a eu une inondation dans la cave.": "sv-accident-91",
    "On n'a pas de nouvelles de la voisine du deuxième.": "sv-neighbor-91",
    "Mon enfant ne va pas au pique-nique demain.": "sv-kids-91",
    "Est-ce que je peux apporter mon appareil photo ?": "sv-beach-92",
    "Le lancement est prévu au mois de mars.": "sv3-business-091",
    "Merci d'avoir été si doux avec lui.": "sv3-vet-091",
    "C'est un peu chaud, vous pouvez baisser ?": "sv3-spa-091",
    "Puis-je changer de table ?": "sv3-wedding-089",
    "Puis-je laisser un message au prêtre ?": "sv3-church-089",
    "Le premier soir, on a mangé par terre.": "sv3-moving-089",
    "Le garagiste peut-il venir remorquer la voiture ?": "sv3-garage-088",
    "Acceptez-vous les cartes bancaires ?": "sv3-dentist-086",
    "Le test est-il remboursé ?": "sv3-optician-086",
    "Je n'ai plus de données mobiles.": "sv3-sns-087",
    "La table de quatre, elle est libre ?": "sv-nightlife-94",
    "Est-ce que ma lettre arrivera avant Noël ?": "sv-post-95",
    "Où jette-t-on les ordures dans cet immeuble ?": "sv-rent-94",
    "Ma coloration a viré au vert.": "sv-salon-94",
    "Où puis-je trouver cet imprimé ?": "sv-admin-94",
    "Je voudrais retirer un article de ma commande.": "sv-delivery-94",
    "Je voudrais faire une déclaration de dégâts d'eau.": "sv-accident-92",
    "Est-ce que vous avez sa clé de secours ?": "sv-neighbor-92",
    "Est-ce que je peux l'inscrire au centre de loisirs ?": "sv-kids-92",
    "Le coucher de soleil est à quelle heure ?": "sv-beach-93",
    "C'est un projet ambitieux mais réalisable.": "sv3-business-092",
    "Je vous rappelle demain si ça ne va pas mieux.": "sv3-vet-092",
    "Je voudrais un thé aux herbes à la fin.": "sv3-spa-092",
    "Le marié remercie tout le monde.": "sv3-wedding-090",
    "Le prêtre vous rappellera demain.": "sv3-church-090",
    "Les cartons vides s'empilent dans le couloir.": "sv3-moving-090",
    "La dépanneuse arrive dans une heure.": "sv3-garage-089",
    "Pouvez-vous m'écrire le montant ?": "sv3-dentist-087",
    "Je vois mieux avec les nouveaux verres.": "sv3-optician-087",
    "Le partage de connexion est activé.": "sv3-sns-088",
    "On peut avoir un seau à glace pour la bouteille ?": "sv-nightlife-95",
    "Je voudrais récupérer un courrier en poste restante.": "sv-post-96",
    "Le code de la porte d'entrée a changé ?": "sv-rent-95",
    "La perm n'a pas pris comme prévu.": "sv-salon-95",
    "Pouvez-vous imprimer ce document pour moi ?": "sv-admin-95",
    "Est-ce que la commande a été validée ?": "sv-delivery-95",
    "Mon vélo a été volé hier soir.": "sv-accident-93",
    "Il faut appeler les pompiers si elle ne répond pas.": "sv-neighbor-93",
    "Est-ce qu'il y a une piscine pour les enfants ?": "sv-kids-93",
    "C'est un endroit connu pour le coucher de soleil ?": "sv-beach-94",
    "Nous avons besoin de quelques jours pour réfléchir.": "sv3-business-093",
    "Voici son passeport pour animaux.": "sv3-vet-093",
    "Le parfum de la salle est très doux.": "sv3-spa-093",
    "Un petit mot pour les mariés ?": "sv3-wedding-091",
    "Est-ce que la messe est retransmise en ligne ?": "sv3-church-091",
    "On s'habitue vite au nouveau quartier.": "sv3-moving-091",
    "Combien coûte le remorquage ?": "sv3-garage-090",
    "Je voudrais une facture pour l'assurance.": "sv3-dentist-088",
    "C'est parfait, je prends cette monture.": "sv3-optician-088",
    "Je te partage le lien du restaurant.": "sv3-sns-089",
    "Vous servez des tapas jusqu'à minuit ?": "sv-nightlife-96",
    "Je voudrais acheter un emballage prépayé.": "sv-post-97",
    "Le parking est-il compris dans le loyer ?": "sv-rent-96",
    "Je voudrais un rendez-vous de retouche.": "sv-salon-96",
    "Je voudrais faire signer ce document.": "sv-admin-96",
    "Le paiement est passé deux fois.": "sv-delivery-96",
    "Je voudrais déclarer le vol de mon vélo.": "sv-accident-94",
    "Les pompiers sont passés pour une fuite d'eau.": "sv-neighbor-94",
    "Est-ce que le maître-nageur est présent ?": "sv-kids-94",
    "Est-ce que la côte est dangereuse par temps de houle ?": "sv-beach-95",
    "Votre proposition est très intéressante.": "sv3-business-094",
    "Je voudrais des conseils pour le voyage en avion.": "sv3-vet-094",
    "Je voudrais essayer le sauna finlandais.": "sv3-spa-094",
    "Écrivez un message dans le livre d'or.": "sv3-wedding-092",
    "Le lien est sur le site de la paroisse.": "sv3-church-092",
    "Le marché est juste au coin de la rue.": "sv3-moving-092",
    "La voiture est immobilisée sur le parking.": "sv3-garage-091",
    "Voici ma carte de mutuelle.": "sv3-dentist-089",
    "Merci pour vos conseils.": "sv3-optician-089",
    "C'est le meilleur endroit pour une photo.": "sv3-sns-090",
    "Est-ce qu'il y a un bouchon si on apporte une bouteille ?": "sv-nightlife-97",
    "Est-ce que vous vendez des cartes postales ?": "sv-post-98",
    "Je voudrais un reçu pour le loyer de ce mois.": "sv-rent-97",
    "Vous faites des soins du cuir chevelu ?": "sv-salon-97",
    "Est-ce que ce document doit être légalisé ?": "sv-admin-97",
    "Je voudrais être remboursé du double paiement.": "sv-delivery-97",
    "Où se trouve le commissariat du quartier ?": "sv-accident-95",
    "Merci pour votre aide avec les courses.": "sv-neighbor-95",
    "Est-ce que les enfants doivent savoir nager ?": "sv-kids-95",
    "Est-ce qu'il y a un sentier côtier ?": "sv-beach-96",
    "Malheureusement, nos prix ne sont pas négociables.": "sv3-business-095",
    "Mon chien a la diarrhée depuis deux jours.": "sv3-vet-095",
    "Y a-t-il un sauna aromatique ?": "sv3-spa-095",
    "Voici le livre d'or.": "sv3-wedding-093",
    "Nous organisons une collecte pour les familles.": "sv3-church-093",
    "L'école est à dix minutes à pied.": "sv3-moving-093",
    "Puis-je laisser la voiture toute la semaine ?": "sv3-garage-092",
    "Est-ce que ce soin est remboursé ?": "sv3-dentist-090",
    "Je reviendrai chercher les lunettes jeudi.": "sv3-optician-090",
    "Le coucher du soleil sera magnifique en photo.": "sv3-sns-091",
    "Je peux avoir un cendrier, s'il vous plaît ?": "sv-nightlife-98",
    "Je peux laisser ce colis ici jusqu'à vendredi ?": "sv-post-99",
    "Je voudrais renouveler le bail pour un an.": "sv-rent-98",
    "Est-ce que vous vendez des bons cadeaux ?": "sv-salon-98",
    "Est-ce que vous acceptez une copie numérique ?": "sv-admin-98",
    "Je voudrais un contact pour réclamer.": "sv-delivery-98",
    "J'ai une preuve d'achat et le numéro de cadre.": "sv-accident-96",
    "Je vous remercie d'avoir signé pour le colis.": "sv-neighbor-96",
    "Ma fille a peur de l'eau.": "sv-kids-96",
    "Est-ce que je peux me promener pieds nus ?": "sv-beach-97",
    "Nous pouvons offrir trois mois de maintenance.": "sv3-business-096",
    "Mon chat éternue et a le nez qui coule.": "sv3-vet-096",
    "Combien de personnes peuvent entrer dans le sauna ?": "sv3-spa-096",
    "La cérémonie civile est terminée.": "sv3-wedding-094",
    "Y a-t-il une réunion de prière ce soir ?": "sv3-church-094",
    "Le bus passe devant l'immeuble.": "sv3-moving-094",
    "Voici la carte grise.": "sv3-garage-093",
    "Le médecin m'a adressé à vous.": "sv3-dentist-091",
    "Je porte des lunettes depuis l'enfance.": "sv3-optician-091",
    "Je vais mettre cette photo en fond d'écran.": "sv3-sns-092",
    "Je voudrais une table au calme, si possible.": "sv-nightlife-99",
    "Merci, je n'ai plus rien à envoyer.": "sv-post-100",
    "Merci, je vais réfléchir avant de répondre.": "sv-rent-99",
    "Je voudrais offrir un bon cadeau à ma mère.": "sv-salon-99",
    "Je voudrais prendre un rendez-vous plus tôt.": "sv-admin-99",
    "Pouvez-vous m'envoyer la carte du restaurant ?": "sv-delivery-99",
    "L'assurance couvre-t-elle le vol ?": "sv-accident-97",
    "Bon courage pour les travaux.": "sv-neighbor-97",
    "Est-ce que vous avez un maillot de rechange ?": "sv-kids-97",
    "Est-ce que le sable est fin ?": "sv-beach-98",
    "Ce prix reste valable jusqu'à la fin du mois.": "sv3-business-097",
    "Il a la peau irritée sous le ventre.": "sv3-vet-097",
    "Je vous remercie pour ce moment de détente.": "sv3-spa-097",
    "Tous les invités sont dans le jardin.": "sv3-wedding-095",
    "La communauté coréenne se réunit le samedi.": "sv3-church-095",
    "Je vous enverrai la nouvelle adresse.": "sv3-moving-095",
    "L'assurance est à mon nom.": "sv3-garage-094",
    "Voici la lettre de mon médecin.": "sv3-dentist-092",
    "Mes yeux fatiguent devant l'écran.": "sv3-optician-092",
    "Envoie-moi la photo en pièce jointe.": "sv3-sns-093",
    "Vous avez une carte de fidélité ?": "sv-nightlife-100",
    "Est-ce que l'eau chaude est incluse dans les charges ?": "sv-rent-100",
    "Merci, à la prochaine fois.": "sv-salon-100",
    "Merci de votre aide, bonne journée.": "sv-admin-100",
    "Merci, la commande était parfaite.": "sv-delivery-100",
    "Y a-t-il une garantie bris de glace ?": "sv-accident-98",
    "Passez une bonne soirée et bonne nuit.": "sv-neighbor-98",
    "Est-ce que les enfants peuvent jouer sur la plage ?": "sv-kids-98",
    "On a passé une journée magnifique, merci.": "sv-beach-99",
    "Je vous remercie pour votre confiance.": "sv3-business-098",
    "Le vétérinaire peut-il venir à domicile ?": "sv3-vet-098",
    "À quelle heure doit-on libérer le casier ?": "sv3-spa-098",
    "Le temps était parfait pour un mariage.": "sv3-wedding-096",
    "Je voudrais participer à l'aide aux démunis.": "sv3-church-096",
    "Voici mon nouveau numéro.": "sv3-moving-096",
    "Pouvez-vous me rappeler quand c'est prêt ?": "sv3-garage-095",
    "Je voudrais un rendez-vous pour un contrôle annuel.": "sv3-dentist-093",
    "Je voudrais des verres plus légers.": "sv3-optician-093",
    "La photo est un peu floue, tu peux la refaire ?": "sv3-sns-094",
    "Je serais rassuré d'avoir une assistance.": "sv-accident-99",
    "À bientôt, n'hésitez pas à frapper.": "sv-neighbor-99",
    "Attention, la mer est agitée aujourd'hui.": "sv-kids-99",
    "Bon bain de soleil, et attention aux coups de soleil !": "sv-beach-100",
    "Au plaisir de travailler avec vous.": "sv3-business-099",
    "Je voudrais faire vacciner mon chiot.": "sv3-vet-099",
    "Le spa propose-t-il un forfait couple ?": "sv3-spa-099",
    "La soirée se termine par un feu d'artifice.": "sv3-wedding-097",
    "L'église organise une soupe populaire.": "sv3-church-097",
    "On pend la crémaillère samedi soir.": "sv3-moving-097",
    "Je viendrai chercher la voiture vendredi.": "sv3-garage-096",
    "Mes enfants doivent aussi venir.": "sv3-dentist-094",
    "Le reflet sur l'écran me gêne.": "sv3-optician-094",
    "Merci, elle est superbe !": "sv3-sns-095",
    "Merci, je vais appeler mon assureur tout de suite.": "sv-accident-100",
    "Est-ce que vous pouvez fermer les volets du hall ce soir ?": "sv-neighbor-100",
    "Merci, je ne sais pas ce que j'aurais fait sans vous.": "sv-kids-100",
    "Tout est prêt pour la signature.": "sv3-business-100",
    "Mon chat est castré et identifié.": "sv3-vet-100",
    "Je voudrais offrir un bon cadeau de quatre-vingt-dix minutes.": "sv3-spa-100",
    "Merci encore, tout était parfait.": "sv3-wedding-098",
    "Merci pour votre accueil chaleureux.": "sv3-church-098",
    "Les murs sont encore humides après la peinture.": "sv3-moving-098",
    "Est-ce que le devis est définitif ?": "sv3-garage-097",
    "Le dentiste a été très rassurant.": "sv3-dentist-095",
    "Pouvez-vous vérifier la correction actuelle ?": "sv3-optician-095",
    "La photo est trop claire, tu peux baisser la luminosité ?": "sv3-sns-096",
    "Le maire peut-il célébrer le mariage un samedi ?": "sv3-wedding-099",
    "C'était très impressionnant.": "sv3-church-099",
    "Le frigo doit reposer deux heures avant de l'allumer.": "sv3-moving-099",
    "Pouvez-vous vérifier les niveaux avant le départ ?": "sv3-garage-098",
    "Tout s'est bien passé.": "sv3-dentist-096",
    "J'ai perdu une vis de la monture.": "sv3-optician-096",
    "On peut faire un montage avec trois photos ?": "sv3-sns-097",
    "Les alliances sont-elles en or blanc ?": "sv3-wedding-100",
    "Je reviendrai dimanche prochain.": "sv3-church-100",
    "Voici les clés de la nouvelle adresse.": "sv3-moving-100",
    "Merci, elle roule comme neuve.": "sv3-garage-099",
    "Merci pour votre patience.": "sv3-dentist-097",
    "Le caoutchouc des branches est usé.": "sv3-optician-097",
    "Je vais changer la légende de ma photo.": "sv3-sns-098",
    "Le garagiste a commandé la pièce hier.": "sv3-garage-100",
    "Je recommanderai votre cabinet.": "sv3-dentist-098",
    "Avez-vous des lunettes de protection ?": "sv3-optician-098",
    "Les commentaires sont désactivés sur cette page.": "sv3-sns-099",
    "Le dentiste m'a fait un détartrage complet.": "sv3-dentist-099",
    "Je voudrais un étui rigide.": "sv3-optician-099",
    "Ma vidéo a eu beaucoup de vues.": "sv3-sns-100",
    "Mes dents du bas sont très serrées.": "sv3-dentist-100",
    "Combien coûte le changement de verres seulement ?": "sv3-optician-100",
    "J'aime bien la façon dont tu ris.": "rz-cute-03",
    "Avec toi, même la file d'attente est amusante.": "rz-cute-04",
    "Tu as des yeux magnifiques.": "rz-cute-05",
    "T'es encore plus beau quand tu souris.": "rz-cute-06",
    "Je me sens mieux rien qu'en te voyant.": "rz-cute-07",
    "Ton accent est adorable.": "rz-cute-08",
    "Le café a meilleur goût avec toi.": "rz-cute-09",
    "Tu es si gentil avec tout le monde.": "rz-cute-10",
    "Je peux t'offrir un verre ?": "rz-smooth-03",
    "Tu connais un bon resto dans le coin ?": "rz-smooth-04",
    "C'est fou ce qu'on se ressemble.": "rz-smooth-05",
    "On devrait finir cette conversation autour d'un verre.": "rz-smooth-06",
    "Je peux avoir ton numéro ?": "rz-smooth-07",
    "Tu fais quoi vendredi soir ?": "rz-smooth-08",
    "J'aime bien ton style.": "rz-smooth-09",
    "Permettez-moi de vous dire que vous êtes très élégant.": "rz-classy-03",
    "C'est rare de tomber sur quelqu'un d'aussi intéressant.": "rz-classy-04",
    "Je serais ravi de vous revoir.": "rz-classy-05",
    "Votre sourire est votre plus belle qualité.": "rz-classy-06",
    "J'admire votre passion pour ce que vous faites.": "rz-classy-07",
    "Ce fut un réel plaisir de faire votre connaissance.": "rz-classy-08",
    "Vous avez un goût sûr.": "rz-classy-09",
    "Je vous souhaite une très belle soirée, à bientôt.": "rz-classy-10",
    "C'est à qui ?": "pt-qu-110-ex1",
    "C'est à qui, ce manteau ?": "pt-qu-110-ex2",
    "En conclusion, c'est faisable.": "pt-op-101-ex1",
    "En conclusion, je suis pour.": "pt-op-101-ex2",
    "J'étais content.": "pt-st-099-ex1",
    "J'étais très content.": "pt-st-099-ex2",
    "Appelle-moi quand tu arrives.": "pt-so-103-ex1",
    "Téléphone-moi quand tu pars.": "pt-so-103-ex2",
    "Je suggère de commencer par le budget.": "pt-wo-107-ex1",
    "Je suggère de demander un devis.": "pt-wo-107-ex2",
    "J'ai honte de mon erreur.": "pt-em-100-ex1",
    "J'ai honte de ce que j'ai dit.": "pt-em-100-ex2",
    "Pouvez-vous réparer cette chaussure ?": "pt-sh-125-ex1",
    "Pouvez-vous réparer mon vélo ?": "pt-sh-125-ex2",
    "Quelqu'un peut m'aider ?": "pt-he-111-ex1",
    "Est-ce que quelqu'un peut m'aider ?": "pt-he-111-ex2",
    "Le fichier est trop lourd.": "pt-ph-106-ex1",
    "Le fichier dépasse la limite.": "pt-ph-106-ex2",
    "Mon conseiller m'a recommandé le compte courant.": "pt-bn-182-ex1",
    "Mon conseiller m'a recommandé l'application bancaire.": "pt-bn-182-ex2",
    "Je voudrais un devis pour le radiateur.": "pt-ho-182-ex1",
    "Je voudrais un devis pour le ballon d'eau chaude.": "pt-ho-182-ex2",
    "Tout le monde adore le chat.": "pt-pa-182-ex1",
    "Tout le monde adore la tortue.": "pt-pa-182-ex2",
    "Faire le tennis demande beaucoup d'énergie.": "pt-sp-182-ex1",
    "Faire le yoga demande beaucoup d'énergie.": "pt-sp-182-ex2",
    "L'été apporte souvent la pluie.": "pt-na-182-ex1",
    "L'été apporte souvent la chaleur.": "pt-na-182-ex2",
    "Le professeur explique le cours deux fois.": "pt-ed-181-ex1",
    "Le professeur explique le dictionnaire deux fois.": "pt-ed-181-ex2",
    "Je voudrais annuler le colis.": "pt-de-181-ex1",
    "Je voudrais annuler le point relais.": "pt-de-181-ex2",
    "C'est pour toi ?": "pt-qu-112-ex1",
    "C'est pour moi ?": "pt-qu-112-ex2",
    "En résumé, c'est une bonne affaire.": "pt-op-102-ex1",
    "En résumé, rien ne change.": "pt-op-102-ex2",
    "J'étais triste.": "pt-st-100-ex1",
    "J'étais vraiment triste.": "pt-st-100-ex2",
    "Envoie-moi un message quand tu arrives.": "pt-so-104-ex1",
    "Dis-moi quand tu pars.": "pt-so-104-ex2",
    "Nous pourrions en discuter la semaine prochaine.": "pt-wo-108-ex1",
    "Nous pourrions partager les tâches.": "pt-wo-108-ex2",
    "Je suis gêné.": "pt-em-101-ex1",
    "Je suis un peu gêné.": "pt-em-101-ex2",
    "C'est cassé.": "pt-sh-126-ex1",
    "Ça ne fonctionne plus.": "pt-sh-126-ex2",
    "Je me sens beaucoup mieux.": "pt-he-114-ex1",
    "Je me sens mieux qu'hier.": "pt-he-114-ex2",
    "Quel format faut-il ?": "pt-ph-107-ex1",
    "Le fichier doit être en PDF ?": "pt-ph-107-ex2",
    "Mon conseiller m'a recommandé le compte épargne.": "pt-bn-183-ex1",
    "Mon conseiller m'a recommandé le plafond de paiement.": "pt-bn-183-ex2",
    "Je voudrais un devis pour la plomberie.": "pt-ho-183-ex1",
    "Je voudrais un devis pour l'ascenseur.": "pt-ho-183-ex2",
    "Tout le monde adore le chiot.": "pt-pa-183-ex1",
    "Tout le monde adore l'oiseau.": "pt-pa-183-ex2",
    "Faire le basket-ball demande beaucoup d'énergie.": "pt-sp-183-ex1",
    "Faire la musculation demande beaucoup d'énergie.": "pt-sp-183-ex2",
    "L'été apporte souvent le vent.": "pt-na-183-ex1",
    "L'été apporte souvent le froid.": "pt-na-183-ex2",
    "Le professeur explique l'examen deux fois.": "pt-ed-182-ex1",
    "Le professeur explique la bibliothèque deux fois.": "pt-ed-182-ex2",
    "Je voudrais annuler la commande.": "pt-de-182-ex1",
    "Je voudrais annuler le carton.": "pt-de-182-ex2",
    "Tu restes ?": "pt-qu-114-ex1",
    "Tu restes dîner ?": "pt-qu-114-ex2",
    "Pour résumer, on attend.": "pt-op-103-ex1",
    "Pour résumer, c'est non.": "pt-op-103-ex2",
    "J'étais fatigué.": "pt-st-101-ex1",
    "J'étais épuisé.": "pt-st-101-ex2",
    "Tu me dis si tu viens ?": "pt-so-105-ex1",
    "Tu me confirmes ta présence ?": "pt-so-105-ex2",
    "Il serait judicieux de revoir le délai.": "pt-wo-109-ex1",
    "Il serait judicieux de prévenir le client.": "pt-wo-109-ex2",
    "Je suis gênée.": "pt-em-102-ex1",
    "Je suis très gênée.": "pt-em-102-ex2",
    "Je peux le récupérer demain ?": "pt-sh-129-ex1",
    "Je peux le récupérer ce soir ?": "pt-sh-129-ex2",
    "Je vais guérir ?": "pt-he-115-ex1",
    "C'est grave ?": "pt-he-115-ex2",
    "Je vous l'envoie en PDF.": "pt-ph-108-ex1",
    "Je vous l'envoie en pièce jointe.": "pt-ph-108-ex2",
    "Mon conseiller m'a recommandé le virement.": "pt-bn-184-ex1",
    "Mon conseiller m'a recommandé le découvert autorisé.": "pt-bn-184-ex2",
    "Je voudrais un devis pour la serrure.": "pt-ho-184-ex1",
    "Je voudrais un devis pour la minuterie de l'escalier.": "pt-ho-184-ex2",
    "Tout le monde adore le chaton.": "pt-pa-184-ex1",
    "Tout le monde adore le poisson rouge.": "pt-pa-184-ex2",
    "Faire la natation demande beaucoup d'énergie.": "pt-sp-184-ex1",
    "Faire la randonnée demande beaucoup d'énergie.": "pt-sp-184-ex2",
    "L'été apporte souvent la neige.": "pt-na-184-ex1",
    "L'été apporte souvent la grêle.": "pt-na-184-ex2",
    "Le professeur explique la leçon deux fois.": "pt-ed-183-ex1",
    "Le professeur explique le tableau deux fois.": "pt-ed-183-ex2",
    "Je voudrais annuler la livraison.": "pt-de-183-ex1",
    "Je voudrais annuler le bon de livraison.": "pt-de-183-ex2",
    "Tu sors ce soir ?": "pt-qu-115-ex1",
    "Vous sortez ce soir ?": "pt-qu-115-ex2",
    "En bref, c'est trop cher.": "pt-op-104-ex1",
    "En bref, on y va.": "pt-op-104-ex2",
    "J'étais surpris.": "pt-st-102-ex1",
    "J'étais très surpris.": "pt-st-102-ex2",
    "Tu me confirmeras ?": "pt-so-106-ex1",
    "Vous me confirmerez ?": "pt-so-106-ex2",
    "Il est indispensable de vérifier les chiffres.": "pt-wo-110-ex1",
    "Il est indispensable de signer le contrat.": "pt-wo-110-ex2",
    "Ça me gêne.": "pt-em-103-ex1",
    "Ça me gêne un peu de demander.": "pt-em-103-ex2",
    "Je reviens le chercher demain.": "pt-sh-130-ex1",
    "Je passe le prendre ce soir.": "pt-sh-130-ex2",
    "Donnez-moi un arrêt de travail.": "pt-he-121-ex1",
    "Pouvez-vous me faire un arrêt ?": "pt-he-121-ex2",
    "Je voudrais partager la photo.": "pt-ph-109-ex1",
    "Je voudrais partager le lien.": "pt-ph-109-ex2",
    "Mon conseiller m'a recommandé le prélèvement automatique.": "pt-bn-185-ex1",
    "Mon conseiller m'a recommandé la carte virtuelle.": "pt-bn-185-ex2",
    "Je voudrais un devis pour la fenêtre.": "pt-ho-185-ex1",
    "Je voudrais un devis pour la porte d'entrée.": "pt-ho-185-ex2",
    "Tout le monde adore le lapin.": "pt-pa-185-ex1",
    "Tout le monde adore la perruche.": "pt-pa-185-ex2",
    "Faire le vélo demande beaucoup d'énergie.": "pt-sp-185-ex1",
    "Faire la danse demande beaucoup d'énergie.": "pt-sp-185-ex2",
    "L'été apporte souvent l'orage.": "pt-na-185-ex1",
    "L'été apporte souvent la tempête.": "pt-na-185-ex2",
    "Le professeur explique le manuel deux fois.": "pt-ed-184-ex1",
    "Le professeur explique l'ordinateur deux fois.": "pt-ed-184-ex2",
    "Je voudrais annuler l'étiquette.": "pt-de-184-ex1",
    "Je voudrais annuler la facture.": "pt-de-184-ex2",
    "Tu fais quoi plus tard ?": "pt-qu-116-ex1",
    "Tu fais quoi après ?": "pt-qu-116-ex2",
    "Bref, ça ne m'intéresse pas.": "pt-op-105-ex1",
    "Bref, on verra.": "pt-op-105-ex2",
    "J'étais choqué.": "pt-st-103-ex1",
    "J'étais vraiment choqué.": "pt-st-103-ex2",
    "C'est noté !": "pt-so-107-ex1",
    "C'est noté pour samedi.": "pt-so-107-ex2",
    "Nous devons finir avant vendredi.": "pt-wo-111-ex1",
    "Nous devons prévenir le client.": "pt-wo-111-ex2",
    "Je suis jaloux.": "pt-em-104-ex1",
    "Je suis un peu jaloux.": "pt-em-104-ex2",
    "Y a-t-il une garantie ?": "pt-sh-131-ex1",
    "C'est garanti combien de temps ?": "pt-sh-131-ex2",
    "J'ai besoin d'un certificat médical.": "pt-he-122-ex1",
    "Pouvez-vous me faire un certificat ?": "pt-he-122-ex2",
    "Comment partager le lien ?": "pt-ph-110-ex1",
    "Où est le bouton partager ?": "pt-ph-110-ex2",
    "Pouvez-vous activer la carte bancaire pour moi ?": "pt-bn-191-ex1",
    "Pouvez-vous activer le code secret pour moi ?": "pt-bn-191-ex2",
    "Nous devons remplacer la chaudière avant la signature du bail.": "pt-ho-191-ex1",
    "Nous devons remplacer le compteur d'électricité avant la signature du bail.": "pt-ho-191-ex2",
    "Tout le monde adore le furet.": "pt-pa-191-ex1",
    "Tout le monde adore la poule.": "pt-pa-191-ex2",
    "Faire le ski demande beaucoup d'énergie.": "pt-sp-191-ex1",
    "Faire la boxe demande beaucoup d'énergie.": "pt-sp-191-ex2",
    "L'été apporte souvent le verglas.": "pt-na-191-ex1",
    "L'été apporte souvent l'arc-en-ciel.": "pt-na-191-ex2",
    "Le professeur explique le cahier deux fois.": "pt-ed-185-ex1",
    "Le professeur explique la bibliographie deux fois.": "pt-ed-185-ex2",
    "Je voudrais annuler le suivi.": "pt-de-185-ex1",
    "Je voudrais annuler le remboursement.": "pt-de-185-ex2",
    "On se voit quand ?": "pt-qu-117-ex1",
    "On se voit où ?": "pt-qu-117-ex2",
    "En fait, je ne peux pas venir.": "pt-op-106-ex1",
    "En fait, c'est simple.": "pt-op-106-ex2",
    "Je n'y croyais pas.": "pt-st-104-ex1",
    "Je n'y croyais pas du tout.": "pt-st-104-ex2",
    "C'est dans mes cordes.": "pt-so-108-ex1",
    "C'est dans mes cordes, avec plaisir.": "pt-so-108-ex2",
    "Nous sommes tenus de respecter le délai.": "pt-wo-112-ex1",
    "Nous sommes tenus de vous informer.": "pt-wo-112-ex2",
    "Je suis jalouse.": "pt-em-105-ex1",
    "Je suis jalouse de toi.": "pt-em-105-ex2",
    "C'est encore sous garantie.": "pt-sh-132-ex1",
    "La garantie est de deux ans.": "pt-sh-132-ex2",
    "Je viens chercher des antibiotiques.": "pt-he-125-ex1",
    "Je viens chercher mon ordonnance.": "pt-he-125-ex2",
    "Je voudrais publier la photo.": "pt-ph-111-ex1",
    "Je voudrais publier une vidéo.": "pt-ph-111-ex2",
    "Pouvez-vous activer le compte courant pour moi ?": "pt-bn-192-ex1",
    "Pouvez-vous activer l'application bancaire pour moi ?": "pt-bn-192-ex2",
    "Nous devons remplacer le radiateur avant la signature du bail.": "pt-ho-192-ex1",
    "Nous devons remplacer le ballon d'eau chaude avant la signature du bail.": "pt-ho-192-ex2",
    "Tout le monde adore le cochon d'Inde.": "pt-pa-192-ex1",
    "Tout le monde adore le canard.": "pt-pa-192-ex2",
    "Faire l'escalade demande beaucoup d'énergie.": "pt-sp-192-ex1",
    "Faire la gymnastique demande beaucoup d'énergie.": "pt-sp-192-ex2",
    "L'été apporte souvent la canicule.": "pt-na-192-ex1",
    "L'été apporte souvent la brume.": "pt-na-192-ex2",
    "Le professeur explique le mémoire deux fois.": "pt-ed-191-ex1",
    "Le professeur explique l'exercice deux fois.": "pt-ed-191-ex2",
    "Je voudrais annuler l'échange.": "pt-de-191-ex1",
    "Je voudrais annuler l'entrepôt.": "pt-de-191-ex2",
    "Ça te dirait de dîner avec nous ?": "pt-qu-120-ex1",
    "Ça te dirait de visiter le musée ?": "pt-qu-120-ex2",
    "Au fond, tu as raison.": "pt-op-107-ex1",
    "Au fond, ça m'est égal.": "pt-op-107-ex2",
    "Je n'ai rien dit.": "pt-st-105-ex1",
    "Je n'ai rien dit sur le moment.": "pt-st-105-ex2",
    "Ce créneau me convient.": "pt-so-110-ex1",
    "Ce créneau me convient très bien.": "pt-so-110-ex2",
    "Je me charge de contacter le client.": "pt-wo-113-ex1",
    "Je me charge de préparer la présentation.": "pt-wo-113-ex2",
    "Je suis dégoûté.": "pt-em-106-ex1",
    "Je suis dégoûté de cette histoire.": "pt-em-106-ex2",
    "Je voudrais laver ce manteau.": "pt-sh-133-ex1",
    "Je voudrais laver ces chemises.": "pt-sh-133-ex2",
    "Le pharmacien peut-il me conseiller ?": "pt-he-126-ex1",
    "Vous avez quelque chose contre la toux ?": "pt-he-126-ex2",
    "Comment publier une story ?": "pt-ph-112-ex1",
    "Comment poster sur Instagram ?": "pt-ph-112-ex2",
    "Pouvez-vous activer le compte épargne pour moi ?": "pt-bn-193-ex1",
    "Pouvez-vous activer le plafond de paiement pour moi ?": "pt-bn-193-ex2",
    "Nous devons remplacer la plomberie avant la signature du bail.": "pt-ho-193-ex1",
    "Nous devons remplacer l'ascenseur avant la signature du bail.": "pt-ho-193-ex2",
    "Tout le monde adore la souris.": "pt-pa-193-ex1",
    "Tout le monde adore le mouton.": "pt-pa-193-ex2",
    "Faire le badminton demande beaucoup d'énergie.": "pt-sp-193-ex1",
    "Faire le golf demande beaucoup d'énergie.": "pt-sp-193-ex2",
    "L'été apporte souvent l'averse.": "pt-na-193-ex1",
    "L'été apporte souvent le givre.": "pt-na-193-ex2",
    "Le professeur explique la soutenance deux fois.": "pt-ed-192-ex1",
    "Le professeur explique la fiche de révision deux fois.": "pt-ed-192-ex2",
    "Je voudrais annuler l'adresse.": "pt-de-192-ex1",
    "Je voudrais annuler l'article.": "pt-de-192-ex2",
    "Tu veux bien fermer la porte ?": "pt-qu-121-ex1",
    "Tu veux bien m'attendre ?": "pt-qu-121-ex2",
    "En réalité, le prix a augmenté.": "pt-op-108-ex1",
    "En réalité, c'est plus compliqué.": "pt-op-108-ex2",
    "Je n'ai pas osé.": "pt-st-106-ex1",
    "Je n'ai pas osé demander.": "pt-st-106-ex2",
    "Cet horaire me va bien.": "pt-so-111-ex1",
    "Cet horaire ne me va pas.": "pt-so-111-ex2",
    "Je peux m'occuper de la partie technique.": "pt-wo-114-ex1",
    "Je peux m'occuper des invitations.": "pt-wo-114-ex2",
    "Je suis dégoûtée.": "pt-em-107-ex1",
    "Je suis dégoûtée par ce comportement.": "pt-em-107-ex2",
    "C'est urgent, c'est possible ?": "pt-sh-134-ex1",
    "Vous pouvez le faire aujourd'hui ?": "pt-sh-134-ex2",
    "Combien de temps avant les repas ?": "pt-he-127-ex1",
    "Ça se prend à jeun ?": "pt-he-127-ex2",
    "J'ai publié la vidéo.": "pt-ph-113-ex1",
    "J'ai partagé le lien.": "pt-ph-113-ex2",
    "Pouvez-vous activer le virement pour moi ?": "pt-bn-194-ex1",
    "Pouvez-vous activer le découvert autorisé pour moi ?": "pt-bn-194-ex2",
    "Nous devons remplacer la serrure avant la signature du bail.": "pt-ho-194-ex1",
    "Nous devons remplacer la minuterie de l'escalier avant la signature du bail.": "pt-ho-194-ex2",
    "Tout le monde adore le canari.": "pt-pa-194-ex1",
    "Tout le monde adore la chèvre.": "pt-pa-194-ex2",
    "Faire le volley-ball demande beaucoup d'énergie.": "pt-sp-194-ex1",
    "Faire l'aviron demande beaucoup d'énergie.": "pt-sp-194-ex2",
    "L'été apporte souvent la brise.": "pt-na-194-ex1",
    "L'été apporte souvent la sécheresse.": "pt-na-194-ex2",
    "Le professeur explique le diplôme deux fois.": "pt-ed-193-ex1",
    "Le professeur explique le résumé deux fois.": "pt-ed-193-ex2",
    "Je voudrais annuler le numéro de commande.": "pt-de-193-ex1",
    "Je voudrais annuler le produit.": "pt-de-193-ex2",
    "Tu peux me passer le sel ?": "pt-qu-122-ex1",
    "Tu peux me prêter ton stylo ?": "pt-qu-122-ex2",
    "En vérité, je n'aime pas ça.": "pt-op-109-ex1",
    "En vérité, personne ne sait.": "pt-op-109-ex2",
    "J'ai eu peur.": "pt-st-107-ex1",
    "J'ai eu très peur.": "pt-st-107-ex2",
    "Ça ne me convient pas, désolé.": "pt-so-112-ex1",
    "Ça ne me convient pas du tout.": "pt-so-112-ex2",
    "C'est moi qui m'occupe de la facturation.": "pt-wo-116-ex1",
    "C'est moi qui m'occupe du planning.": "pt-wo-116-ex2",
    "Je suis fatiguée.": "pt-em-110-ex1",
    "Je suis fatiguée, je vais me coucher.": "pt-em-110-ex2",
    "Vous faites des retouches ?": "pt-sh-135-ex1",
    "Vous faites des photocopies ?": "pt-sh-135-ex2",
    "Puis-je le prendre avec du café ?": "pt-he-129-ex1",
    "Puis-je le prendre avec d'autres médicaments ?": "pt-he-129-ex2",
    "Je t'ai envoyé un message privé.": "pt-ph-115-ex1",
    "Je t'ai écrit en privé.": "pt-ph-115-ex2",
    "Pouvez-vous activer le prélèvement automatique pour moi ?": "pt-bn-195-ex1",
    "Pouvez-vous activer la carte virtuelle pour moi ?": "pt-bn-195-ex2",
    "Nous devons remplacer la fenêtre avant la signature du bail.": "pt-ho-195-ex1",
    "Nous devons remplacer la porte d'entrée avant la signature du bail.": "pt-ho-195-ex2",
    "Tout le monde adore le poney.": "pt-pa-195-ex1",
    "Tout le monde adore l'âne.": "pt-pa-195-ex2",
    "Faire le rugby demande beaucoup d'énergie.": "pt-sp-195-ex1",
    "Faire le skateboard demande beaucoup d'énergie.": "pt-sp-195-ex2",
    "L'été apporte souvent le gel.": "pt-na-195-ex1",
    "L'été apporte souvent l'inondation.": "pt-na-195-ex2",
    "Le professeur explique l'emploi du temps deux fois.": "pt-ed-194-ex1",
    "Le professeur explique la copie deux fois.": "pt-ed-194-ex2",
    "Je voudrais annuler le délai.": "pt-de-194-ex1",
    "Je voudrais annuler la boîte.": "pt-de-194-ex2",
    "Est-ce que je pourrais avoir un café ?": "pt-qu-123-ex1",
    "Est-ce que je pourrais essayer ?": "pt-qu-123-ex2",
    "Par exemple, le métro est pratique.": "pt-op-110-ex1",
    "Par exemple, hier, il pleuvait.": "pt-op-110-ex2",
    "J'ai eu de la chance.": "pt-st-108-ex1",
    "J'ai eu beaucoup de chance.": "pt-st-108-ex2",
    "Juste nous deux, ou avec d'autres ?": "pt-so-113-ex1",
    "Il y aura du monde ?": "pt-so-113-ex2",
    "Je te laisse t'en occuper ?": "pt-wo-117-ex1",
    "Je vous laisse vous en occuper ?": "pt-wo-117-ex2",
    "Je suis épuisé.": "pt-em-111-ex1",
    "Je suis épuisé par cette journée.": "pt-em-111-ex2",
    "Je voudrais deux kilos de pommes.": "pt-sh-136-ex1",
    "Je voudrais un morceau de fromage.": "pt-sh-136-ex2",
    "Est-ce que je peux conduire ?": "pt-he-130-ex1",
    "Je peux conduire après ?": "pt-he-130-ex2",
    "Je t'ai ajouté en ami.": "pt-ph-116-ex1",
    "Je t'ai envoyé une demande d'ami.": "pt-ph-116-ex2",
    "Le professeur explique le devoir deux fois.": "pt-ed-195-ex1",
    "Le professeur explique l'étudiant deux fois.": "pt-ed-195-ex2",
    "Je voudrais annuler le livreur.": "pt-de-195-ex1",
    "Je voudrais annuler le sac.": "pt-de-195-ex2",
    "Vous auriez un stylo ?": "pt-qu-124-ex1",
    "Vous auriez une chambre ?": "pt-qu-124-ex2",
    "Par exemple, tu peux prendre le train.": "pt-op-111-ex1",
    "Par exemple, tu peux appeler l'hôtel.": "pt-op-111-ex2",
    "J'ai pas eu le temps.": "pt-st-109-ex1",
    "Je n'ai pas eu le temps de finir.": "pt-st-109-ex2",
    "C'est une fête déguisée ?": "pt-so-114-ex1",
    "Il faut s'habiller comment ?": "pt-so-114-ex2",
    "Tu peux t'en occuper ?": "pt-wo-118-ex1",
    "Vous pouvez vous en occuper ?": "pt-wo-118-ex2",
    "Je suis épuisée.": "pt-em-112-ex1",
    "Je suis épuisée, je n'en peux plus.": "pt-em-112-ex2",
    "Un kilo de tomates, s'il vous plaît.": "pt-sh-137-ex1",
    "Un kilo de cerises.": "pt-sh-137-ex2",
    "Le médicament rend-il somnolent ?": "pt-he-131-ex1",
    "Ça donne sommeil ?": "pt-he-131-ex2",
    "J'ai accepté ta demande.": "pt-ph-117-ex1",
    "J'ai vu ta demande d'ami.": "pt-ph-117-ex2",
    "Ça vous ennuie si je m'assois ?": "pt-qu-125-ex1",
    "Ça vous ennuie si j'ouvre la fenêtre ?": "pt-qu-125-ex2",
    "C'est-à-dire qu'on part demain.": "pt-op-112-ex1",
    "C'est-à-dire, tu refuses ?": "pt-op-112-ex2",
    "Ça s'est bien passé.": "pt-st-110-ex1",
    "Ça s'est très bien passé.": "pt-st-110-ex2",
    "Qu'est-ce qu'on mange ?": "pt-so-115-ex1",
    "On dînera quoi ?": "pt-so-115-ex2",
    "Peux-tu t'en charger ?": "pt-wo-119-ex1",
    "Pourriez-vous vous en charger ?": "pt-wo-119-ex2",
    "Je suis crevé.": "pt-em-113-ex1",
    "Je suis crevé, moi.": "pt-em-113-ex2",
    "Je voudrais goûter ce fromage.": "pt-sh-138-ex1",
    "On peut goûter ?": "pt-sh-138-ex2",
    "Pendant combien de jours ?": "pt-he-133-ex1",
    "Je le prends jusqu'à quand ?": "pt-he-133-ex2",
    "Je t'ai bloqué.": "pt-ph-118-ex1",
    "Je t'ai retiré de mes amis.": "pt-ph-118-ex2",
    "Ça te dérange si je viens avec elle ?": "pt-qu-126-ex1",
    "Ça te dérange si on part tôt ?": "pt-qu-126-ex2",
    "Autrement dit, c'est impossible.": "pt-op-113-ex1",
    "Autrement dit, tu me dis non.": "pt-op-113-ex2",
    "Ça s'est mal passé.": "pt-st-111-ex1",
    "Ça s'est vraiment mal passé.": "pt-st-111-ex2",
    "C'est moi qui amène le dessert.": "pt-so-116-ex1",
    "Je m'occupe de l'apéritif.": "pt-so-116-ex2",
    "Je compte sur toi pour finir ça.": "pt-wo-120-ex1",
    "Je compte sur vous pour me tenir informé.": "pt-wo-120-ex2",
    "Je suis crevé de cette journée.": "pt-em-114-ex1",
    "Je suis crevé de ce travail.": "pt-em-114-ex2",
    "C'est vraiment excellent.": "pt-sh-139-ex1",
    "C'est très bon.": "pt-sh-139-ex2",
    "Avec ou sans ordonnance ?": "pt-he-135-ex1",
    "Il faut une ordonnance ?": "pt-he-135-ex2",
    "Je suis abonné à ta chaîne.": "pt-ph-119-ex1",
    "Je me suis abonné à ton compte.": "pt-ph-119-ex2",
    "Qu'est-ce qui vous plaît à Paris ?": "pt-qu-127-ex1",
    "Qu'est-ce qui te plaît ici ?": "pt-qu-127-ex2",
    "En d'autres termes, il faut changer.": "pt-op-114-ex1",
    "En d'autres termes, c'est un échec.": "pt-op-114-ex2",
    "C'était génial.": "pt-st-112-ex1",
    "C'était vraiment génial.": "pt-st-112-ex2",
    "On se partage le boulot ?": "pt-so-117-ex1",
    "Chacun amène quelque chose ?": "pt-so-117-ex2",
    "Je te fais confiance.": "pt-wo-121-ex1",
    "Je vous fais confiance.": "pt-wo-121-ex2",
    "Je me sens bien.": "pt-em-115-ex1",
    "Je me sens vraiment bien.": "pt-em-115-ex2",
    "Je reprendrai bien un peu de café.": "pt-sh-140-ex1",
    "Je reprendrai bien une part.": "pt-sh-140-ex2",
    "Puis-je avoir moins cher ?": "pt-he-136-ex1",
    "Vous avez un générique ?": "pt-he-136-ex2",
    "Je t'ai envoyé une invitation.": "pt-ph-120-ex1",
    "Je t'ai invité à l'événement.": "pt-ph-120-ex2",
    "Ça marche si on se retrouve à midi ?": "pt-qu-128-ex1",
    "Ça marche si je paie demain ?": "pt-qu-128-ex2",
    "Ce que je veux dire, c'est que c'est urgent.": "pt-op-115-ex1",
    "Ce que je veux dire, c'est que je comprends.": "pt-op-115-ex2",
    "C'était nul.": "pt-st-113-ex1",
    "C'était vraiment nul.": "pt-st-113-ex2",
    "Tu peux me réserver une place ?": "pt-so-118-ex1",
    "Tu me gardes une place ?": "pt-so-118-ex2",
    "C'est un travail d'équipe.": "pt-wo-122-ex1",
    "On est une équipe.": "pt-wo-122-ex2",
    "Je me sens mal.": "pt-em-117-ex1",
    "Je me sens mal à l'aise.": "pt-em-117-ex2",
    "C'est tout pour moi.": "pt-sh-141-ex1",
    "Ça sera tout, merci.": "pt-sh-141-ex2",
    "Un générique, s'il vous plaît.": "pt-he-137-ex1",
    "Le générique est moins cher ?": "pt-he-137-ex2",
    "J'ai reçu ton invitation.": "pt-ph-121-ex1",
    "Je participe.": "pt-ph-121-ex2",
    "Est-ce qu'on peut discuter ?": "pt-qu-130-ex1",
    "Est-ce qu'on peut avoir l'addition ?": "pt-qu-130-ex2",
    "Ce que je veux dire, c'est ça.": "pt-op-116-ex1",
    "Ce que je veux dire, c'est le contraire.": "pt-op-116-ex2",
    "C'était une belle journée.": "pt-st-114-ex1",
    "C'était une soirée magnifique.": "pt-st-114-ex2",
    "Je t'ai réservé une place.": "pt-so-119-ex1",
    "Je t'ai gardé une place.": "pt-so-119-ex2",
    "Bon travail !": "pt-wo-124-ex1",
    "Beau travail !": "pt-wo-124-ex2",
    "Ça va.": "pt-em-119-ex1",
    "Ça va, merci.": "pt-em-119-ex2",
    "Je voudrais modifier la commande.": "pt-sh-143-ex1",
    "Je voudrais modifier la réservation.": "pt-sh-143-ex2",
    "Je voudrais un thermomètre.": "pt-he-139-ex1",
    "Je voudrais un tensiomètre.": "pt-he-139-ex2",
    "Je vais m'inscrire.": "pt-ph-122-ex1",
    "Je voudrais m'inscrire.": "pt-ph-122-ex2",
    "Comment je peux réserver ?": "pt-qu-131-ex1",
    "Comment je peux faire ?": "pt-qu-131-ex2",
    "Le problème, c'est que c'est fermé.": "pt-op-117-ex1",
    "Le problème, c'est qu'on n'a pas le temps.": "pt-op-117-ex2",
    "On a passé un bon moment.": "pt-st-115-ex1",
    "On a passé une super soirée.": "pt-st-115-ex2",
    "Je suis un peu en avance.": "pt-so-120-ex1",
    "Je suis déjà sur place.": "pt-so-120-ex2",
    "Excellent travail, continue !": "pt-wo-125-ex1",
    "Excellent travail, continuez !": "pt-wo-125-ex2",
    "Ça va bien.": "pt-em-120-ex1",
    "Ça va bien, merci.": "pt-em-120-ex2",
    "Je voudrais changer de taille.": "pt-sh-144-ex1",
    "Je voudrais changer de couleur.": "pt-sh-144-ex2",
    "Je voudrais une crème pour le visage.": "pt-he-140-ex1",
    "Je voudrais une crème pour les brûlures.": "pt-he-140-ex2",
    "Je me suis inscrit hier.": "pt-ph-123-ex1",
    "Je me suis inscrit à la newsletter.": "pt-ph-123-ex2",
    "Qu'est-ce que je dois faire ?": "pt-qu-132-ex1",
    "Qu'est-ce que je dois apporter ?": "pt-qu-132-ex2",
    "Le problème, c'est le prix.": "pt-op-118-ex1",
    "Le problème, c'est l'heure.": "pt-op-118-ex2",
    "C'était la dernière fois.": "pt-st-117-ex1",
    "C'était la dernière fois que je venais.": "pt-st-117-ex2",
    "Je suis presque arrivé.": "pt-so-121-ex1",
    "J'arrive dans deux minutes.": "pt-so-121-ex2",
    "Je vous félicite pour cette présentation.": "pt-wo-126-ex1",
    "Je vous félicite pour votre promotion.": "pt-wo-126-ex2",
    "Ça va mal.": "pt-em-121-ex1",
    "Ça ne va pas fort.": "pt-em-121-ex2",
    "Vous avez mon nom ?": "pt-sh-145-ex1",
    "C'est au nom de + [nom]": "pt-sh-145-ex2",
    "Je voudrais un spray pour le nez.": "pt-he-141-ex1",
    "Je voudrais un spray antimoustique.": "pt-he-141-ex2",
    "Je ne voudrais plus recevoir de messages.": "pt-ph-124-ex1",
    "Désabonnez-moi, s'il vous plaît.": "pt-ph-124-ex2",
    "Tu crois que ça va aller ?": "pt-qu-133-ex1",
    "Tu crois qu'il va venir ?": "pt-qu-133-ex2",
    "L'avantage, c'est que c'est proche.": "pt-op-119-ex1",
    "L'avantage, c'est qu'on peut choisir.": "pt-op-119-ex2",
    "Je ne l'oublierai jamais.": "pt-st-118-ex1",
    "Je ne l'oublierai jamais, de ma vie.": "pt-st-118-ex2",
    "Je suis devant l'entrée.": "pt-so-122-ex1",
    "Je suis à l'intérieur.": "pt-so-122-ex2",
    "Votre présentation était très claire.": "pt-wo-127-ex1",
    "Votre présentation était convaincante.": "pt-wo-127-ex2",
    "Bof.": "pt-em-122-ex1",
    "Bof, ça peut aller.": "pt-em-122-ex2",
    "C'est au nom de Kim.": "pt-sh-146-ex1",
    "La réservation est au nom de Park.": "pt-sh-146-ex2",
    "Je voudrais des gouttes pour les yeux.": "pt-he-142-ex1",
    "Je voudrais une lotion pour les yeux.": "pt-he-142-ex2",
    "Je voudrais me désabonner.": "pt-ph-125-ex1",
    "Comment se désabonner ?": "pt-ph-125-ex2",
    "Vous croyez que c'est vrai ?": "pt-qu-134-ex1",
    "Vous croyez qu'il pleuvra ?": "pt-qu-134-ex2",
    "L'inconvénient, c'est que c'est bruyant.": "pt-op-120-ex1",
    "L'inconvénient, c'est qu'il faut réserver.": "pt-op-120-ex2",
    "Ça reste un très bon souvenir.": "pt-st-119-ex1",
    "Ça reste mon meilleur souvenir.": "pt-st-119-ex2",
    "Je suis là !": "pt-so-123-ex1",
    "Me voilà !": "pt-so-123-ex2",
    "Pouvez-vous me faire part de vos remarques ?": "pt-wo-128-ex1",
    "Vos remarques sont les bienvenues.": "pt-wo-128-ex2",
    "Comme ci comme ça.": "pt-em-123-ex1",
    "Comme ci, comme ça, merci.": "pt-em-123-ex2",
    "Je suis venu pour la réparation.": "pt-sh-148-ex1",
    "Je suis venu chercher ma commande.": "pt-sh-148-ex2",
    "J'ai une infection.": "pt-he-143-ex1",
    "Je crois que j'ai une infection.": "pt-he-143-ex2",
    "Combien coûte l'abonnement ?": "pt-ph-126-ex1",
    "L'abonnement est mensuel ?": "pt-ph-126-ex2",
    "Tu penses que c'est bien ?": "pt-qu-135-ex1",
    "Tu penses qu'elle va dire oui ?": "pt-qu-135-ex2",
    "Ce qui m'étonne, c'est qu'il n'a pas appelé.": "pt-op-121-ex1",
    "Ce qui m'étonne, c'est que ce soit si cher.": "pt-op-121-ex2",
    "Quand j'ai vu son visage, j'ai compris.": "pt-st-120-ex1",
    "Quand j'ai lu le message, j'ai compris.": "pt-st-120-ex2",
    "Je ne te trouve pas.": "pt-so-125-ex1",
    "Je ne vois pas où tu es.": "pt-so-125-ex2",
    "Voici mes commentaires.": "pt-wo-129-ex1",
    "Voici quelques remarques.": "pt-wo-129-ex2",
    "Ça peut aller.": "pt-em-124-ex1",
    "Ça peut aller, merci.": "pt-em-124-ex2",
    "Vous pouvez m'appeler quand c'est prêt ?": "pt-sh-149-ex1",
    "Téléphonez-moi quand c'est prêt.": "pt-sh-149-ex2",
    "J'ai mal au dos depuis hier.": "pt-he-144-ex1",
    "J'ai mal au dos depuis une semaine.": "pt-he-144-ex2",
    "Je voudrais annuler l'abonnement.": "pt-ph-127-ex1",
    "Comment annuler ?": "pt-ph-127-ex2",
    "Qui a cassé le verre ?": "pt-qu-136-ex1",
    "Qui a appelé ?": "pt-qu-136-ex2",
    "Ce qui me plaît, c'est que c'est simple.": "pt-op-122-ex1",
    "Ce qui me plaît, c'est que personne ne presse.": "pt-op-122-ex2",
    "Quand j'ai vu la voiture, j'ai su que c'était lui.": "pt-st-121-ex1",
    "Quand j'ai entendu la voix, j'ai su que tout allait bien.": "pt-st-121-ex2",
    "Tu peux m'envoyer ta position ?": "pt-so-126-ex1",
    "Envoie-moi ta localisation.": "pt-so-126-ex2",
    "J'ai quelques remarques à faire.": "pt-wo-130-ex1",
    "Je voudrais faire une remarque.": "pt-wo-130-ex2",
    "Je suis vraiment de bonne humeur.": "pt-em-125-ex1",
    "Je me réveille de bonne humeur.": "pt-em-125-ex2",
    "Je vais vous laisser mon numéro.": "pt-sh-150-ex1",
    "Je vous laisse mon numéro.": "pt-sh-150-ex2",
    "Je me suis fait une entorse à la cheville.": "pt-he-145-ex1",
    "Je me suis tordu le genou.": "pt-he-145-ex2",
    "Y a-t-il un essai complet sans engagement ?": "pt-ph-128-ex1",
    "Je peux essayer avant de payer ?": "pt-ph-128-ex2",
    "Qui va venir ?": "pt-qu-137-ex1",
    "Qui va payer ?": "pt-qu-137-ex2",
    "Ce qui me dérange, c'est que c'est bruyant.": "pt-op-123-ex1",
    "Ce qui me dérange, c'est qu'il change d'avis.": "pt-op-123-ex2",
    "J'ai compris que j'étais en retard.": "pt-st-122-ex1",
    "J'ai compris qu'il mentait.": "pt-st-122-ex2",
    "Ça fait longtemps !": "pt-so-127-ex1",
    "Ça fait un bail !": "pt-so-127-ex2",
    "Point à améliorer : la présentation.": "pt-wo-131-ex1",
    "Point à améliorer : le délai.": "pt-wo-131-ex2",
    "Je suis de mauvaise humeur.": "pt-em-126-ex1",
    "Je suis de mauvaise humeur ce matin.": "pt-em-126-ex2",
    "Vous pouvez me prévenir ?": "pt-sh-151-ex1",
    "Prévenez-moi quand c'est prêt.": "pt-sh-151-ex2",
    "Je saigne du nez.": "pt-he-146-ex1",
    "J'ai le nez qui saigne.": "pt-he-146-ex2",
    "Je voudrais acheter en ligne.": "pt-ph-129-ex1",
    "Comment commander sur le site ?": "pt-ph-129-ex2",
    "Qu'est-ce qui s'est passé ?": "pt-qu-138-ex1",
    "Que s'est-il passé ?": "pt-qu-138-ex2",
    "Ce qui compte, c'est la qualité.": "pt-op-124-ex1",
    "Ce qui compte, c'est le résultat.": "pt-op-124-ex2",
    "J'ai remarqué qu'elle avait changé.": "pt-st-123-ex1",
    "J'ai remarqué que la porte était ouverte.": "pt-st-123-ex2",
    "Comment ça va depuis le temps ?": "pt-so-128-ex1",
    "Quoi de neuf depuis ?": "pt-so-128-ex2",
    "C'est très bien, mais il faut raccourcir.": "pt-wo-132-ex1",
    "C'est bien, mais on peut mieux faire.": "pt-wo-132-ex2",
    "J'ai le cafard.": "pt-em-127-ex1",
    "J'ai un peu le cafard.": "pt-em-127-ex2",
    "Je réserve pour quatre personnes.": "pt-sh-153-ex1",
    "Je réserve pour deux personnes à vingt heures.": "pt-sh-153-ex2",
    "Je me suis étouffé.": "pt-he-147-ex1",
    "Je me suis étouffée.": "pt-he-147-ex2",
    "Le paiement en ligne est-il sécurisé ?": "pt-ph-130-ex1",
    "Le site est-il fiable ?": "pt-ph-130-ex2",
    "Où as-tu mis mes clés ?": "pt-qu-139-ex1",
    "Où avez-vous acheté ce sac ?": "pt-qu-139-ex2",
    "Le plus important, c'est de partir tôt.": "pt-op-125-ex1",
    "Le plus important, c'est de se comprendre.": "pt-op-125-ex2",
    "J'ai vu que tu étais là.": "pt-st-124-ex1",
    "J'ai vu qu'il neigeait.": "pt-st-124-ex2",
    "Tu as mis mon sac où ?": "pt-qu-140-ex1",
    "Tu as garé la voiture où ?": "pt-qu-140-ex2",
    "Le mieux, c'est de réserver.": "pt-op-126-ex1",
    "Le mieux, c'est de prendre le train.": "pt-op-126-ex2",
    "J'ai entendu un bruit.": "pt-st-125-ex1",
    "J'ai entendu la porte claquer.": "pt-st-125-ex2",
    "On s'est pas vus depuis un an.": "pt-so-129-ex1",
    "On ne s'est pas vus depuis longtemps.": "pt-so-129-ex2",
    "Il manque une conclusion.": "pt-wo-133-ex1",
    "Il manque le budget prévisionnel.": "pt-wo-133-ex2",
    "Je suis aux anges.": "pt-em-128-ex1",
    "Je suis aux anges depuis ce matin.": "pt-em-128-ex2",
    "Ce soir, à vingt heures.": "pt-sh-155-ex1",
    "Demain à midi.": "pt-sh-155-ex2",
    "J'ai avalé de travers.": "pt-he-148-ex1",
    "Je ne peux plus avaler.": "pt-he-148-ex2",
    "Ma carte a été refusée.": "pt-ph-131-ex1",
    "Le paiement a échoué.": "pt-ph-131-ex2",
    "Tu es passé par où ?": "pt-qu-141-ex1",
    "Tu es passé par où pour venir ?": "pt-qu-141-ex2",
    "Le mieux serait de partir maintenant.": "pt-op-127-ex1",
    "Le mieux serait de demander.": "pt-op-127-ex2",
    "J'ai senti une odeur de café.": "pt-st-126-ex1",
    "J'ai senti quelque chose de bizarre.": "pt-st-126-ex2",
    "Qu'est-ce que tu deviens ?": "pt-so-130-ex1",
    "Quoi de neuf ?": "pt-so-130-ex2",
    "Pourriez-vous préciser votre demande ?": "pt-wo-135-ex1",
    "Pourriez-vous préciser le montant ?": "pt-wo-135-ex2",
    "Je suis sur un petit nuage.": "pt-em-129-ex1",
    "Je suis sur un petit nuage depuis hier.": "pt-em-129-ex2",
    "Je voudrais annuler la réservation.": "pt-sh-157-ex1",
    "Je dois annuler ma réservation.": "pt-sh-157-ex2",
    "Ça m'a piqué.": "pt-he-150-ex1",
    "Un chien m'a mordu.": "pt-he-150-ex2",
    "Je voudrais le remboursement.": "pt-ph-133-ex1",
    "Où est mon remboursement ?": "pt-ph-133-ex2",
    "Il reste des places ?": "pt-qu-143-ex1",
    "Il reste du pain ?": "pt-qu-143-ex2",
    "Je préfère le train.": "pt-op-128-ex1",
    "Je préfère ce modèle.": "pt-op-128-ex2",
    "J'ai trouvé un portefeuille.": "pt-st-127-ex1",
    "J'ai trouvé la solution.": "pt-st-127-ex2",
    "Ça se passe bien pour toi ?": "pt-so-131-ex1",
    "Tout roule pour toi ?": "pt-so-131-ex2",
    "Je n'ai pas bien saisi le dernier point.": "pt-wo-136-ex1",
    "Je n'ai pas bien compris la demande.": "pt-wo-136-ex2",
    "Je suis de tout cœur avec toi.": "pt-em-130-ex1",
    "Je suis de tout cœur avec vous.": "pt-em-130-ex2",
    "La table est-elle disponible ?": "pt-sh-158-ex1",
    "Cette table est prise ?": "pt-sh-158-ex2",
    "Je me suis fait mordre.": "pt-he-151-ex1",
    "Ça m'a mordu.": "pt-he-151-ex2",
    "Je n'ai pas reçu ma commande.": "pt-ph-134-ex1",
    "Ma commande est en retard.": "pt-ph-134-ex2",
    "On y est presque ?": "pt-qu-144-ex1",
    "C'est encore loin ?": "pt-qu-144-ex2",
    "Je préfère attendre.": "pt-op-129-ex1",
    "Je préfère ne pas y aller.": "pt-op-129-ex2",
    "J'ai oublié mes clés.": "pt-st-129-ex1",
    "J'ai oublié son nom.": "pt-st-129-ex2",
    "Tu as l'air en forme.": "pt-so-132-ex1",
    "Vous avez l'air en forme.": "pt-so-132-ex2",
    "Pouvez-vous reformuler ?": "pt-wo-137-ex1",
    "Pourriez-vous reformuler votre phrase ?": "pt-wo-137-ex2",
    "Je te comprends.": "pt-em-131-ex1",
    "Je te comprends, ça doit être dur.": "pt-em-131-ex2",
    "On peut s'asseoir ici ?": "pt-sh-159-ex1",
    "On peut prendre cette table ?": "pt-sh-159-ex2",
    "J'ai mal à la mâchoire.": "pt-he-152-ex1",
    "J'ai mal aux épaules.": "pt-he-152-ex2",
    "Où est ma commande ?": "pt-ph-135-ex1",
    "Je peux suivre ma commande ?": "pt-ph-135-ex2",
    "On est arrivés ?": "pt-qu-145-ex1",
    "On y est ?": "pt-qu-145-ex2",
    "Je préfère ça.": "pt-op-130-ex1",
    "Je préfère comme ça.": "pt-op-130-ex2",
    "J'ai gagné un voyage.": "pt-st-130-ex1",
    "J'ai gagné mon pari.": "pt-st-130-ex2",
    "Tu es toujours aussi drôle ?": "pt-so-133-ex1",
    "Tu es toujours à Paris ?": "pt-so-133-ex2",
    "Je vais reformuler ma pensée.": "pt-wo-138-ex1",
    "Je reformule : + [phrase]": "pt-wo-138-ex2",
    "Je te comprends tout à fait.": "pt-em-132-ex1",
    "Je comprends tout à fait.": "pt-em-132-ex2",
    "Je voudrais une table près de la fenêtre.": "pt-sh-160-ex1",
    "Une table au calme, s'il vous plaît.": "pt-sh-160-ex2",
    "J'ai mal au poignet.": "pt-he-153-ex1",
    "J'ai mal à la hanche.": "pt-he-153-ex2",
    "Où est le suivi ?": "pt-ph-136-ex1",
    "Vous pouvez me donner le numéro de suivi ?": "pt-ph-136-ex2",
    "On commence ?": "pt-qu-148-ex1",
    "Je peux commencer ?": "pt-qu-148-ex2",
    "J'aime mieux partir tôt.": "pt-op-131-ex1",
    "J'aime mieux le savoir maintenant.": "pt-op-131-ex2",
    "J'ai raté le bus.": "pt-st-131-ex1",
    "J'ai raté mon examen.": "pt-st-131-ex2",
    "Tu fais quoi maintenant ?": "pt-so-134-ex1",
    "Tu fais quoi en ce moment ?": "pt-so-134-ex2",
    "En résumé, voici ce que je propose.": "pt-wo-139-ex1",
    "Pour résumer, voici les points clés.": "pt-wo-139-ex2",
    "Je comprends ce que tu ressens.": "pt-em-133-ex1",
    "Je comprends ce que vous ressentez.": "pt-em-133-ex2",
    "Je voudrais de l'eau du robinet.": "pt-sh-161-ex1",
    "Une carafe d'eau du robinet.": "pt-sh-161-ex2",
    "J'ai mal aux yeux.": "pt-he-154-ex1",
    "J'ai la vue qui baisse.": "pt-he-154-ex2",
    "Je voudrais laisser un avis.": "pt-ph-137-ex1",
    "Comment laisser un avis ?": "pt-ph-137-ex2",
    "Qu'est-ce qu'on attend ?": "pt-qu-149-ex1",
    "On attend quoi ?": "pt-qu-149-ex2",
    "J'aime bien ce quartier.": "pt-op-132-ex1",
    "J'aime bien l'idée.": "pt-op-132-ex2",
    "J'ai raté mon coup.": "pt-st-132-ex1",
    "J'ai raté mon entrée.": "pt-st-132-ex2",
    "Tu travailles toujours là-bas ?": "pt-so-135-ex1",
    "Tu travailles toujours chez eux ?": "pt-so-135-ex2",
    "Faisons le point.": "pt-wo-141-ex1",
    "Faisons un point d'étape.": "pt-wo-141-ex2",
    "Ça a dû être difficile.": "pt-em-134-ex1",
    "Ça a dû être très difficile pour toi.": "pt-em-134-ex2",
    "C'est pour emporter.": "pt-sh-165-ex1",
    "C'est pour manger ici.": "pt-sh-165-ex2",
    "J'ai les mains froides.": "pt-he-156-ex1",
    "J'ai les pieds glacés.": "pt-he-156-ex2",
    "Je voudrais contacter le service client.": "pt-ph-138-ex1",
    "Comment joindre le support ?": "pt-ph-138-ex2",
    "Tu as fini ?": "pt-qu-150-ex1",
    "Vous avez fini ?": "pt-qu-150-ex2",
    "J'aime beaucoup ce film.": "pt-op-133-ex1",
    "J'aime beaucoup votre travail.": "pt-op-133-ex2",
    "J'ai réussi du premier coup.": "pt-st-133-ex1",
    "J'ai réussi sans effort.": "pt-st-133-ex2",
    "Tu es toujours marié ?": "pt-so-136-ex1",
    "Tu es toujours célibataire ?": "pt-so-136-ex2",
    "Je n'ai rien à ajouter.": "pt-wo-142-ex1",
    "Je n'ai pas d'autre remarque.": "pt-wo-142-ex2",
    "Je suis là si tu veux parler.": "pt-em-135-ex1",
    "Je suis là, tu peux me parler.": "pt-em-135-ex2",
    "Vous avez des menus en anglais ?": "pt-sh-166-ex1",
    "Vous avez un menu en coréen ?": "pt-sh-166-ex2",
    "J'ai mal quand j'appuie.": "pt-he-158-ex1",
    "J'ai une boule ici.": "pt-he-158-ex2",
    "Le service client ne répond pas.": "pt-ph-139-ex1",
    "J'attends une réponse depuis trois jours.": "pt-ph-139-ex2",
    "C'est fait ?": "pt-qu-151-ex1",
    "C'est déjà fait ?": "pt-qu-151-ex2",
    "J'adore cette chanson.": "pt-op-134-ex1",
    "J'adore la cuisine française.": "pt-op-134-ex2",
    "Je m'en suis sorti.": "pt-st-134-ex1",
    "Je m'en suis bien sorti.": "pt-st-134-ex2",
    "Félicitations !": "pt-so-137-ex1",
    "Toutes mes félicitations !": "pt-so-137-ex2",
    "Passons au point suivant.": "pt-wo-143-ex1",
    "Point suivant.": "pt-wo-143-ex2",
    "Je suis là pour toi.": "pt-em-136-ex1",
    "Je suis là, quoi qu'il arrive.": "pt-em-136-ex2",
    "Non merci.": "pt-sh-168-ex1",
    "Non, merci beaucoup.": "pt-sh-168-ex2",
    "J'ai une tumeur ?": "pt-he-159-ex1",
    "C'est cancéreux ?": "pt-he-159-ex2",
    "J'ai ouvert un ticket.": "pt-ph-140-ex1",
    "Je voudrais ouvrir un ticket.": "pt-ph-140-ex2",
    "Ça avance ?": "pt-qu-152-ex1",
    "Ça avance bien ?": "pt-qu-152-ex2",
    "J'adore ça.": "pt-op-135-ex1",
    "Moi, j'adore ça.": "pt-op-135-ex2",
    "Ça m'a pris deux heures.": "pt-st-136-ex1",
    "Ça m'a pris toute la journée.": "pt-st-136-ex2",
    "Bravo à toi !": "pt-so-138-ex1",
    "Bravo, tu l'as mérité !": "pt-so-138-ex2",
    "On enchaîne sur le budget.": "pt-wo-144-ex1",
    "On passe à la suite.": "pt-wo-144-ex2",
    "Tu peux compter sur moi.": "pt-em-137-ex1",
    "Tu peux toujours compter sur moi.": "pt-em-137-ex2",
    "Je voudrais autre chose.": "pt-sh-169-ex1",
    "Je vais plutôt prendre + [nom]": "pt-sh-169-ex2",
    "Je voudrais un deuxième avis.": "pt-he-160-ex1",
    "Je voudrais consulter un autre médecin.": "pt-he-160-ex2",
    "Quel est le délai de réponse ?": "pt-ph-141-ex1",
    "Vous répondez en combien de temps ?": "pt-ph-141-ex2",
    "Tu t'en sors ?": "pt-qu-153-ex1",
    "Vous vous en sortez ?": "pt-qu-153-ex2",
    "J'aime pas trop l'été.": "pt-op-136-ex1",
    "J'aime pas trop le poisson.": "pt-op-136-ex2",
    "Ça a valu le coup.": "pt-st-137-ex1",
    "Ça valait vraiment le coup.": "pt-st-137-ex2",
    "Chapeau !": "pt-so-139-ex1",
    "Chapeau, vraiment !": "pt-so-139-ex2",
    "Je clôture la réunion.": "pt-wo-145-ex1",
    "La séance est levée.": "pt-wo-145-ex2",
    "N'hésite pas à m'appeler.": "pt-em-138-ex1",
    "N'hésitez pas à m'appeler.": "pt-em-138-ex2",
    "Je vais plutôt prendre le thé.": "pt-sh-170-ex1",
    "Je vais plutôt prendre une salade.": "pt-sh-170-ex2",
    "Pouvez-vous m'expliquer le traitement ?": "pt-he-161-ex1",
    "Expliquez-moi bien, je vous prie.": "pt-he-161-ex2",
    "Je voudrais signaler un problème.": "pt-ph-142-ex1",
    "J'ai un problème avec mon compte.": "pt-ph-142-ex2",
    "Tu me suis ?": "pt-qu-156-ex1",
    "Vous me suivez ?": "pt-qu-156-ex2",
    "Je n'aime pas trop les foules.": "pt-op-137-ex1",
    "Je n'aime pas trop ça, non.": "pt-op-137-ex2",
    "Ça n'a pas valu le coup.": "pt-st-138-ex1",
    "Ça ne valait pas la peine.": "pt-st-138-ex2",
    "Bon anniversaire !": "pt-so-140-ex1",
    "Joyeux anniversaire !": "pt-so-140-ex2",
    "Prenons rendez-vous.": "pt-wo-146-ex1",
    "Fixons un rendez-vous.": "pt-wo-146-ex2",
    "Si tu as besoin de quoi que ce soit, appelle-moi.": "pt-em-139-ex1",
    "Si tu as besoin de quoi que ce soit, dis-le-moi.": "pt-em-139-ex2",
    "C'est combien sans le menu ?": "pt-sh-171-ex1",
    "Le plat seul coûte combien ?": "pt-sh-171-ex2",
    "Je n'ai pas compris.": "pt-he-162-ex1",
    "Pouvez-vous répéter ?": "pt-he-162-ex2",
    "Je voudrais signaler un bug.": "pt-ph-143-ex1",
    "Je voudrais signaler un contenu.": "pt-ph-143-ex2",
    "Tu vois ce que je veux dire ?": "pt-qu-157-ex1",
    "Vous voyez ce que je veux dire ?": "pt-qu-157-ex2",
    "Je déteste les files d'attente.": "pt-op-138-ex1",
    "Je déteste ce genre de blague.": "pt-op-138-ex2",
    "On a dû attendre une heure.": "pt-st-139-ex1",
    "On a dû repartir.": "pt-st-139-ex2",
    "Bon mariage !": "pt-so-141-ex1",
    "Meilleurs vœux de bonheur !": "pt-so-141-ex2",
    "Je voudrais prendre rendez-vous avec le directeur.": "pt-wo-147-ex1",
    "Je voudrais prendre rendez-vous avec Madame Martin.": "pt-wo-147-ex2",
    "Je te soutiens.": "pt-em-140-ex1",
    "Je te soutiens dans cette épreuve.": "pt-em-140-ex2",
    "Je laisse le pourboire.": "pt-sh-173-ex1",
    "Le pourboire pour vous.": "pt-sh-173-ex2",
    "Je suis couvert par mon assurance ?": "pt-he-165-ex1",
    "L'assurance prend en charge ?": "pt-he-165-ex2",
    "Je voudrais fermer la fenêtre.": "pt-ph-144-ex1",
    "Je voudrais fermer l'onglet.": "pt-ph-144-ex2",
    "Ça te dit quelque chose ?": "pt-qu-158-ex1",
    "Ce nom te dit quelque chose ?": "pt-qu-158-ex2",
    "Je ne supporte pas le bruit.": "pt-op-139-ex1",
    "Je ne supporte pas l'odeur.": "pt-op-139-ex2",
    "On a failli rater le train.": "pt-st-140-ex1",
    "On a failli tomber.": "pt-st-140-ex2",
    "Félicitations pour ton mariage.": "pt-so-142-ex1",
    "Félicitations pour votre mariage.": "pt-so-142-ex2",
    "Je voudrais un entretien avec le responsable.": "pt-wo-148-ex1",
    "Je voudrais un entretien avec vous.": "pt-wo-148-ex2",
    "Bon courage.": "pt-em-141-ex1",
    "Bon courage, on est avec toi.": "pt-em-141-ex2",
    "C'est très bien, je recommande.": "pt-sh-174-ex1",
    "Je le recommanderai.": "pt-sh-174-ex2",
    "Voici mon attestation d'assurance.": "pt-he-166-ex1",
    "L'assurance remboursera ?": "pt-he-166-ex2",
    "Je ne peux pas faire défiler.": "pt-ph-145-ex1",
    "L'écran est bloqué.": "pt-ph-145-ex2",
    "Tu connais ?": "pt-qu-159-ex1",
    "Tu connais ce quartier ?": "pt-qu-159-ex2",
    "Ça me plaît beaucoup.": "pt-op-140-ex1",
    "Ça me plaît bien.": "pt-op-140-ex2",
    "J'ai failli tomber.": "pt-st-141-ex1",
    "J'ai failli oublier.": "pt-st-141-ex2",
    "Félicitations pour ton bébé.": "pt-so-143-ex1",
    "Bravo pour ce petit bout !": "pt-so-143-ex2",
    "Je voudrais vous rencontrer.": "pt-wo-149-ex1",
    "J'aimerais beaucoup vous rencontrer.": "pt-wo-149-ex2",
    "Courage !": "pt-em-142-ex1",
    "Courage, ça va passer.": "pt-em-142-ex2",
    "Je repasserai.": "pt-sh-176-ex1",
    "Je repasse demain.": "pt-sh-176-ex2",
    "Je voudrais une feuille de soins.": "pt-he-167-ex1",
    "Pouvez-vous me donner un reçu ?": "pt-he-167-ex2",
    "Ça gèle.": "pt-ph-146-ex1",
    "L'écran ne bouge plus.": "pt-ph-146-ex2",
    "Tu as déjà vu ce film ?": "pt-qu-160-ex1",
    "Tu as déjà vu ça ?": "pt-qu-160-ex2",
    "Ça ne me plaît pas du tout.": "pt-op-141-ex1",
    "Ça ne me plaît guère.": "pt-op-141-ex2",
    "J'ai fini par accepter.": "pt-st-142-ex1",
    "J'ai fini par trouver.": "pt-st-142-ex2",
    "Félicitations pour ta promotion.": "pt-so-144-ex1",
    "Bravo pour le poste !": "pt-so-144-ex2",
    "Quand pouvez-vous me recevoir ?": "pt-wo-150-ex1",
    "Quand puis-je passer vous voir ?": "pt-wo-150-ex2",
    "Ça va passer.": "pt-em-144-ex1",
    "Ça va passer, tu verras.": "pt-em-144-ex2",
    "Bonne journée, au revoir !": "pt-sh-177-ex1",
    "Merci, au revoir !": "pt-sh-177-ex2",
    "J'ai besoin d'un fauteuil roulant.": "pt-he-168-ex1",
    "Où puis-je louer un fauteuil ?": "pt-he-168-ex2",
    "J'ai fermé la page.": "pt-ph-147-ex1",
    "J'ai perdu ce que j'avais écrit.": "pt-ph-147-ex2",
    "Tu sais nager ?": "pt-qu-161-ex1",
    "Tu sais où c'est ?": "pt-qu-161-ex2",
    "C'est bien.": "pt-op-142-ex1",
    "C'est bien, ça.": "pt-op-142-ex2",
    "J'ai pas arrêté de chercher.": "pt-st-143-ex1",
    "J'ai pas arrêté de penser à ça.": "pt-st-143-ex2",
    "Bon courage pour tes examens.": "pt-so-145-ex1",
    "Bon courage pour le travail.": "pt-so-145-ex2",
    "Je voudrais postuler pour le poste.": "pt-wo-151-ex1",
    "Je voudrais postuler pour cette offre.": "pt-wo-151-ex2",
    "Ça arrive.": "pt-em-145-ex1",
    "Ça arrive à tout le monde.": "pt-em-145-ex2",
    "Vous avez des sacs plus grands ?": "pt-sh-178-ex1",
    "Vous avez un grand sac ?": "pt-sh-178-ex2",
    "Pouvez-vous m'aider à marcher ?": "pt-he-169-ex1",
    "Je ne peux pas marcher.": "pt-he-169-ex2",
    "Je vais tout refaire.": "pt-ph-148-ex1",
    "Je dois recommencer.": "pt-ph-148-ex2",
    "Tu sais pourquoi ?": "pt-qu-162-ex1",
    "Vous savez pourquoi ?": "pt-qu-162-ex2",
    "C'est pas mal.": "pt-op-143-ex1",
    "C'est pas mal du tout.": "pt-op-143-ex2",
    "Je me suis mis à pleurer.": "pt-st-144-ex1",
    "Je me suis mis à rire.": "pt-st-144-ex2",
    "Merci pour tout.": "pt-so-146-ex1",
    "Merci pour tout ce que tu fais.": "pt-so-146-ex2",
    "Je me permets de vous adresser ma candidature.": "pt-wo-152-ex1",
    "Je vous adresse ma candidature.": "pt-wo-152-ex2",
    "Ce n'est pas ta faute.": "pt-em-146-ex1",
    "Ce n'est vraiment pas ta faute.": "pt-em-146-ex2",
    "Vous avez cette taille en stock ?": "pt-sh-179-ex1",
    "Cette taille est disponible ?": "pt-sh-179-ex2",
    "Je veux rentrer chez moi.": "pt-he-172-ex1",
    "Je voudrais appeler ma famille.": "pt-he-172-ex2",
    "Je vais réessayer.": "pt-ph-149-ex1",
    "Je réessaie plus tard.": "pt-ph-149-ex2",
    "Tu sais combien ça coûte ?": "pt-qu-163-ex1",
    "Tu sais combien de temps ?": "pt-qu-163-ex2",
    "C'est très bien.": "pt-op-144-ex1",
    "C'est très bien ainsi.": "pt-op-144-ex2",
    "Il s'est mis à courir.": "pt-st-145-ex1",
    "Il s'est mis à pleuvoir.": "pt-st-145-ex2",
    "Mille mercis !": "pt-so-148-ex1",
    "Un grand merci !": "pt-so-148-ex2",
    "Vous trouverez mon CV ci-joint.": "pt-wo-153-ex1",
    "Mon CV est en pièce jointe.": "pt-wo-153-ex2",
    "Ne te blame pas.": "pt-em-147-ex1",
    "Ne te blâme pas pour ça.": "pt-em-147-ex2",
    "Je fais du 38.": "pt-sh-181-ex1",
    "Je fais du 42.": "pt-sh-181-ex2",
    "Pouvez-vous appeler ma famille ?": "pt-he-173-ex1",
    "Vous pouvez prévenir mon mari ?": "pt-he-173-ex2",
    "Réessayez dans un instant.": "pt-ph-150-ex1",
    "Patientez un instant, s'il vous plaît.": "pt-ph-150-ex2",
    "Tu pourrais m'appeler ?": "pt-qu-164-ex1",
    "Tu pourrais fermer la porte ?": "pt-qu-164-ex2",
    "C'est excellent.": "pt-op-145-ex1",
    "C'est excellent, vraiment.": "pt-op-145-ex2",
    "Il a fallu attendre.": "pt-st-146-ex1",
    "Il a fallu payer.": "pt-st-146-ex2",
    "Je ne sais pas comment te remercier.": "pt-so-149-ex1",
    "Je ne saurai jamais comment te remercier.": "pt-so-149-ex2",
    "Je suis disponible pour un entretien.": "pt-wo-154-ex1",
    "Je suis disponible pour un entretien à votre convenance.": "pt-wo-154-ex2",
    "Tu as fait de ton mieux.": "pt-em-148-ex1",
    "Tu as fait de ton mieux, c'est tout.": "pt-em-148-ex2",
    "Ça taille petit.": "pt-sh-183-ex1",
    "Ça taille normalement.": "pt-sh-183-ex2",
    "Quel est le numéro de téléphone de la pharmacie ?": "pt-he-174-ex1",
    "Quel est le numéro de l'hôpital ?": "pt-he-174-ex2",
    "Je vais redémarrer mon téléphone.": "pt-ph-151-ex1",
    "Je vais éteindre et rallumer.": "pt-ph-151-ex2",
    "Tu m'aides ?": "pt-qu-165-ex1",
    "Tu peux m'aider un peu ?": "pt-qu-165-ex2",
    "C'est génial.": "pt-op-146-ex1",
    "C'est génial, ton idée !": "pt-op-146-ex2",
    "Il a fallu du courage.": "pt-st-147-ex1",
    "Il a fallu beaucoup de patience.": "pt-st-147-ex2",
    "C'est trop gentil de ta part.": "pt-so-150-ex1",
    "C'est vraiment gentil.": "pt-so-150-ex2",
    "Je vous remercie de l'intérêt porté à ma candidature.": "pt-wo-155-ex1",
    "Merci de l'attention portée à ma candidature.": "pt-wo-155-ex2",
    "Je suis désolé pour toi.": "pt-em-149-ex1",
    "Je suis vraiment désolé pour toi.": "pt-em-149-ex2",
    "C'est à ma taille.": "pt-sh-184-ex1",
    "C'est la bonne taille.": "pt-sh-184-ex2",
    "Comment prendre ce médicament ?": "pt-he-175-ex1",
    "Comment ça se prend ?": "pt-he-175-ex2",
    "Je vais effacer le cache.": "pt-ph-152-ex1",
    "Comment vider le cache ?": "pt-ph-152-ex2",
    "Et si on allait au cinéma ?": "pt-qu-166-ex1",
    "Et si on prenait un verre ?": "pt-qu-166-ex2",
    "C'est top.": "pt-op-147-ex1",
    "C'est top, merci !": "pt-op-147-ex2",
    "Je m'attendais à ce genre de réponse.": "pt-st-148-ex1",
    "Je m'attendais à pire.": "pt-st-148-ex2",
    "Je t'en dois une.": "pt-so-151-ex1",
    "Je te revaudrai ça.": "pt-so-151-ex2",
    "J'ai le regret de vous informer que le poste est pourvu.": "pt-wo-156-ex1",
    "J'ai le regret de vous informer que la demande est refusée.": "pt-wo-156-ex2",
    "Mes condoléances.": "pt-em-150-ex1",
    "Toutes mes condoléances.": "pt-em-150-ex2",
    "Ça me va bien.": "pt-sh-185-ex1",
    "Ça me va très bien.": "pt-sh-185-ex2",
    "Ce médicament est remboursé ?": "pt-he-177-ex1",
    "C'est remboursé par la Sécu ?": "pt-he-177-ex2",
    "Je vais mettre à jour la page.": "pt-ph-153-ex1",
    "Je rafraîchis la page.": "pt-ph-153-ex2",
    "On ferait mieux de partir ?": "pt-qu-167-ex1",
    "On ferait mieux d'appeler ?": "pt-qu-167-ex2",
    "C'est mauvais.": "pt-op-148-ex1",
    "C'est vraiment mauvais.": "pt-op-148-ex2",
    "Je ne m'attendais pas à ça.": "pt-st-149-ex1",
    "Je ne m'y attendais pas du tout.": "pt-st-149-ex2",
    "Je te rendrai la pareille.": "pt-so-152-ex1",
    "Un jour, je te rendrai la pareille.": "pt-so-152-ex2",
    "Nous avons le plaisir de vous informer que votre candidature est acceptée.": "pt-wo-157-ex1",
    "Nous avons le plaisir de vous annoncer que + [phrase]": "pt-wo-157-ex2",
    "Je partage ta peine.": "pt-em-151-ex1",
    "Je partage votre peine.": "pt-em-151-ex2",
    "Ça ne me va pas.": "pt-sh-186-ex1",
    "Ça ne me va pas du tout.": "pt-sh-186-ex2",
    "Je dois revenir pour un contrôle ?": "pt-he-178-ex1",
    "Je reviens dans combien de temps ?": "pt-he-178-ex2",
    "La page a été actualisée.": "pt-ph-154-ex1",
    "C'est bon, ça marche.": "pt-ph-154-ex2",
    "Tu es d'accord avec moi ?": "pt-qu-168-ex1",
    "Vous êtes d'accord ?": "pt-qu-168-ex2",
    "C'est nul.": "pt-op-149-ex1",
    "C'est vraiment nul.": "pt-op-149-ex2",
    "À ma grande surprise, il a dit oui.": "pt-st-150-ex1",
    "À ma grande surprise, c'était ouvert.": "pt-st-150-ex2",
    "Excuse-moi pour hier.": "pt-so-153-ex1",
    "Désolé pour hier.": "pt-so-153-ex2",
    "Votre rendez-vous est confirmé.": "pt-wo-158-ex1",
    "Votre rendez-vous est confirmé pour mardi.": "pt-wo-158-ex2",
    "Bon rétablissement.": "pt-em-152-ex1",
    "Bon rétablissement, repose-toi bien.": "pt-em-152-ex2",
    "C'est un peu large.": "pt-sh-188-ex1",
    "C'est trop large aux épaules.": "pt-sh-188-ex2",
    "Le rendez-vous est à quelle heure ?": "pt-he-179-ex1",
    "Je me suis trompé d'heure ?": "pt-he-179-ex2",
    "Je vais vous envoyer une capture d'écran.": "pt-ph-157-ex1",
    "Je vous envoie une capture.": "pt-ph-157-ex2",
    "Tu penses quoi de cette idée ?": "pt-qu-169-ex1",
    "Tu penses quoi de ce resto ?": "pt-qu-169-ex2",
    "C'est catastrophique.": "pt-op-150-ex1",
    "C'est catastrophique pour nous.": "pt-op-150-ex2",
    "Pour une fois, tout s'est bien passé.": "pt-st-151-ex1",
    "Pour une fois, il était à l'heure.": "pt-st-151-ex2",
    "Je te demande pardon.": "pt-so-154-ex1",
    "Je te demande de m'excuser.": "pt-so-154-ex2",
    "Votre commande est prête.": "pt-wo-159-ex1",
    "Votre commande est en préparation.": "pt-wo-159-ex2",
    "Soigne-toi bien.": "pt-em-153-ex1",
    "Soignez-vous bien.": "pt-em-153-ex2",
    "Je vais essayer une autre taille.": "pt-sh-189-ex1",
    "Je vais essayer la taille au-dessus.": "pt-sh-189-ex2",
    "Je voudrais changer le rendez-vous.": "pt-he-181-ex1",
    "On peut reporter le rendez-vous ?": "pt-he-181-ex2",
    "Voici la capture d'écran.": "pt-ph-158-ex1",
    "Regardez la capture.": "pt-ph-158-ex2",
    "Finalement, on fait quoi ?": "pt-qu-170-ex1",
    "Alors, on fait quoi ?": "pt-qu-170-ex2",
    "C'est encore mieux.": "pt-op-152-ex1",
    "Encore mieux.": "pt-op-152-ex2",
    "Comme d'habitude, il était en retard.": "pt-st-152-ex1",
    "Comme d'habitude, il a plu.": "pt-st-152-ex2",
    "Je m'en excuse sincèrement.": "pt-so-155-ex1",
    "Je vous présente mes excuses.": "pt-so-155-ex2",
    "Votre facture est disponible.": "pt-wo-160-ex1",
    "Voici votre facture.": "pt-wo-160-ex2",
    "Repose-toi bien.": "pt-em-154-ex1",
    "Reposez-vous bien.": "pt-em-154-ex2",
    "Je vais essayer la 40.": "pt-sh-190-ex1",
    "Je vais essayer la 42.": "pt-sh-190-ex2",
    "Désolé pour l'attente.": "pt-he-183-ex1",
    "Excusez-moi pour l'attente.": "pt-he-183-ex2",
    "Quel est votre identifiant ?": "pt-ph-159-ex1",
    "C'est quoi votre pseudo ?": "pt-ph-159-ex2",
    "On décide maintenant ?": "pt-qu-171-ex1",
    "On décide quand ?": "pt-qu-171-ex2",
    "C'est pire.": "pt-op-153-ex1",
    "C'est bien pire.": "pt-op-153-ex2",
    "Comme prévu, on est arrivés à midi.": "pt-st-153-ex1",
    "Comme prévu, c'était cher.": "pt-st-153-ex2",
    "Ce n'est vraiment pas grave.": "pt-so-156-ex1",
    "Mais non, ce n'est pas grave.": "pt-so-156-ex2",
    "Le paiement a bien été reçu.": "pt-wo-161-ex1",
    "Nous accusons réception de votre paiement.": "pt-wo-161-ex2",
    "Prends soin de toi.": "pt-em-155-ex1",
    "Prenez soin de vous.": "pt-em-155-ex2",
    "Où sont les chaussures ?": "pt-sh-191-ex1",
    "Où sont les vêtements ?": "pt-sh-191-ex2",
    "Je me suis fait prescrire des antibiotiques.": "pt-he-184-ex1",
    "Le médecin m'a prescrit des antibiotiques.": "pt-he-184-ex2",
    "Mon identifiant est parkgeonu.": "pt-ph-160-ex1",
    "Mon pseudo est + [nom]": "pt-ph-160-ex2",
    "À ton avis ?": "pt-qu-172-ex1",
    "À votre avis ?": "pt-qu-172-ex2",
    "C'est moins bien.": "pt-op-154-ex1",
    "C'est moins bien qu'avant.": "pt-op-154-ex2",
    "Contre toute attente, on a gagné.": "pt-st-154-ex1",
    "Contre toute attente, il est venu.": "pt-st-154-ex2",
    "Ne t'inquiète pas pour ça.": "pt-so-157-ex1",
    "Ne vous inquiétez pas pour ça.": "pt-so-157-ex2",
    "Je vous envoie la facture.": "pt-wo-162-ex1",
    "Vous recevrez la facture par e-mail.": "pt-wo-162-ex2",
    "Je t'embrasse fort.": "pt-em-156-ex1",
    "Je t'embrasse.": "pt-em-156-ex2",
    "Où est l'ascenseur ?": "pt-sh-194-ex1",
    "Où sont les escaliers ?": "pt-sh-194-ex2",
    "Le traitement fait effet.": "pt-he-185-ex1",
    "Je vais beaucoup mieux.": "pt-he-185-ex2",
    "Mon adresse e-mail est marie@mail.com.": "pt-ph-161-ex1",
    "Écrivez-moi à + [adresse]": "pt-ph-161-ex2",
    "Selon toi, c'est bien ?": "pt-qu-173-ex1",
    "Selon vous, c'est possible ?": "pt-qu-173-ex2",
    "C'est mieux que le premier.": "pt-op-155-ex1",
    "C'est mieux que rien.": "pt-op-155-ex2",
    "Sans m'en rendre compte, j'ai pris le mauvais bus.": "pt-st-155-ex1",
    "Sans m'en rendre compte, je me suis endormi.": "pt-st-155-ex2",
    "Ça peut arriver.": "pt-so-159-ex1",
    "C'est pas la fin du monde.": "pt-so-159-ex2",
    "Le devis est valable trente jours.": "pt-wo-163-ex1",
    "Le devis est valable jusqu'à vendredi.": "pt-wo-163-ex2",
    "Je te fais un gros câlin.": "pt-em-158-ex1",
    "Je te serre fort dans mes bras.": "pt-em-158-ex2",
    "Combien de caisses ouvertes ?": "pt-sh-196-ex1",
    "Il y a combien de caisses ?": "pt-sh-196-ex2",
    "Je suis guéri.": "pt-he-186-ex1",
    "Je suis guérie.": "pt-he-186-ex2",
    "Je vais transférer votre demande.": "pt-ph-162-ex1",
    "Je transmets au service concerné.": "pt-ph-162-ex2",
    "Tu es certain que c'est à ce prix ?": "pt-qu-174-ex1",
    "Tu es certain que c'est ouvert ?": "pt-qu-174-ex2",
    "C'est moins cher que le train.": "pt-op-156-ex1",
    "C'est moins cher qu'avant.": "pt-op-156-ex2",
    "Par erreur, j'ai envoyé le message.": "pt-st-156-ex1",
    "Par erreur, j'ai pris son manteau.": "pt-st-156-ex2",
    "Tu es très gentil.": "pt-so-160-ex1",
    "Tu es vraiment gentil.": "pt-so-160-ex2",
    "Le tarif est de cent euros.": "pt-wo-164-ex1",
    "Le tarif est de cent euros par heure.": "pt-wo-164-ex2",
    "Je suis si content de te voir.": "pt-em-159-ex1",
    "Je suis si content d'être là.": "pt-em-159-ex2",
    "Il y a beaucoup d'attente ?": "pt-sh-197-ex1",
    "Il faut faire la queue longtemps ?": "pt-sh-197-ex2",
    "Je ne dors pas bien en ce moment.": "pt-he-187-ex1",
    "Je me réveille la nuit.": "pt-he-187-ex2",
    "On vous rappellera.": "pt-ph-163-ex1",
    "Vous recevrez un appel.": "pt-ph-163-ex2",
    "Est-ce que tu es sûr que ça marche ?": "pt-qu-175-ex1",
    "Est-ce que tu es sûr du prix ?": "pt-qu-175-ex2",
    "C'est plus intéressant que l'autre.": "pt-op-157-ex1",
    "C'est plus intéressant qu'un film.": "pt-op-157-ex2",
    "Heureusement, personne n'a rien vu.": "pt-st-157-ex1",
    "Heureusement, il est revenu.": "pt-st-157-ex2",
    "Quel beau sourire !": "pt-so-161-ex1",
    "Quel joli sourire !": "pt-so-161-ex2",
    "Le délai est de deux semaines.": "pt-wo-165-ex1",
    "Le délai est de quarante-huit heures.": "pt-wo-165-ex2",
    "Quel bonheur !": "pt-em-160-ex1",
    "Quel bonheur de te voir !": "pt-em-160-ex2",
    "Je peux payer ici ?": "pt-sh-198-ex1",
    "On peut payer ici ?": "pt-sh-198-ex2",
    "Je stresse pour tout.": "pt-he-188-ex1",
    "Je fais des crises d'angoisse.": "pt-he-188-ex2",
    "Vous recevrez un e-mail de confirmation.": "pt-ph-164-ex1",
    "Vous recevrez un SMS de confirmation.": "pt-ph-164-ex2",
    "Tu me confirmes la date ?": "pt-qu-176-ex1",
    "Tu me confirmes le rendez-vous ?": "pt-qu-176-ex2",
    "C'est la même chose.": "pt-op-158-ex1",
    "C'est un peu la même chose.": "pt-op-158-ex2",
    "Malheureusement, c'était complet.": "pt-st-158-ex1",
    "Malheureusement, j'ai dû partir.": "pt-st-158-ex2",
    "J'adore ta veste !": "pt-so-162-ex1",
    "Elle te va très bien !": "pt-so-162-ex2",
    "Livraison prévue lundi.": "pt-wo-166-ex1",
    "Livraison prévue dans deux jours.": "pt-wo-166-ex2",
    "Quel plaisir !": "pt-em-161-ex1",
    "Quel plaisir de vous rencontrer !": "pt-em-161-ex2",
    "Je peux obtenir un remboursement ?": "pt-sh-199-ex1",
    "Le remboursement est possible ?": "pt-sh-199-ex2",
    "Je voudrais parler à un psy.": "pt-he-189-ex1",
    "Je voudrais un rendez-vous avec un psychologue.": "pt-he-189-ex2",
    "J'ai bien reçu l'e-mail.": "pt-ph-165-ex1",
    "Je n'ai pas reçu l'e-mail.": "pt-ph-165-ex2",
    "Vous confirmez ma réservation ?": "pt-qu-177-ex1",
    "Vous confirmez l'heure ?": "pt-qu-177-ex2",
    "C'est différent.": "pt-op-159-ex1",
    "C'est complètement différent.": "pt-op-159-ex2",
    "Puisque tout était fermé, on est rentrés.": "pt-st-159-ex1",
    "Puisque tu insistes, j'accepte.": "pt-st-159-ex2",
    "Tu as une belle énergie.": "pt-so-163-ex1",
    "Tu dégages une belle énergie.": "pt-so-163-ex2",
    "Nous sommes en rupture de stock.": "pt-wo-167-ex1",
    "Ce produit est momentanément indisponible.": "pt-wo-167-ex2",
    "C'est un plaisir pour moi.": "pt-em-162-ex1",
    "C'est un vrai plaisir pour moi.": "pt-em-162-ex2",
    "Je préfère un avoir.": "pt-sh-200-ex1",
    "Je voudrais un avoir.": "pt-sh-200-ex2",
    "Je suis en dépression ?": "pt-he-190-ex1",
    "Est-ce que ça va passer ?": "pt-he-190-ex2",
    "Vérifiez vos spams.": "pt-ph-166-ex1",
    "Regardez dans les spams.": "pt-ph-166-ex2",
    "C'est bien ça ?": "pt-qu-178-ex1",
    "C'est bien ça, midi ?": "pt-qu-178-ex2",
    "Ça dépend.": "pt-op-160-ex1",
    "Ça dépend, franchement.": "pt-op-160-ex2",
    "Comme il pleuvait, on est restés.": "pt-st-160-ex1",
    "Comme j'avais faim, j'ai mangé.": "pt-st-160-ex2",
    "Tu me fais rire.": "pt-so-165-ex1",
    "Tu me fais beaucoup rire.": "pt-so-165-ex2",
    "Ce produit est disponible.": "pt-wo-168-ex1",
    "L'article est en stock.": "pt-wo-168-ex2",
    "Je suis désolé.": "pt-em-163-ex1",
    "Je suis vraiment désolé.": "pt-em-163-ex2",
    "Vous faites un avoir ?": "pt-sh-201-ex1",
    "Vous donnez un avoir ?": "pt-sh-201-ex2",
    "Je me sens mieux après avoir parlé.": "pt-he-192-ex1",
    "Ça m'a fait du bien.": "pt-he-192-ex2",
    "Je vais vérifier mes spams.": "pt-ph-167-ex1",
    "C'était dans les spams.": "pt-ph-167-ex2",
    "C'est bien la gare ?": "pt-qu-179-ex1",
    "C'est bien vous, M. Martin ?": "pt-qu-179-ex2",
    "Ça dépend du temps.": "pt-op-161-ex1",
    "Ça dépend du prix.": "pt-op-161-ex2",
    "Parce que j'étais fatigué.": "pt-st-161-ex1",
    "Parce que le bus ne venait pas.": "pt-st-161-ex2",
    "Je passe un bon moment avec toi.": "pt-so-166-ex1",
    "Je passe un super moment.": "pt-so-166-ex2",
    "Nous pouvons vous livrer vendredi.": "pt-wo-169-ex1",
    "Nous pouvons vous livrer sous trois jours.": "pt-wo-169-ex2",
    "Je suis désolée.": "pt-em-164-ex1",
    "Je suis vraiment désolée.": "pt-em-164-ex2",
    "Je voudrais rendre ce pull.": "pt-sh-203-ex1",
    "Je voudrais rendre cet article.": "pt-sh-203-ex2",
    "Je dois me rester — use: Je dois me reposer.": "pt-he-194-ex1",
    "Je dois rester au lit deux jours.": "pt-he-194-ex2",
    "Je voudrais joindre une pièce.": "pt-ph-168-ex1",
    "Comment joindre un fichier ?": "pt-ph-168-ex2",
    "On se comprend ?": "pt-qu-180-ex1",
    "On se comprend bien ?": "pt-qu-180-ex2",
    "Ça dépend des goûts.": "pt-op-162-ex1",
    "Ça dépend des gens.": "pt-op-162-ex2",
    "C'est pour ça que je suis parti.": "pt-st-162-ex1",
    "C'est pour ça que j'ai appelé.": "pt-st-162-ex2",
    "C'était une soirée formidable.": "pt-so-167-ex1",
    "C'était une très belle soirée.": "pt-so-167-ex2",
    "Je vous envoie le bon de commande.": "pt-wo-170-ex1",
    "Voici le bon de commande.": "pt-wo-170-ex2",
    "Désolé.": "pt-em-165-ex1",
    "Désolé, je n'ai pas fait exprès.": "pt-em-165-ex2",
    "Je voudrais retourner ce sac.": "pt-sh-204-ex1",
    "Je voudrais retourner un article.": "pt-sh-204-ex2",
    "Je vais suivre le traitement.": "pt-he-195-ex1",
    "Je vais prendre le médicament.": "pt-he-195-ex2",
    "La pièce jointe est trop volumineuse.": "pt-ph-169-ex1",
    "Je peux l'envoyer en plusieurs fois ?": "pt-ph-169-ex2",
    "Tu as compris ?": "pt-qu-181-ex1",
    "Vous avez compris ?": "pt-qu-181-ex2",
    "C'est possible.": "pt-op-163-ex1",
    "C'est possible, oui.": "pt-op-163-ex2",
    "Voilà pourquoi je n'ai rien dit.": "pt-st-163-ex1",
    "Voilà pourquoi je suis en retard.": "pt-st-163-ex2",
    "Je me suis bien amusé.": "pt-so-169-ex1",
    "Je me suis bien amusée.": "pt-so-169-ex2",
    "Pourriez-vous m'envoyer un devis ?": "pt-wo-171-ex1",
    "Pouvez-vous m'établir un devis ?": "pt-wo-171-ex2",
    "Désolée.": "pt-em-166-ex1",
    "Désolée pour le retard.": "pt-em-166-ex2",
    "L'article ne me plaît pas.": "pt-sh-205-ex1",
    "Il ne me plaît pas.": "pt-sh-205-ex2",
    "Merci pour votre aide, docteur.": "pt-he-196-ex1",
    "Merci beaucoup, docteur.": "pt-he-196-ex2",
    "Je vais compresser le fichier.": "pt-ph-170-ex1",
    "Je vais le réduire.": "pt-ph-170-ex2",
    "Tu m'as compris ?": "pt-qu-182-ex1",
    "Vous m'avez bien compris ?": "pt-qu-182-ex2",
    "C'est impossible.": "pt-op-164-ex1",
    "C'est impossible pour moi.": "pt-op-164-ex2",
    "Du coup, on est rentrés.": "pt-st-164-ex1",
    "Du coup, j'ai tout annulé.": "pt-st-164-ex2",
    "On a bien ri.": "pt-so-170-ex1",
    "On a beaucoup ri.": "pt-so-170-ex2",
    "Pourriez-vous m'envoyer la facture ?": "pt-wo-172-ex1",
    "Pouvez-vous me faire parvenir la facture ?": "pt-wo-172-ex2",
    "Pardon.": "pt-em-167-ex1",
    "Pardon, je ne savais pas.": "pt-em-167-ex2",
    "L'article est défectueux.": "pt-sh-206-ex1",
    "Le produit est défectueux.": "pt-sh-206-ex2",
    "Où trouver une pharmacie de garde ?": "pt-he-198-ex1",
    "Quelle est la pharmacie de garde ?": "pt-he-198-ex2",
    "Je voudrais scanner le document.": "pt-ph-171-ex1",
    "Je voudrais scanner un code QR.": "pt-ph-171-ex2",
    "Je peux te poser une question ?": "pt-qu-183-ex1",
    "Je peux vous poser une question ?": "pt-qu-183-ex2",
    "C'est pas possible.": "pt-op-165-ex1",
    "C'est pas possible, désolé.": "pt-op-165-ex2",
    "Alors là, j'ai appelé la police.": "pt-st-165-ex1",
    "Alors là, on a décidé de rester.": "pt-st-165-ex2",
    "Tu danses ?": "pt-so-171-ex1",
    "On danse ?": "pt-so-171-ex2",
    "Je voudrais passer commande.": "pt-wo-173-ex1",
    "Je souhaite passer commande.": "pt-wo-173-ex2",
    "Je m'excuse.": "pt-em-168-ex1",
    "Je m'excuse sincèrement.": "pt-em-168-ex2",
    "L'article est cassé.": "pt-sh-207-ex1",
    "Il est arrivé cassé.": "pt-sh-207-ex2",
    "Le médecin a dit que je devais me reposer.": "pt-he-199-ex1",
    "Le médecin a dit que ce n'est pas grave.": "pt-he-199-ex2",
    "Comment scanner le code ?": "pt-ph-172-ex1",
    "Où est le QR code ?": "pt-ph-172-ex2",
    "Pardon, je peux vous demander quelque chose ?": "pt-qu-184-ex1",
    "Excusez-moi, je peux vous demander un service ?": "pt-qu-184-ex2",
    "C'est faisable.": "pt-op-166-ex1",
    "C'est faisable en deux jours.": "pt-op-166-ex2",
    "C'est alors que tout a changé.": "pt-st-166-ex1",
    "C'est alors qu'il est arrivé.": "pt-st-166-ex2",
    "Je ne danse pas très bien.": "pt-so-172-ex1",
    "Je danse mal, mais je danse.": "pt-so-172-ex2",
    "Je voudrais être remboursé du montant.": "pt-wo-176-ex1",
    "Je voudrais le remboursement de la somme.": "pt-wo-176-ex2",
    "Toutes mes excuses.": "pt-em-169-ex1",
    "Toutes mes excuses pour ce malentendu.": "pt-em-169-ex2",
    "Il y a un défaut.": "pt-sh-208-ex1",
    "Il y a un défaut de fabrication.": "pt-sh-208-ex2",
    "On m'a prescrit des antibiotiques.": "pt-he-200-ex1",
    "On m'a prescrit un traitement.": "pt-he-200-ex2",
    "Je ne peux pas scanner.": "pt-ph-173-ex1",
    "La caméra ne fonctionne pas.": "pt-ph-173-ex2",
    "Vous auriez un instant ?": "pt-qu-185-ex1",
    "Vous avez une minute ?": "pt-qu-185-ex2",
    "C'est infaisable.": "pt-op-167-ex1",
    "C'est infaisable dans ce délai.": "pt-op-167-ex2",
    "C'est là que j'ai compris.": "pt-st-167-ex1",
    "C'est là que tout a commencé.": "pt-st-167-ex2",
    "À ta santé !": "pt-so-174-ex1",
    "À la vôtre !": "pt-so-174-ex2",
    "Je n'ai pas encore été remboursé.": "pt-wo-177-ex1",
    "Mon remboursement se fait attendre.": "pt-wo-177-ex2",
    "Je t'en prie.": "pt-em-172-ex1",
    "Je vous en prie.": "pt-em-172-ex2",
    "Ce n'est pas conforme.": "pt-sh-209-ex1",
    "Ce n'est pas conforme à la description.": "pt-sh-209-ex2",
    "Je tousse depuis une semaine.": "pt-he-202-ex1",
    "Je tousse depuis hier soir.": "pt-he-202-ex2",
    "Puis-je activer la caméra ?": "pt-ph-174-ex1",
    "Je peux utiliser mon micro ?": "pt-ph-174-ex2",
    "Tu as une minute ?": "pt-qu-186-ex1",
    "Tu as deux secondes ?": "pt-qu-186-ex2",
    "Ça vaut la peine.": "pt-op-168-ex1",
    "Ça vaut la peine d'essayer.": "pt-op-168-ex2",
    "C'est à ce moment-là que le téléphone a sonné.": "pt-st-168-ex1",
    "C'est à ce moment-là que j'ai saisi.": "pt-st-168-ex2",
    "À tes projets !": "pt-so-176-ex1",
    "À vos projets !": "pt-so-176-ex2",
    "Je vous demande de régulariser la situation.": "pt-wo-178-ex1",
    "Je vous prie de régulariser la situation.": "pt-wo-178-ex2",
    "Il n'y a pas de mal.": "pt-em-173-ex1",
    "Il n'y a vraiment pas de mal.": "pt-em-173-ex2",
    "Je voudrais signaler un défaut.": "pt-sh-210-ex1",
    "Je veux signaler un problème.": "pt-sh-210-ex2",
    "J'ai de la fièvre depuis hier.": "pt-he-204-ex1",
    "J'ai de la fièvre depuis trois jours.": "pt-he-204-ex2",
    "Je n'ai pas accès au micro.": "pt-ph-175-ex1",
    "Autorisez le micro, s'il vous plaît.": "pt-ph-175-ex2",
    "Ça va, je ne te dérange pas ?": "pt-qu-188-ex1",
    "Tu es occupé ?": "pt-qu-188-ex2",
    "Ça ne vaut pas la peine.": "pt-op-169-ex1",
    "Ça ne vaut pas la peine d'y aller.": "pt-op-169-ex2",
    "Sans que je m'en rende compte, une heure a passé.": "pt-st-169-ex1",
    "Sans que je m'en rende compte, il est parti.": "pt-st-169-ex2",
    "Je te laisse, je dois partir.": "pt-so-177-ex1",
    "Je vais devoir y aller.": "pt-so-177-ex2",
    "Sans réponse de votre part, je serai obligé d'annuler.": "pt-wo-179-ex1",
    "Sans réponse de votre part, nous annulerons la commande.": "pt-wo-179-ex2",
    "Ne t'excuse pas.": "pt-em-174-ex1",
    "Vous n'avez pas à vous excuser.": "pt-em-174-ex2",
    "Le produit ne correspond pas à la description.": "pt-sh-211-ex1",
    "Ce n'est pas ce qui était annoncé.": "pt-sh-211-ex2",
    "Je ne me souviens de rien.": "pt-he-206-ex1",
    "Je ne sais plus ce qui s'est passé.": "pt-he-206-ex2",
    "Partagez votre écran, s'il vous plaît.": "pt-ph-176-ex1",
    "Tu peux montrer ton écran ?": "pt-ph-176-ex2",
    "On peut se voir demain ?": "pt-qu-191-ex1",
    "On peut se voir plus tard ?": "pt-qu-191-ex2",
    "Ça vaut le coup.": "pt-op-170-ex1",
    "Ça vaut le coup d'œil.": "pt-op-170-ex2",
    "J'ai attendu jusqu'à ce qu'il arrive.": "pt-st-170-ex1",
    "Il a marché jusqu'à ce qu'il trouve la gare.": "pt-st-170-ex2",
    "Il faut que j'y aille.": "pt-so-178-ex1",
    "Je dois y aller, désolé.": "pt-so-178-ex2",
    "Je vous prie de bien vouloir me répondre.": "pt-wo-181-ex1",
    "Je vous prie de bien vouloir accepter mes excuses.": "pt-wo-181-ex2",
    "C'est oublié.": "pt-em-175-ex1",
    "C'est déjà oublié.": "pt-em-175-ex2",
    "Je voudrais voir le responsable du magasin.": "pt-sh-212-ex1",
    "Je voudrais parler au gérant.": "pt-sh-212-ex2",
    "On m'a volé mon sac, je crois.": "pt-he-207-ex1",
    "J'ai perdu mes papiers.": "pt-he-207-ex2",
    "Je ne vois pas votre écran.": "pt-ph-177-ex1",
    "L'écran est noir.": "pt-ph-177-ex2",
    "Tu veux qu'on y aille ensemble ?": "pt-qu-192-ex1",
    "Tu veux qu'on se retrouve là-bas ?": "pt-qu-192-ex2",
    "Ça ne vaut pas le coup.": "pt-op-171-ex1",
    "Ça ne vaut pas le coup de risquer.": "pt-op-171-ex2",
    "Avant que tu partes, un mot.": "pt-st-171-ex1",
    "Avant qu'il ne pleuve, on est rentrés.": "pt-st-171-ex2",
    "Je vais te laisser.": "pt-so-179-ex1",
    "Je te laisse continuer.": "pt-so-179-ex2",
    "Je me permets d'insister.": "pt-wo-182-ex1",
    "Je me permets d'insister sur ce point.": "pt-wo-182-ex2",
    "N'y pense plus.": "pt-em-176-ex1",
    "N'y pensez plus.": "pt-em-176-ex2",
    "Vous pouvez m'imprimer le reçu ?": "pt-sh-215-ex1",
    "Vous imprimez le ticket ?": "pt-sh-215-ex2",
    "Ma carte d'assurance a été volée.": "pt-he-208-ex1",
    "Je voudrais déclarer la perte.": "pt-he-208-ex2",
    "La vidéo est floue.": "pt-ph-178-ex1",
    "La vidéo est saccadée.": "pt-ph-178-ex2",
    "Est-ce que je dois apporter quelque chose ?": "pt-qu-193-ex1",
    "Est-ce que je dois payer maintenant ?": "pt-qu-193-ex2",
    "Ça vaut le détour.": "pt-op-172-ex1",
    "Le village vaut le détour.": "pt-op-172-ex2",
    "Après qu'il est parti, j'ai respiré.": "pt-st-172-ex1",
    "Après que tout est fini, on se détend.": "pt-st-172-ex2",
    "On s'appelle pour se voir ?": "pt-so-181-ex1",
    "On se rappelle pour organiser ça ?": "pt-so-181-ex2",
    "Je vous remercie de votre temps.": "pt-wo-184-ex1",
    "Merci pour votre temps.": "pt-wo-184-ex2",
    "Je n'en veux à personne.": "pt-em-177-ex1",
    "Je ne t'en veux pas.": "pt-em-177-ex2",
    "Le reçu est où ?": "pt-sh-216-ex1",
    "Où est le ticket de caisse ?": "pt-sh-216-ex2",
    "Le dentiste m'a dit de revenir.": "pt-he-211-ex1",
    "Le dentiste m'a dit que tout allait bien.": "pt-he-211-ex2",
    "Le son est saccadé.": "pt-ph-179-ex1",
    "Le son est en retard.": "pt-ph-179-ex2",
    "Je dois venir aussi ?": "pt-qu-194-ex1",
    "Je dois réserver ?": "pt-qu-194-ex2",
    "Je te conseille ce restaurant.": "pt-op-173-ex1",
    "Je te conseille le train.": "pt-op-173-ex2",
    "Dès que possible, je t'appelle.": "pt-st-173-ex1",
    "Dès que possible, on se voit.": "pt-st-173-ex2",
    "Je t'appelle cette semaine.": "pt-so-182-ex1",
    "Je t'appelle demain.": "pt-so-182-ex2",
    "Au plaisir de vous revoir.": "pt-wo-187-ex1",
    "Au plaisir de vous rencontrer.": "pt-wo-187-ex2",
    "Je t'en veux un peu.": "pt-em-179-ex1",
    "Je ne t'en veux pas vraiment.": "pt-em-179-ex2",
    "J'ai payé trop cher.": "pt-sh-217-ex1",
    "J'ai payé deux fois.": "pt-sh-217-ex2",
    "Je porte des lunettes.": "pt-he-212-ex1",
    "J'ai perdu mes lunettes.": "pt-he-212-ex2",
    "Je te vois bien.": "pt-ph-180-ex1",
    "Je te vois et je t'entends.": "pt-ph-180-ex2",
    "Il faut que je vienne ?": "pt-qu-195-ex1",
    "Il faut que je réserve ?": "pt-qu-195-ex2",
    "Je te conseille de réserver.": "pt-op-174-ex1",
    "Je te conseille de partir tôt.": "pt-op-174-ex2",
    "Tout à l'heure, je l'ai vu.": "pt-st-174-ex1",
    "Tout à l'heure, il était là.": "pt-st-174-ex2",
    "Je te textote ce soir.": "pt-so-183-ex1",
    "Je t'écris ce soir.": "pt-so-183-ex2",
    "Bonne continuation !": "pt-wo-189-ex1",
    "Bonne continuation dans vos projets.": "pt-wo-189-ex2",
    "Ça m'a blessé.": "pt-em-180-ex1",
    "Ça m'a beaucoup blessé.": "pt-em-180-ex2",
    "Vous m'avez facturé deux fois.": "pt-sh-218-ex1",
    "Il y a deux fois le même article.": "pt-sh-218-ex2",
    "Je voudrais une ordonnance pour des lunettes.": "pt-he-214-ex1",
    "Pouvez-vous faire un examen de vue ?": "pt-he-214-ex2",
    "On s'appelle demain ?": "pt-ph-181-ex1",
    "On se fait un appel en visio ?": "pt-ph-181-ex2",
    "Ça t'embête si je pars tôt ?": "pt-qu-196-ex1",
    "Ça t'embête si on change l'heure ?": "pt-qu-196-ex2",
    "Je te le conseille.": "pt-op-175-ex1",
    "Je te le conseille vivement.": "pt-op-175-ex2",
    "Tout à l'heure, j'ai parlé à Marie.": "pt-st-175-ex1",
    "Tout à l'heure, j'ai reçu ton message.": "pt-st-175-ex2",
    "Passe une bonne soirée !": "pt-so-184-ex1",
    "Passez une bonne soirée !": "pt-so-184-ex2",
    "Je vous souhaite une bonne semaine.": "pt-wo-191-ex1",
    "Je vous souhaite une excellente semaine.": "pt-wo-191-ex2",
    "Ça m'a vexé.": "pt-em-181-ex1",
    "Ça m'a un peu vexé.": "pt-em-181-ex2",
    "Il y a une erreur dans le total.": "pt-sh-220-ex1",
    "Le total ne correspond pas.": "pt-sh-220-ex2",
    "J'ai une blessure à la tête.": "pt-he-215-ex1",
    "Je me suis cogné la tête.": "pt-he-215-ex2",
    "On fait un appel vidéo ?": "pt-ph-182-ex1",
    "Tu veux faire un appel ?": "pt-ph-182-ex2",
    "Tu préfères que je vienne demain ?": "pt-qu-197-ex1",
    "Tu préfères que je réserve ?": "pt-qu-197-ex2",
    "Je te déconseille ce quartier.": "pt-op-176-ex1",
    "Je te déconseille cet hôtel.": "pt-op-176-ex2",
    "La veille, j'avais réservé.": "pt-st-176-ex1",
    "La veille, il avait plu.": "pt-st-176-ex2",
    "Bon week-end !": "pt-so-186-ex1",
    "Passe un bon week-end !": "pt-so-186-ex2",
    "Je vous souhaite bon courage pour le projet.": "pt-wo-192-ex1",
    "Je vous souhaite bon courage pour la suite.": "pt-wo-192-ex2",
    "Je suis un peu déçu de toi.": "pt-em-182-ex1",
    "Je suis déçu de toi.": "pt-em-182-ex2",
    "Pouvez-vous vérifier le prix ?": "pt-sh-221-ex1",
    "Vous pouvez regarder le prix ?": "pt-sh-221-ex2",
    "Je me suis cogné le genou.": "pt-he-216-ex1",
    "Je me suis heurté à la porte.": "pt-he-216-ex2",
    "Je t'appelle sur WhatsApp.": "pt-ph-183-ex1",
    "Je t'appelle en vidéo.": "pt-ph-183-ex2",
    "Qu'est-ce que tu veux que je fasse ?": "pt-qu-198-ex1",
    "Qu'est-ce que tu veux que j'apporte ?": "pt-qu-198-ex2",
    "Je te déconseille de conduire.": "pt-op-177-ex1",
    "Je te déconseille d'y aller seul.": "pt-op-177-ex2",
    "Le jour d'avant, j'avais tout préparé.": "pt-st-177-ex1",
    "Le jour d'avant, on s'était vus.": "pt-st-177-ex2",
    "Bonne semaine !": "pt-so-187-ex1",
    "Passe une bonne semaine !": "pt-so-187-ex2",
    "Bonne chance pour la présentation.": "pt-wo-193-ex1",
    "Bonne chance pour l'entretien.": "pt-wo-193-ex2",
    "Je voudrais comprendre ce qui s'est passé.": "pt-em-185-ex1",
    "Explique-moi ce qui s'est passé.": "pt-em-185-ex2",
    "Le prix affiché est différent.": "pt-sh-222-ex1",
    "Le prix en rayon est plus bas.": "pt-sh-222-ex2",
    "J'ai une ampoule au pied.": "pt-he-217-ex1",
    "J'ai une coupure au doigt.": "pt-he-217-ex2",
    "Tu as WhatsApp ?": "pt-ph-184-ex1",
    "On peut s'écrire sur WhatsApp ?": "pt-ph-184-ex2",
    "Tu as besoin de quelque chose ?": "pt-qu-199-ex1",
    "Tu as besoin d'aide ?": "pt-qu-199-ex2",
    "Si j'étais toi, je partirais tôt.": "pt-op-178-ex1",
    "Si j'étais toi, je vérifierais.": "pt-op-178-ex2",
    "Quelques minutes plus tard, il est arrivé.": "pt-st-178-ex1",
    "Quelques minutes plus tard, tout est rentré dans l'ordre.": "pt-st-178-ex2",
    "Bonnes vacances !": "pt-so-188-ex1",
    "Passe de bonnes vacances !": "pt-so-188-ex2",
    "On se voit à la réunion.": "pt-wo-194-ex1",
    "On se voit tout à l'heure en réunion.": "pt-wo-194-ex2",
    "On peut en discuter calmement ?": "pt-em-186-ex1",
    "Discutons calmement.": "pt-em-186-ex2",
    "Le prix est plus bas en rayon.": "pt-sh-223-ex1",
    "Sur l'étiquette, c'est moins cher.": "pt-sh-223-ex2",
    "J'ai une coupure.": "pt-he-218-ex1",
    "La plaie est profonde.": "pt-he-218-ex2",
    "Le Wi-Fi est-il disponible ?": "pt-ph-185-ex1",
    "Il y a du Wi-Fi ?": "pt-ph-185-ex2",
    "Tu veux que je t'aide ?": "pt-qu-200-ex1",
    "Vous voulez que je vous aide ?": "pt-qu-200-ex2",
    "À ta place, je refuserais.": "pt-op-179-ex1",
    "À ta place, je prendrais le train.": "pt-op-179-ex2",
    "Deux heures après, on repartait.": "pt-st-179-ex1",
    "Deux heures après, j'ai eu la réponse.": "pt-st-179-ex2",
    "Bon appétit !": "pt-so-189-ex1",
    "Bon appétit, régale-toi !": "pt-so-189-ex2",
    "J'y serai.": "pt-wo-195-ex1",
    "Je serai présent.": "pt-wo-195-ex2",
    "Calme-toi.": "pt-em-187-ex1",
    "Calmez-vous.": "pt-em-187-ex2",
    "Vous appliquez le prix affiché ?": "pt-sh-224-ex1",
    "Vous faites le prix affiché ?": "pt-sh-224-ex2",
    "Il faut des points de suture ?": "pt-he-219-ex1",
    "On doit me recoudre ?": "pt-he-219-ex2",
    "Le Wi-Fi ne marche pas.": "pt-ph-187-ex1",
    "Le Wi-Fi est très lent.": "pt-ph-187-ex2",
    "Ça va aller ?": "pt-qu-202-ex1",
    "Tu vas t'en sortir ?": "pt-qu-202-ex2",
    "Tu devrais te reposer.": "pt-op-180-ex1",
    "Tu devrais essayer.": "pt-op-180-ex2",
    "Entre-temps, j'avais tout oublié.": "pt-st-180-ex1",
    "Entre-temps, il a plu.": "pt-st-180-ex2",
    "Bonne chance !": "pt-so-190-ex1",
    "Bonne chance pour demain !": "pt-so-190-ex2",
    "Je ne pourrai pas être là.": "pt-wo-196-ex1",
    "Je ne serai pas disponible.": "pt-wo-196-ex2",
    "Je suis calme.": "pt-em-188-ex1",
    "Je suis très calme.": "pt-em-188-ex2",
    "Vous faites des prix de gros ?": "pt-sh-225-ex1",
    "Il y a un tarif pour les groupes ?": "pt-sh-225-ex2",
    "On m'a mis des points.": "pt-he-220-ex1",
    "J'ai un plâtre.": "pt-he-220-ex2",
    "Je n'arrive pas à me connecter au Wi-Fi.": "pt-ph-188-ex1",
    "Le réseau Wi-Fi ne s'affiche pas.": "pt-ph-188-ex2",
    "Tu veux en parler ?": "pt-qu-203-ex1",
    "Tu veux qu'on en parle ?": "pt-qu-203-ex2",
    "Tu ne devrais pas fumer.": "pt-op-181-ex1",
    "Tu ne devrais pas y aller seul.": "pt-op-181-ex2",
    "Pendant ce temps, elle préparait le dîner.": "pt-st-181-ex1",
    "Pendant ce temps, je dormais.": "pt-st-181-ex2",
    "Bon voyage !": "pt-so-191-ex1",
    "Bon voyage et reviens-nous vite !": "pt-so-191-ex2",
    "On peut commencer.": "pt-wo-198-ex1",
    "On commence sans lui ?": "pt-wo-198-ex2",
    "Ne t'énerve pas.": "pt-em-189-ex1",
    "Ne vous énervez pas.": "pt-em-189-ex2",
    "Vous faites une facture ?": "pt-sh-226-ex1",
    "Vous pouvez faire une facture ?": "pt-sh-226-ex2",
    "J'ai une entorse.": "pt-he-222-ex1",
    "J'ai un hématome au bras.": "pt-he-222-ex2",
    "Je voudrais une carte SIM.": "pt-ph-189-ex1",
    "Je voudrais un forfait data.": "pt-ph-189-ex2",
    "Tu as des nouvelles de Paul ?": "pt-qu-204-ex1",
    "Tu as eu des nouvelles de ta sœur ?": "pt-qu-204-ex2",
    "Tu ferais mieux de dormir.": "pt-op-182-ex1",
    "Tu ferais mieux de partir.": "pt-op-182-ex2",
    "Au même moment, la porte s'est ouverte.": "pt-st-182-ex1",
    "Au même moment, le téléphone a sonné.": "pt-st-182-ex2",
    "À bientôt !": "pt-so-193-ex1",
    "À très bientôt !": "pt-so-193-ex2",
    "On attend Marie cinq minutes.": "pt-wo-199-ex1",
    "On attend encore un peu ?": "pt-wo-199-ex2",
    "Qu'est-ce que tu as fait ce week-end ?": "pt-qu-205-ex1",
    "Qu'est-ce que tu as fait hier ?": "pt-qu-205-ex2",
    "Tu ferais mieux de ne pas attendre.": "pt-op-183-ex1",
    "Tu ferais mieux de ne pas insister.": "pt-op-183-ex2",
    "Pour finir, on a trinqué.": "pt-st-183-ex1",
    "Pour finir, je suis rentré tard.": "pt-st-183-ex2",
    "À plus tard !": "pt-so-194-ex1",
    "À tout à l'heure !": "pt-so-194-ex2",
    "Je vous ai dérangé ?": "pt-wo-201-ex1",
    "Je ne vous dérange pas ?": "pt-wo-201-ex2",
    "Je ne suis pas fâché.": "pt-em-190-ex1",
    "Je ne suis pas fâché contre toi.": "pt-em-190-ex2",
    "Vous faites la livraison ?": "pt-sh-227-ex1",
    "La livraison est possible ?": "pt-sh-227-ex2",
    "Je dois faire une radio.": "pt-he-223-ex1",
    "Où est le service de radiologie ?": "pt-he-223-ex2",
    "Combien de données incluses ?": "pt-ph-190-ex1",
    "Il y a combien de gigas ?": "pt-ph-190-ex2",
    "Tu vas venir ?": "pt-qu-206-ex1",
    "Tu vas manger avec nous ?": "pt-qu-206-ex2",
    "Il faut réserver.": "pt-op-184-ex1",
    "Il faut partir maintenant.": "pt-op-184-ex2",
    "En fin de compte, tout s'est bien passé.": "pt-st-184-ex1",
    "En fin de compte, c'était mieux.": "pt-st-184-ex2",
    "À demain !": "pt-so-195-ex1",
    "À demain, alors !": "pt-so-195-ex2",
    "Je vous laisse travailler.": "pt-wo-202-ex1",
    "Je vous laisse, bon courage.": "pt-wo-202-ex2",
    "On fait la paix ?": "pt-em-191-ex1",
    "On se réconcilie ?": "pt-em-191-ex2",
    "Je peux payer à la livraison ?": "pt-sh-228-ex1",
    "On paie à la réception ?": "pt-sh-228-ex2",
    "Le médecin m'a ausculté.": "pt-he-224-ex1",
    "Elle m'a pris la tension.": "pt-he-224-ex2",
    "Je voudrais recharger mon forfait.": "pt-ph-191-ex1",
    "Comment recharger ?": "pt-ph-191-ex2",
    "Tu vas où comme ça ?": "pt-qu-207-ex1",
    "Vous allez où ?": "pt-qu-207-ex2",
    "Il ne faut pas le rater.": "pt-op-185-ex1",
    "Il ne faut pas exagérer.": "pt-op-185-ex2",
    "Tout compte fait, c'était pas si mal.": "pt-st-185-ex1",
    "Tout compte fait, je préfère ça.": "pt-st-185-ex2",
    "À ce soir !": "pt-so-196-ex1",
    "À tout à l'heure, donc.": "pt-so-196-ex2",
    "Je vous laisse, bonne journée.": "pt-wo-203-ex1",
    "Je te laisse, à plus.": "pt-wo-203-ex2",
    "Excuse-moi de t'avoir fait de la peine.": "pt-em-192-ex1",
    "Je suis désolé de t'avoir vexé.": "pt-em-192-ex2",
    "Vous livrez demain ?": "pt-sh-229-ex1",
    "Vous livrez le samedi ?": "pt-sh-229-ex2",
    "On m'a fait une prise de sang.": "pt-he-225-ex1",
    "On m'a fait une piqûre.": "pt-he-225-ex2",
    "Mon portable est bloqué.": "pt-ph-192-ex1",
    "Je ne peux plus téléphoner.": "pt-ph-192-ex2",
    "Tu reviens quand ?": "pt-qu-208-ex1",
    "Vous revenez quand ?": "pt-qu-208-ex2",
    "Il faudrait vérifier.": "pt-op-186-ex1",
    "Il faudrait un plan.": "pt-op-186-ex2",
    "En y repensant, c'était drôle.": "pt-st-186-ex1",
    "En y repensant, j'ai eu de la chance.": "pt-st-186-ex2",
    "À la prochaine !": "pt-so-197-ex1",
    "À la prochaine fois !": "pt-so-197-ex2",
    "À tout à l'heure en réunion.": "pt-wo-204-ex1",
    "À tout à l'heure sur Zoom.": "pt-wo-204-ex2",
    "Je ne voulais pas te blesser.": "pt-em-193-ex1",
    "Ce n'était pas mon intention de te blesser.": "pt-em-193-ex2",
    "Vous emballez les produits fragiles ?": "pt-sh-230-ex1",
    "Vous protégez les produits fragiles ?": "pt-sh-230-ex2",
    "J'ai reçu une injection.": "pt-he-226-ex1",
    "C'est une piqûre ?": "pt-he-226-ex2",
    "Je voudrais résilier mon abonnement.": "pt-ph-193-ex1",
    "Comment résilier ?": "pt-ph-193-ex2",
    "Tu pars à quelle heure ?": "pt-qu-209-ex1",
    "Vous partez quand ?": "pt-qu-209-ex2",
    "Il faudrait que tu viennes.": "pt-op-187-ex1",
    "Il faudrait que tu signes.": "pt-op-187-ex2",
    "Avec le recul, c'était évident.": "pt-st-187-ex1",
    "Avec le recul, il fallait refuser.": "pt-st-187-ex2",
    "Ciao !": "pt-so-198-ex1",
    "Ciao, à plus !": "pt-so-198-ex2",
    "Le lien de la visioconférence est dans l'invitation.": "pt-wo-205-ex1",
    "Le lien est dans le calendrier.": "pt-wo-205-ex2",
    "Je te promets que ça n'arrivera plus.": "pt-em-194-ex1",
    "Ça ne se reproduira plus, je te promets.": "pt-em-194-ex2",
    "Pouvez-vous me l'envoyer chez moi ?": "pt-sh-231-ex1",
    "Vous pouvez l'envoyer chez moi ?": "pt-sh-231-ex2",
    "Ça fait mal ?": "pt-he-227-ex1",
    "C'est douloureux ?": "pt-he-227-ex2",
    "Je suis en itinérance.": "pt-ph-194-ex1",
    "Les données mobiles sont activées ?": "pt-ph-194-ex2",
    "Tu restes combien de temps ?": "pt-qu-210-ex1",
    "Vous restez combien de jours ?": "pt-qu-210-ex2",
    "On devrait y aller.": "pt-op-188-ex1",
    "On devrait réserver.": "pt-op-188-ex2",
    "Je me suis rendu compte que je m'étais trompé.": "pt-st-188-ex1",
    "Je me suis rendu compte de mon erreur.": "pt-st-188-ex2",
    "Salut, à plus !": "pt-so-199-ex1",
    "Salut, à plus tard !": "pt-so-199-ex2",
    "Tu peux te connecter ?": "pt-wo-206-ex1",
    "Tu m'entends bien ?": "pt-wo-206-ex2",
    "Je te crois.": "pt-em-195-ex1",
    "Je te crois, ne t'inquiète pas.": "pt-em-195-ex2",
    "Je voudrais l'envoyer à Lyon.": "pt-sh-232-ex1",
    "Je voudrais l'envoyer à l'hôtel.": "pt-sh-232-ex2",
    "Je suis vacciné.": "pt-he-228-ex1",
    "Je suis vaccinée.": "pt-he-228-ex2",
    "Activez les données mobiles.": "pt-ph-195-ex1",
    "Tu as activé les données ?": "pt-ph-195-ex2",
    "Ça s'est bien passé ?": "pt-qu-211-ex1",
    "Comment ça s'est passé ?": "pt-qu-211-ex2",
    "On pourrait se retrouver.": "pt-op-189-ex1",
    "On pourrait essayer.": "pt-op-189-ex2",
    "Je m'en suis rendu compte après.": "pt-st-189-ex1",
    "Je m'en suis rendu compte trop tard.": "pt-st-189-ex2",
    "Sois sage !": "pt-so-201-ex1",
    "Sois sage et à demain !": "pt-so-201-ex2",
    "Je vous entends mal.": "pt-wo-208-ex1",
    "On vous entend mal.": "pt-wo-208-ex2",
    "Je te fais entièrement confiance.": "pt-em-196-ex1",
    "Je te fais totalement confiance.": "pt-em-196-ex2",
    "L'adresse de livraison est 12 rue de la Paix.": "pt-sh-233-ex1",
    "L'adresse de livraison est celle de mon hôtel.": "pt-sh-233-ex2",
    "Je voudrais me faire vacciner.": "pt-he-229-ex1",
    "Il faut un vaccin ?": "pt-he-229-ex2",
    "Je n'ai pas de données mobiles.": "pt-ph-196-ex1",
    "Je pense que j'ai épuisé mon forfait.": "pt-ph-196-ex2",
    "Tu as réussi ?": "pt-qu-212-ex1",
    "Tu as réussi ton examen ?": "pt-qu-212-ex2",
    "On peut payer par carte.": "pt-op-190-ex1",
    "On peut le faire demain.": "pt-op-190-ex2",
    "Sur le moment, je n'ai rien dit.": "pt-st-190-ex1",
    "Sur le moment, c'était bizarre.": "pt-st-190-ex2",
    "Fais un bisou à ta maman.": "pt-so-202-ex1",
    "Embrasse ta famille.": "pt-so-202-ex2",
    "La connexion est mauvaise.": "pt-wo-209-ex1",
    "Ma connexion coupe.": "pt-wo-209-ex2",
    "Tu peux me faire confiance.": "pt-em-197-ex1",
    "Vous pouvez me faire confiance.": "pt-em-197-ex2",
    "Je peux annuler la commande ?": "pt-sh-235-ex1",
    "Puis-je annuler ma commande ?": "pt-sh-235-ex2",
    "Je suis en bonne santé.": "pt-he-230-ex1",
    "Je n'ai jamais été malade.": "pt-he-230-ex2",
    "Mon forfait est épuisé.": "pt-ph-197-ex1",
    "Je n'ai plus de crédit.": "pt-ph-197-ex2",
    "C'est bon pour toi ?": "pt-qu-213-ex1",
    "C'est bon pour huit heures ?": "pt-qu-213-ex2",
    "On ne peut pas entrer.": "pt-op-191-ex1",
    "On ne peut pas savoir.": "pt-op-191-ex2",
    "Après coup, j'ai trouvé ça drôle.": "pt-st-191-ex1",
    "Après coup, j'ai eu peur.": "pt-st-191-ex2",
    "On fait une fête ?": "pt-so-203-ex1",
    "On fait une petite fête ?": "pt-so-203-ex2",
    "Je vous renvoie l'invitation.": "pt-wo-210-ex1",
    "Je vous renvoie le lien.": "pt-wo-210-ex2",
    "Je suis de ton côté.": "pt-em-198-ex1",
    "Je suis toujours de ton côté.": "pt-em-198-ex2",
    "Je peux modifier la commande ?": "pt-sh-236-ex1",
    "Puis-je modifier ma commande ?": "pt-sh-236-ex2",
    "Je tombe souvent malade.": "pt-he-231-ex1",
    "J'ai souvent des migraines.": "pt-he-231-ex2",
    "Comment vérifier mon solde ?": "pt-ph-198-ex1",
    "Je peux voir mon crédit ?": "pt-ph-198-ex2",
    "Tu me le confirmes par message ?": "pt-qu-216-ex1",
    "Vous me l'envoyez par courriel ?": "pt-qu-216-ex2",
    "On doit partir.": "pt-op-192-ex1",
    "On doit se dépêcher.": "pt-op-192-ex2",
    "Depuis lors, tout va bien.": "pt-st-192-ex1",
    "Depuis lors, je fais attention.": "pt-st-192-ex2",
    "On organise quelque chose ce week-end ?": "pt-so-204-ex1",
    "On organise un truc ?": "pt-so-204-ex2",
    "Je vous envoie une nouvelle invitation.": "pt-wo-211-ex1",
    "Je vous renvoie le créneau.": "pt-wo-211-ex2",
    "Je ne te jugerai pas.": "pt-em-199-ex1",
    "Je ne te juge pas, tu sais.": "pt-em-199-ex2",
    "Je voudrais commander en ligne.": "pt-sh-237-ex1",
    "Je voudrais commander sur le site.": "pt-sh-237-ex2",
    "J'ai souvent mal à la tête.": "pt-he-232-ex1",
    "J'ai des migraines.": "pt-he-232-ex2",
    "Je voudrais envoyer un SMS international.": "pt-ph-199-ex1",
    "Ça marche à l'étranger ?": "pt-ph-199-ex2",
    "Tu peux me l'envoyer ?": "pt-qu-217-ex1",
    "Vous pouvez me l'envoyer ?": "pt-qu-217-ex2",
    "Il est essentiel de comprendre.": "pt-op-194-ex1",
    "Il est essentiel de prévenir.": "pt-op-194-ex2",
    "Par la suite, on est restés amis.": "pt-st-193-ex1",
    "Par la suite, rien n'a changé.": "pt-st-193-ex2",
    "Tu viens à ma fête ?": "pt-so-205-ex1",
    "Tu viens à ma fête samedi ?": "pt-so-205-ex2",
    "Pouvez-vous partager votre écran ?": "pt-wo-212-ex1",
    "Tu peux partager ton écran ?": "pt-wo-212-ex2",
    "Tu peux tout me dire.": "pt-em-200-ex1",
    "Tu peux me dire ce que tu veux.": "pt-em-200-ex2",
    "Vous avez un site ?": "pt-sh-238-ex1",
    "Vous avez un site en ligne ?": "pt-sh-238-ex2",
    "J'ai des allergies.": "pt-he-233-ex1",
    "J'ai le rhume des foins.": "pt-he-233-ex2",
    "Tu es sur les réseaux ?": "pt-ph-200-ex1",
    "Tu as un compte ?": "pt-ph-200-ex2",
    "Tu me tiens au courant ?": "pt-qu-218-ex1",
    "Vous me tenez au courant ?": "pt-qu-218-ex2",
    "Il est inutile de revenir.": "pt-op-195-ex1",
    "Il est inutile de discuter.": "pt-op-195-ex2",
    "Quelque temps après, il est revenu.": "pt-st-194-ex1",
    "Quelque temps après, on a déménagé.": "pt-st-194-ex2",
    "Je fête mon anniversaire samedi.": "pt-so-206-ex1",
    "Je fête mon anniversaire le 12.": "pt-so-206-ex2",
    "Je partage mon écran.": "pt-wo-213-ex1",
    "Je vous partage mon écran.": "pt-wo-213-ex2",
    "Je t'écoute.": "pt-em-201-ex1",
    "Je t'écoute si tu veux.": "pt-em-201-ex2",
    "Le produit est disponible en ligne ?": "pt-sh-239-ex1",
    "Ça se commande en ligne ?": "pt-sh-239-ex2",
    "Je suis enrhumé.": "pt-he-234-ex1",
    "Je suis enrhumée.": "pt-he-234-ex2",
    "Je n'ai pas de compte.": "pt-ph-201-ex1",
    "Je vais en créer un.": "pt-ph-201-ex2",
    "Tu me dis quoi ?": "pt-qu-219-ex1",
    "Tu me dis pour demain ?": "pt-qu-219-ex2",
    "Il est impossible de savoir.": "pt-op-196-ex1",
    "Il est impossible de tout prévoir.": "pt-op-196-ex2",
    "Peu de temps après, elle est partie.": "pt-st-195-ex1",
    "Peu de temps après, j'ai reçu une lettre.": "pt-st-195-ex2",
    "Tu es invité à ma fête.": "pt-so-207-ex1",
    "Tu es convié à ma fête.": "pt-so-207-ex2",
    "Vous avez la parole.": "pt-wo-214-ex1",
    "Je vous écoute.": "pt-wo-214-ex2",
    "Ça m'intéresse.": "pt-em-203-ex1",
    "Ça m'intéresse beaucoup.": "pt-em-203-ex2",
    "Je peux réserver le produit ?": "pt-sh-240-ex1",
    "Je peux le mettre de côté ?": "pt-sh-240-ex2",
    "Je suis malade depuis trois jours.": "pt-he-236-ex1",
    "Je suis malade depuis hier.": "pt-he-236-ex2",
    "Je voudrais suivre cette page.": "pt-ph-202-ex1",
    "Je voudrais m'abonner.": "pt-ph-202-ex2",
    "On s'appelle ce soir ?": "pt-qu-220-ex1",
    "On se rappelle demain ?": "pt-qu-220-ex2",
    "Il est facile de dire non.": "pt-op-198-ex1",
    "Il est facile de se tromper.": "pt-op-198-ex2",
    "Pas longtemps après, ça a recommencé.": "pt-st-196-ex1",
    "Pas longtemps après, il a appelé.": "pt-st-196-ex2",
    "Tu es convié à dîner.": "pt-so-208-ex1",
    "Vous êtes convié à dîner.": "pt-so-208-ex2",
    "Je vous laisse la parole.": "pt-wo-215-ex1",
    "Je te laisse la parole.": "pt-wo-215-ex2",
    "Je veux comprendre.": "pt-em-204-ex1",
    "Je voudrais bien comprendre.": "pt-em-204-ex2",
    "Vous pouvez me le mettre de côté ?": "pt-sh-241-ex1",
    "Vous me le gardez de côté ?": "pt-sh-241-ex2",
    "J'ai une gastro.": "pt-he-238-ex1",
    "Tout le monde est malade à la maison.": "pt-he-238-ex2",
    "J'ai publié la photo.": "pt-ph-203-ex1",
    "Elle est en ligne.": "pt-ph-203-ex2",
    "Tu m'envoies un message quand tu arrives ?": "pt-qu-221-ex1",
    "Tu me préviens quand tu pars ?": "pt-qu-221-ex2",
    "C'est important de le dire.": "pt-op-199-ex1",
    "C'est important de venir.": "pt-op-199-ex2",
    "Jusqu'à maintenant, tout allait bien.": "pt-st-197-ex1",
    "Jusqu'à maintenant, je n'avais rien dit.": "pt-st-197-ex2",
    "Ça te dit de fêter ça ?": "pt-so-209-ex1",
    "On fête ça ?": "pt-so-209-ex2",
    "Je n'ai pas compris votre question.": "pt-wo-217-ex1",
    "Pouvez-vous répéter la question ?": "pt-wo-217-ex2",
    "Je comprends mieux maintenant.": "pt-em-205-ex1",
    "À présent, je comprends mieux.": "pt-em-205-ex2",
    "Gardez-le-moi, je reviens.": "pt-sh-242-ex1",
    "Vous me le gardez ?": "pt-sh-242-ex2",
    "J'ai une sinusite.": "pt-he-239-ex1",
    "J'ai une otite.": "pt-he-239-ex2",
    "C'est en ligne ?": "pt-ph-204-ex1",
    "C'est publié ?": "pt-ph-204-ex2",
    "Tu peux me prévenir ?": "pt-qu-222-ex1",
    "Vous pouvez me prévenir à l'avance ?": "pt-qu-222-ex2",
    "C'est important que ce soit clair.": "pt-op-200-ex1",
    "C'est important qu'il le sache.": "pt-op-200-ex2",
    "Jusqu'à hier, c'était fermé.": "pt-st-198-ex1",
    "Jusqu'à hier, on ne savait rien.": "pt-st-198-ex2",
    "On va fêter ça !": "pt-so-210-ex1",
    "Il faut fêter ça !": "pt-so-210-ex2",
    "Je vais reprendre les points principaux.": "pt-wo-219-ex1",
    "Je reprends ce que vous avez dit.": "pt-wo-219-ex2",
    "Tu peux dire non.": "pt-em-208-ex1",
    "Vous pouvez dire non.": "pt-em-208-ex2",
    "Je voudrais le faire graver.": "pt-sh-243-ex1",
    "Vous faites la gravure ?": "pt-sh-243-ex2",
    "Je me suis fait opérer.": "pt-he-240-ex1",
    "J'ai été hospitalisé.": "pt-he-240-ex2",
    "Le site est en maintenance.": "pt-ph-205-ex1",
    "Réessayez plus tard.": "pt-ph-205-ex2",
    "Tu m'attends ?": "pt-qu-223-ex1",
    "Vous m'attendez ?": "pt-qu-223-ex2",
    "C'est difficile de comprendre.": "pt-op-201-ex1",
    "C'est difficile de choisir.": "pt-op-201-ex2",
    "À ce jour, aucune réponse.": "pt-st-199-ex1",
    "À ce jour, on attend encore.": "pt-st-199-ex2",
    "On fête ça ce soir ?": "pt-so-211-ex1",
    "On arrose ça ?": "pt-so-211-ex2",
    "Si je comprends bien, vous refusez le prix.": "pt-wo-220-ex1",
    "Si je vous suis bien, + [phrase]": "pt-wo-220-ex2",
    "Pas de pression.": "pt-em-209-ex1",
    "Aucune pression.": "pt-em-209-ex2",
    "Ça prend combien de temps pour la gravure ?": "pt-sh-244-ex1",
    "Combien de temps pour la gravure ?": "pt-sh-244-ex2",
    "Je voudrais sortir de l'hôpital.": "pt-he-242-ex1",
    "Quand puis-je sortir ?": "pt-he-242-ex2",
    "Je vais vérifier sur mon téléphone.": "pt-ph-206-ex1",
    "Je regarde sur l'appli.": "pt-ph-206-ex2",
    "On se retrouve à quelle heure ?": "pt-qu-224-ex1",
    "On se retrouve où et quand ?": "pt-qu-224-ex2",
    "C'est facile de s'y perdre.": "pt-op-202-ex1",
    "C'est facile de rire.": "pt-op-202-ex2",
    "Encore maintenant, j'ai peur.": "pt-st-200-ex1",
    "Encore maintenant, ça m'étonne.": "pt-st-200-ex2",
    "On se fait une soirée ?": "pt-so-212-ex1",
    "On se fait une soirée jeux ?": "pt-so-212-ex2",
    "Je vous confirme par e-mail.": "pt-wo-222-ex1",
    "Je vous le confirme par écrit.": "pt-wo-222-ex2",
    "Tu fais comme tu veux.": "pt-em-210-ex1",
    "Fais ce qui te semble juste.": "pt-em-210-ex2",
    "Vous pouvez raccourcir ce pantalon ?": "pt-sh-245-ex1",
    "Vous pouvez faire un ourlet ?": "pt-sh-245-ex2",
    "Le médecin m'a autorisé à sortir.": "pt-he-243-ex1",
    "On m'a dit que je pouvais partir.": "pt-he-243-ex2",
    "C'est bon, j'ai trouvé.": "pt-ph-207-ex1",
    "J'ai trouvé tout seul.": "pt-ph-207-ex2",
    "On se retrouve devant l'entrée ?": "pt-qu-225-ex1",
    "On se retrouve à la gare ?": "pt-qu-225-ex2",
    "C'est mieux de partir tôt.": "pt-op-203-ex1",
    "C'est mieux de réserver.": "pt-op-203-ex2",
    "Il n'empêche que c'était risqué.": "pt-st-201-ex1",
    "Il n'empêche que j'avais raison.": "pt-st-201-ex2",
    "On regarde un film ensemble ?": "pt-so-213-ex1",
    "On se mate un film ?": "pt-so-213-ex2",
    "Je vous le dis de vive voix.": "pt-wo-224-ex1",
    "On en parle de vive voix.": "pt-wo-224-ex2",
    "Je te laisse réfléchir.": "pt-em-212-ex1",
    "Je vous laisse y réfléchir.": "pt-em-212-ex2",
    "Combien pour la retouche ?": "pt-sh-246-ex1",
    "La retouche coûte combien ?": "pt-sh-246-ex2",
    "Je dois prendre des antibiotiques pendant sept jours.": "pt-he-244-ex1",
    "Je dois prendre ce médicament pendant un mois.": "pt-he-244-ex2",
    "Comment ça marche ?": "pt-ph-208-ex1",
    "Comment on fait ?": "pt-ph-208-ex2",
    "Tu prends quoi ?": "pt-qu-226-ex1",
    "Vous prenez quoi ?": "pt-qu-226-ex2",
    "C'est dommage de rater ça.": "pt-op-204-ex1",
    "C'est dommage de partir si tôt.": "pt-op-204-ex2",
    "Toujours est-il que tout a changé.": "pt-st-202-ex1",
    "Toujours est-il que je refuse.": "pt-st-202-ex2",
    "On commande à manger ?": "pt-so-214-ex1",
    "On se commande un truc ?": "pt-so-214-ex2",
    "On en discute de vive voix.": "pt-wo-225-ex1",
    "On s'appelle pour en parler.": "pt-wo-225-ex2",
    "Tu me diras.": "pt-em-214-ex1",
    "Vous me direz.": "pt-em-214-ex2",
    "Où est la poste la plus proche ?": "pt-sh-247-ex1",
    "Il y a une poste près d'ici ?": "pt-sh-247-ex2",
    "Je dois éviter le sucre.": "pt-he-245-ex1",
    "Je dois éviter l'alcool.": "pt-he-245-ex2",
    "Tu peux m'expliquer ?": "pt-ph-209-ex1",
    "Tu peux me montrer ?": "pt-ph-209-ex2",
    "Tu paies par carte ?": "pt-qu-228-ex1",
    "Vous payez en espèces ?": "pt-qu-228-ex2",
    "C'est dommage que tu partes.": "pt-op-205-ex1",
    "C'est dommage que ce soit fermé.": "pt-op-205-ex2",
    "Quoi qu'il en soit, c'est fini.": "pt-st-203-ex1",
    "Quoi qu'il en soit, merci.": "pt-st-203-ex2",
    "On se retrouve pour un café ?": "pt-so-215-ex1",
    "On prend un café ensemble ?": "pt-so-215-ex2",
    "Je préfère en parler de vive voix.": "pt-wo-226-ex1",
    "J'aimerais mieux en parler en personne.": "pt-wo-226-ex2",
    "C'est noté.": "pt-em-215-ex1",
    "C'est bien noté.": "pt-em-215-ex2",
    "Où est la banque la plus proche ?": "pt-sh-248-ex1",
    "Il y a une banque près d'ici ?": "pt-sh-248-ex2",
    "Je dois boire beaucoup.": "pt-he-246-ex1",
    "Je dois manger léger.": "pt-he-246-ex2",
    "Je ne comprends pas comment faire.": "pt-ph-210-ex1",
    "Je ne sais pas comment faire.": "pt-ph-210-ex2",
    "On se revoit quand ?": "pt-qu-231-ex1",
    "On se revoit la semaine prochaine ?": "pt-qu-231-ex2",
    "C'est bizarre qu'il ne réponde pas.": "pt-op-206-ex1",
    "C'est bizarre que tu saches ça.": "pt-op-206-ex2",
    "En tout cas, c'était sympa.": "pt-st-204-ex1",
    "En tout cas, je ne regrette rien.": "pt-st-204-ex2",
    "On va boire un verre ?": "pt-so-216-ex1",
    "On va prendre un verre ?": "pt-so-216-ex2",
    "Je voudrais en discuter avec vous.": "pt-wo-227-ex1",
    "J'aimerais en discuter avec vous.": "pt-wo-227-ex2",
    "Pas de souci.": "pt-em-217-ex1",
    "Aucun souci.": "pt-em-217-ex2",
    "Où est le coiffeur le plus proche ?": "pt-sh-249-ex1",
    "Il y a un coiffeur près d'ici ?": "pt-sh-249-ex2",
    "Je dois faire attention à ma tension.": "pt-he-247-ex1",
    "Je dois faire attention à mon dos.": "pt-he-247-ex2",
    "Tu peux m'envoyer un tutoriel ?": "pt-ph-211-ex1",
    "Il y a une vidéo explicative ?": "pt-ph-211-ex2",
    "Tu as vu le nouveau café ?": "pt-qu-232-ex1",
    "Tu as vu mes clés ?": "pt-qu-232-ex2",
    "C'est normal que tu sois fatigué.": "pt-op-207-ex1",
    "C'est normal qu'il hésite.": "pt-op-207-ex2",
    "De toute façon, c'est trop tard.": "pt-st-205-ex1",
    "De toute façon, il ne viendra pas.": "pt-st-205-ex2",
    "On va prendre un pot ?": "pt-so-217-ex1",
    "On se prend un pot ?": "pt-so-217-ex2",
    "Avez-vous deux minutes ?": "pt-wo-228-ex1",
    "Tu as deux minutes ?": "pt-wo-228-ex2",
    "Y a pas de souci.": "pt-em-218-ex1",
    "Y a pas de problème.": "pt-em-218-ex2",
    "Où est la laverie ?": "pt-sh-252-ex1",
    "Il y a une laverie près d'ici ?": "pt-sh-252-ex2",
    "Je suis en arrêt maladie.": "pt-he-248-ex1",
    "Je suis arrêté jusqu'à vendredi.": "pt-he-248-ex2",
    "Je t'envoie le lien de la vidéo.": "pt-ph-212-ex1",
    "Regarde cette vidéo.": "pt-ph-212-ex2",
    "Vous avez vu le musée ?": "pt-qu-233-ex1",
    "Vous avez vu mon sac ?": "pt-qu-233-ex2",
    "C'est étonnant qu'elle refuse.": "pt-op-208-ex1",
    "C'est étonnant que ce soit si vite.": "pt-op-208-ex2",
    "De toute manière, on verra.": "pt-st-206-ex1",
    "De toute manière, c'était prévu.": "pt-st-206-ex2",
    "On va au resto ?": "pt-so-218-ex1",
    "On se fait un resto ce soir ?": "pt-so-218-ex2",
    "Je peux vous prendre deux minutes ?": "pt-wo-229-ex1",
    "Je vous prends cinq minutes ?": "pt-wo-229-ex2",
    "Laisse-moi m'en occuper.": "pt-em-220-ex1",
    "Laissez-moi m'en occuper.": "pt-em-220-ex2",
    "Je voudrais déposer du linge.": "pt-sh-253-ex1",
    "Je voudrais faire laver du linge.": "pt-sh-253-ex2",
    "Mon arrêt se termine vendredi.": "pt-he-249-ex1",
    "Je reprends le travail lundi.": "pt-he-249-ex2",
    "N'oublie pas de cliquer sur le lien.": "pt-ph-213-ex1",
    "N'oublie pas de confirmer.": "pt-ph-213-ex2",
    "Tu sais où est la gare ?": "pt-qu-234-ex1",
    "Tu sais où est l'arrêt de bus ?": "pt-qu-234-ex2",
    "C'est bien que tu viennes.": "pt-op-209-ex1",
    "C'est bien qu'il ait prévenu.": "pt-op-209-ex2",
    "Finalement, tout s'est bien terminé.": "pt-st-207-ex1",
    "Au final, tout va bien.": "pt-st-207-ex2",
    "On se retrouve au bar ?": "pt-so-219-ex1",
    "On se retrouve au café ?": "pt-so-219-ex2",
    "Je vous dérange deux minutes ?": "pt-wo-230-ex1",
    "Je vous dérange un instant ?": "pt-wo-230-ex2",
    "Compte sur moi.": "pt-em-221-ex1",
    "Vous pouvez compter sur moi.": "pt-em-221-ex2",
    "Je peux laver à sec ?": "pt-sh-254-ex1",
    "Vous faites le nettoyage à sec ?": "pt-sh-254-ex2",
    "Je vais mieux, je peux travailler.": "pt-he-251-ex1",
    "Je me sens assez bien pour travailler.": "pt-he-251-ex2",
    "Appuyez sur le bouton vert.": "pt-ph-215-ex1",
    "Appuyez sur « OK ».": "pt-ph-215-ex2",
    "Tu sais où on peut acheter des billets ?": "pt-qu-235-ex1",
    "Tu sais où on mange bien ?": "pt-qu-235-ex2",
    "C'est pas croyable qu'il pleuve encore.": "pt-op-210-ex1",
    "C'est pas croyable que ce soit si cher.": "pt-op-210-ex2",
    "Finalement, c'était facile.": "pt-st-208-ex1",
    "Finalement, c'était mieux que prévu.": "pt-st-208-ex2",
    "Tu connais ce bar ?": "pt-so-220-ex1",
    "Tu connais un bon bar ?": "pt-so-220-ex2",
    "Je me permets de vous interrompre.": "pt-wo-231-ex1",
    "Pardon de vous interrompre.": "pt-wo-231-ex2",
    "Je vais t'aider.": "pt-em-222-ex1",
    "Je vais vous aider.": "pt-em-222-ex2",
    "Vous faites le pressing ?": "pt-sh-255-ex1",
    "Le pressing est ici ?": "pt-sh-255-ex2",
    "J'ai besoin d'une ordonnance pour des lunettes.": "pt-he-252-ex1",
    "J'ai besoin d'une ordonnance pour ce médicament.": "pt-he-252-ex2",
    "Je ne trouve pas l'application.": "pt-ph-216-ex1",
    "L'appli n'est pas installée.": "pt-ph-216-ex2",
    "Tu sais quand ça commence ?": "pt-qu-236-ex1",
    "Tu sais quand le magasin ouvre ?": "pt-qu-236-ex2",
    "Pourquoi pas ?": "pt-op-211-ex1",
    "Pourquoi pas, finalement.": "pt-op-211-ex2",
    "Ça n'arrive pas tous les jours.": "pt-st-209-ex1",
    "Ça n'arrive jamais.": "pt-st-209-ex2",
    "On peut y aller ensemble.": "pt-so-222-ex1",
    "On peut y aller à pied ?": "pt-so-222-ex2",
    "Je dois vous quitter.": "pt-wo-232-ex1",
    "Je vais devoir vous quitter.": "pt-wo-232-ex2",
    "Comment tu te sens ?": "pt-em-223-ex1",
    "Comment vous sentez-vous ?": "pt-em-223-ex2",
    "Quand puis-je récupérer ?": "pt-sh-256-ex1",
    "Quand est-ce que je peux venir chercher ?": "pt-sh-256-ex2",
    "Pouvez-vous renouveler mon ordonnance ?": "pt-he-253-ex1",
    "Je voudrais un renouvellement.": "pt-he-253-ex2",
    "Je vais installer l'application.": "pt-ph-217-ex1",
    "Je l'ai déjà installée.": "pt-ph-217-ex2",
    "Tu sais ce qu'il veut ?": "pt-qu-237-ex1",
    "Tu sais ce que ça veut dire ?": "pt-qu-237-ex2",
    "Oui, pourquoi pas.": "pt-op-212-ex1",
    "Oui, pourquoi pas, ça peut être sympa.": "pt-op-212-ex2",
    "C'est une longue histoire.": "pt-st-210-ex1",
    "C'est trop long à raconter.": "pt-st-210-ex2",
    "Je passe chez toi ?": "pt-so-223-ex1",
    "Je peux passer chez toi ?": "pt-so-223-ex2",
    "Je peux partir maintenant ?": "pt-wo-233-ex1",
    "Est-ce que je peux y aller ?": "pt-wo-233-ex2",
    "Tu te sens mieux ?": "pt-em-224-ex1",
    "Vous vous sentez mieux ?": "pt-em-224-ex2",
    "Je voudrais nettoyer ce costume.": "pt-sh-257-ex1",
    "Je voudrais faire nettoyer cette veste.": "pt-sh-257-ex2",
    "Je ne supporte pas ce médicament.": "pt-he-256-ex1",
    "Ça me donne mal à la tête.": "pt-he-256-ex2",
    "Swipe à gauche pour supprimer.": "pt-ph-218-ex1",
    "Glissez vers le bas pour actualiser.": "pt-ph-218-ex2",
    "Tu sais s'il y a une boulangerie ici ?": "pt-qu-238-ex1",
    "Tu sais s'il y a des taxis ?": "pt-qu-238-ex2",
    "Je ne sais pas trop.": "pt-op-213-ex1",
    "Je ne sais pas trop, à vrai dire.": "pt-op-213-ex2",
    "Je te raconterai demain.": "pt-st-211-ex1",
    "Je te raconterai un jour.": "pt-st-211-ex2",
    "Passe quand tu veux.": "pt-so-225-ex1",
    "Passez quand vous voulez.": "pt-so-225-ex2",
    "On reprendra demain.": "pt-wo-234-ex1",
    "On reprend après la pause.": "pt-wo-234-ex2",
    "Qu'est-ce qui ne va pas ?": "pt-em-226-ex1",
    "Qu'est-ce que tu as ?": "pt-em-226-ex2",
    "Combien pour une photocopie ?": "pt-sh-259-ex1",
    "Une photocopie coûte combien ?": "pt-sh-259-ex2",
    "Ça me donne mal au ventre.": "pt-he-257-ex1",
    "Ça me rend malade.": "pt-he-257-ex2",
    "Je vais te montrer comment faire.": "pt-ph-219-ex1",
    "Je t'explique étape par étape.": "pt-ph-219-ex2",
    "Est-ce que tu sais si le musée est ouvert ?": "pt-qu-239-ex1",
    "Est-ce que tu sais si c'est loin ?": "pt-qu-239-ex2",
    "Je ne sais pas quoi penser.": "pt-op-214-ex1",
    "Je ne sais pas quoi penser de ça.": "pt-op-214-ex2",
    "Tu veux que je te raconte ?": "pt-st-212-ex1",
    "Vous voulez que je vous raconte ?": "pt-st-212-ex2",
    "Tu passes me voir ?": "pt-so-226-ex1",
    "Tu viens me voir ?": "pt-so-226-ex2",
    "Faisons une pause.": "pt-wo-235-ex1",
    "On fait une pause de dix minutes ?": "pt-wo-235-ex2",
    "Tu as l'air triste.": "pt-em-227-ex1",
    "Tu as l'air fatigué.": "pt-em-227-ex2",
    "Je voudrais imprimer un document.": "pt-sh-260-ex1",
    "Je peux imprimer un document ici ?": "pt-sh-260-ex2",
    "Je voudrais un autre traitement.": "pt-he-258-ex1",
    "Vous avez autre chose ?": "pt-he-258-ex2",
    "Étape par étape, c'est simple.": "pt-ph-220-ex1",
    "C'est facile, tu vas voir.": "pt-ph-220-ex2",
    "Tu peux me dire où est la sortie ?": "pt-qu-240-ex1",
    "Tu peux me dire où est le métro ?": "pt-qu-240-ex2",
    "Je suis partagé.": "pt-op-215-ex1",
    "Je suis partagé entre les deux.": "pt-op-215-ex2",
    "Je te raconte en deux minutes.": "pt-st-213-ex1",
    "Je te résume ça.": "pt-st-213-ex2",
    "Viens quand tu veux.": "pt-so-227-ex1",
    "Venez quand vous voulez.": "pt-so-227-ex2",
    "On reprend dans dix minutes.": "pt-wo-236-ex1",
    "On reprend dans cinq minutes.": "pt-wo-236-ex2",
    "Ça me fait rire.": "pt-em-230-ex1",
    "Ça me fait beaucoup rire.": "pt-em-230-ex2",
    "Vous vendez des timbres ?": "pt-sh-261-ex1",
    "Je voudrais des timbres.": "pt-sh-261-ex2",
    "Est-ce que je peux boire de l'alcool ?": "pt-he-259-ex1",
    "Je peux boire un verre ?": "pt-he-259-ex2",
    "Tu verras, c'est facile.": "pt-ph-221-ex1",
    "C'est pas compliqué.": "pt-ph-221-ex2",
    "Vous pouvez me dire comment aller à l'opéra ?": "pt-qu-241-ex1",
    "Vous pouvez me dire comment aller à l'hôtel ?": "pt-qu-241-ex2",
    "Je suis entre deux avis.": "pt-op-216-ex1",
    "Je suis entre deux opinions.": "pt-op-216-ex2",
    "Je te passe les détails.": "pt-st-214-ex1",
    "Je vous épargne les détails.": "pt-st-214-ex2",
    "La porte est ouverte.": "pt-so-228-ex1",
    "Tu es chez toi.": "pt-so-228-ex2",
    "La pause est terminée.": "pt-wo-237-ex1",
    "On reprend.": "pt-wo-237-ex2",
    "Ça me fait sourire.": "pt-em-231-ex1",
    "Ça me fait sourire rien que d'y penser.": "pt-em-231-ex2",
    "Combien pour envoyer ce colis ?": "pt-sh-264-ex1",
    "Combien coûte l'envoi ?": "pt-sh-264-ex2",
    "Est-ce que je peux faire du sport ?": "pt-he-260-ex1",
    "Je peux courir ?": "pt-he-260-ex2",
    "Merci, tu m'as bien aidé.": "pt-ph-222-ex1",
    "Tu m'as sauvé la vie.": "pt-ph-222-ex2",
    "Pourriez-vous me dire si c'est ouvert ?": "pt-qu-242-ex1",
    "Pourriez-vous me dire si le train est direct ?": "pt-qu-242-ex2",
    "Je n'ai pas d'avis.": "pt-op-217-ex1",
    "Je n'ai pas vraiment d'avis.": "pt-op-217-ex2",
    "Sans te faire toute l'histoire, ça s'est mal fini.": "pt-st-215-ex1",
    "Sans te raconter tout, on a réussi.": "pt-st-215-ex2",
    "Tu es toujours le bienvenu.": "pt-so-229-ex1",
    "Vous êtes toujours le bienvenu.": "pt-so-229-ex2",
    "Je dois écourter la réunion.": "pt-wo-238-ex1",
    "Je dois couper court, désolé.": "pt-wo-238-ex2",
    "Je suis mort de rire.": "pt-em-232-ex1",
    "Je suis morte de rire.": "pt-em-232-ex2",
    "Je voudrais envoyer en recommandé.": "pt-sh-266-ex1",
    "Je voudrais un envoi recommandé.": "pt-sh-266-ex2",
    "Je voudrais faire un bilan de santé.": "pt-he-261-ex1",
    "Je voudrais un check-up complet.": "pt-he-261-ex2",
    "Je te tiens informé.": "pt-ph-225-ex1",
    "Je vous tiens informé.": "pt-ph-225-ex2",
    "Est-ce que vous savez où je peux louer un vélo ?": "pt-qu-243-ex1",
    "Est-ce que vous savez où se trouve la poste ?": "pt-qu-243-ex2",
    "Je m'en fiche.": "pt-op-218-ex1",
    "Je m'en fiche complètement.": "pt-op-218-ex2",
    "En un mot, c'était une bonne journée.": "pt-st-216-ex1",
    "En un mot, tout s'est bien passé.": "pt-st-216-ex2",
    "Fais comme chez toi.": "pt-so-230-ex1",
    "Faites comme chez vous.": "pt-so-230-ex2",
    "On termine là.": "pt-wo-239-ex1",
    "On en reste là pour aujourd'hui.": "pt-wo-239-ex2",
    "C'est trop drôle !": "pt-em-233-ex1",
    "C'est trop drôle, ton histoire.": "pt-em-233-ex2",
    "Je voudrais un suivi.": "pt-sh-267-ex1",
    "Il y a un suivi ?": "pt-sh-267-ex2",
    "Je voudrais un test de dépistage.": "pt-he-262-ex1",
    "Je voudrais faire un test.": "pt-he-262-ex2",
    "Je te dis dès que ça marche.": "pt-ph-226-ex1",
    "Je t'appelle dès que c'est fait.": "pt-ph-226-ex2",
    "C'est par où pour la plage ?": "pt-qu-244-ex1",
    "C'est par où pour le centre-ville ?": "pt-qu-244-ex2",
    "Ça m'est égal.": "pt-op-219-ex1",
    "Ça m'est complètement égal.": "pt-op-219-ex2",
    "Pour être bref, c'était sympa.": "pt-st-217-ex1",
    "Pour être bref, non.": "pt-st-217-ex2",
    "Mets-toi à l'aise.": "pt-so-231-ex1",
    "Mettez-vous à l'aise.": "pt-so-231-ex2",
    "Et voilà, c'est tout pour aujourd'hui.": "pt-wo-240-ex1",
    "C'est tout pour aujourd'hui.": "pt-wo-240-ex2",
    "C'est marrant.": "pt-em-234-ex1",
    "C'est assez marrant, quand même.": "pt-em-234-ex2",
    "Je voudrais envoyer à l'étranger.": "pt-sh-268-ex1",
    "Je voudrais envoyer en Corée.": "pt-sh-268-ex2",
    "Où puis-je faire un test ?": "pt-he-263-ex1",
    "Où faire un test Covid ?": "pt-he-263-ex2",
    "C'est fait, ça marche.": "pt-ph-227-ex1",
    "Voilà, c'est réglé.": "pt-ph-227-ex2",
    "C'est par où ?": "pt-qu-245-ex1",
    "On passe par où ?": "pt-qu-245-ex2",
    "Peu importe.": "pt-op-220-ex1",
    "Peu importe, ça ne change rien.": "pt-op-220-ex2",
    "Et sur ce, je vais dormir.": "pt-st-218-ex1",
    "Et sur ce, bonne nuit.": "pt-st-218-ex2",
    "Sers-toi.": "pt-so-232-ex1",
    "Servez-vous.": "pt-so-232-ex2",
    "Je vous remercie à tous.": "pt-wo-241-ex1",
    "Merci à tous pour votre participation.": "pt-wo-241-ex2",
    "C'est amusant.": "pt-em-235-ex1",
    "C'est très amusant.": "pt-em-235-ex2",
    "Je n'ai pas reçu l'avis.": "pt-sh-271-ex1",
    "Je n'ai pas eu d'avis de passage.": "pt-sh-271-ex2",
    "J'ai besoin d'un masque.": "pt-he-264-ex1",
    "Où puis-je acheter un masque ?": "pt-he-264-ex2",
    "À plus tard, à bientôt !": "pt-ph-228-ex1",
    "Allez, bonne journée !": "pt-ph-228-ex2",
    "C'est à combien d'ici ?": "pt-qu-246-ex1",
    "C'est à combien de kilomètres ?": "pt-qu-246-ex2",
    "Qu'est-ce que tu en penses ?": "pt-op-221-ex1",
    "Qu'est-ce que vous en pensez ?": "pt-op-221-ex2",
    "Il y a longtemps, on habitait ici.": "pt-st-219-ex1",
    "Il y a longtemps, il y avait un moulin.": "pt-st-219-ex2",
    "Je te sers quoi ?": "pt-so-235-ex1",
    "Je vous sers quoi ?": "pt-so-235-ex2",
    "La réunion est terminée.": "pt-wo-242-ex1",
    "La séance est terminée.": "pt-wo-242-ex2",
    "Je suis impressionné.": "pt-em-236-ex1",
    "Je suis vraiment impressionné.": "pt-em-236-ex2",
    "Le facteur est passé ?": "pt-sh-272-ex1",
    "Le facteur est déjà passé ?": "pt-sh-272-ex2",
    "Pouvez-vous m'aider à monter les escaliers ?": "pt-he-266-ex1",
    "Pouvez-vous m'aider à m'asseoir ?": "pt-he-266-ex2",
    "Je voudrais commander un taxi par téléphone.": "pt-ph-230-ex1",
    "Je peux appeler un taxi ?": "pt-ph-230-ex2",
    "C'est loin d'ici ?": "pt-qu-247-ex1",
    "C'est loin à pied ?": "pt-qu-247-ex2",
    "Tu en penses quoi ?": "pt-op-222-ex1",
    "Vous en pensez quoi ?": "pt-op-222-ex2",
    "Il y a des années, je faisais du piano.": "pt-st-220-ex1",
    "Il y a des années, on venait souvent.": "pt-st-220-ex2",
    "Tu prends un verre ?": "pt-so-236-ex1",
    "Tu prends un petit verre ?": "pt-so-236-ex2",
    "Le compte rendu sera envoyé aujourd'hui.": "pt-wo-243-ex1",
    "Le compte rendu suivra par e-mail.": "pt-wo-243-ex2",
    "Je suis impressionnée.": "pt-em-237-ex1",
    "Je suis impressionnée par ton travail.": "pt-em-237-ex2",
    "À quelle heure passe le facteur ?": "pt-sh-273-ex1",
    "Le facteur passe vers quelle heure ?": "pt-sh-273-ex2",
    "Pouvez-vous appeler un taxi pour moi ?": "pt-he-267-ex1",
    "Pouvez-vous me commander un taxi ?": "pt-he-267-ex2",
    "Je voudrais appeler l'hôtel.": "pt-ph-231-ex1",
    "Je voudrais appeler la pharmacie.": "pt-ph-231-ex2",
    "Il y a combien de temps ?": "pt-qu-248-ex1",
    "Il y a combien de temps de trajet ?": "pt-qu-248-ex2",
    "Et toi, qu'est-ce que tu en penses ?": "pt-op-223-ex1",
    "Et vous, qu'est-ce que vous en pensez ?": "pt-op-223-ex2",
    "Quand j'avais dix ans, je lisais beaucoup.": "pt-st-221-ex1",
    "Quand j'avais dix ans, on partait à la mer.": "pt-st-221-ex2",
    "Un petit verre ?": "pt-so-237-ex1",
    "Un petit apéro ?": "pt-so-237-ex2",
    "Voici le compte rendu de la réunion.": "pt-wo-244-ex1",
    "Je vous envoie le compte rendu.": "pt-wo-244-ex2",
    "C'est impressionnant !": "pt-em-238-ex1",
    "C'est vraiment impressionnant !": "pt-em-238-ex2",
    "Je voudrais acheter un bouquet.": "pt-sh-274-ex1",
    "Je voudrais des fleurs.": "pt-sh-274-ex2",
    "Pouvez-vous prévenir mon ami ?": "pt-he-268-ex1",
    "Pouvez-vous prévenir ma mère ?": "pt-he-268-ex2",
    "Pouvez-vous me passer le restaurant ?": "pt-ph-232-ex1",
    "Pouvez-vous me passer la réception ?": "pt-ph-232-ex2",
    "Combien de temps on met ?": "pt-qu-249-ex1",
    "On met combien de temps pour y aller ?": "pt-qu-249-ex2",
    "Et toi, tu en penses quoi ?": "pt-op-224-ex1",
    "Et toi, t'en penses quoi ?": "pt-op-224-ex2",
    "Quand j'avais vingt ans, je voyageais.": "pt-st-222-ex1",
    "Quand j'avais vingt ans, j'étais insouciant.": "pt-st-222-ex2",
    "Encore un peu ?": "pt-so-238-ex1",
    "Tu en reprends ?": "pt-so-238-ex2",
    "J'ai pris des notes.": "pt-wo-245-ex1",
    "Je prends des notes.": "pt-wo-245-ex2",
    "Wow !": "pt-em-239-ex1",
    "Waouh !": "pt-em-239-ex2",
    "Je voudrais un bouquet pour un anniversaire.": "pt-sh-275-ex1",
    "Je voudrais un bouquet pour un mariage.": "pt-sh-275-ex2",
    "Je suis resté inconscient deux minutes.": "pt-he-269-ex1",
    "J'ai perdu connaissance quelques secondes.": "pt-he-269-ex2",
    "Attendez un instant, je vous prie.": "pt-ph-233-ex1",
    "Veuillez patienter un instant.": "pt-ph-233-ex2",
    "On met combien de temps ?": "pt-qu-250-ex1",
    "On met combien de temps à pied ?": "pt-qu-250-ex2",
    "T'es de mon avis ?": "pt-op-225-ex1",
    "T'es de mon avis sur ce point ?": "pt-op-225-ex2",
    "Pendant les vacances, on a visité Nice.": "pt-st-223-ex1",
    "Pendant les vacances, j'ai appris à plonger.": "pt-st-223-ex2",
    "Tu en veux encore ?": "pt-so-239-ex1",
    "Vous en voulez encore ?": "pt-so-239-ex2",
    "Qui prend des notes ?": "pt-wo-247-ex1",
    "Qui rédige le compte rendu ?": "pt-wo-247-ex2",
    "Chapeau bas !": "pt-em-240-ex1",
    "Chapeau bas, bravo !": "pt-em-240-ex2",
    "Vous faites des livraisons de fleurs ?": "pt-sh-276-ex1",
    "Vous livrez les fleurs ?": "pt-sh-276-ex2",
    "J'ai un rendez-vous chez le spécialiste.": "pt-he-270-ex1",
    "J'ai un rendez-vous chez le cardiologue.": "pt-he-270-ex2",
    "Je vous prie de patienter.": "pt-ph-234-ex1",
    "Merci de patienter un instant.": "pt-ph-234-ex2",
    "Tu mets combien de temps pour venir ?": "pt-qu-251-ex1",
    "Tu mets combien de temps pour cuisiner ?": "pt-qu-251-ex2",
    "Tu es de mon avis ?": "pt-op-226-ex1",
    "Tu es de mon avis, j'espère.": "pt-op-226-ex2",
    "Pendant les vacances d'été, j'ai travaillé.": "pt-st-224-ex1",
    "Pendant les vacances d'été, il a fait très chaud.": "pt-st-224-ex2",
    "Tu veux du dessert ?": "pt-so-241-ex1",
    "On passe au dessert ?": "pt-so-241-ex2",
    "Décisions prises hier.": "pt-wo-249-ex1",
    "Décision prise ce jour.": "pt-wo-249-ex2",
    "Je suis épaté.": "pt-em-241-ex1",
    "Je suis épaté par ta réussite.": "pt-em-241-ex2",
    "Vous faites des gâteaux d'anniversaire ?": "pt-sh-277-ex1",
    "Vous faites des gâteaux sur commande ?": "pt-sh-277-ex2",
    "Le spécialiste m'a dit que ça allait.": "pt-he-271-ex1",
    "Le spécialiste m'a dit de revenir.": "pt-he-271-ex2",
    "La communication est mauvaise.": "pt-ph-235-ex1",
    "On s'entend mal.": "pt-ph-235-ex2",
    "Tu connais un bon endroit pour danser ?": "pt-qu-253-ex1",
    "Tu connais un bon endroit pour pique-niquer ?": "pt-qu-253-ex2",
    "Tu penses comme moi ?": "pt-op-227-ex1",
    "Tu penses la même chose ?": "pt-op-227-ex2",
    "À Noël dernier, on s'est retrouvés.": "pt-st-225-ex1",
    "À Noël dernier, j'ai reçu un vélo.": "pt-st-225-ex2",
    "Tu reprendras bien un peu de café ?": "pt-so-242-ex1",
    "Un autre café ?": "pt-so-242-ex2",
    "Actions à mener : rappeler le client.": "pt-wo-250-ex1",
    "Actions à mener : envoyer le devis.": "pt-wo-250-ex2",
    "Je suis épatée.": "pt-em-242-ex1",
    "Je suis épatée, sincèrement.": "pt-em-242-ex2",
    "Il faut commander combien de temps avant ?": "pt-sh-278-ex1",
    "Combien de jours à l'avance ?": "pt-sh-278-ex2",
    "J'ai fait un examen.": "pt-he-272-ex1",
    "On m'a fait une échographie.": "pt-he-272-ex2",
    "Je vais raccrocher et rappeler.": "pt-ph-236-ex1",
    "Je raccroche et je rappelle.": "pt-ph-236-ex2",
    "Vous connaissez un café près d'ici ?": "pt-qu-254-ex1",
    "Vous connaissez un médecin près d'ici ?": "pt-qu-254-ex2",
    "Tu es d'accord avec moi sur ce point ?": "pt-op-229-ex1",
    "Vous êtes d'accord avec moi sur ce point ?": "pt-op-229-ex2",
    "À mon anniversaire, j'ai soufflé les bougies.": "pt-st-226-ex1",
    "À mon anniversaire, il est venu.": "pt-st-226-ex2",
    "C'était délicieux.": "pt-so-243-ex1",
    "C'était vraiment délicieux.": "pt-so-243-ex2",
    "Responsable : Marie.": "pt-wo-251-ex1",
    "Responsable : service technique.": "pt-wo-251-ex2",
    "Tu es incroyable.": "pt-em-243-ex1",
    "Tu es vraiment incroyable.": "pt-em-243-ex2",
    "Je voudrais une table pour une occasion spéciale.": "pt-sh-279-ex1",
    "C'est pour un anniversaire.": "pt-sh-279-ex2",
    "Les résultats sont bons.": "pt-he-273-ex1",
    "Les résultats sont normaux.": "pt-he-273-ex2",
    "Je raccroche.": "pt-ph-237-ex1",
    "Je vais raccrocher.": "pt-ph-237-ex2",
    "Tu connais quelqu'un qui parle français ?": "pt-qu-255-ex1",
    "Tu connais quelqu'un qui répare les vélos ?": "pt-qu-255-ex2",
    "Tu vois ce que je veux dire par là ?": "pt-op-230-ex1",
    "Vous voyez ce que je veux dire par là ?": "pt-op-230-ex2",
    "Au lycée, je jouais au basket.": "pt-st-227-ex1",
    "Au lycée, j'aimais la biologie.": "pt-st-227-ex2",
    "C'était un régal.": "pt-so-244-ex1",
    "Un vrai régal !": "pt-so-244-ex2",
    "Pour vendredi, s'il vous plaît.": "pt-wo-253-ex1",
    "Pour demain matin.": "pt-wo-253-ex2",
    "Tu es formidable.": "pt-em-244-ex1",
    "Tu es formidable, merci.": "pt-em-244-ex2",
    "Vous avez une chaise haute ?": "pt-sh-280-ex1",
    "Vous avez une chaise pour bébé ?": "pt-sh-280-ex2",
    "Les résultats sont mauvais.": "pt-he-274-ex1",
    "Il faut refaire les analyses.": "pt-he-274-ex2",
    "Garde la ligne.": "pt-ph-238-ex1",
    "Restez en ligne, s'il vous plaît.": "pt-ph-238-ex2",
    "Tu sais comment ça marche ?": "pt-qu-256-ex1",
    "Vous savez comment ça fonctionne ?": "pt-qu-256-ex2",
    "Tu me comprends ?": "pt-op-231-ex1",
    "Vous me comprenez ?": "pt-op-231-ex2",
    "À l'école, on faisait des dictées.": "pt-st-228-ex1",
    "À l'école, on chantait le matin.": "pt-st-228-ex2",
    "Merci pour le repas.": "pt-so-245-ex1",
    "Merci pour ce bon repas.": "pt-so-245-ex2",
    "C'est urgent.": "pt-wo-254-ex1",
    "C'est assez urgent.": "pt-wo-254-ex2",
    "Je t'admire.": "pt-em-245-ex1",
    "Je t'admire beaucoup.": "pt-em-245-ex2",
    "Vous avez un menu enfant ?": "pt-sh-281-ex1",
    "Il y a un menu enfant ?": "pt-sh-281-ex2",
    "Combien de temps pour les résultats ?": "pt-he-276-ex1",
    "Les résultats arrivent quand ?": "pt-he-276-ex2",
    "Je vous mets en attente.": "pt-ph-239-ex1",
    "Je vous mets en attente quelques secondes.": "pt-ph-239-ex2",
    "Tu sais comment ça s'appelle ?": "pt-qu-257-ex1",
    "Tu sais comment il s'appelle ?": "pt-qu-257-ex2",
    "Tu trouves pas ?": "pt-op-232-ex1",
    "Tu ne trouves pas ?": "pt-op-232-ex2",
    "Au travail, je prenais le métro.": "pt-st-229-ex1",
    "Au travail, je finissais tard.": "pt-st-229-ex2",
    "C'était très bon.": "pt-so-246-ex1",
    "C'était super bon.": "pt-so-246-ex2",
    "On a jusqu'à vendredi.": "pt-wo-256-ex1",
    "On a jusqu'à midi.": "pt-wo-256-ex2",
    "Je te respecte.": "pt-em-246-ex1",
    "Je te respecte pour ça.": "pt-em-246-ex2",
    "Je voudrais réserver pour ce soir.": "pt-sh-283-ex1",
    "Je voudrais réserver pour demain soir.": "pt-sh-283-ex2",
    "Je vais vous prescrire une analyse.": "pt-he-277-ex1",
    "Je vais vous prescrire une radio.": "pt-he-277-ex2",
    "Vous êtes en attente.": "pt-ph-240-ex1",
    "Merci de rester en ligne.": "pt-ph-240-ex2",
    "Comment ça s'appelle ?": "pt-qu-258-ex1",
    "Ça s'appelle comment ?": "pt-qu-258-ex2",
    "Tu ne trouves pas que c'est cher ?": "pt-op-233-ex1",
    "Tu ne trouves pas que c'est long ?": "pt-op-233-ex2",
    "Chez moi, on mangeait à sept heures.": "pt-st-230-ex1",
    "Chez moi, on parlait français.": "pt-st-230-ex2",
    "Tu cuisines très bien.": "pt-so-247-ex1",
    "Tu cuisines vraiment bien.": "pt-so-247-ex2",
    "Il nous reste deux jours.": "pt-wo-257-ex1",
    "Il nous reste une heure.": "pt-wo-257-ex2",
    "Ça me révolte.": "pt-em-247-ex1",
    "Ça me révolte de voir ça.": "pt-em-247-ex2",
    "Il reste une table pour ce soir ?": "pt-sh-285-ex1",
    "Il vous reste une table ?": "pt-sh-285-ex2",
    "Avez-vous des antécédents familiaux ?": "pt-he-278-ex1",
    "Il y a des maladies dans votre famille ?": "pt-he-278-ex2",
    "J'ai appelé trois fois.": "pt-ph-241-ex1",
    "Je vous ai appelé plusieurs fois.": "pt-ph-241-ex2",
    "C'est quoi le nom de cette rue ?": "pt-qu-260-ex1",
    "C'est quoi le nom de la station ?": "pt-qu-260-ex2",
    "Tu ne penses pas que c'est risqué ?": "pt-op-234-ex1",
    "Tu ne penses pas qu'il faut partir ?": "pt-op-234-ex2",
    "À la maison, on regardait la télé.": "pt-st-231-ex1",
    "À la maison, on jouait aux cartes.": "pt-st-231-ex2",
    "La prochaine fois c'est chez moi.": "pt-so-248-ex1",
    "La prochaine fois, je t'invite chez moi.": "pt-so-248-ex2",
    "On est à jour ?": "pt-wo-258-ex1",
    "Tout est à jour ?": "pt-wo-258-ex2",
    "Je trouve ça injuste.": "pt-em-248-ex1",
    "C'est injuste !": "pt-em-248-ex2",
    "Vous êtes complets ce soir ?": "pt-sh-286-ex1",
    "C'est complet ce soir ?": "pt-sh-286-ex2",
    "Prenez-vous des médicaments ?": "pt-he-279-ex1",
    "Vous prenez un traitement ?": "pt-he-279-ex2",
    "Vous ne m'avez pas rappelé.": "pt-ph-242-ex1",
    "J'attendais votre appel.": "pt-ph-242-ex2",
    "Quel est le nom de ce monument ?": "pt-qu-261-ex1",
    "Quel est le nom du restaurant ?": "pt-qu-261-ex2",
    "On est bien d'accord ?": "pt-op-235-ex1",
    "On est bien d'accord là-dessus ?": "pt-op-235-ex2",
    "Dans ma famille, on fêtait Noël.": "pt-st-232-ex1",
    "Dans ma famille, on cuisinait beaucoup.": "pt-st-232-ex2",
    "On se fait ça chez moi ?": "pt-so-249-ex1",
    "On se fait ça chez toi ?": "pt-so-249-ex2",
    "Oui, tout est à jour.": "pt-wo-259-ex1",
    "Oui, on est à jour.": "pt-wo-259-ex2",
    "C'est scandaleux.": "pt-em-249-ex1",
    "C'est vraiment scandaleux.": "pt-em-249-ex2",
    "C'est complet, dommage.": "pt-sh-287-ex1",
    "Tant pis, merci quand même.": "pt-sh-287-ex2",
    "Fumez-vous ?": "pt-he-280-ex1",
    "Vous buvez de l'alcool ?": "pt-he-280-ex2",
    "Je vous ai laissé un message vocal.": "pt-ph-243-ex1",
    "Avez-vous écouté mon message ?": "pt-ph-243-ex2",
    "C'est écrit comment ?": "pt-qu-262-ex1",
    "Comment c'est écrit ?": "pt-qu-262-ex2",
    "C'est bien ton avis ?": "pt-op-236-ex1",
    "C'est ton avis, ça ?": "pt-op-236-ex2",
    "Dans mon enfance, je passais mes étés à la mer.": "pt-st-233-ex1",
    "Dans mon enfance, on avait un chien.": "pt-st-233-ex2",
    "Si tu veux.": "pt-so-251-ex1",
    "Si vous voulez.": "pt-so-251-ex2",
    "Il reste encore deux points.": "pt-wo-260-ex1",
    "Il reste encore un dossier.": "pt-wo-260-ex2",
    "Je n'arrive pas à y croire.": "pt-em-250-ex1",
    "Je n'arrive pas à y croire, c'est fou.": "pt-em-250-ex2",
    "Un croissant, s'il vous plaît.": "pt-sh-291-ex1",
    "Deux croissants, s'il vous plaît.": "pt-sh-291-ex2",
    "Vous êtes allergique à quelque chose ?": "pt-he-281-ex1",
    "Avez-vous des allergies ?": "pt-he-281-ex2",
    "Écoutez votre messagerie.": "pt-ph-244-ex1",
    "Vous avez un message.": "pt-ph-244-ex2",
    "Tu peux l'épeler ?": "pt-qu-263-ex1",
    "Vous pouvez l'épeler ?": "pt-qu-263-ex2",
    "Ah vraiment ?": "pt-op-238-ex1",
    "Ah vraiment, tu crois ?": "pt-op-238-ex2",
    "À cette époque-là, je travaillais à Lyon.": "pt-st-234-ex1",
    "À cette époque-là, on n'avait pas internet.": "pt-st-234-ex2",
    "Si tu veux bien.": "pt-so-252-ex1",
    "Si tu veux bien, merci.": "pt-so-252-ex2",
    "Je suis en train de préparer le rapport.": "pt-wo-262-ex1",
    "Je suis en train de vérifier.": "pt-wo-262-ex2",
    "Ça me coupe le souffle.": "pt-em-251-ex1",
    "Ça me coupe le souffle à chaque fois.": "pt-em-251-ex2",
    "Une baguette, s'il vous plaît.": "pt-sh-292-ex1",
    "Une baguette tradition.": "pt-sh-292-ex2",
    "Avez-vous déjà eu une opération ?": "pt-he-282-ex1",
    "Avez-vous déjà eu des vertiges ?": "pt-he-282-ex2",
    "Je n'ai pas de message vocal.": "pt-ph-245-ex1",
    "Ma messagerie est pleine.": "pt-ph-245-ex2",
    "Tu peux me l'épeler ?": "pt-qu-264-ex1",
    "Vous me l'épellez ?": "pt-qu-264-ex2",
    "Tu trouves ?": "pt-op-239-ex1",
    "Ah, tu trouves ?": "pt-op-239-ex2",
    "Souvent, je me levais tôt.": "pt-st-235-ex1",
    "Souvent, je me promenais le soir.": "pt-st-235-ex2",
    "Si tu peux.": "pt-so-253-ex1",
    "Si tu peux, ça m'aiderait.": "pt-so-253-ex2",
    "Je suis dessus.": "pt-wo-263-ex1",
    "Je m'y mets tout de suite.": "pt-wo-263-ex2",
    "Ça me laisse sans voix.": "pt-em-252-ex1",
    "Ça me laisse sans voix, vraiment.": "pt-em-252-ex2",
    "C'est tout, merci beaucoup.": "pt-sh-294-ex1",
    "Ce sera tout, merci.": "pt-sh-294-ex2",
    "Je n'ai jamais été opéré.": "pt-he-283-ex1",
    "Je n'ai jamais eu de problème de santé.": "pt-he-283-ex2",
    "Je voudrais envoyer un vocal.": "pt-ph-246-ex1",
    "Je t'envoie un message vocal.": "pt-ph-246-ex2",
    "Qu'est-ce que tu entends par « là » ?": "pt-qu-265-ex1",
    "Qu'est-ce que tu entends par « rapide » ?": "pt-qu-265-ex2",
    "C'est ton avis.": "pt-op-240-ex1",
    "C'est ton avis, ce n'est pas le mien.": "pt-op-240-ex2",
    "Je n'avais jamais vu la mer.": "pt-st-236-ex1",
    "Je n'avais jamais goûté ça.": "pt-st-236-ex2",
    "Tu me dis oui ?": "pt-so-254-ex1",
    "Tu me dis oui, dis ?": "pt-so-254-ex2",
    "Je m'y mets maintenant.": "pt-wo-264-ex1",
    "Je commence tout de suite.": "pt-wo-264-ex2",
    "Je ne sais pas quoi dire.": "pt-em-253-ex1",
    "Je ne sais pas quoi répondre.": "pt-em-253-ex2",
    "Vous pouvez me l'emballer ?": "pt-sh-295-ex1",
    "Vous faites des paquets ?": "pt-sh-295-ex2",
    "Je suis enceinte de deux mois.": "pt-he-284-ex1",
    "Je suis enceinte de six semaines.": "pt-he-284-ex2",
    "Enregistre un message vocal.": "pt-ph-247-ex1",
    "Fais un vocal, c'est plus simple.": "pt-ph-247-ex2",
    "Ça veut dire quoi, au juste ?": "pt-qu-266-ex1",
    "Ça signifie quoi exactement ?": "pt-qu-266-ex2",
    "À ce qu'on dit, c'est excellent.": "pt-op-241-ex1",
    "À ce qu'on dit, il est très riche.": "pt-op-241-ex2",
    "Je n'avais jamais vu ça de ma vie.": "pt-st-237-ex1",
    "Je n'avais jamais rien vu de tel.": "pt-st-237-ex2",
    "Dis oui !": "pt-so-255-ex1",
    "Allez, dis oui !": "pt-so-255-ex2",
    "J'ai commencé le rapport.": "pt-wo-265-ex1",
    "J'ai commencé la révision.": "pt-wo-265-ex2",
    "Je suis sans voix.": "pt-em-254-ex1",
    "Je suis sans voix devant ça.": "pt-em-254-ex2",
    "Je voudrais un paquet cadeau.": "pt-sh-296-ex1",
    "Pouvez-vous faire un paquet cadeau ?": "pt-sh-296-ex2",
    "J'ai mal au ventre depuis ce matin.": "pt-he-286-ex1",
    "J'ai mal au ventre depuis hier.": "pt-he-286-ex2",
    "Tu peux m'envoyer ta localisation ?": "pt-ph-248-ex1",
    "Partage ta position, s'il te plaît.": "pt-ph-248-ex2",
    "Qu'est-ce que ça veut dire, au juste ?": "pt-qu-267-ex1",
    "Qu'est-ce que ça peut bien vouloir dire ?": "pt-qu-267-ex2",
    "Il paraît que c'est très beau.": "pt-op-242-ex1",
    "Il paraît qu'il a déménagé.": "pt-op-242-ex2",
    "C'était la première fois que je prenais l'avion.": "pt-st-238-ex1",
    "C'était la première fois qu'il venait.": "pt-st-238-ex2",
    "Je ne dirais pas non.": "pt-so-257-ex1",
    "Je ne dis pas non.": "pt-so-257-ex2",
    "J'ai terminé le rapport.": "pt-wo-266-ex1",
    "J'ai terminé ma partie.": "pt-wo-266-ex2",
    "En français, on dit comment ?": "pt-qu-268-ex1",
    "On dit comment en français ?": "pt-qu-268-ex2",
    "On dit que le café est bon ici.": "pt-op-243-ex1",
    "On dit que c'est un génie.": "pt-op-243-ex2",
    "C'était la première fois que je conduisais.": "pt-st-239-ex1",
    "C'était la première fois que je voyais ça.": "pt-st-239-ex2",
    "Ça dépend, tu veux quoi ?": "pt-so-259-ex1",
    "Ça dépend, c'est quoi ?": "pt-so-259-ex2",
    "J'ai envoyé le document à Marie.": "pt-wo-267-ex1",
    "J'ai envoyé le document au client.": "pt-wo-267-ex2",
    "C'est génial !": "pt-em-255-ex1",
    "C'est vraiment génial !": "pt-em-255-ex2",
    "Est-ce que vous avez des caddies ?": "pt-sh-297-ex1",
    "Où sont les paniers ?": "pt-sh-297-ex2",
    "J'ai des vertiges quand je me lève.": "pt-he-287-ex1",
    "J'ai des vertiges quand je marche.": "pt-he-287-ex2",
    "Voici ma localisation.": "pt-ph-249-ex1",
    "Je te partage ma position.": "pt-ph-249-ex2",
    "On dit comment pour « remercier » ?": "pt-qu-269-ex1",
    "On dit comment pour « commander » ?": "pt-qu-269-ex2",
    "Tout le monde dit que c'est parfait.": "pt-op-244-ex1",
    "Tout le monde dit que c'est trop cher.": "pt-op-244-ex2",
    "J'avais dix ans quand c'est arrivé.": "pt-st-240-ex1",
    "J'avais mon sac quand je l'ai vu.": "pt-st-240-ex2",
    "Ça finit à quelle heure ?": "pt-so-260-ex1",
    "Ça se termine à quelle heure ?": "pt-so-260-ex2",
    "J'ai reçu votre message.": "pt-wo-268-ex1",
    "J'ai reçu votre e-mail.": "pt-wo-268-ex2",
    "C'est super !": "pt-em-256-ex1",
    "C'est super, merci !": "pt-em-256-ex2",
    "Je peux laisser mon sac ?": "pt-sh-298-ex1",
    "Où puis-je laisser mon sac ?": "pt-sh-298-ex2",
    "J'ai du mal à dormir.": "pt-he-288-ex1",
    "Je me réveille toutes les nuits.": "pt-he-288-ex2",
    "Je t'ai envoyé ma position.": "pt-ph-250-ex1",
    "Tu as reçu ma position ?": "pt-ph-250-ex2",
    "C'est quel mot pour « poisson » ?": "pt-qu-270-ex1",
    "C'est quel mot, ça ?": "pt-qu-270-ex2",
    "Les gens pensent que c'est facile.": "pt-op-245-ex1",
    "Les gens pensent que c'est dangereux.": "pt-op-245-ex2",
    "J'avais peur qu'il ne revienne pas.": "pt-st-241-ex1",
    "J'avais peur que ce soit trop tard.": "pt-st-241-ex2",
    "Comment on s'habille ?": "pt-so-261-ex1",
    "On s'habille comment ?": "pt-so-261-ex2",
    "J'ai lu attentivement votre message.": "pt-wo-269-ex1",
    "J'ai lu attentivement le contrat.": "pt-wo-269-ex2",
    "C'est magnifique !": "pt-em-257-ex1",
    "C'est magnifique, cette vue !": "pt-em-257-ex2",
    "Combien de temps reste-t-il pour la promo ?": "pt-sh-299-ex1",
    "La promo dure jusqu'à quand ?": "pt-sh-299-ex2",
    "Je me sens stressé.": "pt-he-289-ex1",
    "Je me sens stressée.": "pt-he-289-ex2",
    "Regarde la carte.": "pt-ph-251-ex1",
    "C'est sur la carte.": "pt-ph-251-ex2",
    "C'est bien ça ou pas ?": "pt-qu-271-ex1",
    "C'est ça ou pas ?": "pt-qu-271-ex2",
    "Certains pensent que c'est faux.": "pt-op-246-ex1",
    "Certains pensent qu'il faut attendre.": "pt-op-246-ex2",
    "J'espérais qu'il viendrait.": "pt-st-242-ex1",
    "J'espérais que tout irait bien.": "pt-st-242-ex2",
    "Il y aura qui ?": "pt-so-262-ex1",
    "Qui sera là ?": "pt-so-262-ex2",
    "J'ai répondu au client.": "pt-wo-270-ex1",
    "J'ai répondu à votre message.": "pt-wo-270-ex2",
    "C'est splendide !": "pt-em-258-ex1",
    "C'est absolument splendide !": "pt-em-258-ex2",
    "Vous avez la carte de fidélité ?": "pt-sh-300-ex1",
    "Vous faites une carte de fidélité ?": "pt-sh-300-ex2",
    "Je voudrais du repos.": "pt-he-290-ex1",
    "J'ai besoin de dormir.": "pt-he-290-ex2",
    "Je voudrais faire un appel groupé.": "pt-ph-252-ex1",
    "On peut faire un appel à plusieurs ?": "pt-ph-252-ex2",
    "C'est ça ou c'est autre chose ?": "pt-qu-272-ex1",
    "C'est ça ou je me trompe ?": "pt-qu-272-ex2",
    "D'après les études, c'est efficace.": "pt-op-247-ex1",
    "D'après les études, ça aide.": "pt-op-247-ex2",
    "Je croyais que c'était fermé.": "pt-st-243-ex1",
    "Je croyais que tu savais.": "pt-st-243-ex2",
    "Tu as prévenu les autres ?": "pt-so-264-ex1",
    "Tu as invité les autres ?": "pt-so-264-ex2",
    "J'ai rappelé le client.": "pt-wo-271-ex1",
    "J'ai rappelé le service client.": "pt-wo-271-ex2",
    "C'est une merveille.": "pt-em-259-ex1",
    "C'est une vraie merveille.": "pt-em-259-ex2",
    "Puis-je avoir un verre d'eau ?": "pt-he-291-ex1",
    "Je peux avoir de l'eau ?": "pt-he-291-ex2",
    "Je voudrais ajouter Marie à l'appel.": "pt-ph-253-ex1",
    "Je voudrais ajouter une personne.": "pt-ph-253-ex2",
    "Tu confirmes ?": "pt-qu-273-ex1",
    "Vous confirmez ?": "pt-qu-273-ex2",
    "D'après les chiffres, ça augmente.": "pt-op-248-ex1",
    "D'après les chiffres, c'est stable.": "pt-op-248-ex2",
    "Je pensais que c'était lui.": "pt-st-244-ex1",
    "Je pensais que tu venais.": "pt-st-244-ex2",
    "Tu as invité qui ?": "pt-so-265-ex1",
    "Tu as convié qui ?": "pt-so-265-ex2",
    "C'est fait.": "pt-wo-272-ex1",
    "C'est fait, c'est envoyé.": "pt-wo-272-ex2",
    "Ça me rend heureux.": "pt-em-261-ex1",
    "Ça me rend vraiment heureux.": "pt-em-261-ex2",
    "Je me sens prêt à partir.": "pt-he-292-ex1",
    "Je peux rentrer chez moi ?": "pt-he-292-ex2",
    "Invite Paul à la réunion.": "pt-ph-254-ex1",
    "Ajoute Marie à la réunion.": "pt-ph-254-ex2",
    "Je peux y aller ?": "pt-qu-274-ex1",
    "Je peux y aller maintenant ?": "pt-qu-274-ex2",
    "À mon goût, c'est trop sucré.": "pt-op-249-ex1",
    "À mon goût, il manque du sel.": "pt-op-249-ex2",
    "Je savais que c'était dangereux.": "pt-st-245-ex1",
    "Je savais que tout allait bien.": "pt-st-245-ex2",
    "Je peux prévenir les autres ?": "pt-so-266-ex1",
    "Je préviens les autres ?": "pt-so-266-ex2",
    "C'est envoyé.": "pt-wo-273-ex1",
    "Je viens de l'envoyer.": "pt-wo-273-ex2",
    "Ça me rend heureuse.": "pt-em-262-ex1",
    "Ça me rend heureuse de te voir.": "pt-em-262-ex2",
    "Je vais appeler mon assurance.": "pt-he-295-ex1",
    "Je dois prévenir mon assurance.": "pt-he-295-ex2",
    "Je t'envoie l'invitation.": "pt-ph-255-ex1",
    "Tu as reçu l'invitation ?": "pt-ph-255-ex2",
    "On peut y aller ?": "pt-qu-276-ex1",
    "On peut y aller maintenant ?": "pt-qu-276-ex2",
    "Pour ma part, je suis prêt.": "pt-op-250-ex1",
    "Pour ma part, je n'ai pas vu.": "pt-op-250-ex2",
    "Je ne savais pas que tu étais là.": "pt-st-246-ex1",
    "Je ne savais pas que c'était ouvert.": "pt-st-246-ex2",
    "On prévient qui ?": "pt-so-267-ex1",
    "Qui est au courant ?": "pt-so-267-ex2",
    "C'est signé.": "pt-wo-274-ex1",
    "Le contrat est signé.": "pt-wo-274-ex2",
    "Ça me fait du bien.": "pt-em-263-ex1",
    "Ça me fait beaucoup de bien.": "pt-em-263-ex2",
    "Voici mon numéro de dossier.": "pt-he-296-ex1",
    "Mon numéro de dossier est + [numéro]": "pt-he-296-ex2",
    "J'ai accepté l'invitation.": "pt-ph-256-ex1",
    "J'ai refusé l'invitation.": "pt-ph-256-ex2",
    "On y va maintenant ?": "pt-qu-277-ex1",
    "On y va tout de suite ?": "pt-qu-277-ex2",
    "Sans doute.": "pt-op-251-ex1",
    "Sans doute, demain.": "pt-op-251-ex2",
    "Je ne savais pas quoi faire.": "pt-st-247-ex1",
    "Je ne savais plus quoi dire.": "pt-st-247-ex2",
    "Je m'occupe de réserver.": "pt-so-268-ex1",
    "Je me charge de réserver.": "pt-so-268-ex2",
    "C'est réglé.": "pt-wo-275-ex1",
    "C'est réglé, tout est en ordre.": "pt-wo-275-ex2",
    "Ça me repose.": "pt-em-264-ex1",
    "Ça me repose un peu.": "pt-em-264-ex2",
    "Je crois que je vais vomir.": "pt-he-297-ex1",
    "J'ai la nausée.": "pt-he-297-ex2",
    "L'appel est enregistré.": "pt-ph-257-ex1",
    "Je vais enregistrer l'appel.": "pt-ph-257-ex2",
    "C'est prêt ?": "pt-qu-278-ex1",
    "C'est prêt dans combien de temps ?": "pt-qu-278-ex2",
    "Peut-être.": "pt-op-252-ex1",
    "Peut-être, on verra.": "pt-op-252-ex2",
    "Je ne comprenais pas.": "pt-st-248-ex1",
    "Je ne comprenais pas un mot.": "pt-st-248-ex2",
    "Tu t'occupes de la musique ?": "pt-so-269-ex1",
    "Tu t'occupes du dessert ?": "pt-so-269-ex2",
    "Rien à signaler.": "pt-wo-276-ex1",
    "Ras.": "pt-wo-276-ex2",
    "Ça me détend.": "pt-em-265-ex1",
    "Ça me détend beaucoup.": "pt-em-265-ex2",
    "Je ne peux pas avaler ce comprimé.": "pt-he-298-ex1",
    "Je peux l'écraser ?": "pt-he-298-ex2",
    "Le micro est coupé.": "pt-ph-258-ex1",
    "J'ai coupé mon micro.": "pt-ph-258-ex2",
    "Ça marche si je viens à huit heures ?": "pt-qu-280-ex1",
    "Ça marche si je paie par carte ?": "pt-qu-280-ex2",
    "Probablement.": "pt-op-253-ex1",
    "Probablement pas.": "pt-op-253-ex2",
    "Je ne comprenais pas ce qui se passait.": "pt-st-249-ex1",
    "Je ne comprenais pas ce qu'il disait.": "pt-st-249-ex2",
    "Je viens avec une amie.": "pt-so-271-ex1",
    "Je viens avec un ami.": "pt-so-271-ex2",
    "Tout est en ordre.": "pt-wo-277-ex1",
    "Tout est prêt.": "pt-wo-277-ex2",
    "Je me sens en paix.": "pt-em-266-ex1",
    "Je me sens en paix ici.": "pt-em-266-ex2",
    "Est-ce que ce médicament contient du sucre ?": "pt-he-299-ex1",
    "Il contient du sucre ?": "pt-he-299-ex2",
    "Coupe ton micro, s'il te plaît.": "pt-ph-259-ex1",
    "Vous êtes en sourdine.": "pt-ph-259-ex2",
    "Il y a un problème ?": "pt-qu-281-ex1",
    "Quel est le problème ?": "pt-qu-281-ex2",
    "Sûrement pas.": "pt-op-254-ex1",
    "Sûrement pas comme ça.": "pt-op-254-ex2",
    "Tout allait bien jusqu'à ce qu'il arrive.": "pt-st-250-ex1",
    "Tout allait bien jusqu'à ce que ça change.": "pt-st-250-ex2",
    "Je viendrai avec mon copain.": "pt-so-272-ex1",
    "Je viendrai avec ma copine.": "pt-so-272-ex2",
    "Je vous envoie la version finale.": "pt-wo-279-ex1",
    "Voici la version corrigée.": "pt-wo-279-ex2",
    "Je suis serein.": "pt-em-267-ex1",
    "Je suis serein maintenant.": "pt-em-267-ex2",
    "Je voudrais une boîte de paracétamol.": "pt-he-300-ex1",
    "Je voudrais un tube de crème.": "pt-he-300-ex2",
    "Je suis en sourdine ?": "pt-ph-260-ex1",
    "On ne m'entend pas ?": "pt-ph-260-ex2",
    "C'est à qui le tour ?": "pt-qu-282-ex1",
    "C'est qui le suivant ?": "pt-qu-282-ex2",
    "Certainement pas.": "pt-op-255-ex1",
    "Certainement pas dans ces conditions.": "pt-op-255-ex2",
    "Tout se passait bien quand la pluie est arrivée.": "pt-st-251-ex1",
    "Tout se passait bien quand il a appelé.": "pt-st-251-ex2",
    "Est-ce que mon copain peut venir ?": "pt-so-273-ex1",
    "Est-ce que ma copine peut venir ?": "pt-so-273-ex2",
    "J'ai fait les modifications.": "pt-wo-281-ex1",
    "J'ai intégré vos remarques.": "pt-wo-281-ex2",
    "Je suis sereine.": "pt-em-268-ex1",
    "Je suis plus sereine.": "pt-em-268-ex2",
    "Activez votre caméra.": "pt-ph-261-ex1",
    "Tu peux allumer ta caméra ?": "pt-ph-261-ex2",
    "Ça te fait rire ?": "pt-qu-284-ex1",
    "Ça te plaît à ce point ?": "pt-qu-284-ex2",
    "Je n'en suis pas sûr.": "pt-op-256-ex1",
    "Je n'en suis pas sûr du tout.": "pt-op-256-ex2",
    "Tout était calme quand la porte s'est ouverte.": "pt-st-252-ex1",
    "Tout était calme quand tout a explosé.": "pt-st-252-ex2",
    "On se retrouve là-bas.": "pt-so-274-ex1",
    "Je te retrouve là-bas.": "pt-so-274-ex2",
    "Merci pour vos remarques.": "pt-wo-283-ex1",
    "Merci pour vos retours.": "pt-wo-283-ex2",
    "Je suis tranquille.": "pt-em-269-ex1",
    "Laisse-moi tranquille, s'il te plaît.": "pt-em-269-ex2",
    "Je préfère couper ma caméra.": "pt-ph-262-ex1",
    "Je laisse ma caméra éteinte.": "pt-ph-262-ex2",
    "Tu as compris ce que j'ai dit ?": "pt-qu-285-ex1",
    "Vous avez compris ce que j'ai dit ?": "pt-qu-285-ex2",
    "Je n'en suis pas certain.": "pt-op-257-ex1",
    "Je n'en suis pas certain, en fait.": "pt-op-257-ex2",
    "On était en train de manger quand il est arrivé.": "pt-st-253-ex1",
    "On était en train de partir quand elle a appelé.": "pt-st-253-ex2",
    "Je passe te prendre.": "pt-so-276-ex1",
    "Je viens te chercher.": "pt-so-276-ex2",
    "Je vous remercie pour ces précisions.": "pt-wo-284-ex1",
    "Merci pour ces informations.": "pt-wo-284-ex2",
    "Je suis inquiet pour le résultat.": "pt-em-270-ex1",
    "Je suis inquiet pour l'avenir.": "pt-em-270-ex2",
    "La caméra ne s'allume pas.": "pt-ph-263-ex1",
    "L'image ne s'affiche pas.": "pt-ph-263-ex2",
    "On fait comme ça ?": "pt-qu-286-ex1",
    "On fait comme ça, alors ?": "pt-qu-286-ex2",
    "Je ne sais pas vraiment.": "pt-op-258-ex1",
    "Je ne sais pas vraiment, moi.": "pt-op-258-ex2",
    "On venait de partir quand il a appelé.": "pt-st-254-ex1",
    "On venait d'arriver quand il a plu.": "pt-st-254-ex2",
    "Tu viens me chercher ?": "pt-so-278-ex1",
    "Tu peux venir me chercher ?": "pt-so-278-ex2",
    "C'est très clair, merci.": "pt-wo-285-ex1",
    "C'est limpide, merci.": "pt-wo-285-ex2",
    "Ça me travaille.": "pt-em-271-ex1",
    "Ça me travaille un peu.": "pt-em-271-ex2",
    "Tu m'entends et tu me vois ?": "pt-ph-264-ex1",
    "On se voit et on s'entend ?": "pt-ph-264-ex2",
    "Tu as d'autres questions ?": "pt-qu-287-ex1",
    "Vous avez d'autres questions ?": "pt-qu-287-ex2",
    "Franchement, c'est bizarre.": "pt-op-259-ex1",
    "Franchement, je ne sais pas.": "pt-op-259-ex2",
    "Je venais juste de sortir.": "pt-st-255-ex1",
    "Je venais juste de commencer.": "pt-st-255-ex2",
    "On fait du covoiturage ?": "pt-so-279-ex1",
    "On y va ensemble en voiture ?": "pt-so-279-ex2",
    "Je comprends mieux.": "pt-wo-286-ex1",
    "C'est plus clair maintenant.": "pt-wo-286-ex2",
    "J'y pense tout le temps.": "pt-em-272-ex1",
    "Je n'arrête pas d'y penser.": "pt-em-272-ex2",
    "Oui, je te vois et je t'entends.": "pt-ph-265-ex1",
    "Parfaitement.": "pt-ph-265-ex2",
    "Où est la gare exactement ?": "pt-qu-288-ex1",
    "Où est mon sac exactement ?": "pt-qu-288-ex2",
    "Honnêtement, ça m'étonne.": "pt-op-260-ex1",
    "Honnêtement, je préfère ça.": "pt-op-260-ex2",
    "J'ai tout de suite compris.": "pt-st-256-ex1",
    "J'ai tout de suite appelé.": "pt-st-256-ex2",
    "Je peux payer l'essence.": "pt-so-280-ex1",
    "On partage l'essence ?": "pt-so-280-ex2",
    "Je vérifie tout de suite.": "pt-wo-288-ex1",
    "Je regarde tout de suite.": "pt-wo-288-ex2",
    "Je suis de mauvaise humeur aujourd'hui.": "pt-em-274-ex1",
    "Je suis un peu de mauvaise humeur.": "pt-em-274-ex2",
    "La réunion est sur Zoom.": "pt-ph-266-ex1",
    "La réunion est sur Teams.": "pt-ph-266-ex2",
    "Où sont passés mes clés ?": "pt-qu-289-ex1",
    "Où sont passés les enfants ?": "pt-qu-289-ex2",
    "Sincèrement, je suis content.": "pt-op-261-ex1",
    "Sincèrement, je te le déconseille.": "pt-op-261-ex2",
    "J'ai immédiatement prévenu mon chef.": "pt-st-257-ex1",
    "J'ai immédiatement accepté.": "pt-st-257-ex2",
    "On se contactera.": "pt-so-281-ex1",
    "On se rappelle.": "pt-so-281-ex2",
    "Laissez-moi vérifier.": "pt-wo-289-ex1",
    "Je vais vérifier auprès du service.": "pt-wo-289-ex2",
    "Excuse-moi, je suis un peu tendu.": "pt-em-275-ex1",
    "Excusez-moi, je suis un peu tendu.": "pt-em-275-ex2",
    "Le lien de la réunion est dans le mail.": "pt-ph-267-ex1",
    "Le lien de la réunion est sur le calendrier.": "pt-ph-267-ex2",
    "Comment on dit « gare » en français ?": "pt-qu-290-ex1",
    "Comment on dit « fenêtre » en français ?": "pt-qu-290-ex2",
    "À vrai dire, je n'ai pas compris.": "pt-op-262-ex1",
    "À vrai dire, c'est compliqué.": "pt-op-262-ex2",
    "J'ai d'abord refusé.": "pt-st-258-ex1",
    "J'ai d'abord hésité.": "pt-st-258-ex2",
    "Je t'envoie l'adresse.": "pt-so-282-ex1",
    "Je te l'envoie tout de suite.": "pt-so-282-ex2",
    "Je dois vérifier auprès de mon chef.": "pt-wo-290-ex1",
    "Je dois vérifier auprès du service juridique.": "pt-wo-290-ex2",
    "Je suis débordé.": "pt-em-276-ex1",
    "Je suis complètement débordé.": "pt-em-276-ex2",
    "Je vais te partager mon écran.": "pt-ph-268-ex1",
    "Regarde mon écran.": "pt-ph-268-ex2",
    "Comment est-ce que ça s'écrit ?": "pt-qu-291-ex1",
    "Comment est-ce que ça se prononce ?": "pt-qu-291-ex2",
    "Pour être honnête, je n'aime pas.": "pt-op-263-ex1",
    "Pour être honnête, je ne sais pas.": "pt-op-263-ex2",
    "J'ai ensuite réfléchi.": "pt-st-259-ex1",
    "J'ai ensuite changé d'avis.": "pt-st-259-ex2",
    "Voici l'adresse.": "pt-so-283-ex1",
    "Je te l'écris.": "pt-so-283-ex2",
    "Je vous réponds après vérification.": "pt-wo-291-ex1",
    "Je vous confirme après vérification.": "pt-wo-291-ex2",
    "Je suis débordée.": "pt-em-277-ex1",
    "Je suis débordée en ce moment.": "pt-em-277-ex2",
    "Tu vois mon écran ?": "pt-ph-269-ex1",
    "Vous voyez ce que je partage ?": "pt-ph-269-ex2",
    "Pourriez-vous m'aider, s'il vous plaît ?": "pt-qu-293-ex1",
    "Pourriez-vous répéter, s'il vous plaît ?": "pt-qu-293-ex2",
    "En toute franchise, c'est faux.": "pt-op-264-ex1",
    "En toute franchise, c'est un échec.": "pt-op-264-ex2",
    "J'ai enfin trouvé la réponse.": "pt-st-260-ex1",
    "J'ai enfin pu dormir.": "pt-st-260-ex2",
    "Je te fais suivre le lien.": "pt-so-285-ex1",
    "Je t'envoie le lien.": "pt-so-285-ex2",
    "Je vous confirme que tout est prêt.": "pt-wo-292-ex1",
    "Je vous confirme que nous serons là.": "pt-wo-292-ex2",
    "J'ai beaucoup de choses à faire.": "pt-em-278-ex1",
    "J'ai beaucoup à faire aujourd'hui.": "pt-em-278-ex2",
    "Le partage d'écran ne marche pas.": "pt-ph-270-ex1",
    "Je n'arrive pas à partager mon écran.": "pt-ph-270-ex2",
    "Qu'est-ce que c'est que cette machine ?": "pt-qu-294-ex1",
    "Qu'est-ce que c'est que ce bruit ?": "pt-qu-294-ex2",
    "Je vais te dire une chose.": "pt-op-265-ex1",
    "Je vais te dire une chose : c'est non.": "pt-op-265-ex2",
    "J'ai même pleuré.": "pt-st-261-ex1",
    "J'ai même oublié de fermer.": "pt-st-261-ex2",
    "Je t'ajoute au groupe.": "pt-so-286-ex1",
    "Je t'ajoute à la conversation.": "pt-so-286-ex2",
    "Je vous confirme la réception du colis.": "pt-wo-293-ex1",
    "Je vous confirme la réception de votre message.": "pt-wo-293-ex2",
    "Je suis pris toute la semaine.": "pt-em-279-ex1",
    "Je suis prise toute la semaine.": "pt-em-279-ex2",
    "Je vais t'envoyer le fichier.": "pt-ph-271-ex1",
    "Je t'envoie le document.": "pt-ph-271-ex2",
    "Qui est-ce que c'est ?": "pt-qu-295-ex1",
    "Qui est-ce que c'est, lui ?": "pt-qu-295-ex2",
    "Je te le dis franchement.": "pt-op-266-ex1",
    "Je te le dis franchement, ça marche.": "pt-op-266-ex2",
    "J'ai aussi parlé à sa mère.": "pt-st-262-ex1",
    "J'ai aussi visité le musée.": "pt-st-262-ex2",
    "Je t'envoie le plan.": "pt-so-288-ex1",
    "Je t'envoie l'itinéraire.": "pt-so-288-ex2",
    "Je vous informe que la réunion est reportée.": "pt-wo-294-ex1",
    "Je vous informe de la fermeture exceptionnelle.": "pt-wo-294-ex2",
    "Je n'ai pas le temps.": "pt-em-280-ex1",
    "Je n'ai pas le temps en ce moment.": "pt-em-280-ex2",
    "Le fichier est dans le cloud.": "pt-ph-272-ex1",
    "Je l'ai mis sur Drive.": "pt-ph-272-ex2",
    "Tu as un stylo sur toi ?": "pt-qu-297-ex1",
    "Tu as ton portable sur toi ?": "pt-qu-297-ex2",
    "Je te dis ça comme ça.": "pt-op-267-ex1",
    "Je te dis ça comme ça, sans pression.": "pt-op-267-ex2",
    "J'ai encore oublié mon parapluie.": "pt-st-263-ex1",
    "J'ai encore gagné.": "pt-st-263-ex2",
    "Tu as mon numéro ?": "pt-so-289-ex1",
    "Vous avez mon numéro ?": "pt-so-289-ex2",
    "Je vous prie de noter que le magasin ferme à midi.": "pt-wo-295-ex1",
    "Merci de noter que + [phrase]": "pt-wo-295-ex2",
    "Je suis disponible.": "pt-em-281-ex1",
    "Je suis disponible à partir de midi.": "pt-em-281-ex2",
    "Voici le lien du dossier.": "pt-ph-273-ex1",
    "Je t'envoie l'accès au dossier.": "pt-ph-273-ex2",
    "Serait-il possible de payer par carte, s'il vous plaît ?": "pt-qu-299-ex1",
    "Serait-il possible de changer la date, s'il vous plaît ?": "pt-qu-299-ex2",
    "Ne le prends pas mal, mais c'est faux.": "pt-op-268-ex1",
    "Ne le prends pas mal, mais tu exagères.": "pt-op-268-ex2",
    "Je n'ai pas pu dormir.": "pt-st-264-ex1",
    "Je n'ai pas pu venir.": "pt-st-264-ex2",
    "Enregistre mon numéro.": "pt-so-291-ex1",
    "Note mon numéro.": "pt-so-291-ex2",
    "Merci de noter que le délai est court.": "pt-wo-296-ex1",
    "Merci de noter que je serai absent.": "pt-wo-296-ex2",
    "Je suis libre ce soir.": "pt-em-282-ex1",
    "Je suis libre demain.": "pt-em-282-ex2",
    "Je n'ai pas accès au dossier.": "pt-ph-274-ex1",
    "Ils m'ont refusé l'accès.": "pt-ph-274-ex2",
    "C'est à combien de minutes d'ici ?": "pt-qu-300-ex1",
    "C'est à combien de minutes en bus ?": "pt-qu-300-ex2",
    "Sans vouloir te vexer, c'est limite.": "pt-op-269-ex1",
    "Sans vouloir te vexer, tu te trompes.": "pt-op-269-ex2",
    "Je n'ai pas voulu insister.": "pt-st-265-ex1",
    "Je n'ai pas voulu déranger.": "pt-st-265-ex2",
    "Je t'ai envoyé le message.": "pt-so-293-ex1",
    "Je viens de t'envoyer un message.": "pt-so-293-ex2",
    "Pour information, le budget est augmenté.": "pt-wo-297-ex1",
    "Pour votre information, + [phrase]": "pt-wo-297-ex2",
    "Je me sens mieux depuis hier.": "pt-em-283-ex1",
    "Je me sens mieux depuis la sortie de l'hôpital.": "pt-em-283-ex2",
    "Demande l'accès.": "pt-ph-275-ex1",
    "Je vais demander l'accès.": "pt-ph-275-ex2",
    "Pardon, mais je ne suis pas d'accord.": "pt-op-270-ex1",
    "Pardon, mais je ne suis pas d'accord du tout.": "pt-op-270-ex2",
    "Je n'ai rien pu faire.": "pt-st-267-ex1",
    "Je n'ai rien pu dire.": "pt-st-267-ex2",
    "Tu l'as reçu ?": "pt-so-294-ex1",
    "Vous l'avez reçu ?": "pt-so-294-ex2",
    "À titre informatif, voici les tarifs.": "pt-wo-298-ex1",
    "Pour info, + [phrase]": "pt-wo-298-ex2",
    "Ça va de mieux en mieux.": "pt-em-284-ex1",
    "Ça va de mieux en mieux, merci.": "pt-em-284-ex2",
    "Je vais t'ajouter au document.": "pt-ph-276-ex1",
    "Je te donne accès au document.": "pt-ph-276-ex2",
    "Enfin bref, ça dépend.": "pt-op-271-ex1",
    "Enfin bref, tu vois quoi.": "pt-op-271-ex2",
    "Je n'ai rien compris.": "pt-st-268-ex1",
    "Je n'ai rien compris à ce qu'il disait.": "pt-st-268-ex2",
    "Oui, j'ai bien reçu.": "pt-so-295-ex1",
    "Oui, je l'ai bien reçu.": "pt-so-295-ex2",
    "Je vous transmets l'information.": "pt-wo-299-ex1",
    "Je vous fais passer l'information.": "pt-wo-299-ex2",
    "Ça ne va pas en s'arrangeant.": "pt-em-285-ex1",
    "Ça ne s'arrange pas.": "pt-em-285-ex2",
    "Je ne peux pas modifier le document.": "pt-ph-277-ex1",
    "Le document est en lecture seule.": "pt-ph-277-ex2",
    "Bon, alors on fait quoi ?": "pt-op-272-ex1",
    "Bon, je vais y aller.": "pt-op-272-ex2",
    "Je n'ai rien vu.": "pt-st-269-ex1",
    "Je n'ai rien vu venir.": "pt-st-269-ex2",
    "Parfait, merci.": "pt-so-296-ex1",
    "Parfait, merci beaucoup.": "pt-so-296-ex2",
    "Je vais mieux, merci.": "pt-em-286-ex1",
    "Je vais beaucoup mieux, merci.": "pt-em-286-ex2",
    "Vous pouvez le modifier ?": "pt-ph-278-ex1",
    "Tu peux corriger ?": "pt-ph-278-ex2",
    "Alors, c'est possible ou pas ?": "pt-op-273-ex1",
    "Alors, qu'est-ce que tu dis ?": "pt-op-273-ex2",
    "J'ai tout vu.": "pt-st-270-ex1",
    "J'ai tout vu de la fenêtre.": "pt-st-270-ex2",
    "Super, merci beaucoup.": "pt-so-297-ex1",
    "Génial, merci !": "pt-so-297-ex2",
    "Je suis en forme.": "pt-em-287-ex1",
    "Je suis en pleine forme.": "pt-em-287-ex2",
    "Je l'ai modifié.": "pt-ph-279-ex1",
    "C'est corrigé.": "pt-ph-279-ex2",
    "Donc, c'est réglé.": "pt-op-274-ex1",
    "Donc, on est d'accord.": "pt-op-274-ex2",
    "J'ai tout expliqué.": "pt-st-271-ex1",
    "J'ai tout expliqué au policier.": "pt-st-271-ex2",
    "Je t'envoie une invitation.": "pt-so-298-ex1",
    "Je t'envoie le faire-part.": "pt-so-298-ex2",
    "Je pète la forme.": "pt-em-288-ex1",
    "Je pète la forme aujourd'hui.": "pt-em-288-ex2",
    "Je vais le remplir.": "pt-ph-280-ex1",
    "Tu peux remplir le formulaire en ligne ?": "pt-ph-280-ex2",
    "Donc voilà.": "pt-op-275-ex1",
    "Donc voilà, c'est fait.": "pt-op-275-ex2",
    "J'ai tout raconté à ma mère.": "pt-st-272-ex1",
    "J'ai tout raconté à mon ami.": "pt-st-272-ex2",
    "C'est un pot de départ.": "pt-so-299-ex1",
    "On organise un pot de départ.": "pt-so-299-ex2",
    "Je suis d'humeur joyeuse.": "pt-em-289-ex1",
    "Je suis d'humeur joyeuse aujourd'hui.": "pt-em-289-ex2",
    "Le formulaire est en ligne.": "pt-ph-281-ex1",
    "Voici le lien du formulaire.": "pt-ph-281-ex2",
    "Voilà ce que je pense.": "pt-op-276-ex1",
    "Voilà ce que j'en pense.": "pt-op-276-ex2",
    "J'ai appelé ma sœur.": "pt-st-273-ex1",
    "J'ai appelé les pompiers.": "pt-st-273-ex2",
    "On enterre sa vie de célibataire.": "pt-so-300-ex1",
    "On fête son départ en retraite.": "pt-so-300-ex2",
    "Je suis frais et dispos.": "pt-em-290-ex1",
    "Je suis frais et dispos ce matin.": "pt-em-290-ex2",
    "J'ai envoyé le formulaire.": "pt-ph-282-ex1",
    "J'ai validé le formulaire.": "pt-ph-282-ex2",
    "Voilà mon avis.": "pt-op-277-ex1",
    "Voilà mon avis, à toi de voir.": "pt-op-277-ex2",
    "J'ai reçu une lettre.": "pt-st-275-ex1",
    "J'ai reçu un appel.": "pt-st-275-ex2",
    "Je suis content de ta réussite.": "pt-em-291-ex1",
    "Je suis content pour toi.": "pt-em-291-ex2",
    "Validez, s'il vous plaît.": "pt-ph-283-ex1",
    "Cliquez sur « Valider ».": "pt-ph-283-ex2",
    "Si tu veux mon avis, c'est trop cher.": "pt-op-278-ex1",
    "Si tu veux mon avis, refuse.": "pt-op-278-ex2",
    "J'ai écrit une lettre.": "pt-st-276-ex1",
    "J'ai écrit un mot.": "pt-st-276-ex2",
    "Je suis content que tu sois là.": "pt-em-293-ex1",
    "Je suis content que ça te plaise.": "pt-em-293-ex2",
    "Cliquez sur « Envoyer ».": "pt-ph-284-ex1",
    "N'oubliez pas de cliquer sur « Envoyer ».": "pt-ph-284-ex2",
    "Si tu me demandes, c'est une bonne idée.": "pt-op-279-ex1",
    "Si tu me demandes, je dirais non.": "pt-op-279-ex2",
    "J'ai lu un article.": "pt-st-277-ex1",
    "J'ai lu ton message.": "pt-st-277-ex2",
    "Je suis heureux que vous soyez venus.": "pt-em-294-ex1",
    "Je suis heureux que tout se passe bien.": "pt-em-294-ex2",
    "Je n'ai pas cliqué sur « Envoyer ».": "pt-ph-285-ex1",
    "J'ai oublié de valider.": "pt-ph-285-ex2",
    "Moi, je pense que c'est trop.": "pt-op-280-ex1",
    "Moi, je préfère attendre.": "pt-op-280-ex2",
    "J'ai entendu dire que c'était bien.": "pt-st-278-ex1",
    "J'ai entendu dire qu'il avait déménagé.": "pt-st-278-ex2",
    "Je regrette que ce soit annulé.": "pt-em-295-ex1",
    "Je regrette qu'il ne puisse pas venir.": "pt-em-295-ex2",
    "J'ai cliqué sur le mauvais bouton.": "pt-ph-286-ex1",
    "Je me suis trompé de page.": "pt-ph-286-ex2",
    "Moi, je pense que c'est possible.": "pt-op-281-ex1",
    "Moi, je pense que tu as raison.": "pt-op-281-ex2",
    "On m'a dit que c'était fermé.": "pt-st-279-ex1",
    "On m'a dit que tu cherchais un logement.": "pt-st-279-ex2",
    "Je suis désolé que tu sois déçu.": "pt-em-296-ex1",
    "Je suis désolé que ce soit arrivé.": "pt-em-296-ex2",
    "Revenez en arrière.": "pt-ph-287-ex1",
    "Appuyez sur « Retour ».": "pt-ph-287-ex2",
    "Moi, je trouve que c'est mieux.": "pt-op-282-ex1",
    "Moi, je trouve que ça vaut le coup.": "pt-op-282-ex2",
    "On m'a raconté qu'il avait gagné.": "pt-st-280-ex1",
    "On m'a raconté une histoire drôle.": "pt-st-280-ex2",
    "Ça me fait de la peine.": "pt-em-297-ex1",
    "Ça me fait de la peine de le voir comme ça.": "pt-em-297-ex2",
    "Je vais revenir en arrière.": "pt-ph-288-ex1",
    "Je retourne à la page précédente.": "pt-ph-288-ex2",
    "Moi, je dirais que c'est trop.": "pt-op-283-ex1",
    "Moi, je dirais que oui.": "pt-op-283-ex2",
    "Il m'a dit que tout irait bien.": "pt-st-281-ex1",
    "Il m'a dit qu'il venait.": "pt-st-281-ex2",
    "Ça me fait mal.": "pt-em-298-ex1",
    "Ça me fait mal de l'admettre.": "pt-em-298-ex2",
    "La page a expiré.": "pt-ph-289-ex1",
    "Ma session est terminée.": "pt-ph-289-ex2",
    "Je dirais que c'est parfait.": "pt-op-284-ex1",
    "Je dirais que c'est bien.": "pt-op-284-ex2",
    "Elle m'a dit que ce n'était pas grave.": "pt-st-282-ex1",
    "Elle m'a dit qu'elle arrivait.": "pt-st-282-ex2",
    "J'ai le cœur brisé.": "pt-em-299-ex1",
    "J'ai le cœur brisé depuis cette histoire.": "pt-em-299-ex2",
    "Il faut se reconnecter.": "pt-ph-290-ex1",
    "Reconnectez-vous, s'il vous plaît.": "pt-ph-290-ex2",
    "Je dirais même que c'est mieux.": "pt-op-285-ex1",
    "Je dirais même que c'est indispensable.": "pt-op-285-ex2",
    "Il m'a demandé mon avis.": "pt-st-283-ex1",
    "Il m'a demandé la permission.": "pt-st-283-ex2",
    "Je me sens trahi.": "pt-em-300-ex1",
    "Je me sens trahi par mon ami.": "pt-em-300-ex2",
    "Je me suis reconnecté.": "pt-ph-291-ex1",
    "C'est bon, je suis connecté.": "pt-ph-291-ex2",
    "On peut dire que c'est réussi.": "pt-op-286-ex1",
    "On peut dire que ça va.": "pt-op-286-ex2",
    "Il m'a demandé de l'aider.": "pt-st-284-ex1",
    "Il m'a demandé de patienter.": "pt-st-284-ex2",
    "Je suis connecté au Wi-Fi.": "pt-ph-292-ex1",
    "Je suis en 4G.": "pt-ph-292-ex2",
    "On peut penser que c'est la cause.": "pt-op-287-ex1",
    "On peut penser qu'il refuse.": "pt-op-287-ex2",
    "Il m'a proposé de conduire.": "pt-st-285-ex1",
    "Il m'a proposé de venir.": "pt-st-285-ex2",
    "Je n'ai pas de connexion.": "pt-ph-293-ex1",
    "Je suis hors ligne.": "pt-ph-293-ex2",
    "Disons que c'est possible.": "pt-op-288-ex1",
    "Disons que ça peut marcher.": "pt-op-288-ex2",
    "J'ai promis de revenir.": "pt-st-286-ex1",
    "J'ai promis de ne rien dire.": "pt-st-286-ex2",
    "Je suis en ligne.": "pt-ph-294-ex1",
    "Tu es en ligne ?": "pt-ph-294-ex2",
    "Mettons que tu aies raison.": "pt-op-289-ex1",
    "Mettons que ce soit vrai.": "pt-op-289-ex2",
    "J'ai décidé de partir.": "pt-st-287-ex1",
    "J'ai décidé de recommencer.": "pt-st-287-ex2",
    "Le message a été lu.": "pt-ph-295-ex1",
    "Il a lu mon message.": "pt-ph-295-ex2",
    "Ce qui est sûr, c'est que c'est cher.": "pt-op-290-ex1",
    "Ce qui est sûr, c'est qu'il faut partir.": "pt-op-290-ex2",
    "J'ai essayé de comprendre.": "pt-st-288-ex1",
    "J'ai essayé de fermer la porte.": "pt-st-288-ex2",
    "Le message n'est pas parti.": "pt-ph-296-ex1",
    "Le message est resté en attente.": "pt-ph-296-ex2",
    "Ce qui est certain, c'est qu'il ment.": "pt-op-291-ex1",
    "Ce qui est certain, c'est que ça change tout.": "pt-op-291-ex2",
    "J'ai réussi à ouvrir la porte.": "pt-st-289-ex1",
    "J'ai réussi à le joindre.": "pt-st-289-ex2",
    "J'ai envoyé le message deux fois.": "pt-ph-297-ex1",
    "Désolé, c'est parti deux fois.": "pt-ph-297-ex2",
    "Deux choses à dire.": "pt-op-293-ex1",
    "Deux choses à dire : c'est cher et loin.": "pt-op-293-ex2",
    "J'ai oublié de fermer.": "pt-st-290-ex1",
    "J'ai oublié de te dire.": "pt-st-290-ex2",
    "Je vais supprimer le message.": "pt-ph-298-ex1",
    "Tu peux supprimer ton message ?": "pt-ph-298-ex2",
    "Point un : le prix.": "pt-op-294-ex1",
    "Point un : la date.": "pt-op-294-ex2",
    "J'ai arrêté de fumer.": "pt-st-291-ex1",
    "J'ai arrêté de courir.": "pt-st-291-ex2",
    "J'ai supprimé le message par erreur.": "pt-ph-299-ex1",
    "Je ne peux pas le récupérer.": "pt-ph-299-ex2",
    "Point deux : le temps.": "pt-op-295-ex1",
    "Point deux : la distance.": "pt-op-295-ex2",
    "J'ai commencé à courir.": "pt-st-292-ex1",
    "J'ai commencé à comprendre.": "pt-st-292-ex2",
    "Je voudrais transférer le message.": "pt-ph-300-ex1",
    "Je voudrais transférer la pièce jointe.": "pt-ph-300-ex2",
    "Je parle en connaissance de cause.": "pt-op-296-ex1",
    "Je parle en connaissance de cause, j'ai essayé.": "pt-op-296-ex2",
    "J'ai continué à marcher.": "pt-st-293-ex1",
    "J'ai continué à chercher.": "pt-st-293-ex2",
    "Je sais de quoi je parle.": "pt-op-297-ex1",
    "Je sais de quoi je parle, c'est mon métier.": "pt-op-297-ex2",
    "J'ai fini de manger.": "pt-st-294-ex1",
    "J'ai fini de travailler.": "pt-st-294-ex2",
    "Fais comme tu veux.": "pt-op-298-ex1",
    "Faites comme vous voulez.": "pt-op-298-ex2",
    "Je vais te raconter une histoire.": "pt-st-295-ex1",
    "Je vais te raconter ce qui s'est passé.": "pt-st-295-ex2",
    "Comme tu veux.": "pt-op-299-ex1",
    "Comme vous voulez.": "pt-op-299-ex2",
    "Il était une fois un prince.": "pt-st-296-ex1",
    "Il était une fois une petite maison.": "pt-st-296-ex2",
    "C'est toi qui vois.": "pt-op-300-ex1",
    "C'est vous qui voyez.": "pt-op-300-ex2",
    "Le jour de mon mariage, il a plu.": "pt-st-297-ex1",
    "Le jour de mon mariage, tout le monde était là.": "pt-st-297-ex2",
    "Ça a été un moment inoubliable.": "pt-st-298-ex1",
    "Ça a été une catastrophe.": "pt-st-298-ex2",
    "Ça m'a pris par surprise.": "pt-st-299-ex1",
    "Ça m'a complètement pris par surprise.": "pt-st-299-ex2",
    "Je m'en souviendrai toujours.": "pt-st-300-ex1",
    "Je m'en souviendrai longtemps.": "pt-st-300-ex2",
    "Salut, moi c'est Léa.": "vb-greeting-02-cas",
    "Bonjour, je m'appelle Léa. Enchantée.": "vb-greeting-02-pol",
    "Bonjour, je me présente : Léa Martin.": "vb-greeting-02-for",
    "Salut !": "vb-greeting-03-cas",
    "Bonjour !": "vb-greeting-03-pol",
    "Bonjour, excusez-moi de vous déranger.": "vb-greeting-03-for",
    "Hello, ça va ?": "vb-greeting-04-cas",
    "Bonjour, ça va bien ?": "vb-greeting-04-pol",
    "Bonjour Madame, j'espère que vous allez bien.": "vb-greeting-04-for",
    "Allez, salut !": "vb-greeting-05-cas",
    "Au revoir, bonne journée !": "vb-greeting-05-pol",
    "Au revoir, passez une excellente journée.": "vb-greeting-05-for",
    "C'est quoi le code du wifi ?": "vb-cafe-02-cas",
    "Quel est le mot de passe du wifi, s'il vous plaît ?": "vb-cafe-02-pol",
    "Pourriez-vous me communiquer le code du wifi ?": "vb-cafe-02-for",
    "Vous avez du lait d'avoine ?": "vb-cafe-03-cas",
    "Est-ce que vous avez du lait d'avoine, s'il vous plaît ?": "vb-cafe-03-pol",
    "Auriez-vous du lait d'avoine ?": "vb-cafe-03-for",
    "L'addition, quand vous pouvez.": "vb-cafe-04-cas",
    "Pourriez-vous m'apporter l'addition, s'il vous plaît ?": "vb-cafe-04-for",
    "C'est vraiment délicieux, merci.": "vb-cafe-05-pol",
    "Je vous félicite, ce café est excellent.": "vb-cafe-05-for",
    "Excusez-moi, où est la gare, s'il vous plaît ?": "vb-request-02-pol",
    "Pourriez-vous m'indiquer le chemin de la gare ?": "vb-request-02-for",
    "Vous pouvez répéter plus lentement, s'il vous plaît ?": "vb-request-03-pol",
    "Pourriez-vous répéter plus lentement, s'il vous plaît ?": "vb-request-03-for",
    "Tu me prends en photo ?": "vb-request-04-cas",
    "Vous pouvez nous prendre en photo, s'il vous plaît ?": "vb-request-04-pol",
    "Pourriez-vous nous photographier, s'il vous plaît ?": "vb-request-04-for",
    "Tu me gardes ma place ?": "vb-request-05-cas",
    "Est-ce que vous pouvez garder ma place, s'il vous plaît ?": "vb-request-05-pol",
    "Pourriez-vous garder ma place un instant ?": "vb-request-05-for",
    "Oups, pardon !": "vb-apology-02-cas",
    "Pardon, excusez-moi.": "vb-apology-02-pol",
    "Toutes mes excuses, je ne vous ai pas vu.": "vb-apology-02-for",
    "J'ai complètement oublié, désolé.": "vb-apology-03-cas",
    "Je suis désolé, j'ai oublié notre rendez-vous.": "vb-apology-03-pol",
    "Je vous prie de m'excuser, j'ai manqué notre rendez-vous.": "vb-apology-03-for",
    "Oups, c'est ma faute.": "vb-apology-04-cas",
    "Je suis désolé pour l'erreur, je corrige ça.": "vb-apology-04-pol",
    "Je vous présente mes excuses pour cette erreur.": "vb-apology-04-for",
    "Pardon, je vous coupe.": "vb-apology-05-cas",
    "Excusez-moi de vous interrompre.": "vb-apology-05-pol",
    "Je vous prie de m'excuser de vous interrompre.": "vb-apology-05-for",
    "Merci !": "vb-thanks-02-cas",
    "Merci beaucoup, c'était délicieux.": "vb-thanks-02-pol",
    "Je vous remercie, le repas était excellent.": "vb-thanks-02-for",
    "Merci, t'es un amour.": "vb-thanks-03-cas",
    "Merci pour votre aide, c'est très aimable.": "vb-thanks-03-pol",
    "Je vous remercie chaleureusement de votre aide.": "vb-thanks-03-for",
    "Merci pour l'invit', c'était top !": "vb-thanks-04-cas",
    "Merci pour votre accueil, c'était très agréable.": "vb-thanks-04-pol",
    "Je vous remercie de votre accueil si chaleureux.": "vb-thanks-04-for",
    "Merci pour ton message !": "vb-thanks-05-cas",
    "Merci pour votre message.": "vb-thanks-05-pol",
    "Je vous remercie de votre message et de votre attention.": "vb-thanks-05-for",
    "Qu'est-ce que vous faites comme travail ?": "vb-smalltalk-02-pol",
    "Puis-je vous demander ce que vous faites dans la vie ?": "vb-smalltalk-02-for",
    "Tu fais quoi ce week-end ?": "vb-smalltalk-03-cas",
    "Vous avez des projets pour le week-end ?": "vb-smalltalk-03-pol",
    "Avez-vous prévu quelque chose pour ce week-end ?": "vb-smalltalk-03-for",
    "Vous venez d'où ?": "vb-smalltalk-04-pol",
    "Puis-je vous demander d'où vous venez ?": "vb-smalltalk-04-for",
    "Allez, je file, à plus !": "vb-smalltalk-05-cas",
    "Je vais vous laisser, bonne soirée !": "vb-smalltalk-05-pol",
    "Je vais devoir vous quitter, je vous souhaite une excellente soirée.": "vb-smalltalk-05-for",
    "Tu peux me donner un coup de main ?": "vb-work-02-cas",
    "Est-ce que vous pouvez m'aider sur ce dossier ?": "vb-work-02-pol",
    "Pourriez-vous m'apporter votre aide sur ce dossier, s'il vous plaît ?": "vb-work-02-for",
    "On décale la réunion à demain ?": "vb-work-03-cas",
    "Serait-il possible de décaler la réunion à demain ?": "vb-work-03-pol",
    "Je vous prie de bien vouloir décaler la réunion à demain.": "vb-work-03-for",
    "Je suis pas trop d'accord.": "vb-work-04-cas",
    "Je me permets d'exprimer une réserve sur ce point.": "vb-work-04-for",
    "On peut parler de mon salaire ?": "vb-work-05-cas",
    "Je voudrais discuter de mon salaire.": "vb-work-05-pol",
    "Je souhaiterais aborder la question de ma rémunération.": "vb-work-05-for",
    "Puis-je savoir qui est à l'appareil ?": "vb-phone-02-pol",
    "Pourrais-je savoir qui est à l'appareil, s'il vous plaît ?": "vb-phone-02-for",
    "Tu peux lui dire que j'ai appelé ?": "vb-phone-03-cas",
    "Pouvez-vous laisser un message à Madame Martin ?": "vb-phone-03-pol",
    "Je vous prie de bien vouloir transmettre un message à Madame Martin.": "vb-phone-03-for",
    "Je te rappelle plus tard.": "vb-phone-04-cas",
    "Je vous recontacte dans les plus brefs délais.": "vb-phone-04-for",
    "Merci, bonne journée, au revoir.": "vb-phone-05-pol",
    "Je vous remercie, je vous souhaite une excellente journée.": "vb-phone-05-for",
    "Tu es vraiment très beau.": "vb-dating-02-cas",
    "Vous êtes très charmant.": "vb-dating-02-pol",
    "Puis-je vous demander votre numéro ?": "vb-dating-03-pol",
    "Auriez-vous l'amabilité de me confier votre numéro ?": "vb-dating-03-for",
    "C'était trop bien ce soir !": "vb-dating-04-cas",
    "J'ai passé une très bonne soirée.": "vb-dating-04-pol",
    "Je vous remercie pour cette soirée très agréable.": "vb-dating-04-for",
    "Je te préviens, j'ai pas trop le temps en ce moment.": "vb-dating-05-cas",
    "Merci pour hier, mais je ne pense pas que ce soit une bonne idée.": "vb-dating-05-pol",
    "Je vous remercie pour cette soirée, mais je préfère ne pas donner suite.": "vb-dating-05-for",
    "Ça fait trois fois que je vous le dis !": "vb-conflict-02-cas",
    "Excusez-moi, pourriez-vous baisser le son, s'il vous plaît ?": "vb-conflict-02-pol",
    "Je vous prie de bien vouloir réduire le volume, s'il vous plaît.": "vb-conflict-02-for",
    "T'es sérieux ? Pas du tout !": "vb-conflict-03-cas",
    "Je comprends votre point de vue, mais je ne le partage pas.": "vb-conflict-03-for",
    "C'est pas possible, j'ai le ticket !": "vb-conflict-04-cas",
    "Je ne comprends pas, j'ai pourtant gardé le ticket.": "vb-conflict-04-pol",
    "Je me permets d'insister, j'ai conservé le reçu de l'achat.": "vb-conflict-04-for",
    "Bon, on arrête, ça sert à rien.": "vb-conflict-05-cas",
    "Calmons-nous, on va en parler calmement.": "vb-conflict-05-pol",
    "Je vous propose de poursuivre cette discussion plus sereinement.": "vb-conflict-05-for",
    "Je rentre tard ce soir, m'man.": "vb-family-02-cas",
    "Je vais rentrer un peu tard ce soir, maman.": "vb-family-02-pol",
    "Je vous préviens que je rentrerai tard ce soir.": "vb-family-02-for",
    "Merci pour le cadeau, tata !": "vb-family-03-cas",
    "Merci beaucoup pour le cadeau, ma tante.": "vb-family-03-pol",
    "Je vous remercie infiniment pour ce très gentil cadeau.": "vb-family-03-for",
    "Tu peux garder les petits samedi ?": "vb-family-04-cas",
    "Est-ce que tu pourrais garder les enfants samedi ?": "vb-family-04-pol",
    "Pourriez-vous garder les enfants samedi, si cela ne vous dérange pas ?": "vb-family-04-for",
    "Viens manger à la maison dimanche !": "vb-family-05-cas",
    "Ça te dirait de venir dîner à la maison dimanche ?": "vb-family-05-pol",
    "Nous serions ravis de vous recevoir à dîner dimanche.": "vb-family-05-for",
    "Tu me prêtes ta perceuse ?": "vb-neighbor-02-cas",
    "Est-ce que vous auriez une perceuse à me prêter ?": "vb-neighbor-02-pol",
    "Pourriez-vous me prêter une perceuse, s'il vous plaît ?": "vb-neighbor-02-for",
    "C'est qui, ces poubelles devant la porte ?": "vb-neighbor-03-cas",
    "Excusez-moi, les poubelles sont restées devant l'immeuble.": "vb-neighbor-03-pol",
    "Je me permets de vous signaler que les poubelles n'ont pas été rentrées.": "vb-neighbor-03-for",
    "On prend un café un de ces jours ?": "vb-neighbor-04-cas",
    "Ça vous dirait un café un de ces jours ?": "vb-neighbor-04-pol",
    "Je serais ravi de vous inviter à prendre un café.": "vb-neighbor-04-for",
    "Bonne journée, voisin !": "vb-neighbor-05-cas",
    "Vous avez plus grand ?": "vb-shopping-02-cas",
    "Est-ce que vous auriez la taille au-dessus ?": "vb-shopping-02-pol",
    "Pourriez-vous me montrer la taille supérieure, s'il vous plaît ?": "vb-shopping-02-for",
    "Puis-je l'essayer, s'il vous plaît ?": "vb-shopping-03-pol",
    "Serait-il possible d'essayer cet article ?": "vb-shopping-03-for",
    "Vous me faites un petit prix ?": "vb-shopping-04-cas",
    "Est-ce que vous pourriez faire un petit geste sur le prix ?": "vb-shopping-04-pol",
    "Serait-il possible d'obtenir une remise sur cet article ?": "vb-shopping-04-for",
    "Je regarde, merci.": "vb-shopping-05-cas",
    "Merci, je regarde seulement.": "vb-shopping-05-pol",
    "Je vous remercie, je souhaite simplement regarder.": "vb-shopping-05-for",
    "Vous venez d'où, si ce n'est pas indiscret ?": "vb-travel-02-pol",
    "Pourriez-vous me dire de quelle région vous venez ?": "vb-travel-02-for",
    "Un sandwich, s'il vous plaît.": "vb-travel-03-cas",
    "Je voudrais un sandwich, s'il vous plaît.": "vb-travel-03-pol",
    "Pourrais-je avoir un sandwich, je vous prie ?": "vb-travel-03-for",
    "Je peux charger mon tél ?": "vb-travel-04-cas",
    "Est-ce que je pourrais recharger mon téléphone ?": "vb-travel-04-pol",
    "Serait-il possible de recharger mon téléphone ?": "vb-travel-04-for",
    "À plus, les amis !": "vb-travel-05-cas",
    "Au revoir, c'était très sympa !": "vb-travel-05-pol",
    "Je vous remercie pour cette agréable rencontre.": "vb-travel-05-for",
    "Je peux pas venir, je suis malade.": "vb-health-02-cas",
    "Je ne me sens pas bien, je vais devoir rester chez moi.": "vb-health-02-pol",
    "Je suis dans l'obligation de m'absenter pour raison de santé.": "vb-health-02-for",
    "Vous avez un truc pour la toux ?": "vb-health-03-cas",
    "Auriez-vous quelque chose contre la toux ?": "vb-health-03-pol",
    "Pourriez-vous me conseiller un traitement contre la toux ?": "vb-health-03-for",
    "Repose-toi bien !": "vb-health-04-cas",
    "Prends bien soin de toi et repose-toi.": "vb-health-04-pol",
    "Je vous souhaite un prompt rétablissement.": "vb-health-04-for",
    "Ça va mieux, merci.": "vb-health-05-cas",
    "Je me sens beaucoup mieux, merci.": "vb-health-05-pol",
    "Je vous remercie, je vais désormais bien mieux.": "vb-health-05-for",
    "Ça me plaît bien, ton idée.": "vb-opinion-02-cas",
    "Votre idée me plaît beaucoup.": "vb-opinion-02-pol",
    "Cette proposition me paraît particulièrement pertinente.": "vb-opinion-02-for",
    "Je sais pas trop, là.": "vb-opinion-03-cas",
    "Je ne suis pas certain de bien comprendre.": "vb-opinion-03-pol",
    "Je souhaiterais obtenir quelques précisions avant de me prononcer.": "vb-opinion-03-for",
    "Franchement, c'était nul.": "vb-opinion-04-cas",
    "J'ai trouvé le film un peu décevant.": "vb-opinion-04-pol",
    "Ce film m'a paru manquer de profondeur.": "vb-opinion-04-for",
    "Pas faux, ce que tu dis.": "vb-opinion-05-cas",
    "C'est un bon point, en effet.": "vb-opinion-05-pol",
    "C'est une remarque tout à fait pertinente.": "vb-opinion-05-for",
    "On va manger un bout ?": "vb-invitation-02-cas",
    "Ça vous dirait de déjeuner ensemble aujourd'hui ?": "vb-invitation-02-pol",
    "Pourrions-nous partager un déjeuner afin de discuter du dossier ?": "vb-invitation-02-for",
    "Oui, carrément !": "vb-invitation-03-cas",
    "Avec grand plaisir, merci !": "vb-invitation-03-pol",
    "Je vous remercie de votre invitation et l'accepte avec joie.": "vb-invitation-03-for",
    "Désolé, je peux pas.": "vb-invitation-04-cas",
    "Je suis désolé, je ne pourrai pas venir.": "vb-invitation-04-pol",
    "Je vous remercie pour votre invitation, mais je ne pourrai malheureusement pas y assister.": "vb-invitation-04-for",
    "Je peux ramener un ami ?": "vb-invitation-05-cas",
    "Est-ce que je peux venir accompagné ?": "vb-invitation-05-pol",
    "Serait-il possible de venir accompagné d'un proche ?": "vb-invitation-05-for",
    "Beau boulot !": "vb-compliment-02-cas",
    "Votre travail est vraiment très réussi.": "vb-compliment-02-pol",
    "Je vous félicite pour la qualité de ce travail.": "vb-compliment-02-for",
    "J'aime trop ta veste !": "vb-compliment-03-cas",
    "Cette veste vous va très bien.": "vb-compliment-03-pol",
    "Votre tenue est d'une élégance remarquable.": "vb-compliment-03-for",
    "Ton français est super, franchement !": "vb-compliment-04-cas",
    "Vous parlez très bien français !": "vb-compliment-04-pol",
    "Votre français est excellent, vraiment.": "vb-compliment-04-for",
    "Arrête, c'est rien !": "vb-compliment-05-cas",
    "Merci, c'est très gentil.": "vb-compliment-05-pol",
    "Je vous remercie pour ce compliment.": "vb-compliment-05-for",
    "Désolé, j'ai rien sur moi.": "vb-refuse-02-cas",
    "Je regrette, je ne peux pas te prêter cette somme.": "vb-refuse-02-pol",
    "Je ne me permets pas d'accéder à cette demande.": "vb-refuse-02-for",
    "Là, je peux pas, j'ai trop de trucs.": "vb-refuse-03-cas",
    "Je ne pourrai pas m'en charger cette semaine.": "vb-refuse-03-pol",
    "Je me vois dans l'impossibilité de prendre en charge ce dossier.": "vb-refuse-03-for",
    "Ah non, pas ce soir.": "vb-refuse-04-cas",
    "Je suis désolé, mais ce soir ne me convient pas.": "vb-refuse-04-pol",
    "Je vous remercie pour l'invitation, mais je ne pourrai y assister.": "vb-refuse-04-for",
    "J'aimerais un peu de calme, s'il vous plaît.": "vb-refuse-05-pol",
    "Je vous serais reconnaissant de respecter mon besoin de calme.": "vb-refuse-05-for",
    "Avez-vous bien reçu mon message ?": "vb-online-02-pol",
    "Je me permets de revenir vers vous concernant mon précédent courriel.": "vb-online-02-for",
    "Je vous réponds dès que possible.": "vb-online-03-pol",
    "Je vous adresserai une réponse détaillée dans les meilleurs délais.": "vb-online-03-for",
    "Merci, c'est top !": "vb-online-04-cas",
    "Merci beaucoup pour votre retour.": "vb-online-04-pol",
    "Je vous remercie pour votre réponse rapide et précise.": "vb-online-04-for",
    "À plus !": "vb-online-05-cas",
    "Bonne journée, à bientôt.": "vb-online-05-pol",
    "Je désire un café, s'il vous plaît.": "tb-13-textbook",
    "Un petit café, s'il vous plaît.": "tb-13-real",
    "Je souhaiterais commander le plat du jour.": "tb-14-textbook",
    "Je vais prendre le plat du jour.": "tb-14-real",
    "Pourriez-vous m'apporter l'addition ?": "tb-15-textbook",
    "L'addition, s'il vous plaît !": "tb-15-real",
    "Ce prix me semble trop élevé.": "tb-19-textbook",
    "C'est trop cher, là.": "tb-19-real",
    "Nous devons partir maintenant.": "tb-20-textbook",
    "Bon, on y va ?": "tb-20-real",
    "Je dois me retirer.": "tb-22-textbook",
    "Faut que j'y aille.": "tb-22-real",
    "Auriez-vous l'amabilité de m'aider ?": "tb-24-textbook",
    "Tu peux me filer un coup de main ?": "tb-24-real",
    "Pourriez-vous répéter votre phrase ?": "tb-26-textbook",
    "Pardon ?": "tb-26-real",
    "Parlez plus lentement, s'il vous plaît.": "tb-27-textbook",
    "Doucement, s'il vous plaît.": "tb-27-real",
    "Je ne maîtrise pas la langue française.": "tb-28-textbook",
    "Je parle pas hyper bien français.": "tb-28-real",
    "Je suis extrêmement fatigué.": "tb-29-textbook",
    "J'ai la flemme.": "tb-29-real",
    "Je suis très heureux.": "tb-30-textbook",
    "Je suis trop content !": "tb-30-real",
    "Cela me convient parfaitement.": "tb-31-textbook",
    "Ça marche.": "tb-31-real",
    "Certainement.": "tb-33-textbook",
    "Carrément.": "tb-33-real",
    "Il est possible que je vienne.": "tb-34-textbook",
    "Peut-être, à voir.": "tb-34-real",
    "Je crains de ne pas pouvoir accepter.": "tb-35-textbook",
    "Ça va pas être possible.": "tb-35-real",
    "Ce n'est pas d'une grande importance.": "tb-37-textbook",
    "C'est pas grave.": "tb-37-real",
    "Vous avez très bon goût.": "tb-39-textbook",
    "La classe !": "tb-39-real",
    "C'est épouvantable.": "tb-41-textbook",
    "C'est la galère.": "tb-41-real",
    "J'éprouve une sensation de faim.": "tb-42-textbook",
    "J'ai la dalle.": "tb-42-real",
    "Je n'ai plus d'argent.": "tb-43-textbook",
    "Je suis fauché.": "tb-43-real",
    "Passons à table.": "tb-44-textbook",
    "À table !": "tb-44-real",
    "Ce mets est succulent.": "tb-45-textbook",
    "C'est un délice !": "tb-45-real",
    "Je prends congé.": "tb-46-textbook",
    "Allez, je file.": "tb-46-real",
    "Veuillez garder le silence.": "tb-47-textbook",
    "Chut !": "tb-47-real",
    "Attendez-moi, s'il vous plaît.": "tb-49-textbook",
    "Attends-moi, deux secondes !": "tb-49-real",
    "J'arrive immédiatement.": "tb-50-textbook",
    "J'arrive !": "tb-50-real",
    "Je prends en charge l'addition.": "tb-53-textbook",
    "C'est pour moi.": "tb-53-real",
    "Nous pourrions partager l'addition.": "tb-54-textbook",
    "On partage ?": "tb-54-real",
    "Je ne dispose d'aucune information.": "tb-56-textbook",
    "Chais pas.": "tb-56-real",
    "Vous avez entièrement raison.": "tb-57-textbook",
    "T'as raison.": "tb-57-real",
    "Où est la station de taxis ?": "tb-61-textbook",
    "Où c'est, les taxis ?": "tb-61-real",
    "Le bus arrive-t-il bientôt ?": "tb-62-textbook",
    "Le bus arrive bientôt ?": "tb-62-real",
    "C'est acceptable.": "tb-67-textbook",
    "C'est nickel.": "tb-67-real",
    "Pourquoi faites-vous cela ?": "tb-69-textbook",
    "Tu fais ça pourquoi ?": "tb-69-real",
    "Je ne suis pas de cet avis.": "tb-70-textbook",
    "Pas du tout.": "tb-70-real",
    "Je ne sais pas.": "tb-72-textbook",
    "J'sais pas.": "tb-72-real",
    "Je ne veux pas.": "tb-75-textbook",
    "J'veux pas.": "tb-75-real",
    "Veuillez m'excuser.": "tb-77-textbook",
    "Désolé !": "tb-77-real",
    "Je vous présente mes excuses pour le retard.": "tb-78-textbook",
    "Désolé pour le retard.": "tb-78-real",
    "Oui, je le veux bien.": "tb-79-textbook",
    "Ouais.": "tb-79-real",
    "Non, je ne le souhaite pas.": "tb-80-textbook",
    "Nah.": "tb-80-real",
    "Je ne comprends pas ce que vous dites.": "tb-81-textbook",
    "Je comprends pas.": "tb-81-real",
    "Bonjour à tous.": "tb-83-textbook",
    "Salut tout le monde !": "tb-83-real",
    "Je me présente, je m'appelle Paul.": "tb-86-textbook",
    "Moi, c'est Paul.": "tb-86-real",
    "Je travaille dans le domaine de la finance.": "tb-87-textbook",
    "Je bosse dans la finance.": "tb-87-real",
    "Je suis actuellement occupé.": "tb-88-textbook",
    "J'ai pas le temps, là.": "tb-88-real",
    "Nous pourrions nous retrouver demain.": "tb-89-textbook",
    "On se voit demain ?": "tb-89-real",
    "L'addition, je vous prie.": "tb-91-textbook",
    "On peut avoir l'addition ?": "tb-91-real",
    "Pourriez-vous consentir une remise ?": "tb-93-textbook",
    "Vous me faites un p'tit prix ?": "tb-93-real",
    "Je fais l'acquisition de cet article.": "tb-95-textbook",
    "Je le prends.": "tb-95-real",
    "Cela m'ennuie profondément.": "tb-97-textbook",
    "Ça me saoule.": "tb-97-real",
    "Je suis empli de joie.": "tb-98-textbook",
    "Je suis trop content.": "tb-98-real",
    "Je suis pressé par le temps.": "tb-103-textbook",
    "J'suis pressé.": "tb-103-real",
    "La distance est considérable.": "tb-105-textbook",
    "C'est vachement loin.": "tb-105-real",
    "C'est à proximité immédiate.": "tb-106-textbook",
    "C'est juste à côté.": "tb-106-real",
    "Le coût est élevé.": "tb-107-textbook",
    "Ça coûte la peau du dos.": "tb-107-real",
    "C'est aisément réalisable.": "tb-108-textbook",
    "C'est fastoche.": "tb-108-real",
    "C'est d'une difficulté extrême.": "tb-109-textbook",
    "C'est chaud.": "tb-109-real",
    "Je vous prie de bien vouloir m'excuser.": "tb-110-textbook",
    "Désolé, je m'excuse.": "tb-110-real",
    "Je vous félicite chaleureusement.": "tb-112-textbook",
    "Bravo, c'est super !": "tb-112-real",
    "Je suis à la recherche de cet objet.": "tb-114-textbook",
    "Je cherche mon portable.": "tb-114-real",
    "Où se trouvent les sanitaires ?": "tb-115-textbook",
    "C'est où, les toilettes ?": "tb-115-real",
    "Il convient de tourner à gauche.": "tb-118-textbook",
    "Tu tournes à gauche.": "tb-118-real",
    "Il fait une température agréable.": "tb-120-textbook",
    "Il fait bon.": "tb-120-real",
    "Il pleut abondamment.": "tb-121-textbook",
    "Il pleut des cordes.": "tb-121-real",
    "La température est caniculaire.": "tb-122-textbook",
    "On crève de chaleur.": "tb-122-real",
    "Il fait une température glaciale.": "tb-123-textbook",
    "Il caille.": "tb-123-real",
    "Je demeurerai à mon domicile.": "tb-126-textbook",
    "Je reste à la maison.": "tb-126-real",
    "Accepteriez-vous de dîner avec moi ?": "tb-127-textbook",
    "Ça te dit de dîner ?": "tb-127-real",
    "J'éprouve de l'affection pour vous.": "tb-128-textbook",
    "Je t'aime bien.": "tb-128-real",
    "Je vous aime.": "tb-129-textbook",
    "Je t'aime.": "tb-129-real",
    "Puis-je avoir de l'eau, s'il vous plaît ?": "tb-16-textbook"
  };
  function b2AudioFor(text) {
    var k = sampleKey(text);
    if (!k || !Object.prototype.hasOwnProperty.call(B2_AUDIO_MAP, k)) return null;
    return B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3';
  }
  function sampleAudioFor(text) {
    var k = sampleKey(text);
    if (!k) return null;
    var f = Object.prototype.hasOwnProperty.call(SAMPLE_AUDIO_MAP, k) ? SAMPLE_AUDIO_MAP[k] : null;
    if (f) return SAMPLE_AUDIO_BASE + f;
    return b2AudioFor(k);
  }
  var sampleAudioEl = null;
  var sampleAudioToken = 0;
  function getSampleAudioEl() {
    if (!sampleAudioEl && typeof window.Audio === 'function') {
      sampleAudioEl = new window.Audio();
      sampleAudioEl.preload = 'auto';
    }
    return sampleAudioEl;
  }
  function stopSampleAudio() {
    sampleAudioToken++;
    if (sampleAudioEl) {
      try { sampleAudioEl.onended = null; sampleAudioEl.onerror = null; sampleAudioEl.pause(); sampleAudioEl.currentTime = 0; } catch (e) {}
    }
  }
  function playSampleMp3(url, rate, onDone, onFail) {
    var a = getSampleAudioEl();
    if (!a || !url) return false;
    var r = Number(rate) || 1;
    var my = ++sampleAudioToken;
    try { a.onended = null; a.onerror = null; a.onloadedmetadata = null; a.onplay = null; a.pause(); } catch (e) {}
    function cleanup() { try { a.onended = null; a.onerror = null; a.onloadedmetadata = null; a.onplay = null; } catch (e) {} }
    function finish(ok) {
      if (my !== sampleAudioToken) return;
      cleanup();
      if (ok) { if (onDone) onDone('done'); }
      else { try { a.pause(); } catch (e) {} if (onFail) onFail(); }
    }
    try {
      a.src = url;
      a.playbackRate = r;
      a.defaultPlaybackRate = r;
      if ('preservesPitch' in a) a.preservesPitch = true;
      try { a.webkitPreservesPitch = true; a.mozPreservesPitch = true; } catch (e) {}
    } catch (e) { cleanup(); if (onFail) onFail(); return false; }
    a.onloadedmetadata = function () { if (my !== sampleAudioToken) return; try { a.playbackRate = r; } catch (e) {} };
    a.onplay = function () { if (my !== sampleAudioToken) return; try { a.playbackRate = r; } catch (e) {} };
    a.onended = function () { finish(true); };
    a.onerror = function () { finish(false); };
    var p;
    try { p = a.play(); } catch (e) { finish(false); return false; }
    if (p && typeof p.then === 'function') {
      p.then(function () { if (my === sampleAudioToken) { try { a.playbackRate = r; } catch (e) {} } })
       .catch(function () { finish(false); });
    }
    return true;
  }

  /* ═══════════════ TTS (Web Speech API — smart voice ranking: exact locale › quality · safe fallback) ═══════════════ */

  var voiceCache = {};
  var voiceNoticeShown = false;
  var VOICE_FALLBACK = {
    en: ['en-us', 'en-gb', 'en-au', 'en-ca'], ko: ['ko-kr'], ja: ['ja-jp'], zh: ['zh-cn', 'zh-tw', 'zh-hk'],
    es: ['es-es', 'es-mx', 'es-419', 'es-us'], fr: ['fr-fr', 'fr-ca', 'fr-be', 'fr-ch'], de: ['de-de', 'de-at', 'de-ch'],
    it: ['it-it', 'it-ch'], vi: ['vi-vn'], th: ['th-th'], id: ['id-id'], pt: ['pt-br', 'pt-pt']
  };
  var VOICE_BAD = /espeak|compact|novelty|eloquence|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|zarvox/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  /* 고품질·자연스러운 보이스 가산점 (Natural · Neural · Premium · Enhanced · Wavenet · Siri · Google · Online) · 로봇 보이스는 감점 */
  function voiceQuality(v) {
    var n = String((v && v.name) || '');
    if (VOICE_BAD.test(n)) return -200;
    var q = 0;
    if (/natural/i.test(n)) q += 60;
    if (/neural/i.test(n)) q += 55;
    if (/premium/i.test(n)) q += 50;
    if (/enhanced/i.test(n)) q += 45;
    if (/wavenet/i.test(n)) q += 45;
    if (/siri/i.test(n)) q += 40;
    if (/google/i.test(n)) q += 35;
    if (/online/i.test(n)) q += 25;
    if (v && v.localService === false) q += 10;
    if (v && v.default) q += 5;
    return q;
  }
  /* 점수 = 로케일 일치(요청 로케일 정확 100 > 같은 언어 우선 지역 70-… > 언어만 45 / 다른 지역 35) + 품질 가산점 */
  function pickVoice(vs, lang) {
    if (!vs || !vs.length) return null;
    var want = String(lang || 'fr-FR').toLowerCase().replace(/_/g, '-');
    var base = want.split('-')[0];
    var pref = VOICE_FALLBACK[base] || [want];
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      var vl = String((v && v.lang) || '').toLowerCase().replace(/_/g, '-');
      if (!vl || vl.split('-')[0] !== base) continue;
      var s = voiceQuality(v);
      if (vl === want) s += 100;
      else { var fi = pref.indexOf(vl); if (fi >= 0) s += 70 - fi * 3; else if (vl === base) s += 45; else s += 35; }
      if (s > bestScore) { bestScore = s; best = v; }
    }
    return best;
  }
  function voiceFor(lang) {
    if (voiceCache[lang] !== undefined) return voiceCache[lang];
    var v = pickVoice(getVoices(), lang);
    if (v) voiceCache[lang] = v;
    return v;
  }
  /* 요청한 언어 접두사 보이스가 아예 없을 때 — 세션당 1회만 가볍게 안내하고 기본 음성으로 계속 재생 */
  function notifyNoVoice() {
    if (voiceNoticeShown) return;
    voiceNoticeShown = true;
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.addEventListener('voiceschanged', function () { voiceCache = {}; }); } catch (e) {}
  }
  function speakTts(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'fr-FR';
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      stopSampleAudio();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'fr-FR';
    if (loop.active) stopLoop(true);
    if (/^fr/i.test(String(lang))) {
      var surl = sampleAudioFor(text);
      if (surl) {
        try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
        var started = playSampleMp3(surl, rate, null, function () { speakTts(text, rate, lang); });
        if (started) { questStep('listen'); return true; }
      }
    }
    return speakTts(text, rate, lang);
  }
  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'fr-FR' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'fr-FR'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3Mp3(text, btn, url) {
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function finish() {
      loop.active = false;
      btn.classList.remove('is-looping');
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-label', t('loop3Aria'));
      if (loop.btn === btn) loop.btn = null;
    }
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) { finish(); return; }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      function ttsStep() {
        if (adv || loop.token !== my) return;
        if (!loopSupported()) { next(); return; }
        try { window.speechSynthesis.cancel(); } catch (e) {}
        speakRaw(text, rate, 'fr-FR', next);
        fb = window.setTimeout(next, Math.min(12000, 900 + String(text).length * 230 / rate));
        loop.timers.push(fb);
      }
      if (!playSampleMp3(url, rate, next, ttsStep)) ttsStep();
    }
    step();
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    var surl = sampleAudioFor(text);
    if (surl) { speakLoop3Mp3(text, btn, surl); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakRaw(text, rate, 'fr-FR', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') { ensureData('vb', function () { if (state.tab === 'vibe') renderVibe(); }); ensureData('rz', function () { if (state.tab === 'vibe') renderVibe(); }); renderVibe(); }
    else if (tab === 'patterns') { ensureData('pat', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('surv', function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') { ensureData('rg', function () { if (state.tab === 'regional') renderRegional(); }); renderRegional(); }
    else if (tab === 'textbook') { ensureData('tb', function () { if (state.tab === 'textbook') renderTextbook(); }); renderTextbook(); }
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="fr" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="fr" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s) {
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="fr" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="fr" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ STANDARD FRENCH (Paris) vs REGIONAL (400) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇫🇷 Standard FR';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="fr" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="fr" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="fr" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="fr" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 🇫🇷 FR 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="fr" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="fr" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="fr" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="fr" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="fr" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business French ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="fr" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="fr" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="fr" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="fr" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="fr" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="fr" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="fr" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="fr" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (100) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="fr" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="fr" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="fr" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="fr-FR" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="fr" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="fr-FR" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="fr-FR" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_fr_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_fr_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js + data-vibe-ext.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="fr" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="fr" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="fr" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="fr" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="fr" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="fr" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="fr" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="fr" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="fr" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'taxi', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="fr" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="fr" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="fr" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="fr" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇫🇷 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_FR_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'fr-FR',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'fr-FR', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'fr-FR',
          gsL(it, 'm') + ' ' + it.ex + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'fr-FR', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'fr-FR', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'fr-FR', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'fr-FR', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'fr-FR',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'fr-FR', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'fr-FR', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'fr-FR', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'fr-FR', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'fr-FR', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) { try { meta.textContent = fmt('gsTotal', { n: gsIndex().length }); } catch (e) { meta.textContent = ''; } }
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="fr" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['con', 'vb', 'rz', 'pat', 'surv', 'rg', 'tb'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', de: 'de-DE', id: 'id-ID', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'en-US' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'en-US' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'en-US' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'en-US' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeakTts(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      stopSampleAudio();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'fr-FR'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (/^fr/i.test(String(lang || 'fr-FR'))) {
      var surl = sampleAudioFor(text);
      if (surl) {
        try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
        var started = playSampleMp3(surl, rate, null, function () { hfSpeakTts(text, rate, lang, token); });
        if (started) return;
      }
    }
    hfSpeakTts(text, rate, lang, token);
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 70 / rate)); };
    hfSpeak(cur.en, 1, 'fr-FR', token);
    wait(dur(cur.en, 1) + HF_GAP, function () {
      hfSpeak(cur.mean, 1, cur.meaningLang || 'en-US', token);
      wait(dur(cur.mean, 1) + HF_GAP, function () {
        hfSpeak(cur.en, 0.8, 'fr-FR', token);
        wait(dur(cur.en, 0.8) + 250, function () {
          hf.idx++;
          hfNext(token);
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'pat', business: 'biz', humor: 'hum', literal: 'lit', connectors: 'con' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopSampleAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'Je suis allergique aux arachides.',
    pork: 'Je ne mange pas de porc.',
    shellfish: 'Je suis allergique aux crustacés.',
    mild: "Pas trop épicé, s'il vous plaît.",
    veg: 'Je suis végétarien.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-french-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('URGENCE VOYAGE', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; g.fillText('Numéros d\'urgence', PAD, y); y += 86;
    var nums = [['112', 'Urgences · Europe (tous services)'], ['15', 'SAMU · Ambulance'], ['17', 'Police · Gendarmerie'], ['18', 'Sapeurs-pompiers']];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big French text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('JE NE PEUX PAS MANGER CECI', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Merci de m\'emmener ici :', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D French-flag Malpopi + MalPop French + fr.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('fr.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Partagez avec votre compagnon de voyage · fr.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-french-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-french-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop French · ' + t('ewShareTitle') + ' · fr.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) speak(it.head.split(' · ')[0], 1, 'fr-FR');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // 💘 Rizz quick-jump chip (home → Vibe tab · Rizz mode)
    if (tgt.closest('#rizzChip')) { gsJump('rizz'); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) { speakLoop3(lb3.getAttribute('data-loop3'), lb3); return; }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'fr-FR';
      speak(text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { /* v2.1 — keep the 16,000 items lazy: extension packs load only when a tab or the search opens */ });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopFR = {
    state: state,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    stopLoop: stopLoop,
    sampleAudioFor: sampleAudioFor,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    playSample: function (text, rate) { return speak(text, rate || 1); },
    _sampleAudioState: function () {
      return { src: sampleAudioEl ? sampleAudioEl.src : '', paused: sampleAudioEl ? sampleAudioEl.paused : true,
               currentTime: sampleAudioEl ? sampleAudioEl.currentTime : 0,
               playbackRate: sampleAudioEl ? sampleAudioEl.playbackRate : 0 };
    },
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
