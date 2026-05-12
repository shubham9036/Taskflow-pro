# TaskFlow Pro – Collaborative Project Management System

TaskFlow Pro is a full-stack, production-ready web application designed for teams to create projects, assign tasks, track progress, and manage workflows with role-based access control (Admin/Member). It functions as a lightweight alternative to Jira or Trello.

## Features

*   **Authentication & Authorization:** Secure JWT-based authentication with bcrypt password hashing. Role-Based Access Control (RBAC) supporting `ADMIN` and `MEMBER` roles.
*   **Project Management:** Admins can create, update, and manage projects. Members can view projects they are assigned to.
*   **Kanban Task Board:** Interactive task board categorized by status (TODO, IN PROGRESS, REVIEW, COMPLETED).
*   **Task Management:** Create tasks, assign priorities (Low, Medium, High, Urgent), set deadlines, and manage state.
*   **Interactive Dashboard:** Visual analytics using Recharts to display project stats, task completion rates, and team performance.
*   **Responsive UI:** Clean, modern, and mobile-friendly interface built with Tailwind CSS.

## Tech Stack

**Frontend:**
*   React.js (Vite)
*   Tailwind CSS
*   React Router DOM
*   Axios
*   Context API (State Management)
*   Recharts

**Backend:**
*   Node.js
*   Express.js
*   MongoDB Atlas (Mongoose)
*   JWT Authentication
*   Helmet & CORS for Security

## Folder Structure

```
taskflow-pro/
├── client/                 # Frontend React Application (Vite)
│   ├── src/
│   │   ├── api/            # Axios instance configuration
│   │   ├── context/        # React Context (AuthContext)
│   │   ├── layouts/        # Shared Layouts (MainLayout with Sidebar)
│   │   ├── pages/          # React Pages (Login, Dashboard, Projects, ProjectDetails)
│   │   ├── App.jsx         # Main App component with Routing
│   │   └── main.jsx        # Entry point
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   └── package.json        
├── server/                 # Backend Node.js/Express Application
│   ├── config/             # DB connection
│   ├── controllers/        # Route logic (Auth, Projects, Tasks, Dashboard)
│   ├── middleware/         # Custom Middlewares (authMiddleware)
│   ├── models/             # Mongoose Schemas (User, Project, Task)
│   ├── routes/             # API routes definition
│   ├── app.js              # Express app initialization
│   ├── server.js           # Server entry point
│   └── package.json
├── package.json            # Root configuration for easy deployment
└── README.md
```

## Installation and Setup

### Prerequisites

*   Node.js (v18+)
*   MongoDB Database (Local or Atlas)

### Local Development

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies:**
    From the root directory, install all necessary packages for both server and client:
    ```bash
    npm run build
    ```

3.  **Environment Variables:**
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_key
    NODE_ENV=development
    ```

    Create a `.env` file in the `client` directory (optional, for local frontend dev):
    ```env
    VITE_API_URL=http://localhost:5000/api
    ```

4.  **Run the application locally:**
    You can run both client and server in development mode using:
    ```bash
    npm run dev
    ```

## Deployment Steps (Railway)

TaskFlow Pro is configured for seamless deployment on Railway.

1.  **Create a New Project on Railway:** Choose "Deploy from GitHub repo".
2.  **Add Environment Variables:** In the Railway dashboard for your service, add the necessary environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`).
3.  **Build & Start Commands:** 
    Railway will automatically detect the root `package.json`. 
    *   **Build Command:** `npm run build`
    *   **Start Command:** `npm start`
4.  **Serve:** The Node.js backend is configured to statically serve the React frontend build when `NODE_ENV=production`. Railway will handle the routing and serve your full-stack app on a single port!

## API Documentation

### Auth
*   `POST /api/auth/signup` - Register a new user
*   `POST /api/auth/login` - Authenticate user & get token
*   `GET /api/auth/me` - Get current user profile

### Projects
*   `GET /api/projects` - Get all projects (Admins see all, Members see assigned)
*   `GET /api/projects/:id` - Get specific project details
*   `POST /api/projects` - Create a project (Admin only)
*   `PUT /api/projects/:id` - Update a project (Admin only)
*   `DELETE /api/projects/:id` - Delete a project (Admin only)

### Tasks
*   `GET /api/tasks/project/:projectId` - Get tasks for a specific project
*   `POST /api/tasks` - Create a task (Admin only)
*   `PUT /api/tasks/:id` - Update task status/details
*   `DELETE /api/tasks/:id` - Delete a task (Admin only)

### Dashboard
*   `GET /api/dashboard/stats` - Retrieve aggregate statistics for the dashboard
