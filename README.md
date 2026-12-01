# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.






# ProjectHub - Real-Time Project Management Application

A MERN Stack project management application that allows multiple users
to collaborate on projects and manage tasks in real time.

## Technology Stack

Frontend:
- React.js
- JavaScript
- CSS
- Axios
- React Router
- Socket.IO Client

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Socket.IO

## Features

- User registration and login
- JWT authentication
- Protected routes
- Create and manage projects
- Search projects
- Create and manage tasks
- Kanban task board
- Task assignment
- Task priority and due dates
- Real-time task updates
- Online project members
- Real-time activity feed
- Responsive interface

## Installation

### 1. Clone Repository

git clone YOUR_GITHUB_REPOSITORY_URL

cd project-management

### 2. Backend Setup

cd backend

npm install

Create a .env file using .env.example.

npm run dev

### 3. Frontend Setup

Open another terminal:

cd frontend

npm install

Create a .env file:

VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

npm run dev

### 4. Open Application

Frontend:
http://localhost:5173

Backend:
http://localhost:5000

## API Endpoints

Authentication:
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me

Projects:
GET /api/projects
POST /api/projects
GET /api/projects/:id
PUT /api/projects/:id
DELETE /api/projects/:id
GET /api/projects/search?search=name
POST /api/projects/:id/members

Tasks:
GET /api/projects/:projectId/tasks
POST /api/projects/:projectId/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

Activities:
GET /api/activities/:projectId

## Real-Time Events

Socket.IO events:

joinProject
leaveProject
taskCreated
taskUpdated
taskDeleted
newActivity
onlineUsers
projectUpdated
projectDeleted
memberAdded

## Database Collections

- Users
- Projects
- Tasks
- Activities

## Authentication

JWT-based authentication is used to protect
private API endpoints and Socket.IO connections.

## License

MIT
