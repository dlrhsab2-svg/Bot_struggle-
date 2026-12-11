require("dotenv").config();
const readline = require("readline");
const { askAI } = require("./ai");
const { nextEvent, startScheduler } = require("./events");
const db = require("./db");

const PREFIX = process.env.COMMAND_PREFIX || ".";
const GROUP = "local-demo";
const rl = readline.createInterface({ input:process.stdin, output:process.stdout, prompt:"أنت > " });

function send(groupId,message) {
  console.log(`\n[${groupId}] Bot_struggle- AI:\n${message}\n`);
}
function help() {
  return [
    "🪐 Bot_struggle- AI — قائمة الأوامر",
    ".الأوامر — عرض المساعدة",
    ".فعاليات — عرض فعالية",
    ".لعبة — بدء تحدٍ",
    ".ذكاء <سؤالك> — تحدث مع الذكاء الاصطناعي",
    ".نقاط — عرض ترتيب النقاط",
    ".تفعيل_التلقائي — تشغيل الفعاليات التلقائية",
    ".إيقاف_التلقائي — إيقاف الفعاليات التلقائية",
    ".المطور — معلومات المطور"
  ].join("\n");
}
async function handle(line) {
  const input=line.trim();
  if (!input) return;
  if (!input.startsWith(PREFIX)) {
    console.log("استخدم .الأوامر لعرض الأوامر.");
    return;
  }
  const [command,...rest]=input.slice(PREFIX.length).split(/\s+/);
  const arg=rest.join(" ");
  switch(command) {
    case "الأوامر": send(GROUP,help()); break;
    case "المطور": send(GROUP,"👨‍💻 المطور: منتصر الفخم 🪐😱👉"); break;
    case "فعاليات":
    case "لعبة": send(GROUP,await nextEvent()); break;
    case "ذكاء":
      if (!arg) return send(GROUP,"اكتب سؤالك بعد الأمر. مثال: .ذكاء أعطني فكرة مسابقة");
      try { send(GROUP,await askAI(arg)); } catch(e) { send(GROUP,e.message); }
      break;
    case "نقاط": {
      const rows=db.leaderboard(GROUP);
      send(GROUP, rows.length ? rows.map((r,i)=>`${i+1}. ${r.user_id}: ${r.points} نقطة`).join("\n") : "لا توجد نقاط بعد.");
      break;
    }
    case "تفعيل_التلقائي": db.setAuto(GROUP,true); send(GROUP,"تم تفعيل الفعاليات التلقائية لهذه المجموعة التجريبية."); break;
    case "إيقاف_التلقائي": db.setAuto(GROUP,false); send(GROUP,"تم إيقاف الفعاليات التلقائية لهذه المجموعة التجريبية."); break;
    default: send(GROUP,"أمر غير معروف. استخدم .الأوامر");
  }
}

console.log("Bot_struggle- AI بدأ في وضع التجربة المحلية.");
console.log("المطور: منتصر الفخم 🪐😱👉");
console.log("اكتب .الأوامر لعرض القائمة.\n");
startScheduler(send);
rl.prompt();
rl.on("line", async line => {
  try { await handle(line); } catch(e) { console.error(e); }
  rl.prompt();
}).on("close",()=>process.exit(0));
