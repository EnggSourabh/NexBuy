const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logout } = require("../controllers/authController");
const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 requests per windowMs
  message: "Too many attempts from this IP, please try again after 15 minutes"
});

router.get("/", function (req, res) {
  res.send("hey it's working");
});

router.post("/register", authLimiter, registerUser);
router.post("/login", authLimiter, loginUser);
router.get("/logout", logout);

module.exports = router;
