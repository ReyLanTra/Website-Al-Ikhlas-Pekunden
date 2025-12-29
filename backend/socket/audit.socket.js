module.exports = io => {
  io.on("connection", socket => {
    console.log("Audit socket connected");
  });
};