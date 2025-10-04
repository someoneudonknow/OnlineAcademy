const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const { User } = require("../models/index.js");

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ where: { email } });

        if (!user) {
          return done(null, false, { message: "Email không tồn tại" });
        }

        if (!user.isEmailVerified) {
          return done(null, false, { message: "Email chưa được xác thực" });
        }

        const isValidPassword = await user.comparePassword(password);

        if (!isValidPassword) {
          return done(null, false, { message: "Mật khẩu không đúng" });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

module.exports = passport;
