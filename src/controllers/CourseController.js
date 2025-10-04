const {
  Course,
  Category,
  Review,
  Enrollment,
  Watchlist,
  Chapter,
  Lesson,
  User,
} = require("../models/index.js");
const { Op } = require("sequelize");

class CourseController {
  // GET /courses - List all courses with pagination and filtering
  async listCourses(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 12;
      const offset = (page - 1) * limit;
      const categoryId = req.query.category;
      const search = req.query.search;
      const sort = req.query.sort || "newest";

      let whereClause = { status: "published" };
      let orderClause = [["createdAt", "DESC"]];

      // Filter by category
      if (categoryId) {
        whereClause.categoryId = categoryId;
      }

      // Search functionality
      if (search) {
        whereClause[Op.or] = [
          { title: { [Op.like]: `%${search}%` } },
          { shortDescription: { [Op.like]: `%${search}%` } },
        ];
      }

      // Sorting
      switch (sort) {
        case "rating":
          orderClause = [["averageRating", "DESC"]];
          break;
        case "price-low":
          orderClause = [["price", "ASC"]];
          break;
        case "price-high":
          orderClause = [["price", "DESC"]];
          break;
        case "popular":
          orderClause = [["enrollmentCount", "DESC"]];
          break;
        case "newest":
        default:
          orderClause = [["createdAt", "DESC"]];
          break;
      }

      const { count, rows: courses } = await Course.findAndCountAll({
        where: whereClause,
        include: [
          { model: Category, as: "category" },
          {
            model: User,
            as: "instructor",
            attributes: ["id", "firstName", "lastName"],
          },
          { model: Review, as: "reviews" },
        ],
        order: orderClause,
        limit,
        offset,
      });

      const totalPages = Math.ceil(count / limit);

      // Get categories for filter
      const categories = await Category.findAll({
        where: { isActive: true },
        order: [["name", "ASC"]],
      });

      res.render("courses/list", {
        title: "Danh sách khóa học",
        courses,
        categories,
        currentPage: page,
        totalPages,
        totalCourses: count,
        currentCategory: categoryId,
        currentSearch: search,
        currentSort: sort,
      });
    } catch (error) {
      console.error("Course list error:", error);
      res.render("courses/list", {
        title: "Danh sách khóa học",
        courses: [],
        categories: [],
        currentPage: 1,
        totalPages: 0,
        totalCourses: 0,
      });
    }
  }

  // GET /courses/:id - Course details
  async showCourse(req, res) {
    try {
      const courseId = req.params.id;

      const course = await Course.findOne({
        where: {
          id: courseId,
          status: "published",
        },
        include: [
          {
            model: Category,
            as: "category",
            include: [{ model: Category, as: "parent" }],
          },
          {
            model: User,
            as: "instructor",
            attributes: ["id", "firstName", "lastName", "bio", "avatar"],
          },
          {
            model: Review,
            as: "reviews",
            include: [
              {
                model: User,
                as: "student",
                attributes: ["id", "firstName", "lastName", "avatar"],
              },
            ],
            order: [["createdAt", "DESC"]],
            limit: 10,
          },
          {
            model: Chapter,
            as: "chapters",
            include: [
              {
                model: Lesson,
                as: "lessons",
                order: [["order", "ASC"]],
              },
            ],
            order: [["order", "ASC"]],
          },
        ],
      });

      if (!course) {
        req.flash("error", "Khóa học không tồn tại");
        return res.redirect("/courses");
      }

      // Increment view count
      await course.increment("viewCount");

      // Get related courses (same category)
      const relatedCourses = await Course.findAll({
        where: {
          categoryId: course.categoryId,
          id: { [Op.ne]: courseId },
          status: "published",
        },
        include: [
          { model: Category, as: "category" },
          {
            model: User,
            as: "instructor",
            attributes: ["id", "firstName", "lastName"],
          },
          { model: Review, as: "reviews" },
        ],
        order: [["enrollmentCount", "DESC"]],
        limit: 5,
      });

      // Check if user has enrolled in this course
      let isEnrolled = false;
      let isInWatchlist = false;

      if (req.user) {
        const enrollment = await Enrollment.findOne({
          where: {
            studentId: req.user.id,
            courseId: courseId,
          },
        });
        isEnrolled = !!enrollment;

        const watchlistItem = await Watchlist.findOne({
          where: {
            studentId: req.user.id,
            courseId: courseId,
          },
        });
        isInWatchlist = !!watchlistItem;
      }

      res.render("courses/detail", {
        title: course.title,
        course,
        relatedCourses,
        isEnrolled,
        isInWatchlist,
      });
    } catch (error) {
      console.error("Course detail error:", error);
      req.flash("error", "Có lỗi xảy ra khi tải khóa học");
      res.redirect("/courses");
    }
  }

  // POST /courses/:id/enroll - Enroll in course
  async enrollCourse(req, res) {
    try {
      if (!req.user) {
        req.flash("error", "Vui lòng đăng nhập để đăng ký khóa học");
        return res.redirect("/auth/login");
      }

      const courseId = req.params.id;
      const userId = req.user.id;

      // Check if course exists
      const course = await Course.findByPk(courseId);
      if (!course) {
        req.flash("error", "Khóa học không tồn tại");
        return res.redirect("/courses");
      }

      // Check if already enrolled
      const existingEnrollment = await Enrollment.findOne({
        where: { studentId: userId, courseId: courseId },
      });

      if (existingEnrollment) {
        req.flash("error", "Bạn đã đăng ký khóa học này");
        return res.redirect(`/courses/${courseId}`);
      }

      // Create enrollment
      await Enrollment.create({
        studentId: userId,
        courseId: courseId,
      });

      // Update course enrollment count
      await course.increment("enrollmentCount");

      req.flash("success", "Đăng ký khóa học thành công!");
      res.redirect(`/courses/${courseId}`);
    } catch (error) {
      console.error("Enrollment error:", error);
      req.flash("error", "Có lỗi xảy ra khi đăng ký khóa học");
      res.redirect(`/courses/${req.params.id}`);
    }
  }

  // POST /courses/:id/watchlist - Add to watchlist
  async addToWatchlist(req, res) {
    try {
      if (!req.user) {
        return res.json({ success: false, message: "Vui lòng đăng nhập" });
      }

      const courseId = req.params.id;
      const userId = req.user.id;

      // Check if already in watchlist
      const existingItem = await Watchlist.findOne({
        where: { studentId: userId, courseId: courseId },
      });

      if (existingItem) {
        return res.json({
          success: false,
          message: "Đã có trong danh sách yêu thích",
        });
      }

      // Add to watchlist
      await Watchlist.create({
        studentId: userId,
        courseId: courseId,
      });

      res.json({ success: true, message: "Đã thêm vào danh sách yêu thích" });
    } catch (error) {
      console.error("Watchlist error:", error);
      res.json({ success: false, message: "Có lỗi xảy ra" });
    }
  }

  // DELETE /courses/:id/watchlist - Remove from watchlist
  async removeFromWatchlist(req, res) {
    try {
      if (!req.user) {
        return res.json({ success: false, message: "Vui lòng đăng nhập" });
      }

      const courseId = req.params.id;
      const userId = req.user.id;

      await Watchlist.destroy({
        where: { studentId: userId, courseId: courseId },
      });

      res.json({ success: true, message: "Đã xóa khỏi danh sách yêu thích" });
    } catch (error) {
      console.error("Watchlist remove error:", error);
      res.json({ success: false, message: "Có lỗi xảy ra" });
    }
  }

  // POST /courses/:id/review - Add review
  async addReview(req, res) {
    try {
      if (!req.user) {
        req.flash("error", "Vui lòng đăng nhập để đánh giá");
        return res.redirect("/auth/login");
      }

      const courseId = req.params.id;
      const userId = req.user.id;
      const { rating, comment } = req.body;

      // Check if user is enrolled
      const enrollment = await Enrollment.findOne({
        where: { studentId: userId, courseId: courseId },
      });

      if (!enrollment) {
        req.flash("error", "Bạn cần đăng ký khóa học để đánh giá");
        return res.redirect(`/courses/${courseId}`);
      }

      // Check if already reviewed
      const existingReview = await Review.findOne({
        where: { studentId: userId, courseId: courseId },
      });

      if (existingReview) {
        req.flash("error", "Bạn đã đánh giá khóa học này");
        return res.redirect(`/courses/${courseId}`);
      }

      // Create review
      await Review.create({
        studentId: userId,
        courseId: courseId,
        rating: parseInt(rating),
        comment: comment,
      });

      // Update course average rating
      const course = await Course.findByPk(courseId, {
        include: [{ model: Review, as: "reviews" }],
      });

      const totalRatings = course.reviews.length;
      const sumRatings = course.reviews.reduce(
        (sum, review) => sum + review.rating,
        0
      );
      const averageRating = sumRatings / totalRatings;

      await course.update({
        averageRating: averageRating,
        totalRatings: totalRatings,
      });

      req.flash("success", "Đánh giá thành công!");
      res.redirect(`/courses/${courseId}`);
    } catch (error) {
      console.error("Review error:", error);
      req.flash("error", "Có lỗi xảy ra khi đánh giá");
      res.redirect(`/courses/${req.params.id}`);
    }
  }
}

module.exports = new CourseController();
