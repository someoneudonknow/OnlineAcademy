const { Course, Category, Review, Enrollment } = require("../models/index.js");
const { Op } = require("sequelize");

class HomeController {
  async index(req, res) {
    try {
      // Get featured courses (courses marked as featured)
      const featuredCourses = await Course.findAll({
        where: {
          isFeatured: true,
          status: "published",
        },
        include: [
          { model: Category, as: "category" },
          { model: Review, as: "reviews" },
        ],
        limit: 4,
        order: [["createdAt", "DESC"]],
      });

      // Get most viewed courses
      const mostViewedCourses = await Course.findAll({
        where: { status: "published" },
        include: [
          { model: Category, as: "category" },
          { model: Review, as: "reviews" },
        ],
        order: [["viewCount", "DESC"]],
        limit: 10,
      });

      // Get newest courses
      const newestCourses = await Course.findAll({
        where: { status: "published" },
        include: [
          { model: Category, as: "category" },
          { model: Review, as: "reviews" },
        ],
        order: [["createdAt", "DESC"]],
        limit: 10,
      });

      // Get best seller courses
      const bestSellerCourses = await Course.findAll({
        where: {
          isBestSeller: true,
          status: "published",
        },
        include: [
          { model: Category, as: "category" },
          { model: Review, as: "reviews" },
        ],
        order: [["enrollmentCount", "DESC"]],
        limit: 10,
      });

      // Get categories with most enrollments (this week)
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      const popularCategories = await Category.findAll({
        include: [
          {
            model: Course,
            as: "courses",
            where: { status: "published" },
            include: [
              {
                model: Enrollment,
                as: "enrollments",
                where: {
                  enrolledAt: {
                    [Op.gte]: weekAgo,
                  },
                },
                required: false,
              },
            ],
          },
        ],
        order: [
          [
            { model: Course, as: "courses" },
            { model: Enrollment, as: "enrollments" },
            "enrolledAt",
            "DESC",
          ],
        ],
        limit: 8,
      });

      res.render("home", {
        title: "Trang chủ - Online Academy",
        featuredCourses,
        mostViewedCourses,
        newestCourses,
        bestSellerCourses,
        popularCategories,
      });
    } catch (error) {
      console.error("Home controller error:", error);
      res.render("home", {
        title: "Trang chủ - Online Academy",
        featuredCourses: [],
        mostViewedCourses: [],
        newestCourses: [],
        bestSellerCourses: [],
        popularCategories: [],
      });
    }
  }
}

module.exports = new HomeController();
