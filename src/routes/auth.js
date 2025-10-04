const express = require("express");
const passport = require("passport");
const AuthController = require("../controllers/AuthController");
const { isAuthenticated, isNotAuthenticated } = require("../middleware/auth");

const router = express.Router();

// Login routes
router.get("/login", isNotAuthenticated, AuthController.showLogin);
router.post("/login", isNotAuthenticated, AuthController.login);

// Register routes
router.get("/register", isNotAuthenticated, AuthController.showRegister);
router.post("/register", isNotAuthenticated, AuthController.register);

// Logout
router.post("/logout", isAuthenticated, AuthController.logout);

// Profile routes
router.get("/profile", isAuthenticated, AuthController.showProfile);
router.post("/profile", isAuthenticated, AuthController.updateProfile);
router.post("/change-password", isAuthenticated, AuthController.changePassword);

module.exports = router;
