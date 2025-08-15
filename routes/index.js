var express = require('express');
var router = express.Router();
var passport = require("passport");
var localStrategy = require("passport-local");
const userModel = require("./users")
const { body, validationResult } = require('express-validator');
const upload = require('./multer');


passport.use(
  new localStrategy(
    { usernameField: 'username', passwordField: 'password' },
    userModel.authenticate()
  )
);

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/cal', function(req, res, next) {
  res.render('cal');
});
router.get('/submit', function(req, res, next) {
  res.render('submit');
});
router.get('/about', function(req, res, next) {
  res.render('about');
});
router.get('/trips', function(req, res, next) {
  res.render('trips');
});

router.get('/register', function(req, res, next) {
  res.render('register');
});

router.get('/profile',isLoggedIn, function(req, res, next) {
  res.render('profile', { user: req.user });
});

router.get("/login", function(req, res, next){
  res.render('login');
})


router.get('/logout', function(req, res, next){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

function isLoggedIn(req,res,next) {
  if(req.isAuthenticated()){
    return next();
  }
 res.redirect("/register");
}

router.post('/register', async function (req, res) {
  try {
    const data = new userModel({
      username: req.body.username,
      email: req.body.email,
    });

    const registeredUser = await userModel.register(data, req.body.password);
    console.log('User registered:', registeredUser);

    passport.authenticate('local')(req, res, function () {
      res.redirect('/profile');
    });
  } catch (err) {
    console.error('Registration error:', err);
    req.flash('error', 'Unable to register user. Please try again.');
    res.redirect('/register');
  }
});



router.post('/login', passport.authenticate('local', {
  failureRedirect: '/login',
  successRedirect: '/profile',
  failureFlash: true,
}), function (req, res, next) {
  console.log("Login attempt for:", req.body.username);
  console.log("Is user authenticated?", req.isAuthenticated());
});

router.post("/fileupload", isLoggedIn, upload.single('image'), async function(req, res, next) {
  try {
      const user = await userModel.findOne({ username: req.session.passport.user });
      if (!user) {
          return res.status(404).send("User not found");
      }
      user.profileImage = req.file.filename;
      await user.save();
      res.redirect("profile");
  } catch (err) {
      console.error(err);
      res.status(500).send("Error uploading file");
  }
});


module.exports = router;
