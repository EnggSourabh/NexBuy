const mongoose = require("mongoose");
const dbgr = require("debug")("development:mongoose");
const config = require("config");

(async function connectDB() {
  try {
    await mongoose.connect(config.get("MONGODB_URI"));
    dbgr("connected");
  } catch (err) {
    dbgr(err);
  }
})();

module.exports = mongoose.connection;
