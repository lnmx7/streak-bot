# Daily Check-in Streak Bot

> A Discord bot that rewards showing up every day: /checkin once a day grows your streak, and missing a day resets it to 1. /streak shows your streak, best streak and total check-ins, /top shows the leaderboard, and milestone messages appear at 3, 7, 30 and 100 days. The day starts by the timezone you set, and data is saved in data.json.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/streak-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/streak_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Streak` `Leaderboard` `Community` `Engagement`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes
4. Copy `.env.example` to `.env` and put the token in `DISCORD_TOKEN`
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}
7. Set your offset from UTC in `TZ_OFFSET` (default 3): it decides when a new day starts
8. Commands: `/checkin` logs today, `/streak` shows yours or another member's, and `/top` shows the leaderboard

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن (ما يحتاج Intents خاصة)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands`
4. انسخ ملف `.env.example` إلى `.env` وضع التوكن في `DISCORD_TOKEN`
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}
7. اضبط فرق توقيتك عن UTC في `TZ_OFFSET` (الافتراضي 3): منه يبدأ اليوم الجديد
8. الأوامر: `/checkin` لتسجيل حضورك اليوم، و`/streak` لعرض سلسلتك أو سلسلة عضو، و`/top` للمتصدّرين

## 📝 بالعربي

**بوت الحضور اليومي والسلاسل**

بوت ديسكورد يشجّع الأعضاء على التواجد كل يوم: أمر /checkin مرة باليوم يزيد سلسلتك (Streak)، ولو فاتك يوم ترجع من 1. فيه /streak لعرض سلسلتك وأطول سلسلة ومجموع أيام حضورك، و/top لمتصدّري السلاسل، ورسائل تشجيع عند 3 و7 و30 و100 يوم. بداية اليوم حسب التوقيت اللي تحدده، والبيانات في data.json.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/streak-bot/releases)
