
# 🍽️ DineSmart — AI Restaurant Management Platform

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-Backend-brightgreen)
![MySQL](https://img.shields.io/badge/MySQL-Database-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-yellow)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue)
![Railway](https://img.shields.io/badge/Railway-Deployed-purple)

## 🌐 Live Demo

**[Launch DineSmart](https://dinesmart-production-987b63c0.up.railway.app/)**

DineSmart is a full-stack restaurant management portfolio project designed to simplify digital dining through QR-based menus, customer ordering, intelligent food recommendations, kitchen management, and restaurant analytics.

## 🚀 Key Features

### Restaurant Owner Dashboard

- Restaurant registration and login
- Restaurant profile management
- Menu creation, editing, and deletion
- Food availability management
- Table-specific QR code generation
- Order management
- Sales analytics

### Customer Experience

- Scan table-specific QR codes
- Browse digital restaurant menus
- Explore food categories
- Add dishes to the shopping cart
- Place orders directly from a mobile browser

### Smart Ordering Assistant

- Intelligent food recommendations
- Budget-based meal suggestions
- Vegetarian and non-vegetarian filters
- Optional AI integration
- Rule-based Smart Menu fallback

### Kitchen Management

- View incoming customer orders
- Manage order preparation
- Update order status
- Track completed orders

Order lifecycle:

NEW → PREPARING → READY → SERVED

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, BCrypt |
| API | REST API |
| Build Tool | Maven |
| Containerization | Docker |
| Cloud Hosting | Railway |
| Version Control | Git and GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Restaurant Owner] --> C[Web Frontend]
    B[Customer QR Menu] --> C
    C --> D[Spring Boot REST API]
    D --> E[Spring Security]
    E --> F[Business Logic]
    F --> G[(MySQL Database)]
    F --> H[Smart Menu Assistant]
    F --> I[Kitchen Management]
```

The frontend and backend are deployed together through a Docker-based Railway service connected to a cloud MySQL database.

## 🔐 Security Features

- BCrypt password hashing
- Session-based authentication
- Role-based authorization
- CSRF protection
- Restaurant-specific menu and order isolation
- Server-side order price calculation
- Environment-based database configuration
- HTTPS deployment
- Public demo orders disabled in cloud production

This project is intended for demonstration and learning purposes. Further security auditing is required before commercial use.

## 📂 Project Structure

```text
DineSmart/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
├── css/
├── js/
├── images/
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── customer.html
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

## ⚙️ Local Installation

### Prerequisites

- Java 21 or compatible JDK
- MySQL Server
- Git
- VS Code or another IDE

### 1. Clone the repository

```bash
git clone https://github.com/ganeshg2404/DineSmart.git
cd DineSmart
```

### 2. Configure MySQL

Create a local database:

```sql
CREATE DATABASE dinesmart_db;
```

Configure the datasource URL, username, and password using your local database credentials or environment variables.

Never commit production credentials to GitHub.

### 3. Start the backend

```bash
cd backend
chmod +x mvnw
./mvnw spring-boot:run
```

Backend URL:

```text
http://127.0.0.1:8080
```

### 4. Start the frontend

Open the project root in VS Code and launch `index.html` using Live Server on port 5500 or 5502.

## ☁️ Cloud Deployment

DineSmart uses:

- Railway application hosting
- Cloud MySQL database
- Docker-based deployment
- GitHub-connected deployments
- Environment variables
- HTTPS public domain

Live application:

https://dinesmart-production-987b63c0.up.railway.app/

Hosting availability depends on Railway usage limits and the active hosting plan.


## 📸 Project Screenshots

### 1. Homepage
![Homepage](images/screenshots/01-homepage.png)

### 2. Platform Features
![Features](images/screenshots/02-features.png)

### 3. Restaurant Owner Dashboard
![Dashboard](images/screenshots/03-dashboard.png)

### 4. Table QR Code Management
![QR Management](images/screenshots/04-qr-management.png)

### 5. Customer Digital Menu
![Customer Menu](images/screenshots/05-customer-menu.png)

### 6. Live Kitchen Management
![Kitchen Management](images/screenshots/06-kitchen.png)

### 7. Smart Menu Assistant
![AI Assistant](images/screenshots/07-ai-assistant.png)

### 8. Restaurant Analytics
![Analytics](images/screenshots/08-analytics.png)

### 9. Menu Management
![Menu Management](images/screenshots/09-menu-management.png)

> Screenshots represent a demonstration restaurant using sample data.


## 📈 Future Enhancements

- Payment gateway integration
- Subscription management
- Advanced reporting
- Staff management
- Multi-outlet restaurant management
- Automated testing
- Additional production security improvements

## 🎯 Project Objective

DineSmart demonstrates practical full-stack development, REST API design, relational database management, authentication, multi-tenant application architecture, containerization, and cloud deployment.

## 👨‍💻 Developer

**Ganesh Ganguly**

GitHub: https://github.com/ganeshg2404

## ⭐ Support

If you find this project interesting, consider starring the repository.

---

**DineSmart — Scan. Order. Grow.**

Built as a full-stack software development portfolio project.
