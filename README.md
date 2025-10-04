# Online Academy

A comprehensive online learning platform built with Node.js, Express.js, and MySQL.

## Features

### Guest Users

- Browse courses by category
- Search courses with full-text search
- View course details and curriculum
- View instructor information
- Read course reviews

### Students

- User registration and authentication
- Course enrollment
- Watchlist management
- Course progress tracking
- Course reviews and ratings
- Profile management

### Instructors

- Course creation and management
- Chapter and lesson management
- Student progress monitoring
- Profile management

### Administrators

- User management
- Course management
- Category management
- System administration

## Technical Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: Passport.js with bcrypt
- **Templating**: Handlebars
- **Frontend**: Bootstrap 5, Font Awesome
- **Session Management**: Express Session

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd OnlineAcademy
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=online_academy
DB_USER=root
DB_PASSWORD=your_password

# App Configuration
APP_PORT=3000
SESSION_SECRET=your-super-secret-session-key-here

# Seeding
SEED_DATABASE=true
```

4. Set up MySQL database:

```sql
CREATE DATABASE online_academy;
```

5. Run the application:

```bash
npm start
```

The application will automatically:

- Create database tables
- Seed sample data (if SEED_DATABASE=true)
- Start the server on http://localhost:3000

## Docker Setup (Alternative)

For easier setup, you can use Docker to run the entire application stack:

### Quick Start with Docker

1. Clone the repository and navigate to the project directory
2. Start all services:

```bash
./docker.sh start
```

3. Access the application:

- Application: http://localhost:3000
- phpMyAdmin: http://localhost:8080

### Docker Commands

```bash
# Start all services (app + database + phpMyAdmin)
./docker.sh start

# Start only database and phpMyAdmin
./docker.sh db-only

# Stop all services
./docker.sh stop

# Restart all services
./docker.sh restart

# View application logs
./docker.sh logs

# Clean up Docker resources
./docker.sh clean
```

### Docker Services

- **MySQL Database**: Port 3306
- **Node.js Application**: Port 3000
- **phpMyAdmin**: Port 8080 (for database management)

The Docker setup includes:

- MySQL 8.0 with proper configuration
- phpMyAdmin for database management
- Automatic database initialization
- Volume persistence for data

## Sample Data

The application includes sample data with:

- 5 main categories (Web Development, Mobile Development, UI/UX Design, Data Science, DevOps)
- 4 subcategories
- 4 instructors
- 3 students
- 1 admin user
- 12 courses with chapters and lessons
- Sample enrollments and reviews

## Default Accounts

### Admin

- Email: admin@example.com
- Password: admin123

### Instructors

- Email: instructor1@example.com
- Password: password123

### Students

- Email: student1@example.com
- Password: password123

## API Endpoints

### Authentication

- `GET /auth/login` - Login page
- `POST /auth/login` - Login
- `GET /auth/register` - Registration page
- `POST /auth/register` - Registration
- `POST /auth/logout` - Logout
- `GET /auth/profile` - Profile page
- `POST /auth/profile` - Update profile
- `POST /auth/change-password` - Change password

### Courses

- `GET /courses` - List courses
- `GET /courses/:id` - Course details
- `POST /courses/:id/enroll` - Enroll in course
- `POST /courses/:id/watchlist` - Add to watchlist
- `DELETE /courses/:id/watchlist` - Remove from watchlist
- `POST /courses/:id/review` - Add review

## Database Schema

### Users

- id, firstName, lastName, email, password, role, avatar, bio, isEmailVerified

### Categories

- id, name, slug, description, parentId, image, isActive

### Courses

- id, title, slug, shortDescription, description, thumbnail, price, discountPrice, level, duration, language, status, isBestSeller, isFeatured, viewCount, enrollmentCount, averageRating, totalRatings, instructorId, categoryId

### Chapters

- id, title, description, order, courseId

### Lessons

- id, title, description, videoUrl, videoDuration, order, isPreview, chapterId

### Enrollments

- id, studentId, courseId, enrolledAt, progress, completedAt

### Reviews

- id, rating, comment, studentId, courseId, createdAt

### Watchlists

- id, studentId, courseId, addedAt

### Lesson Progress

- id, studentId, lessonId, isCompleted, watchedDuration, lastWatchedAt

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
