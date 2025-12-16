# 🎓 StudentSync Management System

A full-stack web application for managing student information with modern UI/UX design.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Deployment](#deployment)

## ✨ Features

### Frontend
- ✅ Modern, responsive landing page
- ✅ Student list with pagination (7 per page)
- ✅ Search functionality by name
- ✅ Add new student with validation
- ✅ Edit existing student information
- ✅ Delete student records
- ✅ View detailed student profile
- ✅ Real-time form validation
- ✅ Error handling with user-friendly messages

### Backend
- ✅ RESTful API with Express.js
- ✅ PostgreSQL database integration
- ✅ Input validation and sanitization
- ✅ Duplicate detection (Student ID, Email, Contact Number)
- ✅ Proper HTTP status codes (200, 201, 400, 404, 409, 500)
- ✅ CORS enabled for cross-origin requests
- ✅ Comprehensive error handling

## 🛠 Tech Stack

### Frontend
- **React.js** - UI library with functional components and hooks
- **React Router** - Navigation (can be added)
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **pg** - PostgreSQL client for Node.js
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables management

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/hazard1070/student-management-platforms.git
cd student-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your database credentials
nano .env
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

## 🗄 Database Setup

### 1. Create Database

Open PostgreSQL command line or pgAdmin:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE student_management;

-- Connect to the database
\c student_management
```

### 2. Run Schema

```bash
# From the backend directory
psql -U postgres -d student_management -f schema.sql

# Or copy and paste the schema.sql content directly into pgAdmin
```

### 3. Verify Database Setup

```sql
-- Check if table was created
\dt

-- Check sample data
SELECT * FROM students LIMIT 5;
```

## ▶️ Running the Application

### Development Mode

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

Server runs on: `http://localhost:3000`

#### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm start
```

Frontend runs on: `http://localhost:3001` (or as specified)

### Production Mode

#### Backend

```bash
cd backend
npm start
```

#### Frontend

```bash
cd frontend
npm run build
# Serve the build folder with a static server
```

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### 1. Get All Students (with pagination)
```http
GET /api/students?page=1&limit=10&search=clark
```

**Response (200 OK):**
```json
{
  "students": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalStudents": 50,
    "limit": 10
  }
}
```

#### 2. Search Students
```http
GET /api/students/search?name=clark&email=gmail.com
```

**Response (200 OK):**
```json
{
  "students": [...],
  "count": 5
}
```

#### 3. Get Single Student
```http
GET /api/students/:id
```

**Response (200 OK):**
```json
{
  "id": 1,
  "first_name": "Clark",
  "last_name": "Gill",
  "student_id": "1287654",
  "email": "clarkgill@email.com",
  ...
}
```

**Response (404 Not Found):**
```json
{
  "error": "Student not found"
}
```

#### 4. Create Student
```http
POST /api/students
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "studentId": "1234567",
  "email": "johndoe@email.com",
  "dateOfBirth": "2000-01-15",
  "contactNumber": "+250788123456",
  "enrollmentDate": "2024-01-10",
  "profilePicture": "https://example.com/photo.jpg",
  "status": "Enrolled"
}
```

**Response (201 Created):**
```json
{
  "message": "Student created successfully",
  "student": {...}
}
```

**Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

**Response (409 Conflict):**
```json
{
  "error": "Conflict",
  "message": "A student with this email already exists"
}
```

#### 5. Update Student
```http
PUT /api/students/:id
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  ...
}
```

**Response (200 OK):**
```json
{
  "message": "Student updated successfully",
  "student": {...}
}
```

#### 6. Delete Student
```http
DELETE /api/students/:id
```

**Response (200 OK):**
```json
{
  "message": "Student deleted successfully",
  "deletedStudent": {...}
}
```

### Error Responses

- **400 Bad Request** - Invalid input data
- **404 Not Found** - Resource not found
- **409 Conflict** - Duplicate unique field (Student ID, Email, Contact)
- **500 Internal Server Error** - Server error

## 📁 Project Structure

```
student-management-system/
├── backend/
│   ├── server.js           # Express server and API routes
│   ├── schema.sql          # Database schema
│   ├── package.json        # Backend dependencies
│   ├── .env               # Environment variables (not in git)
│   └── .env.example       # Environment template
│
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── components/    # React components
│   │   └── index.js       # Entry point
│   ├── public/
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
│
└── README.md              # This file
```

## 🌐 Deployment

### Backend Deployment (Render)

1. Create account on [Render](https://render.com)
2. Create new **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** Add all from `.env`
5. Create PostgreSQL database on Render
6. Update database connection in environment variables

### Frontend Deployment (Netlify)

1. Create account on [Netlify](https://netlify.com)
2. Connect GitHub repository
3. Configure:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `build`
4. Add environment variables (API URL)
5. Deploy

### Alternative: Vercel

Follow similar steps for your preferred hosting platform.

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:3000/api/health

# Get all students
curl http://localhost:3000/api/students

# Create student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","studentId":"TEST123","email":"test@email.com","dateOfBirth":"2000-01-01","contactNumber":"+250788999888","enrollmentDate":"2024-01-01"}'
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Fiston DUSHIMIMANA & https://github.com/hazard1070

## 🙏 Acknowledgments

- Kepler College for project inspiration
- Figma design by fiston
- Icons by Lucide React


