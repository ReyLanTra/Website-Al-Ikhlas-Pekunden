const cron = require("node-cron");
const backupDB = require("./db-backup.service");

cron.schedule("0 * * * *", () => {
  backupDB();
  console.log("Auto backup database berjalan");
});