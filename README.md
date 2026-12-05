# 🎓 Smart Student Learning & Placement Management System

A full-stack web application developed using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** to simplify student learning, academic progress tracking, assessments, and placement management through a centralized platform.

The system provides separate interfaces for **Students** and **Trainers**, with features for course management, study materials, online assessments, performance tracking, certificates, and job opportunities.

---

## 📌 Project Overview

The **Smart Student Learning & Placement Management System** connects students and trainers through a single platform.

Students can explore courses, access learning materials, attend online assessments, monitor their learning progress, download eligible certificates, and explore placement opportunities.

Trainers can create and manage courses, upload study materials, prepare MCQ assessments, review student submissions, and monitor student performance.

---

## ✨ Key Features

### 👨‍🎓 Student Module

- Secure student registration and login
- Personalized student dashboard
- Browse available courses
- Resume learning from previous progress
- Track course completion percentage
- Access PDF study materials
- Attend online MCQ assessments
- View assessment scores and reports
- Download eligible course completion certificates
- Explore job and placement opportunities

### 👨‍🏫 Trainer Module

- Secure trainer login
- Trainer dashboard
- Create and manage courses
- Upload learning materials and PDF notes
- Create dynamic MCQ assessments
- Manage previously created assessments
- View student assessment attempts
- Monitor student scores and performance

### 📝 Assessment Module

- Dynamic multiple-choice questions
- Four options for each question
- Automatic answer evaluation
- Instant score calculation
- Percentage calculation
- Assessment result reports
- Student attempt tracking

### 📈 Progress Tracking

- Monitor course completion percentage
- Resume previously started courses
- Identify completed courses
- Track individual learning progress

### 🏆 Certificate Module

- Course completion eligibility verification
- Automatic certificate generation
- Download course completion certificates

### 💼 Placement Module

- Browse available job listings
- Explore career opportunities
- Access placement-related information

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript (ES6+), HTML5, CSS3 |
| Routing | React Router DOM |
| API Integration | Axios |
| UI Icons | React Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Development Tools | Visual Studio Code, Postman |
| Version Control | Git, GitHub |
| Deployment | Render |

---

## 📚 Modules Implemented

| Module | Functionalities |
|---|---|
| Authentication | Student and Trainer Login, Registration, JWT Authentication |
| Courses | Course Creation, Course Dashboard, Study Materials |
| Assessments | Assessment Creation, MCQ Management, Automatic Evaluation |
| Results | Score Calculation, Percentage, Submission History |
| Progress | Course Completion, Learning Progress Monitoring |
| Certificates | Eligibility Verification, Certificate Download |
| Placements | Job Listings, Placement Opportunities |

---

## 📁 Project Structure

```text
Smart-Student-Management/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── assets/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

*Note: Folder names may vary depending on the final project structure.*

---

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Prematulasi/Smart-Student-Management.git
```

```bash
cd Smart-Student-Management
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

Or, during development:

```bash
nodemon server.js
```

The backend server runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

For local development, create a `.env` file inside the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 🌐 Live Demo

**Live Application:**  
https://smart-student-learning-management-pa86.onrender.com

**Backend API:**  
https://smart-student-learning-pgi9.onrender.com

Visit the live application to explore the student and trainer modules.

---

## 🎯 Future Enhancements

- Video-based learning progress tracking
- Live online classes
- Email notifications and integration
- Student performance analytics
- Leaderboard and ranking system
- Attendance management
- Interview scheduling
- AI-based personalized learning recommendations

---

## 💡 Learning Outcomes

Through this project, I gained practical knowledge of:

- MERN Stack Application Development
- Frontend and Backend Integration
- REST API Development
- MongoDB Database Management
- JWT Authentication and Authorization
- CRUD Operations
- React Hooks and State Management
- React Router Navigation
- Assessment and Result Management
- Git and GitHub Version Control
- Responsive Web Application Development

---

## 👩‍💻 Developed By

**Dadi Prema Tulasi**

GitHub: https://github.com/Prematulasi

LinkedIn: https://www.linkedin.com/in/prema-tulasi-dadi-b3b01b34b

---

⭐ If you find this project useful, consider giving the repository a star!
