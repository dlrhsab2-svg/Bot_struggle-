const { generateEvent } = require("./ai");
const db = require("./db");

const fallback = [
  "🎯 تحدي سريع: اذكر ثلاثة أشياء تبدأ بحرف الميم خلال 20 ثانية!",
  "🧠 لغز: شيء كلما أخذت منه كبر، ما هو؟ الإجابة: الحفرة.",
  "😂 تحدي الضحك: اكتب نكتة قصيرة، وأفضل نكتة تحصل على نقطة!"
];
let cursor = 0;

async function nextEvent() {
  try { return await generateEvent(); }
  catch { const item=fallback[cursor++ % fallback.length]; return item; }
}
async function runAutoEvent(groupId, send) {
  if (!db.getAuto(groupId)) return;
  const event = await nextEvent();
  await send(groupId, `🌟 فعالية جديدة من Bot_struggle- AI\n\n${event}`);
}
function startScheduler(send) {
  const minutes = Math.max(5, Number(process.env.EVENT_INTERVAL_MINUTES || 60));
  if (process.env.AUTO_EVENTS === "false") return;
  setInterval(() => runAutoEvent("local-demo",send).catch(console.error), minutes*60*1000);
}
module.exports = { nextEvent, runAutoEvent, startScheduler };
