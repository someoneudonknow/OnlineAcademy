const {
  User,
  Category,
  Course,
  Chapter,
  Lesson,
  Review,
  Enrollment,
} = require("../models/index.js");
const bcrypt = require("bcryptjs");

const seedDatabase = async () => {
  try {
    console.log("Starting database seeding...");

    // Create categories
    const categories = await Category.bulkCreate([
      {
        name: "Lập trình Web",
        slug: "lap-trinh-web",
        description: "Học lập trình web từ cơ bản đến nâng cao",
        isActive: true,
      },
      {
        name: "Lập trình Mobile",
        slug: "lap-trinh-mobile",
        description: "Phát triển ứng dụng di động",
        isActive: true,
      },
      {
        name: "Thiết kế UI/UX",
        slug: "thiet-ke-ui-ux",
        description: "Thiết kế giao diện và trải nghiệm người dùng",
        isActive: true,
      },
      {
        name: "Khoa học dữ liệu",
        slug: "khoa-hoc-du-lieu",
        description: "Phân tích dữ liệu và trí tuệ nhân tạo",
        isActive: true,
      },
      {
        name: "DevOps",
        slug: "devops",
        description: "Triển khai và vận hành hệ thống",
        isActive: true,
      },
    ]);

    // Create subcategories
    const webCategory = categories[0];
    const mobileCategory = categories[1];

    await Category.bulkCreate([
      {
        name: "Frontend Development",
        slug: "frontend-development",
        description: "React, Vue, Angular",
        parentId: webCategory.id,
        isActive: true,
      },
      {
        name: "Backend Development",
        slug: "backend-development",
        description: "Node.js, Python, Java",
        parentId: webCategory.id,
        isActive: true,
      },
      {
        name: "iOS Development",
        slug: "ios-development",
        description: "Swift, Objective-C",
        parentId: mobileCategory.id,
        isActive: true,
      },
      {
        name: "Android Development",
        slug: "android-development",
        description: "Kotlin, Java",
        parentId: mobileCategory.id,
        isActive: true,
      },
    ]);

    // Create users (instructors and students)
    const instructors = await User.bulkCreate([
      {
        firstName: "Nguyễn",
        lastName: "Văn An",
        email: "instructor1@example.com",
        password: "password123",
        role: "instructor",
        isEmailVerified: true,
        bio: "Chuyên gia lập trình web với 10 năm kinh nghiệm",
      },
      {
        firstName: "Trần",
        lastName: "Thị Bình",
        email: "instructor2@example.com",
        password: "password123",
        role: "instructor",
        isEmailVerified: true,
        bio: "UI/UX Designer chuyên nghiệp",
      },
      {
        firstName: "Lê",
        lastName: "Minh Cường",
        email: "instructor3@example.com",
        password: "password123",
        role: "instructor",
        isEmailVerified: true,
        bio: "Chuyên gia phát triển mobile app",
      },
      {
        firstName: "Phạm",
        lastName: "Thị Dung",
        email: "instructor4@example.com",
        password: "password123",
        role: "instructor",
        isEmailVerified: true,
        bio: "Data Scientist và AI Engineer",
      },
    ]);

    const students = await User.bulkCreate([
      {
        firstName: "Hoàng",
        lastName: "Văn Em",
        email: "student1@example.com",
        password: "password123",
        role: "student",
        isEmailVerified: true,
      },
      {
        firstName: "Vũ",
        lastName: "Thị Phương",
        email: "student2@example.com",
        password: "password123",
        role: "student",
        isEmailVerified: true,
      },
      {
        firstName: "Đặng",
        lastName: "Minh Giang",
        email: "student3@example.com",
        password: "password123",
        role: "student",
        isEmailVerified: true,
      },
    ]);

    // Create admin user
    await User.create({
      firstName: "Admin",
      lastName: "User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
      isEmailVerified: true,
    });

    // Create courses
    const courses = await Course.bulkCreate([
      {
        title: "Lập trình React.js từ A đến Z",
        slug: "lap-trinh-react-js-tu-a-den-z",
        shortDescription:
          "Học React.js từ cơ bản đến nâng cao với các dự án thực tế",
        description: `
          <h3>Khóa học React.js toàn diện</h3>
          <p>Khóa học này sẽ giúp bạn:</p>
          <ul>
            <li>Hiểu rõ về React.js và các khái niệm cơ bản</li>
            <li>Xây dựng các ứng dụng web hiện đại</li>
            <li>Sử dụng Redux để quản lý state</li>
            <li>Deploy ứng dụng lên production</li>
          </ul>
          <p>Phù hợp cho người mới bắt đầu và muốn nâng cao kỹ năng React.js</p>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 299000,
        discountPrice: 199000,
        level: "beginner",
        duration: 1200,
        language: "Vietnamese",
        status: "published",
        isBestSeller: true,
        isFeatured: true,
        instructorId: instructors[0].id,
        categoryId: categories[0].id,
      },
      {
        title: "Node.js và Express.js cho Backend",
        slug: "node-js-va-express-js-cho-backend",
        shortDescription: "Xây dựng API và server với Node.js và Express.js",
        description: `
          <h3>Phát triển Backend với Node.js</h3>
          <p>Khóa học này bao gồm:</p>
          <ul>
            <li>Cài đặt và cấu hình Node.js</li>
            <li>Xây dựng RESTful API</li>
            <li>Kết nối cơ sở dữ liệu MongoDB</li>
            <li>Authentication và Authorization</li>
            <li>Testing và Deployment</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 399000,
        discountPrice: 299000,
        level: "intermediate",
        duration: 1500,
        language: "Vietnamese",
        status: "published",
        isBestSeller: true,
        instructorId: instructors[0].id,
        categoryId: categories[0].id,
      },
      {
        title: "Thiết kế UI/UX với Figma",
        slug: "thiet-ke-ui-ux-voi-figma",
        shortDescription: "Học thiết kế giao diện chuyên nghiệp với Figma",
        description: `
          <h3>Thiết kế UI/UX chuyên nghiệp</h3>
          <p>Nội dung khóa học:</p>
          <ul>
            <li>Nguyên lý thiết kế UI/UX</li>
            <li>Sử dụng Figma từ cơ bản đến nâng cao</li>
            <li>Thiết kế responsive</li>
            <li>Prototyping và testing</li>
            <li>Handoff cho developers</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 249000,
        level: "beginner",
        duration: 900,
        language: "Vietnamese",
        status: "published",
        isFeatured: true,
        instructorId: instructors[1].id,
        categoryId: categories[2].id,
      },
      {
        title: "Phát triển ứng dụng iOS với Swift",
        slug: "phat-trien-ung-dung-ios-voi-swift",
        shortDescription: "Tạo ứng dụng iOS từ cơ bản với Swift và Xcode",
        description: `
          <h3>iOS Development với Swift</h3>
          <p>Khóa học bao gồm:</p>
          <ul>
            <li>Ngôn ngữ lập trình Swift</li>
            <li>Xcode và Interface Builder</li>
            <li>UIKit và SwiftUI</li>
            <li>Core Data và Networking</li>
            <li>App Store submission</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 499000,
        discountPrice: 399000,
        level: "intermediate",
        duration: 1800,
        language: "Vietnamese",
        status: "published",
        isBestSeller: true,
        instructorId: instructors[2].id,
        categoryId: categories[1].id,
      },
      {
        title: "Android Development với Kotlin",
        slug: "android-development-voi-kotlin",
        shortDescription: "Phát triển ứng dụng Android hiện đại với Kotlin",
        description: `
          <h3>Android Development với Kotlin</h3>
          <p>Nội dung khóa học:</p>
          <ul>
            <li>Ngôn ngữ Kotlin</li>
            <li>Android Studio và SDK</li>
            <li>Activities và Fragments</li>
            <li>RecyclerView và Adapters</li>
            <li>Room Database</li>
            <li>Google Play Store</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 449000,
        level: "intermediate",
        duration: 1600,
        language: "Vietnamese",
        status: "published",
        instructorId: instructors[2].id,
        categoryId: categories[1].id,
      },
      {
        title: "Machine Learning với Python",
        slug: "machine-learning-voi-python",
        shortDescription: "Học Machine Learning từ cơ bản với Python",
        description: `
          <h3>Machine Learning với Python</h3>
          <p>Khóa học bao gồm:</p>
          <ul>
            <li>Python cho Data Science</li>
            <li>NumPy, Pandas, Matplotlib</li>
            <li>Scikit-learn</li>
            <li>Supervised và Unsupervised Learning</li>
            <li>Deep Learning với TensorFlow</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 599000,
        discountPrice: 499000,
        level: "advanced",
        duration: 2000,
        language: "Vietnamese",
        status: "published",
        isBestSeller: true,
        instructorId: instructors[3].id,
        categoryId: categories[3].id,
      },
      {
        title: "Data Analysis với Python",
        slug: "data-analysis-voi-python",
        shortDescription: "Phân tích dữ liệu và visualization với Python",
        description: `
          <h3>Data Analysis với Python</h3>
          <p>Nội dung khóa học:</p>
          <ul>
            <li>Pandas cho data manipulation</li>
            <li>Matplotlib và Seaborn cho visualization</li>
            <li>Statistical analysis</li>
            <li>Data cleaning và preprocessing</li>
            <li>Jupyter Notebooks</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 349000,
        level: "intermediate",
        duration: 1200,
        language: "Vietnamese",
        status: "published",
        instructorId: instructors[3].id,
        categoryId: categories[3].id,
      },
      {
        title: "Docker và Kubernetes cho DevOps",
        slug: "docker-va-kubernetes-cho-devops",
        shortDescription:
          "Containerization và orchestration với Docker và Kubernetes",
        description: `
          <h3>DevOps với Docker và Kubernetes</h3>
          <p>Khóa học bao gồm:</p>
          <ul>
            <li>Docker fundamentals</li>
            <li>Docker Compose</li>
            <li>Kubernetes architecture</li>
            <li>Deployment và scaling</li>
            <li>Monitoring và logging</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 549000,
        level: "advanced",
        duration: 1800,
        language: "Vietnamese",
        status: "published",
        instructorId: instructors[0].id,
        categoryId: categories[4].id,
      },
      {
        title: "Vue.js 3 và Composition API",
        slug: "vue-js-3-va-composition-api",
        shortDescription:
          "Học Vue.js 3 với Composition API và các tính năng mới",
        description: `
          <h3>Vue.js 3 với Composition API</h3>
          <p>Nội dung khóa học:</p>
          <ul>
            <li>Vue.js 3 fundamentals</li>
            <li>Composition API</li>
            <li>Vue Router và Vuex</li>
            <li>TypeScript với Vue</li>
            <li>Testing với Vue Test Utils</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 379000,
        level: "intermediate",
        duration: 1400,
        language: "Vietnamese",
        status: "published",
        instructorId: instructors[0].id,
        categoryId: categories[0].id,
      },
      {
        title: "Flutter cho Cross-platform Development",
        slug: "flutter-cho-cross-platform-development",
        shortDescription: "Phát triển ứng dụng đa nền tảng với Flutter",
        description: `
          <h3>Flutter Cross-platform Development</h3>
          <p>Khóa học bao gồm:</p>
          <ul>
            <li>Dart programming language</li>
            <li>Flutter widgets và layout</li>
            <li>State management</li>
            <li>API integration</li>
            <li>Platform-specific features</li>
            <li>App publishing</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 529000,
        discountPrice: 429000,
        level: "intermediate",
        duration: 1700,
        language: "Vietnamese",
        status: "published",
        isFeatured: true,
        instructorId: instructors[2].id,
        categoryId: categories[1].id,
      },
      {
        title: "UI Design với Adobe XD",
        slug: "ui-design-voi-adobe-xd",
        shortDescription: "Thiết kế giao diện chuyên nghiệp với Adobe XD",
        description: `
          <h3>UI Design với Adobe XD</h3>
          <p>Nội dung khóa học:</p>
          <ul>
            <li>Adobe XD interface</li>
            <li>Design systems</li>
            <li>Prototyping</li>
            <li>Collaboration features</li>
            <li>Export assets</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 299000,
        level: "beginner",
        duration: 800,
        language: "Vietnamese",
        status: "published",
        instructorId: instructors[1].id,
        categoryId: categories[2].id,
      },
      {
        title: "Deep Learning với TensorFlow",
        slug: "deep-learning-voi-tensorflow",
        shortDescription: "Xây dựng mô hình Deep Learning với TensorFlow",
        description: `
          <h3>Deep Learning với TensorFlow</h3>
          <p>Khóa học bao gồm:</p>
          <ul>
            <li>Neural Networks fundamentals</li>
            <li>TensorFlow và Keras</li>
            <li>CNN cho Computer Vision</li>
            <li>RNN cho NLP</li>
            <li>Transfer Learning</li>
            <li>Model deployment</li>
          </ul>
        `,
        thumbnail:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDF14N0GmwaP7HuqgvnC2TfxAW16IuwhIgDUDkXC-OxEgpN6-kCOkKCidbSW1QTbm80A&usqp=CAU",
        price: 699000,
        level: "advanced",
        duration: 2200,
        language: "Vietnamese",
        status: "published",
        isBestSeller: true,
        instructorId: instructors[3].id,
        categoryId: categories[3].id,
      },
    ]);

    // Create chapters and lessons for first course
    const firstCourse = courses[0];
    const chapters = await Chapter.bulkCreate([
      {
        title: "Giới thiệu về React.js",
        description: "Tìm hiểu về React.js và cách thiết lập môi trường",
        order: 1,
        courseId: firstCourse.id,
      },
      {
        title: "Components và JSX",
        description: "Học cách tạo và sử dụng components",
        order: 2,
        courseId: firstCourse.id,
      },
      {
        title: "State và Props",
        description: "Quản lý state và truyền dữ liệu giữa components",
        order: 3,
        courseId: firstCourse.id,
      },
      {
        title: "Hooks",
        description: "Sử dụng React Hooks trong functional components",
        order: 4,
        courseId: firstCourse.id,
      },
    ]);

    // Create lessons for chapters
    await Lesson.bulkCreate([
      {
        title: "React.js là gì?",
        description: "Tìm hiểu về React.js và tại sao nó phổ biến",
        videoUrl:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 600,
        order: 1,
        chapterId: chapters[0].id,
        isPreview: true,
      },
      {
        title: "Cài đặt Node.js và npm",
        description: "Hướng dẫn cài đặt môi trường phát triển",
        videoUrl:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 900,
        order: 2,
        chapterId: chapters[0].id,
      },
      {
        title: "Tạo React App đầu tiên",
        description: "Sử dụng Create React App để tạo project",
        videoUrl:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 1200,
        order: 3,
        chapterId: chapters[0].id,
      },
      {
        title: "Tạo Component đầu tiên",
        description: "Học cách tạo và sử dụng components",
        videoUrl:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 1500,
        order: 1,
        chapterId: chapters[1].id,
        isPreview: true,
      },
      {
        title: "JSX Syntax",
        description: "Tìm hiểu về JSX và cách sử dụng",
        videoUrl:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 1800,
        order: 2,
        chapterId: chapters[1].id,
      },
    ]);

    // Create enrollments
    await Enrollment.bulkCreate([
      {
        studentId: students[0].id,
        courseId: courses[0].id,
        progress: 25.5,
      },
      {
        studentId: students[1].id,
        courseId: courses[0].id,
        progress: 60.0,
      },
      {
        studentId: students[2].id,
        courseId: courses[1].id,
        progress: 80.0,
      },
      {
        studentId: students[0].id,
        courseId: courses[2].id,
        progress: 100.0,
      },
    ]);

    // Create reviews
    await Review.bulkCreate([
      {
        studentId: students[0].id,
        courseId: courses[0].id,
        rating: 5,
        comment:
          "Khóa học rất hay và dễ hiểu. Giảng viên giải thích rất chi tiết.",
      },
      {
        studentId: students[1].id,
        courseId: courses[0].id,
        rating: 4,
        comment: "Nội dung tốt, nhưng có thể cần thêm bài tập thực hành.",
      },
      {
        studentId: students[2].id,
        courseId: courses[1].id,
        rating: 5,
        comment:
          "Khóa học Node.js tuyệt vời! Đã học được rất nhiều kiến thức bổ ích.",
      },
      {
        studentId: students[0].id,
        courseId: courses[2].id,
        rating: 4,
        comment:
          "Thiết kế UI/UX rất thú vị. Khóa học giúp tôi hiểu rõ hơn về design.",
      },
    ]);

    // Update course statistics
    for (const course of courses) {
      const enrollments = await Enrollment.count({
        where: { courseId: course.id },
      });
      const reviews = await Review.findAll({ where: { courseId: course.id } });

      let averageRating = 0;
      if (reviews.length > 0) {
        const totalRating = reviews.reduce(
          (sum, review) => sum + review.rating,
          0
        );
        averageRating = totalRating / reviews.length;
      }

      await course.update({
        enrollmentCount: enrollments,
        totalRatings: reviews.length,
        averageRating: averageRating,
        viewCount: Math.floor(Math.random() * 1000) + 100,
      });
    }

    console.log("Database seeding completed successfully!");
    console.log(`Created ${categories.length} categories`);
    console.log(`Created ${instructors.length} instructors`);
    console.log(`Created ${students.length} students`);
    console.log(`Created ${courses.length} courses`);
    console.log(`Created ${chapters.length} chapters`);
    console.log(`Created ${await Lesson.count()} lessons`);
    console.log(`Created ${await Enrollment.count()} enrollments`);
    console.log(`Created ${await Review.count()} reviews`);
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

module.exports = { seedDatabase };
