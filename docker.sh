#!/bin/bash

# Docker management script for Online Academy

case "$1" in
    "start")
        echo "Starting Online Academy with Docker..."
        docker compose up -d
        echo "Services started!"
        echo "Application: http://localhost:3000"
        echo "phpMyAdmin: http://localhost:8080"
        ;;
    "stop")
        echo "Stopping Online Academy..."
        docker compose down
        echo "Services stopped!"
        ;;
    "restart")
        echo "Restarting Online Academy..."
        docker compose down
        docker compose up -d
        echo "Services restarted!"
        ;;
    "logs")
        echo "Showing logs..."
        docker compose logs -f
        ;;
    "build")
        echo "Building application..."
        docker compose build
        ;;
    "db-only")
        echo "Starting only MySQL database..."
        docker compose up -d mysql phpmyadmin
        echo "Database services started!"
        echo "phpMyAdmin: http://localhost:8080"
        ;;
    "clean")
        echo "Cleaning up Docker resources..."
        docker compose down -v
        docker system prune -f
        echo "Cleanup completed!"
        ;;
    *)
        echo "Usage: $0 {start|stop|restart|logs|build|db-only|clean}"
        echo ""
        echo "Commands:"
        echo "  start    - Start all services (app + database + phpMyAdmin)"
        echo "  stop     - Stop all services"
        echo "  restart  - Restart all services"
        echo "  logs     - Show application logs"
        echo "  build    - Build the application image"
        echo "  db-only  - Start only database and phpMyAdmin"
        echo "  clean    - Stop services and clean up Docker resources"
        exit 1
        ;;
esac
