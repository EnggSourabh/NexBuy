const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/generateToken");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: 'strict'
};

module.exports.registerUser = async function (req, res) {
  try {
    let { email, password, fullname } = req.body;

    let user = await userModel.findOne({ email: email });
    if (user) {
      req.flash("error", "You already have an account, please login.");
      return res.redirect("/");
    }

    let salt = await bcrypt.genSalt(10);
    let hash = await bcrypt.hash(password, salt);

    let createdUser = await userModel.create({
      email,
      password: hash,
      fullname,
    });

    let token = generateToken(createdUser);
    res.cookie("token", token, cookieOptions);
    res.redirect("/shop");
  } catch (err) {
    req.flash("error", "Registration failed. Please try again.");
    return res.redirect("/");
  }
};

module.exports.loginUser = async function (req, res) {
  try {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email: email });
    if (!user) {
      req.flash("error", "Email or Password incorrect");
      return res.redirect("/");
    }

    let result = await bcrypt.compare(password, user.password);
    if (result) {
      let token = generateToken(user);
      res.cookie("token", token, cookieOptions);
      res.redirect("/shop");
    } else {
      req.flash("error", "Email or Password incorrect");
      return res.redirect("/");
    }
  } catch (err) {
    req.flash("error", "Login failed. Please try again.");
    return res.redirect("/");
  }
};

module.exports.logout = function (req, res) {
  res.cookie("token", "", cookieOptions);
  res.redirect("/");
};
