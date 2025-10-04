-- Initialize database for Online Academy
-- This script runs when the MySQL container starts for the first time

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS online_academy CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE online_academy;

-- Set SQL mode for better compatibility
SET sql_mode = 'STRICT_TRANS_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO';

-- Create a user for the application (optional, since we already have one from docker-compose)
-- CREATE USER IF NOT EXISTS 'academy_user'@'%' IDENTIFIED BY 'academy_password';
-- GRANT ALL PRIVILEGES ON online_academy.* TO 'academy_user'@'%';
-- FLUSH PRIVILEGES;

-- Show databases to confirm
SHOW DATABASES;
