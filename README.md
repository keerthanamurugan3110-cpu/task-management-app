# Task Management Application

## Project Overview

The Task Management Application is a full-stack web application developed to help users create, manage, update, track and delete their daily tasks.

It provides user registration and login, secure authentication, task management and a responsive dashboard.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- REST API

### Database
- TiDB Cloud
- MySQL2

### Authentication
- JSON Web Token (JWT)
- bcryptjs

### Deployment and Version Control
- GitHub
- Vercel

## Main Features

1. User Registration and Login
2. Secure Password Hashing
3. JWT Authentication and Authorization
4. Create New Tasks
5. View All Tasks
6. Update Existing Tasks
7. Delete Tasks
8. Task Status Management:
   - Pending
   - In Progress
   - Completed
9. Task Priority:
   - Low
   - Medium
   - High
10. Due Date Management
11. Search and Filter Tasks
12. Dashboard Statistics
13. Responsive User Interface

## Application Architecture

The application follows a three-tier architecture.

**Frontend:** HTML, CSS and JavaScript provide the user interface.

**Backend:** Node.js and Express.js handle API requests, authentication and task operations.

**Database:** TiDB Cloud stores user details and task information.

Application workflow:

Frontend → Express Backend API → TiDB Cloud Database

## Database Structure

### Users Table

Stores registered user information.

- id
- name
- email
- password_hash
- created_at

### Tasks Table

Stores tasks associated with individual users.

- id
- user_id
- title
- description
- status
- priority
- due_date
- created_at
- updated_at

Each task is associated with its owner using user_id.

## Project Folder Structure

```text
task-management-app/
│
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── dashboard.html
│   ├── style.css
│   ├── auth.js
│   └── dashboard.js
│
└── backend/
    ├── config/
    │   └── db.js
    ├── middleware/
    │   └── auth.js
    ├── routers/
    │   ├── authRoutes.js
    │   └── taskRoutes.js
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── server.js
    └── test-db.js
```

## How to Run the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/keerthanamurugan3110-cpu/task-management-app.git
```

### 2. Install Backend Dependencies

```bash
cd task-management-app/backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
TIDB_HOST=your_tidb_host
TIDB_PORT=4000
TIDB_USER=your_tidb_username
TIDB_PASSWORD=your_tidb_password
TIDB_DATABASE=task_management
TIDB_ENABLE_SSL=true
JWT_SECRET=your_random_jwt_secret
```

Replace the placeholder values with your own database credentials and a secure JWT secret.

### 4. Start the Backend

```bash
npm run dev
```

The backend runs locally at:

```text
http://localhost:5000
```

### 5. Start the Frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## API Endpoints

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login an existing user |

### Task APIs

All task APIs require JWT authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | View all tasks |
| GET | /api/tasks/:id | View one task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes require a valid authentication token.
- Users can access only their own tasks.
- Database credentials are maintained using environment variables.
- Sensitive configuration files are excluded from GitHub using `.gitignore`.

## Deployment

The application is deployed using Vercel.

- Backend: Node.js and Express.js deployed separately.
- Frontend: HTML, CSS and JavaScript deployed separately.
- Database: TiDB Cloud.

## Expected Outcome

This project demonstrates full-stack web development, REST API integration, user authentication, database connectivity, CRUD operations and application deployment.

## Live Application

- Frontend: https://keerthana-task-manager-frontend.vercel.app/
- Dashboard: https://keerthana-task-manager-frontend.vercel.app/dashboard.html
- Backend: https://task-management-app-lake-five.vercel.app/

## GitHub Repository

https://github.com/keerthanamurugan3110-cpu/task-management-app

## Author

**KEERTHANA K M**

BE Computer Science and Engineering  
Government Engineering College, Bargur  
