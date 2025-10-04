const sequelize = require("../../config/database.js");
const User = require("./User");
const Category = require("./Category");
const Course = require("./Course");
const { Chapter, Lesson } = require("./Chapter");
const {
  Enrollment,
  Review,
  Watchlist,
  LessonProgress,
} = require("./Enrollment");

// Define associations
// User associations
User.hasMany(Course, { foreignKey: "instructorId", as: "instructedCourses" });
User.hasMany(Enrollment, { foreignKey: "studentId", as: "enrollments" });
User.hasMany(Review, { foreignKey: "studentId", as: "reviews" });
User.hasMany(Watchlist, { foreignKey: "studentId", as: "watchlist" });
User.hasMany(LessonProgress, { foreignKey: "studentId", as: "lessonProgress" });

// Category associations
Category.hasMany(Course, { foreignKey: "categoryId", as: "courses" });
Category.hasMany(Category, { as: "children", foreignKey: "parentId" });
Category.belongsTo(Category, { as: "parent", foreignKey: "parentId" });

// Course associations
Course.belongsTo(User, { foreignKey: "instructorId", as: "instructor" });
Course.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
Course.hasMany(Chapter, { foreignKey: "courseId", as: "chapters" });
Course.hasMany(Enrollment, { foreignKey: "courseId", as: "enrollments" });
Course.hasMany(Review, { foreignKey: "courseId", as: "reviews" });
Course.hasMany(Watchlist, { foreignKey: "courseId", as: "watchlist" });

// Chapter associations
Chapter.belongsTo(Course, { foreignKey: "courseId", as: "course" });
Chapter.hasMany(Lesson, { foreignKey: "chapterId", as: "lessons" });

// Lesson associations
Lesson.belongsTo(Chapter, { foreignKey: "chapterId", as: "chapter" });
Lesson.hasMany(LessonProgress, { foreignKey: "lessonId", as: "progress" });

// Enrollment associations
Enrollment.belongsTo(User, { foreignKey: "studentId", as: "student" });
Enrollment.belongsTo(Course, { foreignKey: "courseId", as: "course" });

// Review associations
Review.belongsTo(User, { foreignKey: "studentId", as: "student" });
Review.belongsTo(Course, { foreignKey: "courseId", as: "course" });

// Watchlist associations
Watchlist.belongsTo(User, { foreignKey: "studentId", as: "student" });
Watchlist.belongsTo(Course, { foreignKey: "courseId", as: "course" });

// LessonProgress associations
LessonProgress.belongsTo(User, { foreignKey: "studentId", as: "student" });
LessonProgress.belongsTo(Lesson, { foreignKey: "lessonId", as: "lesson" });

// Initialize database
const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    // Sync all models
    await sequelize.sync({ alter: true });
    console.log("Database synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

module.exports = {
  sequelize,
  User,
  Category,
  Course,
  Chapter,
  Lesson,
  Enrollment,
  Review,
  Watchlist,
  LessonProgress,
  initDatabase,
};
