# 🚀 Containerized Laravel 13 Development Environment

A fully containerized local development environment for modern Laravel applications using Docker, Laravel, Inertia.js, React, Redis, MySQL, Queue Workers, Scheduler, MailHog, and phpMyAdmin.

Designed for scalable local development with a production-inspired architecture.

---

![Laravel](https://img.shields.io/badge/Laravel-13-red)
![PHP](https://img.shields.io/badge/PHP-8.4-blue)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED)
![Redis](https://img.shields.io/badge/Redis-Queue%20%26%20Cache-red)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)
![License](https://img.shields.io/badge/License-MIT-green)

---

# ✨ Features

- ⚡ Laravel 13 + PHP 8.4
- 🐳 Fully Dockerized Environment
- 🌐 Nginx Web Server
- 🗄️ MySQL 8 Database
- 🚀 Redis Queue & Cache
- 🔥 Queue Worker Container
- ⏰ Scheduler Container
- 📧 MailHog Email Testing
- 🧪 phpMyAdmin GUI
- ⚛️ Inertia.js + React + Vite
- 🔄 Hot Reload Development Workflow
- 📦 Isolated `vendor` & `node_modules`
- 🏗️ Production-Inspired Architecture

---

# 🧱 Technology Stack

| Technology | Purpose |
|---|---|
| Laravel 13 | Backend Framework |
| PHP 8.4-FPM | PHP Runtime |
| Nginx | Web Server |
| MySQL 8 | Database |
| Redis | Queue & Cache |
| Node.js | Frontend Runtime |
| Vite | Frontend Build Tool |
| Docker Compose | Container Orchestration |
| MailHog | Email Testing |
| phpMyAdmin | Database GUI |

---

# 🐳 Docker Services

| Service | Description |
|---|---|
| `laravel_app` | Main Laravel application container |
| `nginx_server` | Nginx reverse proxy |
| `mysql_db` | MySQL database |
| `redis_server` | Redis cache & queue |
| `laravel_queue` | Laravel queue worker |
| `laravel_scheduler` | Laravel scheduler |
| `mailhog` | Local email testing |
| `phpmyadmin` | Database management UI |

---

# 📁 Project Structure

```bash
project-root/
│
├── docker/
│   ├── nginx/
│   │   ├── Dockerfile
│   │   └── default.conf
│   │
│   └── php/
│       ├── Dockerfile
│       ├── php-entrypoint.sh
│       ├── php.ini
│       └── .env.docker
│
├── src/
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── public/
│   ├── resources/
│   ├── routes/
│   ├── storage/
│   ├── composer.json
│   ├── package.json
│   └── ...
│
├── docker-compose.yml
└── README.md