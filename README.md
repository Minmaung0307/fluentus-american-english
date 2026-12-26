# FluentUS — American English Studio (Beginner to Pro)

မြန်မာလူမျိုးများအတွက် **Beginner (A1) မှ Pro (C2)** အထိ အမေရိကန် အင်္ဂလိပ်စကားပြောကို သဘာဝကျကျ သင်ယူနိုင်တဲ့ web app ဖြစ်ပါတယ်။

## ဖိုင်ဖွဲ့စည်းပုံ (Project Structure)

```
fluentus/
├── index.html          # ပင်မ HTML စာမျက်နှာ
├── styles.css          # Light/Dark mode နှင့် responsive ဒီဇိုင်း
├── data.js             # သင်ခန်းစာ ဒေတာများ (Shortcuts, Slang, Proverbs, Movies, Interviews, Quiz)
├── app.js              # Interactive logic (Audio, Mic check, Flashcards, Progress saving)
└── assets/
    ├── hero.jpg        # ပင်မ Hero ပုံ
    ├── movies.jpg      # Movies & TV ပုံ
    └── workplace.jpg   # Workplace & Interview ပုံ
```

## ကိုယ့်ကွန်ပျူတာမှာ ဖွင့်ကြည့်နည်း (Run Locally)

1. `fluentus/` folder တစ်ခုလုံးကို ဒေါင်းလုဒ်ဆွဲ/ကူးယူပါ။
2. `index.html` ကို browser ဖြင့် တိုက်ရိုက်ဖွင့်နိုင်ပါသည် (သို့မဟုတ်) terminal ထဲတွင်:
   ```bash
   cd fluentus
   python3 -m http.server 8000
   ```
   ပြီးလျှင် browser မှာ `http://localhost:8000` ကို ဖွင့်ပါ။

## အင်တာနက်ပေါ် အခမဲ့ တင်နည်း (Free Public URL)

- **Netlify Drop**: [app.netlify.com/drop](https://app.netlify.com/drop) မှာ `fluentus` folder တစ်ခုလုံးကို ဆွဲထည့်လိုက်ရုံနဲ့ public URL ရပါမည်။
- **GitHub Pages / Vercel**: repository တစ်ခုတင်ပြီး Static site အဖြစ် deploy လုပ်နိုင်ပါသည်။

## သင်ခန်းစာအသစ် ထပ်ထည့်နည်း

`data.js` ဖိုင်ထဲက `SHORTCUTS`, `SLANG_PROVERBS`, `SCENES`, `INTERVIEW_SCENARIOS`, `QUIZ_BANK` array များထဲသို့ item အသစ်များ အလွယ်တကူ ထပ်ထည့်နိုင်ပါသည်။
