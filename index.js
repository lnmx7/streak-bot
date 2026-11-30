"use strict";
/* بوت الحضور اليومي والسلاسل (Streak) — discord.js v14
   /checkin مرة باليوم → تزيد سلسلتك. لو فاتك يوم ترجع من 1. /streak لعرض سلسلتك، /top للمتصدّرين. */
const fs = require("fs"), path = require("path");
try { for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); } } catch {}
const { Client, GatewayIntentBits, Events, SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) { console.error("ضع DISCORD_TOKEN في ملف .env (انسخ .env.example إلى .env)"); process.exit(1); }
const OFF = Number.isFinite(Number(process.env.TZ_OFFSET)) && process.env.TZ_OFFSET !== "" ? Number(process.env.TZ_OFFSET) : 3; /* بداية اليوم الجديد حسب هذا التوقيت */

const DB = path.join(__dirname, "data.json");
let db = { guilds: {} };
try { db = JSON.parse(fs.readFileSync(DB, "utf8")); } catch {}
if (!db.guilds) db.guilds = {};
const save = () => { const t = DB + ".tmp"; fs.writeFileSync(t, JSON.stringify(db)); fs.renameSync(t, DB); };
const G = id => db.guilds[id] || (db.guilds[id] = {});
const today = () => Math.floor((Date.now() + OFF * 36e5) / 864e5); /* رقم اليوم المحلي */
const alive = u => u && u.l >= today() - 1; /* السلسلة حيّة إذا سجّل اليوم أو أمس */
const cur = u => (alive(u) ? u.s : 0);

const MILESTONES = { 3: "🌱 بداية حلوة!", 7: "🔥 أسبوع كامل!", 14: "⚡ أسبوعين متواصلين!", 30: "🏆 شهر كامل، أسطورة!", 50: "💎 50 يوم!", 100: "👑 100 يوم، ما شاء الله!", 365: "🌟 سنة كاملة!!" };

const cmds = [
  new SlashCommandBuilder().setName("checkin").setDescription("سجّل حضورك اليوم وزِد سلسلتك"),
  new SlashCommandBuilder().setName("streak").setDescription("شوف سلسلة حضورك أو سلسلة عضو")
    .addUserOption(o => o.setName("user").setDescription("العضو (اختياري)")),
  new SlashCommandBuilder().setName("top").setDescription("متصدّرو السلاسل بالسيرفر"),
];

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const eph = content => ({ content, flags: MessageFlags.Ephemeral });

client.on(Events.InteractionCreate, async i => {
  if (!i.isChatInputCommand() || !i.guildId) return;
  try {
    const g = G(i.guildId), t = today();
    if (i.commandName === "checkin") {
      const u = g[i.user.id] || (g[i.user.id] = { s: 0, b: 0, l: 0, t: 0 });
      if (u.l === t) return i.reply(eph(`✅ سجّلت حضورك اليوم من قبل. سلسلتك الحالية **${u.s}** 🔥 — ارجع بكرة!`));
      u.s = u.l === t - 1 ? u.s + 1 : 1;
      u.l = t; u.t++; u.b = Math.max(u.b, u.s); save();
      const extra = MILESTONES[u.s] ? `\n${MILESTONES[u.s]}` : "";
      return i.reply({ embeds: [new EmbedBuilder().setColor(0xef4444).setTitle("✅ تم تسجيل حضورك").setDescription(`سلسلتك الحالية: **${u.s}** 🔥${extra}`).addFields({ name: "أطول سلسلة", value: String(u.b), inline: true }, { name: "مجموع أيام الحضور", value: String(u.t), inline: true })] });
    }
    if (i.commandName === "streak") {
      const user = i.options.getUser("user") || i.user, u = g[user.id];
      if (!u) return i.reply(eph(user.id === i.user.id ? "ما سجّلت حضور بعد. ابدأ بـ `/checkin`" : `${user.username} ما سجّل حضور بعد`));
      const left = alive(u) && u.l < t ? "\n⚠️ سجّل اليوم قبل نهاية اليوم عشان ما تنقطع السلسلة" : "";
      return i.reply({ embeds: [new EmbedBuilder().setColor(0xef4444).setAuthor({ name: user.username, iconURL: user.displayAvatarURL() })
        .setDescription(`السلسلة الحالية: **${cur(u)}** 🔥${left}`).addFields({ name: "أطول سلسلة", value: String(u.b), inline: true }, { name: "مجموع أيام الحضور", value: String(u.t), inline: true })] });
    }
    /* top */
    const rows = Object.entries(g).map(([id, u]) => ({ id, s: cur(u), b: u.b })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || b.b - a.b).slice(0, 10);
    if (!rows.length) return i.reply(eph("ما في سلاسل حيّة حالياً. كن أول واحد: `/checkin`"));
    const medal = ["🥇", "🥈", "🥉"];
    return i.reply({ embeds: [new EmbedBuilder().setColor(0xef4444).setTitle("🏆 متصدّرو السلاسل").setDescription(rows.map((x, k) => `${medal[k] || `**${k + 1}.**`} <@${x.id}> — **${x.s}** 🔥`).join("\n"))], allowedMentions: { parse: [] } });
  } catch (e) {
    console.error(e);
    const m = eph("❌ صار خطأ، جرّب مرة ثانية");
    (i.deferred || i.replied ? i.followUp(m) : i.reply(m)).catch(() => {});
  }
});

client.once(Events.ClientReady, async c => {
  await c.application.commands.set(cmds.map(x => x.toJSON()));
  console.log(`✅ ${c.user.tag} شغّال — بداية اليوم حسب UTC${OFF >= 0 ? "+" : ""}${OFF}`);
});
process.on("unhandledRejection", e => console.error("unhandled:", e && e.message));
client.login(TOKEN);
