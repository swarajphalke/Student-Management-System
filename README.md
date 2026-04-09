<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=28&pause=1000&color=6366F1&center=true&vCenter=true&width=600&lines=%F0%9F%8E%93+Student+Management+System;ASP.NET+Core+%7C+React+%7C+SQL+Server;Zest+India+Assignment" alt="Typing SVG" />
<br/>

![.NET](https://img.shields.io/badge/.NET_8-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br/>

> **A well-structured full-stack Student Management System built for Zest India.**
> Clean Architecture · JWT Auth · Pagination · Unit Tests · Modern React UI

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Database Schema](#️-database-schema)
- [API Endpoints](#-api-endpoints)
- [Setup & Installation](#-setup--installation)
- [Authentication Flow](#-authentication-flow)
- [Error Handling](#-error-handling)
- [Unit Testing](#-unit-testing)
- [Logging](#-logging)
- [Key Highlights](#-key-highlights)
- [Author](#-author)

---

## 🚀 Overview

This project is a **full-stack Student Management System** developed as a technical assignment for **Zest India**. It demonstrates industry-level skills in building scalable, secure, and maintainable web applications.

The system allows administrators to manage student records with full **CRUD operations**, secured by **JWT authentication**, with a modern React frontend built using Vite + Tailwind CSS.

---

## ✨ Features

### 🔐 Authentication
- JWT-based login system
- Secure API endpoints using `[Authorize]`
- Token stored in `localStorage` with auto-attachment via Axios interceptors
- Auto-redirect to login on token expiry (401)

### 👨‍🎓 Student Management
- ✅ Get all students with **pagination**, **search**, and **course filter**
- ✅ Get student by ID
- ✅ Add new student
- ✅ Update student details
- ✅ Delete student (custom modal — no browser `alert()`)

### ⚙️ Backend Features
- Global Exception Handling Middleware
- Serilog logging (file + console)
- Swagger UI with JWT Bearer support
- Clean layered architecture (Controller → Service → Repository)
- AutoMapper for DTO mapping
- Unit of Work + Repository pattern
- Async/await throughout

### 🎨 Frontend Features
- Modern UI with Tailwind CSS
- Toast notifications via `react-hot-toast`
- Axios interceptors for JWT auto-attachment
- Responsive design (mobile-friendly)
- Modal-based Add / Edit forms
- Confirmation modal for delete (no browser alerts)
- Lucide React icons

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| ASP.NET Core 8 Web API | REST API framework |
| Entity Framework Core 8 | ORM / Code-First migrations |
| SQL Server | Relational database |
| JWT Bearer Authentication | Secure token-based auth |
| Serilog | Structured logging (file + console) |
| AutoMapper | DTO ↔ Model mapping |
| BCrypt.Net | Password hashing |
| Swagger / Swashbuckle | API documentation with JWT support |
| xUnit + Moq | Unit testing |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React + Vite | UI framework + fast build tool |
| Tailwind CSS | Utility-first styling |
| Axios | HTTP client with interceptors |
| React Hot Toast | Toast notifications |
| Lucide React | Icon library |

---

## 🏗️ Architecture

This project follows **Clean / Layered Architecture** with strict separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                     React Frontend                      │
│           (Vite · Tailwind CSS · Axios)                 │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP + JWT Token
┌────────────────────────▼────────────────────────────────┐
│                   Controllers (API Layer)               │
│         Validates requests · Returns HTTP responses     │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                    Service Layer                        │
│       Business logic · Validation · AutoMapper          │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│            Repository + Unit of Work Layer              │
│         Abstracts EF Core · Atomic transactions         │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                 SQL Server Database                     │
│           (Code-First · EF Core Migrations)             │
└─────────────────────────────────────────────────────────┘
```

**Design Principles:** SOLID · DRY · Dependency Injection · Interface-driven development

---

## 📂 Project Structure

```
StudentManagementSystem/
│
├── 📁 frontend/                                   # React + Vite application
│   ├── 📁 node_modules/
│   ├── 📁 public/
│   ├── 📁 src/
│   │   ├── 📁 api/
│   │   │   └── axios.js                           # Axios instance + JWT interceptors
│   │   ├── 📁 components/
│   │   │   ├── Navbar.jsx                         # Top navigation bar
│   │   │   ├── StudentForm.jsx                    # Add / Edit / Delete student modal form
│   │   │   └── StudentTable.jsx                   # Students data table
│   │   ├── 📁 pages/
│   │   │   ├── LoginPage.jsx                      # Login screen
│   │   │   └── StudentsPage.jsx                   # Main student dashboard
│   │   ├── App.jsx                                # Root component + route logic
│   │   ├── index.css                              # Global styles
│   │   └── main.jsx                               # React app entry point
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── 📁 StudentManagement.API/                      # Entry point — API layer
│   ├── 📁 Controllers/
│   │   ├── AuthController.cs                      # POST /api/auth/login
│   │   └── StudentsController.cs                  # CRUD endpoints (GET, POST, PUT, DELETE)
│   ├── 📁 logs/                                   # Serilog daily rolling log files
│   ├── 📁 Middleware/
│   │   └── ExceptionMiddleware.cs                 # Global exception handler
│   ├── 📁 Properties/
│   ├── appsettings.Development.json
│   ├── appsettings.json                           # DB, JWT, Serilog configuration
│   ├── Program.cs                                 # DI registrations + middleware pipeline
│   ├── StudentManagement.API.csproj
│   ├── StudentManagement.API.csproj.user
│   └── StudentManagement.API.http
│
├── 📁 StudentManagement.Core/                     # Domain layer — zero external dependencies
│   ├── 📁 DTOs/
│   │   ├── ApiResponse.cs                         # Standard { success, message, data }
│   │   ├── LoginDto.cs                            # LoginRequestDto + LoginResponseDto
│   │   ├── PagedResult.cs                         # Generic pagination wrapper
│   │   ├── StudentRequestDto.cs                   # Input DTO for create / update
│   │   └── StudentResponseDto.cs                  # Output DTO returned to client
│   ├── 📁 Interfaces/
│   │   ├── IAuthService.cs
│   │   ├── IStudentRepository.cs
│   │   ├── IStudentService.cs
│   │   └── IUnitOfWork.cs
│   ├── 📁 Models/
│   │   ├── Student.cs                             # Student entity → Students table
│   │   └── User.cs                                # Auth user entity → Users table
│   └── StudentManagement.Core.csproj
│
├── 📁 StudentManagement.Infrastructure/           # EF Core, Repos, Services
│   ├── 📁 Data/
│   │   └── AppDbContext.cs                        # DbContext + seeded admin user
│   ├── 📁 Mappings/
│   │   └── StudentProfile.cs                      # AutoMapper profile configuration
│   ├── 📁 Migrations/                             # EF Core auto-generated migration files
│   ├── 📁 Repositories/
│   │   ├── StudentRepository.cs                   # EF Core query implementation
│   │   └── UnitOfWork.cs                          # Atomic transaction coordinator
│   ├── 📁 Services/
│   │   ├── AuthService.cs                         # Login logic + JWT generation
│   │   └── StudentService.cs                      # Business logic for students
│   └── StudentManagement.Infrastructure.csproj
│
├── 📁 StudentManagement.Tests/                    # xUnit unit test project
│   ├── StudentServiceTests.cs                     # Unit tests for StudentService
│   └── StudentManagement.Tests.csproj
│
└── StudentManagementSystem.sln                    # Visual Studio solution file
```

---

## 🗄️ Database Schema

### `Students` Table
| Column | Type | Constraints |
|--------|------|-------------|
| `Id` | `INT` | Primary Key, Auto-increment |
| `Name` | `NVARCHAR(100)` | NOT NULL |
| `Email` | `NVARCHAR(255)` | NOT NULL, **UNIQUE** |
| `Age` | `INT` | NOT NULL |
| `Course` | `NVARCHAR(100)` | NOT NULL |
| `CreatedDate` | `DATETIME2` | NOT NULL, Default: UTC Now |

### `Users` Table
| Column | Type | Constraints |
|--------|------|-------------|
| `Id` | `INT` | Primary Key |
| `Username` | `NVARCHAR(100)` | NOT NULL |
| `PasswordHash` | `NVARCHAR(MAX)` | BCrypt hashed — never plain text |

### 🔑 Default Admin Credentials
```
Username : Admin
Password : Admin@123
```

---

## 🔑 API Endpoints

> All `/api/students` endpoints require `Authorization: Bearer <token>` header.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/login` | ❌ Public | Login → returns JWT token |
| `GET` | `/api/students` | ✅ JWT | Get all students (pagination + search + filter) |
| `GET` | `/api/students/{id}` | ✅ JWT | Get student by ID |
| `POST` | `/api/students` | ✅ JWT | Create new student |
| `PUT` | `/api/students/{id}` | ✅ JWT | Update student |
| `DELETE` | `/api/students/{id}` | ✅ JWT | Delete student |

### Query Parameters — `GET /api/students`

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | `int` | `1` | Page number (1-based) |
| `pageSize` | `int` | `10` | Items per page (max 10) |
| `search` | `string` | `null` | Search by name or email |

### Standard API Response Format

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "items": [...],
    "totalCount": 25,
    "page": 1,
    "pageSize": 10,
    "totalPages": 3
  }
}
```

---

## ⚙️ Setup & Installation

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [SQL Server](https://www.microsoft.com/en-us/sql-server) (or SQL Server Express / LocalDB)
- [Node.js 18+](https://nodejs.org/)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) or VS Code

---

### 🔹 Step 1 — Clone the Repository

```bash
git clone https://github.com/swarajphalke/Student-Management-System.git
cd StudentManagementSystem
```

---

### 🔹 Step 2 — Configure the Database Connection

Open `StudentManagement.API/appsettings.json` and update:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=StudentManagementSystem;Trusted_Connection=True;TrustServerCertificate=True"
  },
  "Jwt": {
    "Key": "YourSuperSecretKeyThatIsAtLeast32CharsLong!",
    "Issuer": "StudentManagementApp",
    "Audience": "StudentManagementUsers"
  },
  "Serilog": {
    "MinimumLevel": {
      "Default": "Information",
      "Override": {
        "Microsoft": "Warning"
      }
    }
  }
}
```

---

### 🔹 Step 3 — Apply Database Migrations

**Option A — Package Manager Console (Visual Studio):**
```powershell
Update-Database
```

**Option B — .NET CLI:**
```bash
dotnet ef database update \
  --project StudentManagement.Infrastructure \
  --startup-project StudentManagement.API
```

> This creates the `StudentManagementSystem` database and seeds the default admin user automatically.

---

### 🔹 Step 4 — Run the Backend API

```bash
cd StudentManagement.API
dotnet run
```

| URL | Description |
|-----|-------------|
| `http://localhost:5242` | API Base URL |
| `http://localhost:5242/swagger` | Swagger UI (with JWT support) |

---

### 🔹 Step 5 — Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: **`http://localhost:5173`**

> ⚠️ Make sure the backend API is running before launching the frontend.

---

## 🔐 Authentication Flow

```
1. User submits login form  →  POST /api/auth/login
              │
              ▼
2. Backend finds user + verifies password via BCrypt
              │
              ▼
3. JWT token generated (8hr expiry) → returned to client
              │
              ▼
4. Frontend stores token in localStorage
              │
              ▼
5. Axios interceptor auto-attaches on every request:
   Authorization: Bearer <token>
              │
              ▼
6. On 401 Unauthorized  →  token cleared + redirect to /login
```

---

## ⚠️ Error Handling

All exceptions are caught by `ExceptionMiddleware` — controllers have zero try-catch blocks.
Every error returns a consistent JSON envelope:

```json
{
  "success": false,
  "message": "A student with email 'john@example.com' already exists.",
  "data": null
}
```

| Exception Type | HTTP Status | Scenario |
|---------------|-------------|---------|
| `InvalidOperationException` | `400 Bad Request` | Duplicate email, business rule violation |
| `KeyNotFoundException` | `404 Not Found` | Student ID doesn't exist |
| `UnauthorizedAccessException` | `401 Unauthorized` | Invalid or missing JWT token |
| Unhandled `Exception` | `500 Internal Server Error` | Unexpected server crash |

---

## 🧪 Unit Testing

Tests written using **xUnit + Moq** — located in `StudentManagement.Tests/StudentServiceTests.cs`

```bash
# Run all tests from the solution root
dotnet test
```

### Test Cases

| Test | Description |
|------|-------------|
| `GetByIdAsync_ReturnsStudent_WhenExists` | Returns student DTO when a valid student ID is provided |
| `GetByIdAsync_ReturnsNull_WhenNotFound` | Returns `null` when the student does not exist |
| `CreateAsync_ShouldCreateStudent_WhenValid` | Successfully creates a new student when input data is valid |
| `CreateAsync_ThrowsException_WhenEmailDuplicate` | Throws `InvalidOperationException` when email already exists |
| `DeleteAsync_ReturnsFalse_WhenNotFound` | Returns `false` when attempting to delete a non-existent student |
 
---

## 📊 Logging

Implemented using **Serilog** with two output sinks:

| Sink | Details |
|------|---------|
| Console | Colored, real-time terminal output |
| File | `StudentManagement.API/logs/app-YYYY-MM-DD.log` (daily rolling) |

Sample log output:
```
[2024-01-15 10:23:45 INF] Application started on http://localhost:5242
[2024-01-15 10:23:46 INF] Successful login: admin
[2024-01-15 10:24:01 WRN] Business rule violation: Email 'test@test.com' already exists
[2024-01-15 10:25:10 ERR] Unhandled exception on DELETE /api/students/99
```

---

## 🔥 Key Highlights

| Feature | Status |
|---------|--------|
| Clean layered architecture (Controller → Service → Repository) | ✅ |
| JWT Authentication with BCrypt password hashing | ✅ |
| Global Exception Handling Middleware | ✅ |
| Pagination + Search + Filter on student list | ✅ |
| Unit of Work + Repository pattern | ✅ |
| AutoMapper for DTO ↔ Model mapping | ✅ |
| Async/Await throughout entire codebase | ✅ |
| Swagger UI with JWT Bearer support | ✅ |
| Standard API response envelope `{ success, message, data }` | ✅ |
| Unit Testing with xUnit + Moq | ✅ Bonus |
| Modern React UI (Tailwind CSS + Toast notifications) | ✅ Bonus |
| Serilog structured logging (file + console) | ✅ Bonus |

---

## 👨‍💻 Author

<div align="center">

**Swaraj Phalke**

[![GitHub](https://img.shields.io/badge/GitHub-swarajphalke-181717?style=for-the-badge&logo=github)](https://github.com/swarajphalke)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/swaraj-phalke-b5539b220/)

</div>

---

## 📎 Notes

> This project was developed as part of a **technical assignment for Zest India**.
> It focuses on building **scalable, secure, and maintainable** web applications following industry best practices and clean architecture principles.

---

<div align="center">

Made with ❤️ by **Swaraj Phalke**
</div>
