const OpenAI = require("openai");

function client() {
  if (!process.env.OPENAI_API_KEY) throw new Error("أضف OPENAI_API_KEY إلى ملف .env أولاً.");
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}
async function askAI(prompt) {
  const response = await client().chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role:"system", content:"أنت مساعد عربي ودود داخل مجموعة دردشة. أجب باختصار واحترام، ولا تدّعِ أنك نفذت أفعالاً لم تنفذها." },
      { role:"user", content:prompt }
    ],
    temperature:0.8
  });
  return response.choices[0]?.message?.content?.trim() || "لم أستطع صياغة رد الآن.";
}
async function generateEvent() {
  return askAI("أنشئ فعالية جماعية عربية قصيرة وممتعة. أعطني عنواناً وتعليمات وسؤالاً واحداً، دون محتوى مؤذٍ أو محرج.");
}
module.exports = { askAI, generateEvent };
