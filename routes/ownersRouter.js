const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { generateToken } = require("../utils/generateToken");
const isOwnerLoggedIn = require("../middlewares/isOwnerLoggedIn");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: 'strict'
};

if (process.env.NODE_ENV === "development") {
  router.post("/create", async function (req, res) {
    let owners = await ownerModel.find();
    if (owners.length > 0) {
      return res
        .status(503)
        .send("You don't have permission to create a new owner.");
    }

    let { fullname, email, password } = req.body;

    let salt = await bcrypt.genSalt(10);
    let hash = await bcrypt.hash(password, salt);

    let createdOwner = await ownerModel.create({
      fullname,
      email,
      password: hash,
    });
    res.status(201).send(createdOwner);
  });
}

router.get("/login", function (req, res) {
  let error = req.flash("error");
  res.render("owner-login", { error });
});

router.post("/login", async function (req, res) {
  try {
    let { email, password } = req.body;

    let owner = await ownerModel.findOne({ email: email });
    if (!owner) {
      req.flash("error", "Email or Password incorrect");
      return res.redirect("/owners/login");
    }

    let result = await bcrypt.compare(password, owner.password);
    if (result) {
      let token = generateToken(owner);
      res.cookie("token", token, cookieOptions);
      res.redirect("/owners/admin");
    } else {
      req.flash("error", "Email or Password incorrect");
      return res.redirect("/owners/login");
    }
  } catch (err) {
    req.flash("error", "Login failed.");
    res.redirect("/owners/login");
  }
});

router.get("/admin", isOwnerLoggedIn, function (req, res) {
  let success = req.flash("success");
  res.render("createproducts", { success });
});

module.exports = router;
