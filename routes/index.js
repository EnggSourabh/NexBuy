const express = require("express");
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");

router.get("/", function (req, res) {
  if (req.cookies.token) {
    return res.redirect("/shop");
  }
  let error = req.flash("error");
  res.render("index", { error, loggedin: false });
});

router.get("/shop", isLoggedIn, async function (req, res) {
  let products = await productModel.find();
  let success = req.flash("success");
  res.render("shop", { products, success });
});

router.get("/cart", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email }).populate("cart");
  let bill = 0;
  
  if (user.cart.length > 0) {
    let totalPrice = 0;
    let totalDiscount = 0;
    
    user.cart.forEach(function(item) {
      totalPrice += item.price;
      totalDiscount += item.discount;
    });
    
    // Total + platform fee (20) - totalDiscount
    bill = (totalPrice + 20) - totalDiscount;
  }
  
  res.render("cart", { user, bill });
});

router.get("/addtocart/:productid", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  user.cart.push(req.params.productid);
  await user.save();
  
  req.flash("success", "Item added to cart.");
  res.redirect("/shop");
});

router.get("/removefromcart/:productid", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  
  const index = user.cart.indexOf(req.params.productid);
  if (index !== -1) {
    user.cart.splice(index, 1);
    await user.save();
  }
  
  res.redirect("/cart");
});

module.exports = router;
