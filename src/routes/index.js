const express = require("express");
const courseRoutes = require("./course.js");
const authRoutes = require("./auth.js");
const HomeController = require("../controllers/HomeController");

const router = express.Router();

// Home route
router.get("/", HomeController.index);

// Course routes
router.use("/courses", courseRoutes);

// Auth routes
router.use("/auth", authRoutes);

module.exports = router;
