// Authentication middleware
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash("error", "Vui lòng đăng nhập để tiếp tục");
  res.redirect("/auth/login");
};

const isNotAuthenticated = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return next();
  }
  res.redirect("/");
};

const isInstructor = (req, res, next) => {
  if (
    req.isAuthenticated() &&
    (req.user.role === "instructor" || req.user.role === "admin")
  ) {
    return next();
  }
  req.flash("error", "Bạn không có quyền truy cập");
  res.redirect("/");
};

const isAdmin = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === "admin") {
    return next();
  }
  req.flash("error", "Bạn không có quyền truy cập");
  res.redirect("/");
};

const isStudent = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === "student") {
    return next();
  }
  req.flash("error", "Bạn không có quyền truy cập");
  res.redirect("/");
};

module.exports = {
  isAuthenticated,
  isNotAuthenticated,
  isInstructor,
  isAdmin,
  isStudent,
};
