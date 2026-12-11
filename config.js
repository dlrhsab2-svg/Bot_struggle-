// إعدادات بوت Bot_struggle- AI
// لا تضع كلمات المرور أو كوكيز الحساب هنا.
// ضع المفاتيح السرية في ملف .env غير المرفوع إلى GitHub.

module.exports = {
  BOT_NAME: "Bot_struggle- AI",
  DEVELOPER: "منتصر الفخم 🪐😱👉",
  PREFIX: ".",

  AI: {
    ENABLED: true,
    PROVIDER: "openai",
    API_KEY: process.env.OPENAI_API_KEY
  },

  EVENTS: {
    AUTO: true,
    MANUAL: true,
    INTERVAL_MINUTES: 30
  },

  POINTS: {
    ENABLED: true,
    WIN_POINTS: 5
  }
};
