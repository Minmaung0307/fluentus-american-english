/* =========================================================
   FluentUS Curriculum Data
   Edit or add lessons directly inside the arrays below!
   ========================================================= */

window.FLUENTUS_DATA = (() => {
  const LEVELS = [
    {
      id: 'A1',
      badge: 'A1–A2',
      titleEn: 'Foundation',
      titleMm: 'အခြေခံအဆင့်',
      goalMm: 'အမေရိကန် အသံထွက်အခြေခံ (Flap T, R, အဆုံးသတ်ဗျည်းများ)၊ နေ့စဉ်သုံး စကားတိုများနှင့် ယဉ်ကျေးသော အပြန်အလှန်ပြောဆိုမှုကို တည်ဆောက်ပါ။',
      goalEn: 'Master core American sounds (Flap T, R, final consonants), essential daily contractions, and simple natural back-and-forth.',
      focus: ['Flap T & Schwa', 'Basic Contractions', 'Small Talk', 'Final Consonants']
    },
    {
      id: 'B1',
      badge: 'B1',
      titleEn: 'Everyday Fluency',
      titleMm: 'နေ့စဉ်သုံး ကျွမ်းကျင်အဆင့်',
      goalMm: 'wanna, gotta, lemme လို သဘာဝကျတဲ့ အသံပြောင်းများ၊ အများသုံး ဗန်းစကားများနှင့် Texting shortcuts များကို စတင်အသုံးပြုနိုင်ရန်။',
      goalEn: 'Speak naturally using reductions (wanna, gotta, lemme), everyday slang, phrasal verbs, and common texting shortcuts.',
      focus: ['Spoken Reductions', 'Everyday Slang', 'Active Responses', 'Text Shortcuts']
    },
    {
      id: 'B2',
      badge: 'B2',
      titleEn: 'Movies & Workplace',
      titleMm: 'ရုပ်ရှင်နှင့် လုပ်ငန်းခွင်',
      goalMm: 'ရုပ်ရှင်၊ TV show ထဲက မြန်ဆန်သော စကားဆက်များ (Connected Speech) ကို နားလည်ပြီး အလုပ်ခွင်အစည်းအဝေးများနှင့် အင်တာဗျူးများတွင် ယုံကြည်မှုရှိရှိ ပြောနိုင်ရန်။',
      goalEn: 'Decode fast movie/TV connected speech and speak confidently in meetings, updates, polite disagreements, and interviews.',
      focus: ['Connected Speech', 'TV Humor & Idioms', 'Office Updates', 'Polite Pushback']
    },
    {
      id: 'C1',
      badge: 'C1–C2',
      titleEn: 'Pro & Executive',
      titleMm: 'အဆင့်မြင့် ကျွမ်းကျင်',
      goalMm: 'စကားပုံများ၊ နူးညံ့သိမ်မွေ့သော အဓိပ္ပာယ်ကွဲပြားမှုများ၊ STAR interview storytelling နှင့် ညှိနှိုင်းဆွေးနွေးမှုများကို အမေရိကန်နိုင်ငံသားကဲ့သို့ ကျွမ်းကျင်စွာ ပြောနိုင်ရန်။',
      goalEn: 'Command proverbs, nuance, humor, persuasion, executive negotiation, and compelling STAR interview storytelling.',
      focus: ['Proverbs & Nuance', 'STAR Storytelling', 'Negotiation', 'Cultural Fluency']
    }
  ];

  const BURMESE_PITFALLS = [
    {
      id: 'pit-1',
      title: 'Final Consonants (စကားလုံးအဆုံးသတ်ဗျည်း)',
      wrong: 'I like i → /aɪ laɪ/',
      right: 'I liked it → /aɪ laɪkt ɪt/',
      mm: 'မြန်မာဘာသာမှာ စကားလုံးအဆုံးသတ် -t, -d, -s, -k, -ed အသံတွေကို မထွက်တတ်ပါ။ အမေရိကန်တွေက "like" နဲ့ "liked" / "work" နဲ့ "worked" ကို အဆုံးသတ်အသံနဲ့ အချိန်ကာလ ခွဲနားထောင်ပါတယ်။',
      en: 'Myanmar speakers often drop final -s, -t, -d, -k, and -ed. Americans rely on those endings to hear plurals and past tense.',
      sample: 'I worked late and finished three reports.'
    },
    {
      id: 'pit-2',
      title: 'American Flap T (T အသံကို D လို နူးညံ့စွာထွက်)',
      wrong: 'WAH-ter (t ကို တင်းတင်းထွက်)',
      right: 'WAH-der /ˈwɑːdər/',
      mm: 'T ဟာ သရ (vowel) နှစ်လုံးကြား ရောက်ရင် အမေရိကန်တွေက နူးညံ့တဲ့ "d" အသံလို ထွက်ပါတယ်။ ဥပမာ - water, better, city, meeting, butter, gotta။',
      en: 'Between vowels, American T turns into a quick soft "d" tap: water (wah-der), better (beh-der), city (sih-dee).',
      sample: 'Could I get a bottle of water? That sounds much better.'
    },
    {
      id: 'pit-3',
      title: 'V vs B / F vs P / TH sounds',
      wrong: 'bery / por / tink',
      right: 'very / for / think',
      mm: 'V နဲ့ F ထွက်တဲ့အခါ အပေါ်သွားကို အောက်နှုတ်ခမ်းမှာ ဖွဖွထိပါ။ TH (/θ/ think, /ð/ this) အတွက် လျှာဖျားကို သွားနှစ်တန်းကြား အနည်းငယ်ထုတ်ပြီး လေထုတ်ပါ။',
      en: 'For V/F, gently touch upper teeth to lower lip. For TH, place your tongue tip lightly between your teeth.',
      sample: 'Thank you very much for thinking of this.'
    },
    {
      id: 'pit-4',
      title: 'Stop Translating Word-by-Word',
      wrong: '"Open the light" / "Eat medicine"',
      right: '"Turn on the light" / "Take medicine"',
      mm: 'မြန်မာလို တိုက်ရိုက်ဘာသာပြန်ပြောရင် သဘာဝမကျတတ်ပါ။ အမေရိကန်တွေက စကားလုံးအတွဲ (collocations) တွေကို အစုလိုက် သုံးပါတယ်။ ဥပမာ - take medicine, turn on the light, make a mistake, grab coffee။',
      en: 'Avoid literal word-for-word translation. Learn natural American verb chunks: turn on the light, take medicine, catch a cold.',
      sample: 'Can you turn on the light? I need to take my medicine.'
    },
    {
      id: 'pit-5',
      title: 'American R & Vowel Stress (လျှာလိပ် R အသံနှင့် ဖိသံ)',
      wrong: 'car → /kɑː/ (British style)',
      right: 'car → /kɑːr/ (လျှာနောက်ကို အနည်းငယ်လိပ်)',
      mm: 'အမေရိကန် အင်္ဂလိပ်မှာ r အသံကို အမြဲထွက်ပါတယ်။ စာလုံးရှည်တွေမှာ ဖိသံ (word stress) မှန်မှ နားထောင်သူက ချက်ချင်းနားလည်ပါတယ် (e.g., de-VEL-op, com-FOR-ta-ble → "KUMF-ter-bul")။',
      en: 'Always pronounce the R in American English. Hit stressed syllables clearly and relax unstressed vowels into schwa /ə/.',
      sample: 'I parked the car right around the corner.'
    }
  ];

  const SHORTCUTS = [
    // Spoken Reductions
    { id: 'sc-1', cat: 'spoken', level: 'A1', short: 'gonna', full: 'going to', ipa: '/ˈɡʌnə/', mmPron: 'ဂါးနား', meaningMm: 'လုပ်တော့မယ် / သွားမယ်', meaningEn: 'Future intention (never before a noun place!)', example: "I'm gonna grab some lunch.", exFull: "I am going to grab some lunch.", exMm: 'ကျွန်တော် နေ့လယ်စာ သွားဝယ်စားတော့မယ်။', noteMm: 'သတိပြုရန်: "I\'m gonna home" လို့ မသုံးရပါ! နေရာပြရင် "going to + place" လို့ပဲ သုံးရပါမယ်။' },
    { id: 'sc-2', cat: 'spoken', level: 'A1', short: 'wanna', full: 'want to / want a', ipa: '/ˈwɑːnə/', mmPron: 'ဝါးနား', meaningMm: 'လုပ်ချင်တယ် / လိုချင်တယ်', meaningEn: 'Casual desire (with I/you/we/they)', example: 'Wanna hang out this weekend?', exFull: 'Do you want to hang out this weekend?', exMm: 'ဒီအပတ်ပိတ်ရက် အပြင်လည်ကြမလား။', noteMm: 'he/she/it နဲ့ဆိုရင် "wants to" ပဲ သုံးပါ ("he wanna" လို့ မပြောရပါ)။' },
    { id: 'sc-3', cat: 'spoken', level: 'B1', short: 'gotta', full: 'got to / have to', ipa: '/ˈɡɑːdə/', mmPron: 'ဂါးဒါး (flap T)', meaningMm: 'လုပ်ရမယ် / လုပ်ဖို့လိုတယ်', meaningEn: 'Obligation or urgency', example: 'Sorry, I gotta run!', exFull: 'Sorry, I have got to run!', exMm: 'ဆောရီး၊ ကျွန်တော် သွားမှရတော့မယ်!', noteMm: 'အစည်းအဝေး သို့မဟုတ် စကားပြောခန်းမှ နှုတ်ဆက်ထွက်ခွာချိန် အရမ်းသုံးပါတယ်။' },
    { id: 'sc-4', cat: 'spoken', level: 'B1', short: 'kinda', full: 'kind of', ipa: '/ˈkaɪndə/', mmPron: 'ကိုင်းန်ဒါး', meaningMm: 'နည်းနည်း / တစ်မျိုးမျိုး', meaningEn: 'Somewhat, a little bit', example: "I'm kinda tired today.", exFull: 'I am kind of tired today.', exMm: 'ဒီနေ့ ကျွန်တော် နည်းနည်း ပင်ပန်းနေတယ်။', noteMm: 'အမေရိကန်တွေ စကားပြောကို ပိုနူးညံ့စေချင်ရင် kinda / sorta ထည့်သုံးပါတယ်။' },
    { id: 'sc-5', cat: 'spoken', level: 'B1', short: 'sorta', full: 'sort of', ipa: '/ˈsɔːrdə/', mmPron: 'ဆောရ်ဒါး', meaningMm: 'အဲ့ဒီလိုမျိုး / နည်းနည်း', meaningEn: 'Slightly, in a way', example: "It's sorta hard to explain.", exFull: 'It is sort of hard to explain.', exMm: 'ရှင်းပြရတာ နည်းနည်းခက်တယ်ဗျ။', noteMm: 'kinda နဲ့ အဓိပ္ပာယ်အတူတူနီးပါးပါပဲ။' },
    { id: 'sc-6', cat: 'spoken', level: 'B1', short: 'lemme', full: 'let me', ipa: '/ˈlɛmi/', mmPron: 'လဲမီ', meaningMm: 'ကျွန်တော့်ကို လုပ်ခွင့်ပြု / ကြည့်လိုက်မယ်', meaningEn: 'Let me (quick offer or check)', example: 'Lemme check my calendar real quick.', exFull: 'Let me check my calendar real quick.', exMm: 'ကျွန်တော့်ပြက္ခဒိန်ကို ခဏလေး စစ်ကြည့်လိုက်မယ်။', noteMm: 'အလုပ်ခွင် အပြန်အလှန်ပြောချိန်မှာပါ သဘာဝကျကျ ကြားရပါတယ်။' },
    { id: 'sc-7', cat: 'spoken', level: 'B1', short: 'gimme', full: 'give me', ipa: '/ˈɡɪmi/', mmPron: 'ဂီမီ', meaningMm: 'ကျွန်တော့်ကို ပေးပါ', meaningEn: 'Casual "give me"', example: 'Gimme a second, I’m almost done.', exFull: 'Give me a second, I am almost done.', exMm: 'တစ်စက္ကန့်လောက် စောင့်ပါ၊ ပြီးခါနီးပြီ။', noteMm: 'သူဌေး သို့မဟုတ် ဖောက်သည်ကိုတော့ "Could you give me..." လို့ ယဉ်ကျေးစွာသုံးပါ။' },
    { id: 'sc-8', cat: 'spoken', level: 'A1', short: 'dunno', full: "don't know", ipa: '/dəˈnoʊ/', mmPron: 'ဒနိုး', meaningMm: 'မသိဘူး', meaningEn: 'Fast casual "I don\'t know"', example: "Dunno, maybe we'll leave at six.", exFull: 'I do not know, maybe we will leave at six.', exMm: 'မသိဘူးဗျ၊ ၆ နာရီလောက် ထွက်မလားပဲ။', noteMm: 'အင်တာဗျူးမှာတော့ "I\'m not quite sure, but..." လို့ ပြောပါ။' },
    { id: 'sc-9', cat: 'spoken', level: 'B1', short: 'outta', full: 'out of', ipa: '/ˈaʊdə/', mmPron: 'အောက်ဒါး', meaningMm: 'ကုန်သွားပြီ / ထွက်သွား', meaningEn: 'Out of (running low or exiting)', example: "We're outta coffee again.", exFull: 'We are out of coffee again.', exMm: 'ငါတို့ဆီမှာ ကော်ဖီ ထပ်ကုန်သွားပြန်ပြီ။', noteMm: '"I\'m outta here!" = ငါ ပြန်တော့မယ် / သွားတော့မယ်။' },
    { id: 'sc-10', cat: 'spoken', level: 'B2', short: 'shoulda / coulda / woulda', full: 'should have / could have / would have', ipa: '/ˈʃʊdə ˈkʊdə ˈwʊdə/', mmPron: 'ရှူးဒါး / ကူးဒါး / ဝူးဒါး', meaningMm: 'လုပ်ခဲ့သင့်တယ် / လုပ်နိုင်ခဲ့တယ် / လုပ်ခဲ့မှာ', meaningEn: 'Past regret or hypothetical', example: 'I shoulda left earlier to beat traffic.', exFull: 'I should have left earlier to beat traffic.', exMm: 'ကားပိတ်တာမမိအောင် စောစောထွက်ခဲ့သင့်တာ။', noteMm: 'ရုပ်ရှင်တွေထဲမှာ "should of" လို့ မမှားပါနဲ့ — အမြဲ "should have" ရဲ့ အသံပြောင်းပါ။' },
    { id: 'sc-11', cat: 'spoken', level: 'B1', short: "I'ma", full: 'I am going to', ipa: '/ˈaɪmə/', mmPron: 'အိုင်းမား', meaningMm: 'ငါ … တော့မယ်', meaningEn: 'Super-casual American "I\'m going to"', example: "I'ma call you back in five.", exFull: 'I am going to call you back in five minutes.', exMm: '၅ မိနစ်နေရင် ပြန်ခေါ်လိုက်မယ်နော်။', noteMm: 'သူငယ်ချင်းတွေနဲ့ ပြောတဲ့အခါ အရမ်းသုံးပြီး တရားဝင်အီးမေးလ်မှာ မသုံးရပါ။' },
    { id: 'sc-12', cat: 'spoken', level: 'B1', short: 'tryna', full: 'trying to', ipa: '/ˈtraɪnə/', mmPron: 'ထရိုင်းနား', meaningMm: 'ကြိုးစားနေတယ်', meaningEn: 'Casual "trying to"', example: "I'm tryna save up for a trip.", exFull: 'I am trying to save up for a trip.', exMm: 'ခရီးသွားဖို့ ပိုက်ဆံစုဖို့ ကြိုးစားနေတယ်။', noteMm: 'အမေရိကန် သီချင်းနဲ့ vlog တွေမှာ မကြာခဏ ကြားရပါတယ်။' },
    { id: 'sc-13', cat: 'spoken', level: 'A1', short: "y'all", full: 'you all', ipa: '/jɔːl/', mmPron: 'ယောလ်', meaningMm: 'မင်းတို့အားလုံး / ခင်ဗျားတို့အားလုံး', meaningEn: 'Plural "you" (super common nationwide now)', example: "Are y'all ready to order?", exFull: 'Are you all ready to order?', exMm: 'အားလုံး မှာဖို့ အဆင်သင့်ဖြစ်ပြီလားခင်ဗျ။', noteMm: 'တောင်ပိုင်းအမေရိကကနေ အခုဆို တစ်နိုင်ငံလုံး နွေးထွေးဖော်ရွေတဲ့ စကားလုံးဖြစ်နေပါပြီ။' },
    { id: 'sc-14', cat: 'spoken', level: 'B1', short: 'hafta', full: 'have to', ipa: '/ˈhæftə/', mmPron: 'ဟက်ဖ်တာ', meaningMm: 'လုပ်ရမယ်', meaningEn: 'Reduced "have to" (v turns to f)', example: 'Do we hafta stay late tonight?', exFull: 'Do we have to stay late tonight?', exMm: 'ဒီည နောက်ကျတဲ့အထိ နေရမှာလား။', noteMm: 'has to → "hasta" /ˈhæstə/ လို့ အသံပြောင်းပါတယ်။' },
    { id: 'sc-15', cat: 'spoken', level: 'A1', short: "'cause", full: 'because', ipa: '/kəz/', mmPron: 'ခဇ်', meaningMm: 'ဘာလို့လဲဆိုတော့', meaningEn: 'Shortened "because"', example: "I'm smiling 'cause it's Friday!", exFull: 'I am smiling because it is Friday!', exMm: 'သောကြာနေ့မို့ ပြုံးနေတာလေ။', noteMm: 'စာရေးရင်တော့ because အပြည့်အစုံ ရေးပါ။' },

    // Connected Speech (Movies & Fast Native)
    { id: 'cs-1', cat: 'connected', level: 'B2', short: 'Jeet yet?', full: 'Did you eat yet?', ipa: '/dʒiːt jɛt/', mmPron: 'ဂျိ(တ်) ယက်?', meaningMm: 'ထမင်းစားပြီးပြီလား', meaningEn: 'Classic super-fast American greeting', example: 'Hey! Jeet yet? No, joo?', exFull: 'Hey! Did you eat yet? No, did you?', exMm: 'ဟေး! စားပြီးပြီလား။ မစားရသေးဘူး၊ မင်းရော?', noteMm: 'D + Y ပေါင်းရင် "J" (/dʒ/) အသံဖြစ်သွားပါတယ်! (did you → didja / d’ja)' },
    { id: 'cs-2', cat: 'connected', level: 'B2', short: 'Whatcha doin’?', full: 'What are you doing?', ipa: '/ˈwʌtʃə ˈduːɪn/', mmPron: 'ဝါ့ချား ဒူးအင်?', meaningMm: 'ဘာလုပ်နေလဲ', meaningEn: 'T + Y turns into "CH" sound', example: "Whatcha doin' after work?", exFull: 'What are you doing after work?', exMm: 'အလုပ်ပြီးရင် ဘာလုပ်မှာလဲ။', noteMm: 'T + Y ပေါင်းရင် "CH" (/tʃ/) အသံဖြစ်သွားပါတယ် (got you → gotcha, meet you → meetcha)။' },
    { id: 'cs-3', cat: 'connected', level: 'B2', short: 'Whaddaya mean?', full: 'What do you mean?', ipa: '/ˈwʌdəjə miːn/', mmPron: 'ဝါ့ဒယား မင်းန်?', meaningMm: 'ဘာကို ဆိုလိုတာလဲ', meaningEn: 'Blended "what do you"', example: 'Whaddaya mean we missed the flight?', exFull: 'What do you mean we missed the flight?', exMm: 'လေယာဉ်လွတ်သွားပြီဆိုတာ ဘာကိုဆိုလိုတာလဲ။', noteMm: 'ရုပ်ရှင်ထဲမှာ အံ့ဩတဲ့အခါ အရမ်းသုံးပါတယ်။' },
    { id: 'cs-4', cat: 'connected', level: 'B2', short: 'How’s it goin’?', full: 'How is it going?', ipa: '/haʊz ɪt ˈɡoʊɪn/', mmPron: 'ဟောက်ဇစ် ဂိုးအင်?', meaningMm: 'ဘယ်လိုနေလဲ / အဆင်ပြေလား', meaningEn: 'Most common US greeting (don\'t answer with a long essay!)', example: "Hey Sam, how's it goin'? — Pretty good, you?", exFull: 'Hey Sam, how is it going? — Pretty good, how about you?', exMm: 'ဟေး ဆမ်၊ အဆင်ပြေလား။ — ကောင်းပါတယ်၊ မင်းရော?', noteMm: 'အမေရိကန်တွေ "How are you?" မေးရင် "Good, how about you?" လောက်ပဲ ပြန်ဖြေလေ့ရှိပါတယ်။' },
    { id: 'cs-5', cat: 'connected', level: 'B2', short: 'Couldja / Wouldja', full: 'Could you / Would you', ipa: '/ˈkʊdʒə / ˈwʊdʒə/', mmPron: 'ကူးဂျား / ဝူးဂျား', meaningMm: 'လုပ်ပေးနိုင်မလား', meaningEn: 'Softened polite request in natural speech', example: 'Couldja send me that link?', exFull: 'Could you send me that link?', exMm: 'အဲ့ဒီလင့်ခ်လေး ပို့ပေးနိုင်မလား။', noteMm: 'D + Y = J အသံပေါင်းစပ်မှုပါပဲ။' },
    { id: 'cs-6', cat: 'connected', level: 'B2', short: 'Gotcha!', full: 'Got you / I understand', ipa: '/ˈɡɑːtʃə/', mmPron: 'ဂါ့ချား', meaningMm: 'နားလည်ပြီ / မိပြီ', meaningEn: '"I understand" or "Caught you!"', example: 'Oh, gotcha! That makes total sense.', exFull: 'Oh, I got you! That makes total sense.', exMm: 'အော် နားလည်ပြီ။ အဲ့ဒါ တကယ်ဆီလျော်တယ်ဗျ။', noteMm: 'အလုပ်ခွင်မှာ တစ်ယောက်ယောက်ရှင်းပြတာကို နားလည်ရင် "Gotcha, thanks!" လို့ ပြောနိုင်ပါတယ်။' },
    { id: 'cs-7', cat: 'connected', level: 'C1', short: 'I’ll letcha know', full: 'I will let you know', ipa: '/aɪl ˈlɛtʃə noʊ/', mmPron: 'အိုင်လ် လက်ချား နိုး', meaningMm: 'အကြောင်းကြားပေးမယ်', meaningEn: 'Smooth ending in office & daily chats', example: "I'll letcha know by tomorrow afternoon.", exFull: 'I will let you know by tomorrow afternoon.', exMm: 'မနက်ဖြန် နေ့လယ်လောက် အကြောင်းပြန်ပေးမယ်နော်။', noteMm: 'T + Y = CH အသံပြောင်းပါ။' },

    // Texting & Workplace Shortcuts
    { id: 'tx-1', cat: 'text', level: 'A1', short: 'BRB / OMW', full: 'Be Right Back / On My Way', ipa: 'Acronym', mmPron: 'ဘီအာရ်ဘီ / အိုအမ်ဒဗလျူ', meaningMm: 'ခဏနေ ပြန်လာမယ် / လမ်းမှာရောက်နေပြီ', meaningEn: 'Quick chat status updates', example: 'Grabbing water, BRB! / Leaving now, OMW.', exFull: 'I am grabbing water and will be right back.', exMm: 'ရေသွားယူလိုက်မယ်၊ ခဏနေ ပြန်လာမယ်! / အခုထွက်ပြီ၊ လမ်းမှာ။', noteMm: 'Slack, Teams နဲ့ SMS တွေမှာ အမြဲသုံးပါတယ်။' },
    { id: 'tx-2', cat: 'text', level: 'B1', short: 'TBH / NGL', full: 'To Be Honest / Not Gonna Lie', ipa: 'Acronym', mmPron: 'တီဘီအိတ်ချ် / အန်ဂျီအယ်လ်', meaningMm: 'အမှန်အတိုင်းပြောရရင် / မလိမ်ဘဲပြောရရင်', meaningEn: 'Honest opinion opener', example: "NGL, that meeting could've been an email.", exFull: 'Not going to lie, that meeting could have been an email.', exMm: 'အမှန်အတိုင်းပြောရရင် အဲ့ဒီအစည်းအဝေးက အီးမေးလ်တစ်စောင်နဲ့တင် ပြီးလို့ရတယ်။', noteMm: 'TBH က ပိုအသုံးများပြီး NGL က လူငယ်ဆန်ပြီး ပိုပွင့်လင်းပါတယ်။' },
    { id: 'tx-3', cat: 'text', level: 'B1', short: 'IMO / AFAIK', full: 'In My Opinion / As Far As I Know', ipa: 'Acronym', mmPron: 'အိုင်အမ်အို / အေအက်ဖ်အေအိုင်ကေ', meaningMm: 'ကျွန်တော့်အမြင်အရ / ကျွန်တော်သိသလောက်တော့', meaningEn: 'Softening opinions & facts in chats', example: "AFAIK, the launch is still Friday, IMO it's tight.", exFull: 'As far as I know, the launch is still Friday; in my opinion it is tight.', exMm: 'ကျွန်တော်သိသလောက် သောကြာနေ့ စမယ်၊ ကျွန်တော့်အမြင်အရ အချိန်နည်းနည်းကပ်တယ်။', noteMm: 'Remote အလုပ်တွေရဲ့ Slack chat တွေမှာ အရမ်းသုံးပါတယ်။' },
    { id: 'tx-4', cat: 'text', level: 'B2', short: 'FYI / LMK / ETA', full: 'For Your Information / Let Me Know / Estimated Time of Arrival', ipa: 'Acronym', mmPron: 'အက်ဖ်ဝိုင်အိုင် / အယ်လ်အမ်ကေ / အီးတီအေ', meaningMm: 'သိထားရအောင် / အကြောင်းကြားပေးပါ / ရောက်မည့်အချိန်ခန့်မှန်းချက်', meaningEn: 'Essential American workplace chat acronyms', example: 'FYI the client moved the call. LMK your ETA!', exFull: 'For your information, the client moved the call. Let me know your estimated time of arrival.', exMm: 'သိထားရအောင် ဖောက်သည်က ဖုန်းခေါ်မယ့်အချိန် ရွှေ့လိုက်တယ်။ မင်း ဘယ်အချိန်ရောက်မလဲ ပြောပေးဦး။', noteMm: 'ETA ကို "အလုပ်ပြီးမယ့်အချိန်" အနေနဲ့လည်း မေးတတ်ပါတယ် ("What\'s the ETA on the report?")။' },
    { id: 'tx-5', cat: 'text', level: 'B2', short: 'ICYMI / TL;DR', full: "In Case You Missed It / Too Long; Didn't Read", ipa: 'Acronym', mmPron: 'အိုင်စီဝိုင်အမ်အိုင် / တီအယ်လ်ဒီအာရ်', meaningMm: 'မဖတ်လိုက်မိရင် သိရအောင် / အတိုချုပ်ပြောရရင်', meaningEn: 'Recaps & executive summaries', example: 'TL;DR: We approved the budget. ICYMI, notes are linked.', exFull: 'Summary: We approved the budget. In case you missed it, the notes are linked.', exMm: 'အတိုချုပ်- ဘတ်ဂျက်ကို အတည်ပြုလိုက်ပြီ။ မတွေ့လိုက်ရင် မှတ်စုလင့်ခ် ချိတ်ထားပါတယ်။', noteMm: 'စာရှည်ရှည်ရေးတဲ့အခါ ထိပ်ဆုံးမှာ TL;DR ထည့်ရေးရင် အမေရိကန်တွေ အရမ်းသဘောကျပါတယ်။' },
    { id: 'tx-6', cat: 'text', level: 'B1', short: 'RN / ASAP / WFH', full: 'Right Now / As Soon As Possible / Work From Home', ipa: 'Acronym', mmPron: 'အာရ်အန် / အေဆက်(ပီ) / ဒဗလျူအက်ဖ်အိတ်ချ်', meaningMm: 'အခုချက်ချင်း / အမြန်ဆုံး / အိမ်မှအလုပ်လုပ်ခြင်း', meaningEn: 'Daily speed & remote-work shortcuts', example: "I'm WFH today, busy RN, will reply ASAP.", exFull: 'I am working from home today and am busy right now; I will reply as soon as possible.', exMm: 'ဒီနေ့ အိမ်ကနေ အလုပ်လုပ်နေတယ်၊ အခု အလုပ်များနေလို့ အမြန်ဆုံး ပြန်ဖြေပေးမယ်။', noteMm: 'ASAP ကို ပါးစပ်နဲ့ပြောရင် "AY-sap" လို့လည်း ပြောကြပါတယ်။' },
    { id: 'tx-7', cat: 'text', level: 'B1', short: 'HMU / FOMO / SMH', full: 'Hit Me Up / Fear Of Missing Out / Shaking My Head', ipa: 'Acronym', mmPron: 'အိတ်ချ်အမ်ယူ / ဖိုးမိုး / အက်စ်အမ်အိတ်ချ်', meaningMm: 'ငါ့ကို ဆက်သွယ်လိုက် / သူများတွေပျော်နေချိန် ကိုယ်ကျန်ခဲ့မှာစိုးတာ / ခေါင်းခါမိတယ်(စိတ်ပျက်/အံ့ဩ)', meaningEn: 'Social media & casual friend chats', example: "HMU if you're free! I have major FOMO.", exFull: 'Contact me if you are free! I am worried about missing out.', exMm: 'အားရင် ဆက်သွယ်လိုက်နော်! မင်းတို့နဲ့ မပါလိုက်ရမှာ အရမ်းစိုးရိမ်နေတယ်။', noteMm: 'အလုပ်ခွင်တရားဝင်စာမှာ မသုံးဘဲ သူငယ်ချင်းတွေကြားပဲ သုံးပါ။' }
  ];

  const SLANG_PROVERBS = [
    // Slang
    { id: 'sl-1', kind: 'slang', level: 'B1', term: 'My bad', reg: 'Workplace-Safe', safe: true, meaningMm: 'ကျွန်တော့်အမှားပါ / ဆောရီးပါ', meaningEn: 'Casual apology for a small mistake', example: "Oh, my bad—I sent the old file. Here's the updated one!", exMm: 'အိုး ကျွန်တော့်အမှားပါ၊ ဖိုင်အဟောင်းပို့မိသွားတယ်။ ဒါက အသစ်ပါ။', tipMm: 'ကြီးမားတဲ့အမှားဆိုရင်တော့ "I apologize for..." လို့ သုံးပါ။' },
    { id: 'sl-2', kind: 'slang', level: 'B1', term: 'I’m down', reg: 'Casual', safe: true, meaningMm: 'ကျွန်တော် သဘောတူတယ် / ပါဝင်မယ်', meaningEn: 'Yes, I agree / I’m excited to join', example: "Tacos for lunch? — Yeah, I'm down!", exMm: 'နေ့လယ်စာ တာကိုစားမလား။ — အင်း ကောင်းတယ်၊ ပါမယ်။', tipMm: '"I\'m down for whatever" = ဘာလုပ်လုပ် အဆင်ပြေတယ်။' },
    { id: 'sl-3', kind: 'slang', level: 'B1', term: 'Wing it', reg: 'Workplace-Safe', safe: true, meaningMm: 'ကြိုတင်ပြင်ဆင်မှုမရှိဘဲ တန်းပြီးလုပ်ကြည့်မယ်', meaningEn: 'Improvise without much preparation', example: "I didn't have time to rehearse, so I'm just gonna wing it.", exMm: 'လေ့ကျင့်ဖို့ အချိန်မရလို့ ကြုံသလိုပဲ တန်းပြောလိုက်တော့မယ်။', tipMm: 'အင်တာဗျူးမှာ "I like to wing it" လို့ မပြောပါနဲ့ — မပြင်ဆင်ဘူးလို့ ထင်သွားနိုင်ပါတယ်။' },
    { id: 'sl-4', kind: 'slang', level: 'B1', term: 'Bail (on someone)', reg: 'Casual', safe: false, meaningMm: 'ချိန်းထားတာကို ရုတ်တရက်ဖျက်တယ် / ထွက်ပြေးတယ်', meaningEn: 'Cancel plans last-minute or leave early', example: "Don't bail on us tonight—we haven't hung out in months!", exMm: 'ဒီည ချိန်းထားတာ မဖျက်ပါနဲ့ကွာ၊ မတွေ့ရတာ လနဲ့ချီနေပြီ။', tipMm: 'အလုပ်ခွင်မှာတော့ "I need to step out" သို့ "reschedule" လို့ သုံးပါ။' },
    { id: 'sl-5', kind: 'slang', level: 'B1', term: 'Ghost (someone)', reg: 'Casual', safe: false, meaningMm: 'ဘာမှမပြောဘဲ ရုတ်တရက် အဆက်အသွယ်ဖြတ်သွားတယ်', meaningEn: 'Suddenly stop replying with zero explanation', example: 'The recruiter ghosted me after the second interview.', exMm: 'အလုပ်ခန့်တဲ့သူက ဒုတိယအင်တာဗျူးပြီးတော့ ဘာမှမပြောဘဲ ပျောက်သွားတယ်။', tipMm: 'အချစ်ရေး၊ သူငယ်ချင်းနဲ့ အလုပ်ရှာတဲ့အခါတွေမှာပါ အရမ်းသုံးပါတယ်။' },
    { id: 'sl-6', kind: 'slang', level: 'B1', term: 'Bummed out', reg: 'Casual', safe: true, meaningMm: 'စိတ်မကောင်းဖြစ်တယ် / စိတ်ဓာတ်ကျတယ်', meaningEn: 'Disappointed or mildly sad', example: "I'm kinda bummed out the concert got canceled.", exMm: 'ဖျော်ဖြေပွဲ ပျက်သွားလို့ နည်းနည်း စိတ်မကောင်းဖြစ်မိတယ်။', tipMm: 'ဆန့်ကျင်ဘက်က "Stoked!" (အရမ်းစိတ်လှုပ်ရှား/ပျော်နေတယ်)။' },
    { id: 'sl-7', kind: 'slang', level: 'B1', term: 'Stoked', reg: 'Casual', safe: true, meaningMm: 'အရမ်းပျော်တယ် / စိတ်လှုပ်ရှားနေတယ်', meaningEn: 'Really excited and happy', example: "I'm so stoked about starting the new role!", exMm: 'အလုပ်သစ်စရတော့မှာမို့ အရမ်းပျော်နေတယ်။', tipMm: 'ပိုပြီးပရော်ဖက်ရှင်နယ်ကျချင်ရင် "I\'m thrilled / excited" လို့ သုံးပါ။' },
    { id: 'sl-8', kind: 'slang', level: 'B2', term: 'Low-key', reg: 'Gen-Z / Casual', safe: false, meaningMm: 'သိပ်မသိသာဘဲ / တကယ်တော့ နည်းနည်း', meaningEn: 'Quietly, secretly, or mildly', example: "I'm low-key nervous about tomorrow's presentation.", exMm: 'မနက်ဖြန် တင်ပြရမယ့်ဟာကို တကယ်တော့ နည်းနည်းစိတ်လှုပ်ရှားနေတယ်။', tipMm: 'တရားဝင် အင်တာဗျူးမှာ မသုံးဘဲ သူငယ်ချင်းနဲ့ပဲ သုံးပါ။' },
    { id: 'sl-9', kind: 'slang', level: 'B2', term: 'No cap', reg: 'Gen-Z / Friends', safe: false, meaningMm: 'တကယ်ပြောတာ / လုံးဝမလိမ်ဘူး', meaningEn: 'For real, no lie (very informal)', example: 'That was the best ramen I ever had, no cap.', exMm: 'အဲ့ဒါ ငါစားဖူးသမျှထဲမှာ အကောင်းဆုံး ရာမန်ပဲ၊ တကယ်ပြောတာ။', tipMm: 'အလုပ်ခွင်မှာတော့ "Honestly" သို့ "Seriously" လို့ ပြောင်းသုံးပါ။' },
    { id: 'sl-10', kind: 'slang', level: 'B2', term: 'Spill the tea', reg: 'Friends Only', safe: false, meaningMm: 'သတင်းအစုံအလင် / အတင်းအဖျင်း ပြောပြစမ်းပါ', meaningEn: 'Share the juicy news or gossip', example: 'Okay, sit down and spill the tea—what happened?', exMm: 'ကဲ ထိုင်ပြီး အကြောင်းစုံ ပြောပြစမ်းပါ — ဘာဖြစ်သွားတာလဲ။', tipMm: '"Tea" ဆိုတာ အတင်း/အတွင်းရေးသတင်းကို ဆိုလိုတာပါ။' },
    { id: 'sl-11', kind: 'slang', level: 'B2', term: 'Good vibes / Read the room', reg: 'Casual', safe: true, meaningMm: 'ခံစားချက်ကောင်းများ / ပတ်ဝန်းကျင်အခြေအနေကို ရိပ်မိပါ', meaningEn: 'Positive energy / Notice the mood around you', example: "Read the room—now isn't the time to joke.", exMm: 'အခြေအနေကို ကြည့်ဦး — အခု နောက်စရာအချိန် မဟုတ်ဘူး။', tipMm: '"Read the room" က လုပ်ငန်းခွင်မှာပါ နားလည်ထားသင့်တဲ့ စကားပါ။' },
    { id: 'sl-12', kind: 'slang', level: 'B2', term: 'Legit', reg: 'Casual', safe: true, meaningMm: 'တကယ်ကောင်းတယ် / တရားဝင်စစ်မှန်တယ်', meaningEn: 'Genuine, trustworthy, or really impressive', example: 'Is that certification legit? Yeah, it helped me land the job.', exMm: 'အဲ့ဒီလက်မှတ်က တကယ်စစ်မှန်လား။ အင်း၊ အလုပ်ရဖို့ တကယ်အထောက်အကူဖြစ်တယ်။', tipMm: 'အတိုကောက် "legitimate" ကနေ လာပါတယ်။' },
    { id: 'sl-13', kind: 'slang', level: 'B2', term: 'Fair enough', reg: 'Workplace-Safe', safe: true, meaningMm: 'ဟုတ်သားပဲ / လက်ခံနိုင်ပါတယ်', meaningEn: 'That makes sense; I accept your point', example: "We need two more days for testing. — Fair enough, let's adjust.", exMm: 'စမ်းသပ်ဖို့ နောက် ၂ ရက်လိုသေးတယ်။ — ဟုတ်ပါပြီ၊ ပြင်ဆင်လိုက်ကြမယ်။', tipMm: 'ငြင်းခုံစရာမလိုဘဲ လေးစားစွာ သဘောတူတဲ့အခါ အရမ်းကောင်းတဲ့ စကားစုပါ။' },
    { id: 'sl-14', kind: 'slang', level: 'B1', term: 'I feel you', reg: 'Casual', safe: true, meaningMm: 'မင်းခံစားချက်ကို ငါနားလည်တယ်', meaningEn: 'I completely relate / empathize with you', example: 'Commuting two hours a day is brutal. — I feel you.', exMm: 'တစ်နေ့ ၂ နာရီလောက် ကားစီးရတာ အရမ်းပင်ပန်းတယ်။ — ငါ နားလည်ပါတယ်ကွာ။', tipMm: 'အမေရိကန်လူမျိုးတွေ ကိုယ်ချင်းစာမှုပြတဲ့ အများသုံးစကားပါ။' },
    { id: 'sl-15', kind: 'slang', level: 'B2', term: 'Crash (at someone’s place)', reg: 'Casual', safe: false, meaningMm: 'တစ်ယောက်ယောက်အိမ်မှာ ညအိပ်တယ် / အရမ်းအိပ်ချင်ပြီး လဲအိပ်တယ်', meaningEn: 'Sleep over casually / fall asleep from exhaustion', example: "I'm beat—I'm gonna crash early tonight.", exMm: 'ငါ အရမ်းပင်ပန်းနေပြီ — ဒီည စောစော အိပ်တော့မယ်။', tipMm: '"I\'m beat" = "I\'m dead tired" (အရမ်းမောပန်းနေပြီ)။' },
    { id: 'sl-16', kind: 'slang', level: 'C1', term: 'That slaps / It’s mid / Sus', reg: 'Gen-Z / Friends', safe: false, meaningMm: 'အရမ်းမိုက်တယ် / သာမန်ပါပဲ / သံသယဖြစ်စရာ', meaningEn: 'Awesome (music/food) / mediocre / suspicious', example: "This playlist slaps, but that café is kinda mid.", exMm: 'ဒီသီချင်းစာရင်းက အရမ်းမိုက်တယ်၊ ဒါပေမဲ့ အဲ့ဒီကော်ဖီဆိုင်က သာမန်ပါပဲ။', tipMm: 'ရုပ်ရှင်၊ TikTok နဲ့ YouTube တွေ နားလည်ဖို့ သိထားသင့်ပြီး အလုပ်ခွင်မှာ မသုံးပါနဲ့။' },

    // Proverbs & Idioms
    { id: 'pr-1', kind: 'proverb', level: 'B1', term: 'Actions speak louder than words', literal: 'လုပ်ရပ်က စကားလုံးထက် ပိုကျယ်လောင်တယ်', meaningMm: 'ပြောတာထက် လက်တွေ့လုပ်ပြတာက ပိုအရေးကြီးတယ် (အပြောမဟုတ်၊ အလုပ်နှင့်သက်သေပြ)', meaningEn: 'What you do matters more than what you promise.', example: "He promised to improve, and he's been early every day. Actions speak louder than words.", exMm: 'သူ တိုးတက်အောင်လုပ်မယ်ပြောပြီး နေ့တိုင်း စောစောရောက်လာတယ်။ လုပ်ရပ်က စကားထက် ပိုသက်သေပြတာပေါ့။', tipMm: 'မြန်မာလို "စကားထက် လုပ်ရပ်က ပိုမှန်တယ်" ဆိုတဲ့ သဘောပါ။' },
    { id: 'pr-2', kind: 'proverb', level: 'B1', term: 'Better late than never', literal: 'မလုပ်တာထက် နောက်ကျတာက ပိုကောင်းတယ်', meaningMm: 'လုံးဝမလုပ်ဖြစ်တာထက် နောက်ကျပြီး လုပ်ဖြစ်တာက ပိုကောင်းတယ်', meaningEn: 'It’s better to finish or learn something late than not at all.', example: "I'm learning English at 35. Hey—better late than never!", exMm: 'ကျွန်တော် ၃၅ နှစ်မှ အင်္ဂလိပ်စာ စသင်နေတယ်။ ကိစ္စမရှိပါဘူး၊ လုံးဝမလုပ်တာထက် စာရင် အများကြီးကောင်းပါတယ်။', tipMm: 'စိတ်အားတက်ကြွစေဖို့နဲ့ နောက်ကျပြီး လုပ်ဖြစ်တဲ့ကိစ္စတွေမှာ ပြောပါတယ်။' },
    { id: 'pr-3', kind: 'proverb', level: 'B1', term: "Don't judge a book by its cover", literal: 'စာအုပ်ကို အဖုံးကြည့်ပြီး မဆုံးဖြတ်ပါနဲ့', meaningMm: 'လူကို/အရာတစ်ခုကို အပေါ်ယံကြည့်ပြီး မဆုံးဖြတ်ပါနဲ့', meaningEn: 'Don’t form opinions based only on outward appearance.', example: "That diner looks tiny, but the burgers are unreal—don't judge a book by its cover.", exMm: 'ဆိုင်လေးက သေးပေမဲ့ ဘာဂါက တကယ်ကောင်းတယ် — အပေါ်ယံကြည့် မဆုံးဖြတ်ပါနဲ့။', tipMm: 'မြန်မာစကားပုံ "အဆင်းကို ကြည့်၍ အချင်းကို မဆုံးဖြတ်နှင့်" နှင့် တူညီပါတယ်။' },
    { id: 'pr-4', kind: 'proverb', level: 'B2', term: 'Bite the bullet', literal: 'ကျည်ဆန်ကို ကိုက်လိုက်ပါ', meaningMm: 'ခက်ခဲ/မကြိုက်ပေမဲ့ ရဲရဲဝံ့ဝံ့ လုပ်ဆောင်လိုက်တယ်', meaningEn: 'Face a difficult or unpleasant task bravely.', example: "I hate public speaking, so I'm just gonna bite the bullet and present first.", exMm: 'လူရှေ့စကားပြောရတာ မကြိုက်ပေမဲ့ ရဲရဲပဲ ပထမဆုံး တင်ပြလိုက်တော့မယ်။', tipMm: 'အလုပ်ခွင်မှာ ခက်ခဲတဲ့ဆုံးဖြတ်ချက်တွေအတွက် အလွန်သုံးပါတယ်။' },
    { id: 'pr-5', kind: 'proverb', level: 'B2', term: 'Break a leg!', literal: 'ခြေထောက်ကျိုးပါစေ', meaningMm: 'ကံကောင်းပါစေ / အကောင်းဆုံးလုပ်ခဲ့ပါ (အားပေးစကား)', meaningEn: 'Good luck! (especially before an interview or stage performance)', example: 'You got the final interview? Break a leg!', exMm: 'နောက်ဆုံးအဆင့် အင်တာဗျူးရပြီလား။ အကောင်းဆုံးလုပ်ခဲ့နော်၊ ကံကောင်းပါစေ။', tipMm: 'တကယ် ခြေထောက်ကျိုးစေချင်တာ မဟုတ်ပါ! ပြဇာတ်လောကကနေ လာတဲ့ အားပေးစကားပါ။' },
    { id: 'pr-6', kind: 'proverb', level: 'B2', term: 'Hit the nail on the head', literal: 'သံမှိုခေါင်းကို တည့်တည့်ရိုက်လိုက်တယ်', meaningMm: 'အမှန်တကယ် ထိထိမိမိ ပြောလိုက်တယ် / အချက်ကျကျ ထောက်ပြနိုင်တယ်', meaningEn: 'Describe or identify the exact truth of a situation.', example: 'You hit the nail on the head—our onboarding takes too long.', exMm: 'မင်းပြောတာ ကွက်တိပဲ — ငါတို့ရဲ့ အလုပ်သစ်ကြိုဆိုမှုအဆင့်တွေက အရမ်းကြာနေတယ်။', tipMm: 'Meeting တွေမှာ သူတစ်ပါးရဲ့ အကြံကို ချီးကျူးတဲ့အခါ သုံးပါ။' },
    { id: 'pr-7', kind: 'proverb', level: 'B2', term: 'Call it a day', literal: 'ဒီတစ်နေ့ ဒီလောက်ပဲလို့ ခေါ်မယ်', meaningMm: 'ဒီနေ့အတွက် အလုပ်သိမ်းကြရအောင်', meaningEn: 'Stop working for the rest of the day.', example: "It's 6 PM and we finished the sprint. Let's call it a day!", exMm: 'ညနေ ၆ နာရီထိုးပြီ၊ အလုပ်လည်းပြီးပြီ။ ဒီနေ့အတွက် နားကြရအောင်။', tipMm: 'အလုပ်ခွင်မှာ နေ့စဉ်လိုလို ကြားရမယ့် စကားစုပါ။' },
    { id: 'pr-8', kind: 'proverb', level: 'B2', term: 'The ball is in your court', literal: 'ဘောလုံးက မင်းဘက်ခြမ်းမှာ ရောက်နေပြီ', meaningMm: 'ဆုံးဖြတ်ဖို့ / ဆက်လုပ်ဖို့ မင်းအလှည့်ပဲ', meaningEn: 'It is now your turn to make a decision or act.', example: "I sent over our revised offer—the ball is in your court now.", exMm: 'ပြင်ဆင်ထားတဲ့ ကမ်းလှမ်းချက် ပို့လိုက်ပါပြီ — အခု ဆုံးဖြတ်ဖို့က မင်းအလှည့်ပါ။', tipMm: 'တင်းနစ်ကစားပွဲကနေ လာတဲ့ ညှိနှိုင်းဆွေးနွေးမှုသုံး စကားပုံပါ။' },
    { id: 'pr-9', kind: 'proverb', level: 'B2', term: 'Blessing in disguise', literal: 'ရုပ်ဖျက်ထားတဲ့ ကောင်းချီးမင်္ဂလာ', meaningMm: 'အစက ဆိုးတယ်ထင်ရပေမဲ့ နောက်ဆုံးမှာ ကောင်းကျိုးဖြစ်စေတာ (အဆိုးထဲက အကောင်း)', meaningEn: 'Something that seems bad at first but turns out good later.', example: 'Losing that old job was a blessing in disguise—I love my new team.', exMm: 'အလုပ်ဟောင်းပြုတ်သွားတာ အဆိုးထဲက အကောင်းဖြစ်သွားတယ် — အခုအဖွဲ့သစ်ကို အရမ်းသဘောကျတယ်။', tipMm: 'မြန်မာလို "အဆိုးထဲက အကောင်း" နဲ့ အံဝင်ခွင်ကျပါပဲ။' },
    { id: 'pr-10', kind: 'proverb', level: 'B2', term: 'Under the weather', literal: 'ရာသီဥတုအောက်မှာ', meaningMm: 'နေမကောင်းဘူး / နည်းနည်း မအီမသာဖြစ်နေတယ်', meaningEn: 'Feeling slightly sick or unwell.', example: "I'm feeling a bit under the weather, so I'll work from home.", exMm: 'နည်းနည်း နေမကောင်းချင်သလိုဖြစ်လို့ ဒီနေ့ အိမ်ကနေ အလုပ်လုပ်မယ်။', tipMm: 'Sick day ခွင့်တိုင်ရင် သုံးလေ့ရှိတဲ့ ယဉ်ကျေးတဲ့ စကားပါ။' },
    { id: 'pr-11', kind: 'proverb', level: 'C1', term: 'When it rains, it pours', literal: 'မိုးရွာရင် သဲသဲမဲမဲ ရွာတတ်တယ်', meaningMm: 'ပြဿနာတွေက တစ်ခုပြီးတစ်ခု ဆက်တိုက် ကြုံတတ်တယ်', meaningEn: 'Problems tend to happen all at once.', example: 'My car broke down and my laptop died today—when it rains, it pours!', exMm: 'ဒီနေ့ ကားလည်းပျက် လက်ပ်တော့လည်းသေ — အခက်အခဲတွေက ဆက်တိုက်လာတာပဲ။', tipMm: 'မြန်မာစကား "ကံဆိုးမသွားရာ မိုးလိုက်လို့ရွာ" နဲ့ တထပ်တည်းတူပါတယ်။' },
    { id: 'pr-12', kind: 'proverb', level: 'C1', term: "Don't burn bridges", literal: 'တံတားတွေကို မီးမရှို့ပါနဲ့', meaningMm: 'နောက်ကြောင်းမပြတ်စေနဲ့ / ဆက်ဆံရေးကို အပြီးတိုင် မဖျက်ဆီးပါနဲ့', meaningEn: 'Don’t ruin relationships you may need in the future.', example: 'Even if you leave the company, stay polite—never burn bridges.', exMm: 'ကုမ္ပဏီက ထွက်မယ်ဆိုရင်တောင် ယဉ်ယဉ်ကျေးကျေး ထွက်ပါ — ဆက်ဆံရေးကို မဖျက်လိုက်ပါနဲ့။', tipMm: 'အမေရိကန် career advice တွေမှာ နံပါတ် ၁ ပြောလေ့ရှိတဲ့ စကားပုံပါ။' },
    { id: 'pr-13', kind: 'proverb', level: 'C1', term: 'Kill two birds with one stone', literal: 'ခဲတစ်လုံးတည်းနဲ့ ငှက်နှစ်ကောင်ပစ်', meaningMm: 'ခဲတစ်လုံးတည်းနဲ့ ငှက်နှစ်ကောင်ပစ် (တစ်ချက်ခုတ် နှစ်ချက်ပြတ်)', meaningEn: 'Solve two goals with a single action.', example: 'I listen to podcasts while running—kills two birds with one stone.', exMm: 'ပြေးရင်းနဲ့ ပေါ့တ်ကတ်စ် နားထောင်တယ် — တစ်ချက်ခုတ် နှစ်ချက်ပြတ်ပဲ။', tipMm: 'မြန်မာလို တိုက်ရိုက်တူညီတဲ့ စကားပုံရှိပါတယ်။' },
    { id: 'pr-14', kind: 'proverb', level: 'C1', term: 'Back to the drawing board', literal: 'ပုံဆွဲခုံဆီ ပြန်သွားမယ်', meaningMm: 'အစကနေ ပြန်စကြရအောင်', meaningEn: 'Start planning again after something fails.', example: "The prototype didn't pass user testing, so it's back to the drawing board.", exMm: 'နမူနာပုံစံက စမ်းသပ်မှုမအောင်လို့ အစကနေ ပြန်စရတော့မယ်။', tipMm: 'စိတ်ဓာတ်မကျဘဲ ပရော်ဖက်ရှင်နယ်ကျကျ ပြန်ကြိုးစားမယ်ဆိုတဲ့ အဓိပ္ပာယ်ပါ။' },
    { id: 'pr-15', kind: 'proverb', level: 'B1', term: 'Once in a blue moon', literal: 'လပြာတစ်ခါ ထွက်သလောက်', meaningMm: 'အရမ်းရှားရှားပါးပါး / တစ်ခါတလေမှ', meaningEn: 'Very rarely.', example: 'I only eat fast food once in a blue moon.', exMm: 'ကျွန်တော် အမြန်အစားအစာကို ရှားရှားပါးပါးမှ စားဖြစ်တယ်။', tipMm: 'ရုပ်ရှင်နဲ့ နေ့စဉ်စကားပြောမှာ အမြဲသုံးပါတယ်။' },
    { id: 'pr-16', kind: 'proverb', level: 'B1', term: 'Cost an arm and a leg', literal: 'လက်တစ်ဖက်နဲ့ ခြေတစ်ဖက် ကုန်ကျတယ်', meaningMm: 'ဈေးအရမ်းကြီးတယ် / အလွန်အကျွံ ကုန်ကျတယ်', meaningEn: 'Extremely expensive.', example: 'Rent in San Francisco costs an arm and a leg.', exMm: 'ဆန်ဖရန်စစ္စကိုမှာ အိမ်ငှားခက ဈေးအရမ်းကြီးတယ်။', tipMm: 'ပိုတိုချင်ရင် "It\'s crazy pricey!" လို့လည်း ပြောနိုင်ပါတယ်။' },
    { id: 'pr-17', kind: 'proverb', level: 'C1', term: 'Read between the lines', literal: 'စာကြောင်းတွေကြားထဲကနေ ဖတ်ကြည့်ပါ', meaningMm: 'မပြောဘဲ ဖုံးကွယ်ထားတဲ့ အဓိပ္ပာယ်အစစ်ကို နားလည်အောင် ကြိုးစားပါ', meaningEn: 'Understand the hidden or implied meaning.', example: 'She said she was "busy," but reading between the lines, she wants space.', exMm: 'သူမက အလုပ်များတယ်ပြောပေမဲ့ သေချာတွေးကြည့်ရင် ခဏတစ်ကိုယ်တည်း နေချင်တဲ့သဘောပဲ။', tipMm: 'အမေရိကန် အလုပ်ခွင် feedback တွေကို နားလည်ဖို့ အရေးကြီးပါတယ်။' },
    { id: 'pr-18', kind: 'proverb', level: 'C1', term: 'Put yourself in their shoes', literal: 'သူတို့ဖိနပ်ထဲ ဝင်စီးကြည့်ပါ', meaningMm: 'သူတို့နေရာကနေ ဝင်ခံစားကြည့်ပါ (ကိုယ်ချင်းစာပါ)', meaningEn: 'Imagine how someone else feels from their perspective.', example: 'Put yourself in the customer’s shoes—waiting three days is frustrating.', exMm: 'ဖောက်သည်နေရာကနေ ဝင်ခံစားကြည့်ပါ — သုံးရက်စောင့်ရတာ စိတ်ရှုပ်စရာပါ။', tipMm: 'အင်တာဗျူးမှာ team empathy ကို ပြသဖို့ အကောင်းဆုံး idiom ပါ။' }
  ];

  const SCENES = [
    {
      id: 'scene-sitcom',
      genre: 'Sitcom / Friends Style',
      title: 'Friday Plans at the Apartment',
      titleMm: 'သောကြာနေ့ည အစီအစဉ်ဆွဲခြင်း',
      level: 'B1',
      descMm: 'သူငယ်ချင်းတွေကြား အမြန်ပြောတတ်တဲ့ gonna, wanna, bail, kinda တို့ ပါဝင်တဲ့ ဟာသဆန်တဲ့ ဇာတ်ဝင်ခန်း။',
      lines: [
        {
          speaker: 'Maya', role: 'Roommate', pitch: 1.15,
          native: "Hey, [[whatcha doin'|What are you doing?|T + Y = CH sound။ အမေရိကန်တွေ အရမ်းမြန်မြန်ပြောတဲ့အခါ what are you doing ကနေ whatcha doin' ဖြစ်သွားပါတယ်။]] tonight? We’re [[gonna|going to|အနာဂတ်အစီအစဉ်ပြတဲ့ အတိုကောက်။]] grab Thai food.",
          textbook: 'Hey, what are you doing tonight? We are going to get Thai food.',
          mm: 'ဟေး ဒီည ဘာလုပ်မှာလဲ။ ငါတို့ ထိုင်းအစားအစာ သွားဝယ်စားကြမလို့။'
        },
        {
          speaker: 'Devon', role: 'Friend', pitch: 0.9,
          native: "Ooh, I’m [[kinda beat|kind of very tired|kinda = နည်းနည်း၊ beat = အရမ်းပင်ပန်းနေပြီ။ စကားပြောမှာ အလွန်သုံးပါတယ်။]], [[NGL|not going to lie|အမှန်အတိုင်းပြောရရင်။]]. Who else is in?",
          textbook: 'Ooh, to be honest I am a little tired. Who else is joining?',
          mm: 'အိုး အမှန်အတိုင်းပြောရရင် နည်းနည်းတော့ မောနေပြီ။ တခြား ဘယ်သူတွေ ပါဦးမှာလဲ။'
        },
        {
          speaker: 'Maya', role: 'Roommate', pitch: 1.15,
          native: "Chris said he might [[bail|cancel plans last-minute|ချိန်းထားတာကို ရုတ်တရက်ဖျက်တယ်ဆိုတဲ့ ဗန်းစကား။]] ’cause he [[gotta|has to / got to|လုပ်ရမယ် (flap T အသံ)။]] finish a deck, so [[lemme|let me|ကျွန်တော့်ကို ခဏကြည့်ခွင့်ပြု / ကျွန်တော်လုပ်လိုက်မယ်။]] text Sam.",
          textbook: 'Chris said he might cancel because he has to finish a presentation, so let me text Sam.',
          mm: 'ခရစ်က presentation လုပ်စရာရှိလို့ မလာဖြစ်ဘူးတဲ့၊ ဒါကြောင့် ဆမ်ဆီ စာပို့ကြည့်လိုက်မယ်။'
        },
        {
          speaker: 'Devon', role: 'Friend', pitch: 0.9,
          native: "Okay, [[fair enough|that makes sense / sounds reasonable|ဟုတ်သားပဲ၊ လက်ခံနိုင်ပါတယ်။]]. Actually, [[I’m down|I agree, I will join|ကျွန်တော် ပါမယ် / သဘောတူတယ်!]]—I’ll just [[crash|fall asleep quickly|အရမ်းအိပ်ချင်ပြီး လှဲအိပ်လိုက်မယ်။]] right after.",
          textbook: 'Okay, that makes sense. Actually, I will join—I will just go to sleep right after.',
          mm: 'အိုကေ ဟုတ်ပါပြီ။ တကယ်တော့ ငါလည်း ပါမယ် — စားပြီးတာနဲ့ တန်းအိပ်လိုက်တော့မယ်။'
        }
      ]
    },
    {
      id: 'scene-office',
      genre: 'Workplace Comedy',
      title: 'The Surprise Deadline',
      titleMm: 'ရုတ်တရက် ရောက်လာတဲ့ Deadline',
      level: 'B2',
      descMm: 'ရုပ်ရှင်နဲ့ အမေရိကန်ရုံးခန်းတွေထဲက ရယ်စရာကောင်းပေမဲ့ လက်တွေ့အသုံးဝင်တဲ့ အသုံးအနှုန်းများ။',
      lines: [
        {
          speaker: 'Jordan', role: 'Manager', pitch: 0.95,
          native: "Quick [[heads-up|advance warning / notice|ကြိုတင်အသိပေးချက် (အမေရိကန်ရုံးတွေမှာ အမြဲသုံး)။]], y’all—the client wants the pitch deck moved up to Friday.",
          textbook: 'Quick notice everyone—the client wants the presentation moved up to Friday.',
          mm: 'အားလုံးကို ကြိုအသိပေးချင်တာက ဖောက်သည်က presentation ကို သောကြာနေ့ ရွှေ့လိုက်တယ်။'
        },
        {
          speaker: 'Elena', role: 'Designer', pitch: 1.15,
          native: "[[Whaddaya mean|What do you mean|အံ့ဩစွာ ပြန်မေးတဲ့ မြန်ဆန်တဲ့ စကားဆက်။]] Friday?! We haven’t even locked the mockups!",
          textbook: 'What do you mean Friday?! We have not even finalized the designs yet!',
          mm: 'သောကြာနေ့ဆိုတာ ဘာကိုဆိုလိုတာလဲ! ဒီဇိုင်းတွေတောင် အတည်မပြုရသေးဘူးလေ။'
        },
        {
          speaker: 'Jordan', role: 'Manager', pitch: 0.95,
          native: "[[I feel you|I understand your frustration|မင်းခံစားချက်ကို ငါနားလည်ပါတယ်။]]. We can’t [[wing it|improvise without preparing|မပြင်ဆင်ဘဲ ကြုံသလို လုပ်တာ။]] or [[cut corners|take shortcuts that hurt quality|အချိန်ကုန်သက်သာအောင် အရည်အသွေးလျှော့လုပ်တာ — မကောင်းတဲ့အဓိပ္ပာယ်ရှိ။]], so we’ll focus on the top three slides.",
          textbook: 'I understand how you feel. We cannot improvise it, so we will focus on the top three slides.',
          mm: 'မင်းခံစားချက်ကို နားလည်ပါတယ်။ ကြုံသလိုလုပ်လို့မရဘူး၊ အရေးကြီးဆုံး slide ၃ ခုကိုပဲ အာရုံစိုက်ကြမယ်။'
        },
        {
          speaker: 'Elena', role: 'Designer', pitch: 1.15,
          native: "[[Gotcha|I understand|နားလည်ပြီ (got + you = gotcha)။]]. Let’s [[touch base|briefly reconnect / update|ခဏပြန်ဆွေးနွေးမယ်၊ အခြေအနေမေးမယ်။]] at 3 PM and then [[call it a day|stop working for today|ဒီနေ့အတွက် အလုပ်သိမ်းမယ်။]].",
          textbook: 'I understand. Let us check in at 3 PM and then finish work for today.',
          mm: 'နားလည်ပြီ။ နေ့လယ် ၃ နာရီ ပြန်စစ်ကြပြီး ဒီနေ့အတွက် နားကြမယ်။'
        }
      ]
    },
    {
      id: 'scene-thriller',
      genre: 'Crime / Detective Show',
      title: 'Two Minutes Before the Call',
      titleMm: 'မှုခင်းစုံထောက် ဇာတ်လမ်းတို',
      level: 'B2',
      descMm: 'အက်ရှင်/မှုခင်း ဇာတ်ကားတွေမှာ ကြားရတတ်တဲ့ မြန်ဆန်တဲ့ စကားလုံးချိတ်ဆက်မှုနဲ့ အီဒီယမ်များ။',
      lines: [
        {
          speaker: 'Det. Miller', role: 'Lead Detective', pitch: 0.85,
          native: "Something feels [[off|suspicious / not right|တစ်ခုခု မှားနေသလို / သံသယဖြစ်စရာ။]] here. He [[ghosted|vanished without replying|ဘာမှမပြောဘဲ ပျောက်သွားတယ်။]] his team right after midnight.",
          textbook: 'Something feels wrong here. He disappeared from his team right after midnight.',
          mm: 'ဒီမှာ တစ်ခုခုတော့ မှားနေပြီ။ သန်းခေါင်ကျော်တာနဲ့ သူ့အဖွဲ့နဲ့ လုံးဝအဆက်အသွယ် ဖြတ်သွားတယ်။'
        },
        {
          speaker: 'Rookie Cole', role: 'Partner', pitch: 1.05,
          native: "Wait—you think he [[shoulda|should have|လုပ်ခဲ့သင့်တယ် (past regret)။]] left the key? [[Couldja|Could you|လုပ်ပေးနိုင်မလား (D + Y = J)။]] replay that camera?",
          textbook: 'Wait—do you think he should have left the key? Could you replay that camera?',
          mm: 'နေဦး — သူ သော့ကို ထားခဲ့သင့်တယ် ထင်လား။ အဲ့ဒီကင်မရာကို ပြန်ဖွင့်ပြလို့ရမလား။'
        },
        {
          speaker: 'Det. Miller', role: 'Lead Detective', pitch: 0.85,
          native: "Hold on. Look at the license plate. We just [[hit the nail on the head|found the exact truth/answer|အချက်အစစ်ကို ကွက်တိထိမိလိုက်တယ်။]]—he never left the garage.",
          textbook: 'Hold on. Look at the license plate. We just found the exact answer—he never left the garage.',
          mm: 'ခဏနေဦး။ ကားနံပါတ်ပြားကို ကြည့်စမ်း။ ငါတို့ အဖြေအစစ်ကို ကွက်တိတွေ့ပြီ — သူ ကားဂိုဒေါင်ကနေ ဘယ်တုန်းကမှ မထွက်သွားဘူး။'
        }
      ]
    },
    {
      id: 'scene-cafe',
      genre: 'Rom-Com / Everyday Movie',
      title: 'Meeting at the Coffee Shop',
      titleMm: 'ကော်ဖီဆိုင်က ပထမဆုံးဆုံတွေ့မှု',
      level: 'A1',
      descMm: 'အခြေခံနဲ့ အလယ်အလတ်အဆင့် ကျောင်းသားတွေ နားလည်လွယ်မယ့် နေ့စဉ်သုံး အမေရိကန် နှုတ်ဆက်စကားများ။',
      lines: [
        {
          speaker: 'Barista', role: 'Staff', pitch: 1.1,
          native: "Hey there! [[How’s it goin’?|How is it going?|နေကောင်းလား / အဆင်ပြေလား (အမေရိကန် နံပါတ် ၁ နှုတ်ဆက်စကား)။]] What can I get started for [[y’all|you all|မင်းတို့အားလုံး / ခင်ဗျားတို့။]]?",
          textbook: 'Hello! How are you doing? What would you like to order?',
          mm: 'မင်္ဂလာပါ! အဆင်ပြေကြရဲ့လား။ ဘာလေးမှာချင်ကြပါသလဲ။'
        },
        {
          speaker: 'Noah', role: 'Customer', pitch: 0.92,
          native: "Doing great, thanks! Could I get an iced latte [[to go|for takeaway|ပါဆယ် / ယူသွားမယ် (UK မှာ takeaway၊ US မှာ to go)။]]?",
          textbook: 'I am doing great, thank you. Could I have an iced latte to take away?',
          mm: 'ကောင်းပါတယ် ကျေးဇူးပါ! အအေး လက်တေးတစ်ခွက် ပါဆယ်ပေးပါ။'
        },
        {
          speaker: 'Chloe', role: 'Friend', pitch: 1.18,
          native: "[[Jeet yet?|Did you eat yet?|စားပြီးပြီလား (အရမ်းမြန်တဲ့ အသံဆက်)။]] I’m [[starving|extremely hungry|အရမ်းဗိုက်ဆာနေပြီ။]]—let’s split a croissant.",
          textbook: 'Have you eaten yet? I am very hungry—let us share a croissant.',
          mm: 'စားပြီးပြီလား။ ငါ အရမ်းဗိုက်ဆာနေပြီ — ခရိုဆန့်တစ်ခု ခွဲစားကြရအောင်။'
        }
      ]
    }
  ];

  const INTERVIEW_SCENARIOS = [
    {
      id: 'sim-tellme',
      cat: 'Job Interview',
      title: 'Tell me about yourself.',
      mmPrompt: 'အမေရိကန် အင်တာဗျူးတိုင်းရဲ့ ပထမဆုံးမေးခွန်း။ ဘဝဇာတ်ကြောင်းအရှည်ကြီး မပြောဘဲ Present → Past → Future ဖော်မြူလာနဲ့ ၆၀–၉၀ စက္ကန့်အတွင်း ပြောပါ။',
      interviewerLine: "Thanks for joining us today! To kick things off, could you tell me a little bit about yourself?",
      options: [
        {
          style: 'Textbook / Too Personal',
          score: 1,
          text: 'My name is Aung. I was born in Yangon in 1996. I like watching football and cooking with my family. I graduated from university and now I want a job here.',
          badge: 'Needs Upgrade',
          feedbackMm: 'အမေရိကန် အင်တာဗျူးမှာ မွေးရပ်၊ အသက်၊ မိသားစု၊ ဝါသနာအကြောင်းတွေ အရမ်းပြောရင် အလုပ်နဲ့မဆိုင်လို့ အမှတ်လျော့တတ်ပါတယ်။',
          feedbackEn: 'Too biographical. American interviewers want your relevant skills, impact, and why this role fits next.'
        },
        {
          style: 'Natural Pro American (Present → Past → Future)',
          score: 3,
          text: "I'm a customer operations specialist with four years of experience helping teams cut response times. Most recently, I streamlined our onboarding guide, which reduced new-hire ramp time by 25%. I'm really excited about this role because I love building scalable systems for fast-growing teams.",
          badge: 'Strong Hire',
          feedbackMm: 'အရမ်းကောင်းပါတယ်! အခုလုပ်နေတာ (Present) → ယခင်အောင်မြင်မှု ကိန်းဂဏန်း (Past) → ဒီအလုပ်ကို ဘာလို့လိုချင်လဲ (Future) ဆိုတဲ့ ပုံစံအတိအကျပါပဲ။',
          feedbackEn: 'Spot on! Concise, confident, quantified impact, and directly connected to the role.'
        },
        {
          style: 'Too Blunt / Casual',
          score: 1,
          text: "Honestly, I'm just tryna find a better-paying job with WFH. My old boss ghosted our raise request, so yeah, here I am.",
          badge: 'Avoid',
          feedbackMm: 'tryna, ghosted လို ဗန်းစကားတွေနဲ့ အရင်သူဌေးကို အပြစ်တင်တာဟာ အင်တာဗျူးမှာ လုံးဝရှောင်ရမယ့် အချက်ပါ။',
          feedbackEn: 'Avoid slang and criticizing former managers. Keep the tone positive and forward-looking.'
        }
      ]
    },
    {
      id: 'sim-disagree',
      cat: 'Team Meeting',
      title: 'Politely disagreeing with a coworker',
      mmPrompt: 'အမေရိကန် အလုပ်ခွင်မှာ "You are wrong" လို့ တိုက်ရိုက်မပြောဘဲ အခြားသူရဲ့ အမြင်ကို လေးစားမှုပြပြီးမှ ကိုယ့်အကြံကို ပြောပါ။',
      interviewerLine: "I think we should skip user testing this week and just launch on Monday so we look fast.",
      options: [
        {
          style: 'Too Direct',
          score: 1,
          text: "No, that's wrong. Launching without testing is a bad idea and will break the app.",
          badge: 'Too Blunt',
          feedbackMm: 'တိုက်ရိုက် "That\'s wrong" လို့ပြောရင် အမေရိကန်တွေက ရိုင်းတယ်/တိုက်ခိုက်တယ်လို့ ခံစားရတတ်ပါတယ်။',
          feedbackEn: 'Too confrontational. Even when you are technically right, soften the disagreement first.'
        },
        {
          style: 'Natural Diplomatic American',
          score: 3,
          text: "I see where you're coming from—hitting Monday would be huge. That said, I'm a little worried about shipping without a quick test pass. What if we run a two-hour beta check Friday and launch confidently on Tuesday?",
          badge: 'Pro Move',
          feedbackMm: 'ထူးချွန်ပါတယ်! "I see where you\'re coming from" (နားလည်တယ်) → "That said" (ဒါပေမဲ့) → "What if we..." (အဖြေအကြံပြုချက်) ဆိုတဲ့ ပုံစံက အရမ်းယဉ်ကျေးပြီး ခေါင်းဆောင်မှုရှိပါတယ်။',
          feedbackEn: 'Validates their goal, flags the risk calmly, and proposes a practical alternative.'
        },
        {
          style: 'Too Passive',
          score: 1,
          text: "Oh... okay, whatever you think is fine. I'll just stay quiet.",
          badge: 'Too Passive',
          feedbackMm: 'အမေရိကန် ရုံးခန်းတွေမှာ ပြဿနာမြင်ရဲ့သားနဲ့ ငြိမ်နေရင် တာဝန်ယူမှုအားနည်းတယ်လို့ မြင်တတ်ပါတယ်။',
          feedbackEn: 'Stay collaborative—Americans value respectful pushback backed by a solution.'
        }
      ]
    },
    {
      id: 'sim-weakness',
      cat: 'Job Interview',
      title: 'What is your biggest weakness?',
      mmPrompt: 'တကယ့်အားနည်းချက်တစ်ခုကို ရိုးရိုးသားသား ပြောပြပြီး "အဲ့ဒါကို ဘယ်လိုတိုးတက်အောင် ပြင်နေလဲ" ဆိုတာကို အဓိကထား ဖြေပါ။',
      interviewerLine: "Everyone has areas they're working on. What would you say is your biggest weakness?",
      options: [
        {
          style: 'Fake Cliché',
          score: 1,
          text: "I work too hard and I'm a perfectionist. I don't really have any weaknesses.",
          badge: 'Cliché',
          feedbackMm: 'အမေရိကန် HR တွေ အမုန်းဆုံးအဖြေပါ။ ရိုးသားမှုမရှိဘူးလို့ ယူဆပါတယ်။',
          feedbackEn: 'Interviewers hear this all day and view it as rehearsed and evasive.'
        },
        {
          style: 'Honest + Growth Action',
          score: 3,
          text: "Early in my career, I tended to say yes to every request, which stretched me too thin. Over the past year, I started tracking my capacity weekly and asking managers to help prioritize. It's helped me deliver much stronger work on time.",
          badge: 'Strong Hire',
          feedbackMm: 'အကောင်းဆုံးပါပဲ! အမှန်တကယ်ဖြစ်ဖူးတဲ့ အားနည်းချက် + ကိုယ်တိုင်ပြုပြင်နေတဲ့ စနစ် + ရလဒ်ကောင်းကို ပြသနိုင်ပါတယ်။',
          feedbackEn: 'Shows self-awareness, concrete habit change, and measurable improvement.'
        }
      ]
    },
    {
      id: 'sim-smalltalk',
      cat: 'Coworker Small Talk',
      title: 'Monday Morning Coffee Chat',
      mmPrompt: 'အမေရိကန်တွေ "How was your weekend?" မေးရင် တစ်လုံးတည်း "Good." လို့ မဖြေဘဲ အပြန်အလှန် စကားဆက်နိုင်အောင် ဖြေပါ။',
      interviewerLine: "Hey! How was your weekend? Did you get up to anything fun?",
      options: [
        {
          style: 'Conversation Killer',
          score: 1,
          text: 'Good.',
          badge: 'Too Short',
          feedbackMm: '"Good." တစ်လုံးတည်း ဖြေရင် စကားဝိုင်းက ချက်ချင်း တိတ်ဆိတ်သွားတတ်ပါတယ်။',
          feedbackEn: 'A one-word reply ends the chat awkwardly. Always bounce the ball back!'
        },
        {
          style: 'Natural Ping-Pong Reply',
          score: 3,
          text: "Pretty chill! I finally tried that new ramen spot downtown and caught up on some sleep. How about you—do anything fun?",
          badge: 'Natural Flow',
          feedbackMm: 'အရမ်းသဘာဝကျပါတယ်! ကိုယ့်အကြောင်း အတိုချုပ်လေးပြောပြီး "How about you?" လို့ ပြန်မေးတာကို ping-pong စကားပြောနည်းလို့ ခေါ်ပါတယ်။',
          feedbackEn: 'Detail + "How about you?" keeps American small talk warm and effortless.'
        }
      ]
    },
    {
      id: 'sim-deadline',
      cat: 'Client / Manager',
      title: 'Pushing back on an unrealistic deadline',
      mmPrompt: 'အလုပ်မပြီးနိုင်ရင် မလိမ်ပါနဲ့၊ "Can\'t" လို့လည်း မပြောဘဲ Trade-off (ရွေးချယ်စရာ) နဲ့ ပြန်ညှိနှိုင်းပါ။',
      interviewerLine: "Hey, can you wrap up the full Q4 data audit by 5 PM today?",
      options: [
        {
          style: 'Blunt Rejection',
          score: 1,
          text: "No, impossible. You told me too late.",
          badge: 'Defensive',
          feedbackMm: 'အပြစ်တင်တဲ့လေသံဖြစ်နေပါတယ်။ အမေရိကန်လုပ်ငန်းခွင်မှာ solution-oriented tone ကို အလွန်တန်ဖိုးထားပါတယ်။',
          feedbackEn: 'Sounds defensive and puts blame on the manager without offering options.'
        },
        {
          style: 'Solution-Oriented Pushback',
          score: 3,
          text: "I'd love to get that to you cleanly. To do the full audit properly, I'd need until tomorrow at noon. Alternatively, I can send you the top-line summary by 5 PM today—which works better for you?",
          badge: 'Executive Ready',
          feedbackMm: 'အဆင့်မြင့် ကျွမ်းကျင်တဲ့အဖြေပါ! လုပ်ပေးချင်တဲ့စိတ် + အချိန်အတိအကျ + ရွေးချယ်စရာ A/B ပေးပြီး ဆုံးဖြတ်ချက်ကို မန်နေဂျာလက်ထဲ (ball in your court) ပြန်ထည့်ပေးပါတယ်။',
          feedbackEn: 'Clear boundary + realistic ETA + actionable option = instant trust.'
        }
      ]
    }
  ];

  const WORKPLACE_UPGRADES = [
    { blunt: "You're wrong.", pro: "I see it a bit differently—could we also consider…", mm: 'ငြင်းပယ်မှုကို ပိုယဉ်ကျေးစွာ ပြောနည်း' },
    { blunt: 'Send me the file now.', pro: 'Whenever you get a chance, could you send over that file?', mm: 'ဖိုင်တောင်းတဲ့အခါ သဘာဝကျကျ ပြောနည်း' },
    { blunt: "I don't understand.", pro: "Just to make sure I'm on the same page, could you walk me through that again?", mm: 'ပြန်ရှင်းပြခိုင်းတဲ့အခါ ယုံကြည်မှုရှိရှိ ပြောနည်း' },
    { blunt: 'I was late because of traffic.', pro: 'Thanks for your patience—sorry to keep you waiting!', mm: 'အကြောင်းပြချက်ရှည်ကြီးထက် စောင့်ပေးတာကို ကျေးဇူးတင်ပါ' },
    { blunt: 'Do you have any questions?', pro: 'What questions come up for you so far?', mm: '"Yes/No" ထက် ပိုပွင့်လင်းတဲ့ မေးခွန်းမေးနည်း' },
    { blunt: "That's a bad idea.", pro: 'My one concern with that approach is… How could we mitigate that?', mm: 'အကြံဉာဏ်ကို မပုတ်ခတ်ဘဲ စိုးရိမ်ချက်ထောက်ပြနည်း' },
    { blunt: 'Sorry for bothering you.', pro: 'Do you have two minutes to brainstorm something quick?', mm: 'ကိုယ့်ကိုယ်ကိုယ် မနှိမ့်ချဘဲ လေးစားစွာ စကားစနည်း' },
    { blunt: 'Wait.', pro: 'Hold that thought for just a second—let me pull up the numbers.', mm: 'ခဏစောင့်ပါဆိုတဲ့ ပရော်ဖက်ရှင်နယ် အသုံးအနှုန်း' }
  ];

  const DIAGNOSTIC_QS = [
    {
      q: "In fast movie dialogue, what does \"Jeet yet?\" mean?",
      options: ['Get out yet?', 'Did you eat yet?', 'Are you jealous?', 'Do you jet?'],
      ans: 1,
      expMm: '"Did you eat yet?" ကို အမေရိကန်တွေက D+Y=J အသံပေါင်းပြီး "Jeet yet?" လို့ အမြန်ပြောကြပါတယ်။'
    },
    {
      q: 'Which sentence uses "gonna" correctly?',
      options: ["I'm gonna school.", "He's gonna there.", "I'm gonna call you tonight.", 'They gonna home.'],
      ans: 2,
      expMm: '"gonna" ကို verb (ကြိယာ) ရှေ့မှာပဲ သုံးရပါတယ်။ နေရာပြနာမ် (school, home) ရှေ့မှာ မသုံးရပါ။'
    },
    {
      q: 'Before a big job interview, your American friend says "Break a leg!" They mean:',
      options: ['Be careful on the stairs.', 'Good luck!', 'Take a long break.', 'You will fail.'],
      ans: 1,
      expMm: '"Break a leg!" ဟာ ပြဇာတ်လောကက လာတဲ့ "ကံကောင်းပါစေ / အကောင်းဆုံးလုပ်ခဲ့ပါ" ဆိုတဲ့ အားပေးစကားပါ။'
    },
    {
      q: 'Someone in a meeting says "Fair enough." What is their tone?',
      options: ['Angry disagreement', 'Calm acceptance', 'Confused', 'Sarcastic insult'],
      ans: 1,
      expMm: '"Fair enough" က "ဟုတ်သားပဲ၊ လက်ခံနိုင်ပါတယ်" လို့ အေးအေးဆေးဆေး သဘောတူတဲ့ စကားပါ။'
    },
    {
      q: 'Which workplace reply is best when a client sends a deadline you cannot meet cleanly?',
      options: [
        'No, that is impossible.',
        'I can try to wing it.',
        'To do this properly, I need until tomorrow noon—or I can share a summary by 5 PM today.',
        'Sorry, I am kinda busy RN.'
      ],
      ans: 2,
      expMm: 'Trade-off (A/B ရွေးချယ်စရာ) နဲ့ ပြန်ညှိနှိုင်းခြင်းက အမေရိကန်လုပ်ငန်းခွင်မှာ အကောင်းဆုံး ကျွမ်းကျင်မှုပါ။'
    }
  ];

  const QUIZ_BANK = [
    { cat: 'Shortcuts', q: 'What is the full form of "shoulda"?', opts: ['should of', 'should have', 'should be', 'should not'], ans: 1, mm: '"shoulda" သည် "should have" ၏ အသံပြောင်းဖြစ်ပါသည်။ "should of" မဟုတ်ပါ!' },
    { cat: 'Shortcuts', q: 'In Slack chat, what does "TL;DR" stand for?', opts: ['Too Late; Don’t Reply', 'Too Long; Didn’t Read (Summary)', 'Team Leader; Daily Report', 'Try Later; Data Ready'], ans: 1, mm: 'စာရှည်ရှည်၏ အတိုချုပ်အနှစ်ချုပ်ကို ပြောလိုလျှင် TL;DR ဟု သုံးပါသည်။' },
    { cat: 'Shortcuts', q: 'How do Americans pronounce "water"?', opts: ['WAH-ter (hard T)', 'WAH-der (soft flap T)', 'WAH-tair', 'WAW-thuh'], ans: 1, mm: 'သရနှစ်လုံးကြား T ကို အမေရိကန်များက နူးညံ့သော D အသံ (flap T) ဖြင့် ထွက်ပါသည်။' },
    { cat: 'Shortcuts', q: '"Whatcha doin’?" is the fast spoken form of:', opts: ['Which are you doing?', 'What are you doing?', 'Watch you doing?', 'When are you going?'], ans: 1, mm: 'T + Y ပေါင်းလျှင် CH (/tʃ/) အသံဖြစ်သွားပါသည်။' },
    { cat: 'Shortcuts', q: 'Which acronym means "Let me know"?', opts: ['LMK', 'IMO', 'ETA', 'RN'], ans: 0, mm: 'LMK = Let me know (အကြောင်းကြားပေးပါ)။' },
    { cat: 'Slang', q: 'Which slang phrase is SAFE to use in most casual workplace chats?', opts: ['No cap', 'My bad', 'Spill the tea', 'Sus'], ans: 1, mm: '"My bad" ကို အမှားသေးသေးလေးတွေအတွက် ရုံးခန်းထဲမှာ သက်သောင့်သက်သာ သုံးနိုင်ပါတယ်။' },
    { cat: 'Slang', q: 'If someone says "The recruiter ghosted me," what happened?', opts: ['The recruiter scared them.', 'The recruiter stopped replying completely.', 'The recruiter hired them instantly.', 'The recruiter gave feedback.'], ans: 1, mm: 'Ghost = ဘာမှမပြောဘဲ ရုတ်တရက် အဆက်အသွယ်ဖြတ်သွားခြင်း။' },
    { cat: 'Slang', q: '"Yeah, I’m down!" means:', opts: ['I am feeling sad.', 'Yes, I agree / I will join.', 'I am sick today.', 'I want to sit down.'], ans: 1, mm: 'I\'m down = ငါပါမယ် / သဘောတူတယ်! (I\'m feeling down ဆိုမှသာ စိတ်ညစ်တာပါ)။' },
    { cat: 'Slang', q: 'What does "wing it" mean?', opts: ['Fly on a plane', 'Improvise without much prep', 'Quit a job', 'Argue with someone'], ans: 1, mm: 'ကြိုတင်ပြင်ဆင်မှုမရှိဘဲ ကြုံသလို တန်းပြီးလုပ်ကြည့်ခြင်းကို wing it ဟုခေါ်ပါသည်။' },
    { cat: 'Proverbs', q: 'Which proverb matches "အဆိုးထဲက အကောင်း"?', opts: ['Once in a blue moon', 'Blessing in disguise', 'Burn bridges', 'Cost an arm and a leg'], ans: 1, mm: 'Blessing in disguise = အစက ဆိုးတယ်ထင်ရပေမဲ့ နောက်ဆုံးမှာ ကောင်းကျိုးဖြစ်စေတဲ့အရာ။' },
    { cat: 'Proverbs', q: '"The ball is in your court" means:', opts: ['Let’s play tennis.', 'It is your turn to decide or act.', 'You lost the game.', 'Time to take a break.'], ans: 1, mm: 'ဆုံးဖြတ်ဖို့ / ဆက်လုပ်ဖို့ မင်းအလှည့်ပဲ လို့ ဆိုလိုပါသည်။' },
    { cat: 'Proverbs', q: 'When you want to stop working for the day, you say:', opts: ['Bite the bullet.', 'Call it a day.', 'Spill the beans.', 'Break a leg.'], ans: 1, mm: 'Call it a day = ဒီနေ့အတွက် အလုပ်သိမ်းကြရအောင်။' },
    { cat: 'Proverbs', q: '"Never burn bridges" warns you NOT to:', opts: ['Travel at night', 'Spend too much money', 'Destroy relationships you may need later', 'Work overtime'], ans: 2, mm: 'အနာဂတ်မှာ ပြန်လိုအပ်နိုင်တဲ့ ဆက်ဆံရေးတွေကို အပြီးတိုင် မဖျက်ဆီးဖို့ သတိပေးတဲ့ စကားပုံပါ။' },
    { cat: 'Movies', q: 'In a coffee shop, "an iced coffee to go" means:', opts: ['Hot coffee', 'Takeaway / carry out', 'Free refill', 'Drink inside'], ans: 1, mm: 'အမေရိကန်တွေ "takeaway" အစား "to go" လို့ ပြောကြပါတယ်။' },
    { cat: 'Movies', q: 'If a character says "I’m beat," how do they feel?', opts: ['Angry', 'Extremely tired', 'Confused', 'Excited'], ans: 1, mm: '"I\'m beat" = အရမ်းမောပန်းနွမ်းနယ်နေပြီ။' },
    { cat: 'Workplace', q: 'What is the best formula for answering "Tell me about yourself?"', opts: ['Birthplace → Hobbies → Family', 'Present → Past Impact → Future Fit', 'Salary → Demands → Complaints', 'Age → School Grades → Friends'], ans: 1, mm: 'Present → Past Impact → Future Fit ပုံစံက ၆၀–၉၀ စက္ကန့်အတွင်း အထိရောက်ဆုံးပါ။' },
    { cat: 'Workplace', q: 'Which sentence politely disagrees with a teammate?', opts: [
      'No, you are completely wrong.',
      "I see where you're coming from. That said, could we also test Option B?",
      'Whatever, I do not care.',
      'That idea is mid.'
    ], ans: 1, mm: 'တခြားသူရဲ့ အမြင်ကို အသိအမှတ်ပြုပြီးမှ "That said" နဲ့ အကြံပြုတာက ပရော်ဖက်ရှင်နယ်ကျပါတယ်။' }
  ];

  const SHADOW_SENTENCES = [
    { level: 'A1', text: 'Could I get a bottle of water to go?', tipMm: 'water → wah-der (flap T)၊ to go → takeaway' },
    { level: 'B1', text: "I'm gonna grab lunch, wanna come with?", tipMm: 'gonna / wanna ကို ချောချောမွေ့မွေ့ ချိတ်ဆက်ထွက်ပါ' },
    { level: 'B1', text: 'My bad, let me check my calendar real quick.', tipMm: 'let me → lemme၊ calendar မှာ CA ကို ဖိထွက်ပါ' },
    { level: 'B2', text: "I see where you're coming from, fair enough.", tipMm: 'coming from → အဆက်မပြတ် လှိုင်းလိုထွက်ပြီး fair enough ကို နူးညံ့စွာအဆုံးသတ်ပါ' },
    { level: 'B2', text: 'You hit the nail on the head with that idea.', tipMm: 'hit-the-nail-on-the-head ကို ချိတ်ဆက်ပြီး nail နဲ့ head ကို ဖိပါ' },
    { level: 'C1', text: 'To deliver this cleanly, I would need until tomorrow noon.', tipMm: 'cleanly, tomorrow, noon တို့မှာ R နဲ့ final consonants ရှင်းပါစေ' }
  ];


  return {
    LEVELS,
    BURMESE_PITFALLS,
    SHORTCUTS,
    SLANG_PROVERBS,
    SCENES,
    INTERVIEW_SCENARIOS,
    WORKPLACE_UPGRADES,
    DIAGNOSTIC_QS,
    QUIZ_BANK,
    SHADOW_SENTENCES
  };
})();
