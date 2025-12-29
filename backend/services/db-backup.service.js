const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");

module.exports = () => {
  const date = new Date().toISOString().replace(/:/g,"-");
  const file = path.join(
    __dirname,
    "../backups",
    `backup-${date}.sql`
  );

  const cmd = `
    mysqldump -u${process.env.DB_USER} -p${process.env.DB_PASS}
    ${process.env.DB_NAME} > ${file}
  `;

  exec(cmd, err => {
    if (!err) console.log("Backup DB:", file);
  });
};