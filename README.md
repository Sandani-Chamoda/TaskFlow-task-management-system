\# TaskFlow - Task Management System



A full-stack Task Management System that allows users to create, view, update, delete, and organize tasks efficiently.



The application provides a clean and responsive user interface with real-time task management features backed by a RESTful API and PostgreSQL database.



\## Features



\- Create new tasks

\- View all tasks

\- Edit existing tasks

\- Delete tasks with confirmation

\- Filter tasks by status

\- Task statuses:

&#x20; - Pending

&#x20; - In Progress

&#x20; - Completed

\- Optional task descriptions

\- Optional due dates

\- Task statistics dashboard

\- Responsive user interface

\- Loading states

\- Error handling

\- Empty states

\- Backend API health checks

\- PostgreSQL database integration



\## Tech Stack



\### Frontend



\- Next.js

\- React

\- TypeScript

\- Tailwind CSS



\### Backend



\- Node.js

\- Express.js



\### Database



\- PostgreSQL



\### Development Tools



\- Git

\- GitHub

\- ESLint

\- Nodemon



\## Project Structure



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

│   │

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

│   │

│   ├── package.json

│   └── .env.local

│

└── README.md

Getting Started
Prerequisites

Make sure you have the following installed:

Node.js
npm
PostgreSQL
Database Setup

Create a PostgreSQL database:

CREATE DATABASE task_manager;

Connect to the database:

\c task_manager

Create the tasks table:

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
Backend Setup

Navigate to the backend:

cd backend

Install dependencies:

npm install

Create a .env file:

PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=your_database_password

Start the development server:

npm run dev

The backend will run at:

http://localhost:5000
Frontend Setup

Navigate to the frontend:

cd frontend

Install dependencies:

npm install

Create a .env.local file:

NEXT_PUBLIC_API_URL=http://localhost:5000/api

Start the frontend:

npm run dev

The frontend will run at:

http://localhost:3000
API Endpoints
Health Check
Method	Endpoint	Description
GET	/api/health	Check API status
GET	/api/health/database	Check database connection
Tasks
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
GET	/api/tasks/:id	Get a task by ID
POST	/api/tasks	Create a task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task
Example Task Request
{
  "title": "Complete project",
  "description": "Finish the Task Management System",
  "status": "In Progress",
  "dueDate": "2026-09-10"
}
Scripts
Backend
npm run dev
npm start
Frontend
npm run dev
npm run build
npm run start
npm run lint
Application Verification

The application was verified with:

Frontend ESLint
Frontend production build
Backend API health check
Database health check
Task CRUD API testing
End-to-end frontend testing
Author

Sandani Chamoda

GitHub: https://github.com/Sandani-Chamoda

