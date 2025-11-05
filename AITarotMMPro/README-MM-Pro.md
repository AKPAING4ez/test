# 🔮 AI တားရော့ဖတ်သူ — Pro (မြန်မာ)
ဒီ Pro version သည် Glass UI, Particles background, Typewriter effect, Chat UI, Share button, Background music, Multi-mode (Love/Daily/General) ပါဝင်သည်။

## အဖိုင်များ
- `public/index.html` — Myanmar UI (Pro)
- `public/style.css` — Styling (responsive)
- `public/script-pro.js` — Frontend logic (animations, API calls, share, chat)
- `public/particles.js` — Background particle canvas
- `public/bgm/` — placeholder folder for background music (optional)
- `api/tarot.js` — Vercel Serverless function (OpenAI GPT-5)

## Deploy on Vercel
1. GitHub repo အသစ် ဖန်တီးပြီး ဖိုင်များ upload လုပ်ပါ။
2. Vercel မှာ New Project → Import from GitHub လုပ်ပါ။
3. Environment variables ထဲမှာ `OPENAI_API_KEY=your_openai_api_key_here` ထည့်ပါ။
4. Deploy ကိုနှိပ်ပါ။
5. (optional) `public/bgm/ambient-loop.mp3` ကို သင့်စိတ်ကြိုက် 음악ဖိုင်နဲ့ အစားထိုးနိုင်သည်။

## Usage
- Mode ရွေးချယ်ပါ (ချစ်ခြင်း/အထွေထွေ/နေ့စဉ်)။
- မေးခွန်းကို မြန်မာလို ရိုက်ထည့်ပြီး 'တားရော့ဖွင့်မယ်' ကိုနှိပ်ပါ။
- Chat ကိုဖွင့်၍ AI နဲ့တိုက်ရိုက် ဆက်လက်မေးမြန်းနိုင်သည်။
- Share ကလစ်လျှင် link ကို share လုပ်နိုင်သည်။

## Note
- OpenAI API key ကို public ထဲ ထည့်မထားရပါ။ Vercel environment variable ထဲမှာသာ ထည့်ပါ။
- Token usage အပေါ်တွင် စရိတ်ရှိနိုင်ပါသည်။ အသုံးမပြုခင် သတိပြုပါ။