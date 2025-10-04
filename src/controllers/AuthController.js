const { User } = require("../models/index.js");
const crypto = require("crypto");
const passport = require("../middleware/passport");

class AuthController {
  // GET /auth/login
  showLogin(req, res) {
    res.render("auth/login", {
      title: "Đăng nhập",
      error: req.flash("error"),
      success: req.flash("success"),
    });
  }

  // POST /auth/login
  login(req, res, next) {
    passport.authenticate("local", (err, user, info) => {
      if (err) {
        return next(err);
      }
      if (!user) {
        req.flash("error", info.message);
        return res.redirect("/auth/login");
      }
      req.logIn(user, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "Đăng nhập thành công!");
        return res.redirect("/");
      });
    })(req, res, next);
  }

  // GET /auth/register
  showRegister(req, res) {
    res.render("auth/register", {
      title: "Đăng ký",
      error: req.flash("error"),
      success: req.flash("success"),
    });
  }

  // POST /auth/register
  async register(req, res) {
    try {
      const { firstName, lastName, email, password, confirmPassword } =
        req.body;

      // Validation
      if (!firstName || !lastName || !email || !password) {
        req.flash("error", "Vui lòng điền đầy đủ thông tin");
        return res.redirect("/auth/register");
      }

      if (password !== confirmPassword) {
        req.flash("error", "Mật khẩu xác nhận không khớp");
        return res.redirect("/auth/register");
      }

      if (password.length < 6) {
        req.flash("error", "Mật khẩu phải có ít nhất 6 ký tự");
        return res.redirect("/auth/register");
      }

      // Check if email already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        req.flash("error", "Email đã được sử dụng");
        return res.redirect("/auth/register");
      }

      // Generate verification token
      const emailVerificationToken = crypto.randomBytes(32).toString("hex");

      // Create user
      const user = await User.create({
        firstName,
        lastName,
        email,
        password,
        emailVerificationToken,
        role: "student",
      });

      // TODO: Send verification email
      // For now, we'll auto-verify
      user.isEmailVerified = true;
      await user.save();

      req.flash("success", "Đăng ký thành công! Vui lòng đăng nhập.");
      res.redirect("/auth/login");
    } catch (error) {
      console.error("Registration error:", error);
      req.flash("error", "Có lỗi xảy ra khi đăng ký");
      res.redirect("/auth/register");
    }
  }

  // POST /auth/logout
  logout(req, res) {
    req.logout((err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Đăng xuất thành công");
      res.redirect("/");
    });
  }

  // GET /auth/profile
  showProfile(req, res) {
    res.render("auth/profile", {
      title: "Thông tin cá nhân",
      user: req.user,
      error: req.flash("error"),
      success: req.flash("success"),
    });
  }

  // POST /auth/profile
  async updateProfile(req, res) {
    try {
      const { firstName, lastName, email } = req.body;
      const user = req.user;

      // Check if email is already used by another user
      if (email !== user.email) {
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
          req.flash("error", "Email đã được sử dụng");
          return res.redirect("/auth/profile");
        }
      }

      await user.update({ firstName, lastName, email });
      req.flash("success", "Cập nhật thông tin thành công");
      res.redirect("/auth/profile");
    } catch (error) {
      console.error("Profile update error:", error);
      req.flash("error", "Có lỗi xảy ra khi cập nhật thông tin");
      res.redirect("/auth/profile");
    }
  }

  // POST /auth/change-password
  async changePassword(req, res) {
    try {
      const { currentPassword, newPassword, confirmPassword } = req.body;
      const user = req.user;

      if (!currentPassword || !newPassword || !confirmPassword) {
        req.flash("error", "Vui lòng điền đầy đủ thông tin");
        return res.redirect("/auth/profile");
      }

      if (newPassword !== confirmPassword) {
        req.flash("error", "Mật khẩu mới và xác nhận không khớp");
        return res.redirect("/auth/profile");
      }

      if (newPassword.length < 6) {
        req.flash("error", "Mật khẩu mới phải có ít nhất 6 ký tự");
        return res.redirect("/auth/profile");
      }

      const isValidPassword = await user.comparePassword(currentPassword);
      if (!isValidPassword) {
        req.flash("error", "Mật khẩu hiện tại không đúng");
        return res.redirect("/auth/profile");
      }

      await user.update({ password: newPassword });
      req.flash("success", "Đổi mật khẩu thành công");
      res.redirect("/auth/profile");
    } catch (error) {
      console.error("Password change error:", error);
      req.flash("error", "Có lỗi xảy ra khi đổi mật khẩu");
      res.redirect("/auth/profile");
    }
  }
}

module.exports = new AuthController();
