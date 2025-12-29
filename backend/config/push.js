const webpush = require("web-push");

webpush.setVapidDetails(
  "mailto:admin@mushola-alikhlas.id",
  process.env.VAPID_PUBLIC,
  process.env.VAPID_PRIVATE
);

module.exports = webpush;