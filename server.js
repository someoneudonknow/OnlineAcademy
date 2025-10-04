const express = require("express");
const dotenv = require("dotenv");
const session = require("express-session");
const flash = require("connect-flash");
const configuration = require("./config/app.config.js");
const Logger = require("./src/utils/Logger.js");
const handleBar = require("express-handlebars");
const path = require("path");
const passport = require("./src/middleware/passport");
const { initDatabase } = require("./src/models/index.js");
const { seedDatabase } = require("./src/utils/seed.js");
const appRouter = require("./src/routes");

dotenv.config();

const logger = new Logger(__dirname);
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "online-academy-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true if using HTTPS
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// Flash messages
app.use(flash());

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Handlebars configuration
app.engine(
  "hbs",
  handleBar.engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "src/views/layout"),
    partialsDir: path.join(__dirname, "src/views/partials"),
    runtimeOptions: {
      allowProtoPropertiesByDefault: true,
      allowProtoMethodsByDefault: true,
    },
    helpers: {
      formatPrice: (price) => {
        if (!price || isNaN(price)) return "0 ₫";
        return new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(price);
      },
      formatDate: (date) => {
        return new Date(date).toLocaleDateString("vi-VN");
      },
      eq: (a, b) => a === b,
      ne: (a, b) => a !== b,
      gt: (a, b) => a > b,
      lt: (a, b) => a < b,
      and: (a, b) => a && b,
      or: (a, b) => a || b,
      range: (start, end) => {
        const result = [];
        for (let i = start; i <= end; i++) {
          result.push(i);
        }
        return result;
      },
      times: (n) => {
        const result = [];
        for (let i = 0; i < n; i++) {
          result.push(i);
        }
        return result;
      },
      add: (a, b) => a + b,
      subtract: (a, b) => a - b,
    },
  })
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));

// Static files
app.use(express.static(path.join(process.cwd(), "src/public")));

// Global variables for templates
app.use((req, res, next) => {
  res.locals.user = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// Routes
app.use("/", appRouter);

// Initialize database and start server
const startServer = async () => {
  try {
    await initDatabase();

    // Seed database if needed
    if (process.env.SEED_DATABASE === "true") {
      await seedDatabase();
    }

    app.listen(configuration.app.port, () => {
      logger.info(
        `Server successfully started at: http://localhost:${configuration.app.port}`
      );
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
