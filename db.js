const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

const dbPath = process.env.DB_PATH || "./data/bot.sqlite";
fs.mkdirSync(path.dirname(path.resolve(dbPath)), { recursive: true });
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  group_id TEXT NOT NULL, user_id TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(group_id,user_id)
);
CREATE TABLE IF NOT EXISTS settings (
  group_id TEXT PRIMARY KEY,
  auto_events INTEGER NOT NULL DEFAULT 1
);
`);
module.exports = {
  addPoints(groupId,userId,points=1) {
    db.prepare(`INSERT INTO users(group_id,user_id,points) VALUES(?,?,?)
      ON CONFLICT(group_id,user_id) DO UPDATE SET points=points+excluded.points`)
      .run(groupId,userId,points);
  },
  leaderboard(groupId) {
    return db.prepare("SELECT user_id,points FROM users WHERE group_id=? ORDER BY points DESC LIMIT 10").all(groupId);
  },
  getAuto(groupId) {
    return db.prepare("SELECT auto_events FROM settings WHERE group_id=?").get(groupId)?.auto_events ?? 1;
  },
  setAuto(groupId,value) {
    db.prepare(`INSERT INTO settings(group_id,auto_events) VALUES(?,?)
      ON CONFLICT(group_id) DO UPDATE SET auto_events=excluded.auto_events`).run(groupId,value?1:0);
  }
};
