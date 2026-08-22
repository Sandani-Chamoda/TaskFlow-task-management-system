# TaskFlow — Task Management System

A full-stack task management application for creating, viewing, updating, deleting, and organizing tasks. Built with a Next.js frontend, an Express.js REST API, and a PostgreSQL database.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Database Setup](#1-database-setup)
  - [2. Backend Setup](#2-backend-setup)
  - [3. Frontend Setup](#3-frontend-setup)
- [API Reference](#api-reference)
- [Available Scripts](#available-scripts)
- [Verification & Testing](#verification--testing)
- [Author](#author)

---

## Features

- Create, view, edit, and delete tasks (with delete confirmation)
- Filter tasks by status: **Pending**, **In Progress**, **Completed**
- Optional task descriptions and due dates
- Task statistics dashboard
- Responsive UI with loading, error, and empty states
- Backend and database health checks

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Tooling | Git, GitHub, ESLint, Nodemon |

## Project Structure

```text
zentric-innovation-task-management-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   └── taskModel.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   └── types/
│   ├── package.json
│   └── .env.local
│
└── README.md
```

## Prerequisites

Make sure the following are installed before you begin:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- [PostgreSQL](https://www.postgresql.org/)

## Getting Started

### 1. Database Setup

Create the database:

```sql
CREATE DATABASE task_manager;
```

Connect to it:

```sql
\c task_manager
```

Create the `tasks` table:

```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    due_date DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK (status IN ('Pending', 'In Progress', 'Completed'))
);
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=your_database_password
```

Start the server:

```bash
npm run dev
```

The API will run at **http://localhost:5000**.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The app will run at **http://localhost:3000**.

## API Reference

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/health/database` | Check database connection |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

**Example request body** (`POST /api/tasks`):

```json
{
  "title": "Complete project",
  "description": "Finish the Task Management System",
  "status": "In Progress",
  "dueDate": "2026-09-10"
}
```

## Available Scripts

**Backend** (`/backend`)

```bash
npm run dev     # Start with hot-reload (nodemon)
npm start       # Start in production mode
```

**Frontend** (`/frontend`)

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Verification & Testing

This application has been verified against the following checks:

- ✅ Frontend ESLint
- ✅ Frontend production build
- ✅ Backend API health check
- ✅ Database health check
- ✅ Task CRUD API testing
- ✅ End-to-end frontend testing

## Author

**Sandani Chamoda**
GitHub: [@Sandani-Chamoda](https://github.com/Sandani-Chamoda)