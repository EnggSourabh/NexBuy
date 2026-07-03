const mongoose = require("mongoose");
const dbgr = require("debug")("development:mongoose");

(async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/NexBuy";
    await mongoose.connect(uri);
    dbgr("connected");
  } catch (err) {
    dbgr(err);
  }
})();

module.exports = mongoose.connection;
