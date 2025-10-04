const express = require("express");
const CourseController = require("../controllers/CourseController");
const { isAuthenticated } = require("../middleware/auth");

const courseRoutes = express.Router();

// Public routes
courseRoutes.get("/", CourseController.listCourses);
courseRoutes.get("/:id", CourseController.showCourse);

// Protected routes
courseRoutes.post(
  "/:id/enroll",
  isAuthenticated,
  CourseController.enrollCourse
);
courseRoutes.post(
  "/:id/watchlist",
  isAuthenticated,
  CourseController.addToWatchlist
);
courseRoutes.delete(
  "/:id/watchlist",
  isAuthenticated,
  CourseController.removeFromWatchlist
);
courseRoutes.post("/:id/review", isAuthenticated, CourseController.addReview);

module.exports = courseRoutes;
