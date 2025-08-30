# 🎓 School Management System

A comprehensive School Management System built with React + Vite frontend and Node.js + Express + MongoDB backend. Features role-based dashboards for Admin, Instructor, and Student users with modern UI/UX and smooth animations.

## ✨ Features

### 🔐 Role-Based Access Control
- **Admin**: Complete system control
  - User management (create, edit, delete)
  - Student admissions and auto-account creation
  - Instructor account creation
  - System analytics and reporting
  - Contact message management

- **Instructor**: Course and student management
  - Create and manage courses
  - Student enrollment and tracking
  - Assignment creation and grading
  - Access to contact messages
  - Dashboard with course statistics

- **Student**: Learning and submission portal
  - View enrolled courses and materials
  - Submit assignments and projects
  - Track grades and progress
  - Send queries via contact system
  - Personal dashboard with deadlines

### 🎨 Modern UI/UX
- Clean, responsive design with TailwindCSS
- Smooth animations with Framer Motion
- Role-based navigation and dashboards
- Interactive charts and statistics
- Mobile-friendly interface

### 🔧 Technical Features
- JWT-based authentication
- File upload capabilities
- Real-time data updates
- RESTful API architecture
- MongoDB data persistence
- Contact message system

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Install All Dependencies**
   ```bash
   npm run install-deps
   ```

2. **Environment Setup**
   ```bash
   # In server directory, the .env file is already configured
   # Update MongoDB URI if needed
   ```

3. **Seed Database with Demo Data**
   ```bash
   npm run seed
   ```

4. **Start Development Servers (Both Client & Server)**
   ```bash
   npm run dev
   ```

   Or start them separately:
   ```bash
   # Terminal 1: Start backend
   npm run server

   # Terminal 2: Start frontend
   npm run client
   ```

5. **Access the Application**
   - Frontend: http://localhost:5173 (or http://localhost:5174)
   - Backend API: http://localhost:5001

## 🔑 Demo Credentials

After running the seed script, use these credentials to login:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | admin123 |
| Instructor | instructor@school.com | instructor123 |
| Student | student@school.com | student123 |

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Heroicons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

**Built with ❤️ for modern education management**

## 📁 Project Structure

```
school-management-system/
├── client/                       # Frontend React application
│   ├── src/                      # React source code
│   │   ├── components/           # Reusable UI components
│   │   ├── pages/               # Page components
│   │   ├── context/             # React Context providers
│   │   └── utils/               # Utility functions & API calls
│   ├── public/                  # Static assets
│   ├── package.json             # Frontend dependencies
│   └── vite.config.js          # Vite configuration
├── server/                      # Backend Node.js application
│   ├── models/                  # MongoDB schemas
│   ├── routes/                  # API routes
│   ├── middleware/              # Express middleware
│   ├── controllers/             # Route controllers
│   ├── server.js               # Main server file
│   ├── seed.js                 # Database seeding script
│   └── package.json            # Backend dependencies
├── .github/                     # GitHub configuration
│   └── copilot-instructions.md # Copilot instructions
├── package.json                # Root package.json (dev scripts)
└── README.md                   # This file
```+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
