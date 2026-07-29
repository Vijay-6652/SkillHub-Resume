# 🚀 SkillHub Resume Builder

> A full-stack web application that enables users to create professional resumes using customizable templates, preview them in real time, and export them as PDF documents.

---

# 📖 Overview

SkillHub Resume Builder is a full-stack web application that simplifies resume creation through professionally designed templates, live previews, user authentication, and PDF export.

The project helps students and job seekers quickly create resumes without manually formatting documents.

---

# ❗ Problem Statement

Creating a professional resume is often difficult for students and fresh graduates because of:

* Poor formatting knowledge
* Time-consuming manual editing
* Limited free resume builders
* Lack of professional templates

---

# 💡 Solution

SkillHub provides:

* Secure user registration and login
* Resume management
* Professional resume templates
* Live preview
* PDF generation
* Resume storage using MongoDB

---

# ✨ Key Features

## 👤 User Features

* User Registration
* User Login
* Resume Creation
* Resume Editing
* Live Resume Preview
* Resume Download as PDF

## 📄 Resume Features

* Multiple Resume Templates
* Dynamic Resume Sections
* Professional Formatting
* PDF Export

## 🔐 Authentication Features

* User Registration
* Login Authentication
* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes

## ⚙ Technical Features

* React Frontend
* Express REST API
* MongoDB Database
* PDFKit PDF Generation

## 🛡 Security Features

* Password Hashing
* JWT Authentication
* Protected APIs
* CORS Support

---

# 🛠 Technology Stack

| Technology | Purpose               | Where Used   |
| ---------- | --------------------- | ------------ |
| React      | Frontend UI           | Client       |
| JavaScript | Programming Language  | Full Project |
| Node.js    | Runtime               | Backend      |
| Express.js | REST API              | Backend      |
| MongoDB    | Database              | Backend      |
| Mongoose   | MongoDB ODM           | Backend      |
| JWT        | Authentication        | Backend      |
| bcrypt     | Password Hashing      | Backend      |
| PDFKit     | Resume PDF Generation | Backend      |
| Axios      | API Requests          | Frontend     |

---

# 🏗 Project Architecture

```
             React Frontend
                    │
                    │ REST API
                    ▼
            Express.js Backend
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
    MongoDB Database       PDFKit Generator
                    │
                    ▼
             Download Resume
```

---

# 📁 Folder Structure

```text
SkillHub/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── templates/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

> Folder structure summarized from the uploaded project.

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/skillhub-resume.git
```

```bash
cd skillhub-resume
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd server
npm install
```

---

## Start Backend

```bash
npm start
```

---

## Start Frontend

```bash
npm start
```

---

# 🌐 Environment Variables

The current source code does **not** appear to use environment variables consistently.

Recommended:

| Variable   | Required | Description        |
| ---------- | -------- | ------------------ |
| MONGO_URI  | Yes      | MongoDB Connection |
| JWT_SECRET | Yes      | JWT Secret         |
| PORT       | No       | Backend Port       |

---

# 🗄 Database Design

## User

* Name
* Email
* Password (Hashed)

---

## Resume

* Personal Details
* Education
* Skills
* Experience
* Projects
* Certifications

---

Relationship

```
One User
    │
    └────────► Multiple Resumes
```

---

# 🌐 API Endpoints

| Method | Endpoint      | Authentication | Description         |
| ------ | ------------- | -------------- | ------------------- |
| POST   | /register     | No             | Register User       |
| POST   | /login        | No             | Login User          |
| POST   | /resume       | Yes            | Save Resume         |
| GET    | /resume       | Yes            | Get Resume          |
| POST   | /generate-pdf | Yes            | Generate Resume PDF |

---

# 🔐 Authentication Flow

```
Register
      │
      ▼
Password Hashing
      │
      ▼
Store User in MongoDB
      │
      ▼
Login
      │
      ▼
JWT Token Generated
      │
      ▼
Protected API Access
```

---

# 📄 Resume Builder Workflow

```
User Registration
        │
        ▼
Login
        │
        ▼
Choose Resume Template
        │
        ▼
Enter Resume Details
        │
        ▼
Live Preview
        │
        ▼
Generate PDF
        │
        ▼
Download Resume
```

---

# 📸 Screenshots

```text
images/
│── home.png
│── login.png
│── register.png
│── template-selection.png
│── resume-builder.png
│── live-preview.png
└── pdf-download.png
```

---

# 📦 Project Modules

### Authentication Module

Handles secure user registration and login using JWT authentication.

---

### Resume Builder

Allows users to create resumes dynamically.

---

### Template Module

Supports multiple resume templates (Classic, Modern, Creative).

---

### PDF Module

Generates downloadable PDF resumes using PDFKit.

---

### Database Module

Stores users and resume information in MongoDB.

---

# 🔒 Security

Implemented features include:

* Password hashing with bcrypt
* JWT-based authentication
* Protected API routes
* CORS configuration

---

# ⚡ Performance

* React component-based architecture
* REST API communication
* Efficient MongoDB document storage
* Dynamic PDF generation

---

# 🚧 Challenges Faced

* Designing multiple resume templates
* Dynamic PDF generation
* Managing user authentication
* Keeping frontend and backend synchronized

---

# 📚 Lessons Learned

* MERN Stack Development
* REST API Design
* MongoDB Integration
* JWT Authentication
* React Component Architecture
* PDF Generation

---

# 🔮 Future Scope

## Planned Improvements

* AI Resume Suggestions *(Planned in presentation, not verified in source code)*
* ATS Score Analysis
* Resume Keyword Optimization
* Additional Resume Templates
* Mobile Responsive Improvements
* Enhanced Security
* Resume Sharing

---

# 📊 Code vs PPT Comparison

| Feature             | PPT            | Source Code | Status       |
| ------------------- | -------------- | ----------- | ------------ |
| User Authentication | ✅              | ✅           | Implemented  |
| Resume Builder      | ✅              | ✅           | Implemented  |
| MongoDB             | ✅              | ✅           | Implemented  |
| PDF Export          | ✅              | ✅           | Implemented  |
| Multiple Templates  | ✅              | ✅           | Implemented  |
| AI Integration      | ✅ Future Scope | ❌           | Planned only |
| ATS Optimization    | Mentioned      | ❌           | Planned only |
| Collaboration Tools | Mentioned      | ❌           | Planned only |

---


---

# 📄 License

This project is licensed under the **MIT License**.

---

⭐ If you found this project helpful, consider giving it a **Star** on GitHub!
