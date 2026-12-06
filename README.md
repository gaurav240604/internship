
# Task Manager Backend API

A RESTful backend service built using Node.js and Express.js.
The application provides APIs to create, retrieve, update,
and delete tasks using an SQLite database.

## Features

- Health-check endpoint
- Environment configuration using dotenv
- Create new tasks
- Retrieve all tasks
- Retrieve task by ID
- Update existing tasks
- Delete tasks
- SQLite database integration
- Input validation
- Centralized error handling
- RESTful API architecture

## Technologies Used

- Node.js
- Express.js
- SQLite
- better-sqlite3
- dotenv
- Nodemon

## Project Structure

task-manager-api/
|
|-- src/
|   |-- config/
|   |   |-- database.js
|   |
|   |-- controllers/
|   |   |-- taskController.js
|   |
|   |-- middleware/
|   |   |-- errorHandler.js
|   |
|   |-- routes/
|   |   |-- taskRoutes.js
|   |
|   |-- app.js
|
|-- server.js
|-- .env
|-- .env.example
|-- .gitignore
|-- package.json
|-- README.md

## Requirements

- Node.js 20 or later
- npm
- VS Code

## Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Navigate into the project

cd task-manager-api

### 3. Install dependencies

npm install

### 4. Configure environment variables

Create a .env file using .env.example.

### 5. Start the development server

npm run dev

### 6. Start in production mode

npm start

## Server

http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /health | Health check |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## API Request Examples

### Create Task

POST /api/tasks

Request Body:

{
  "title": "Complete Backend Project",
  "description": "Build a Node.js backend service"
}

### Update Task

PATCH /api/tasks/1

Request Body:

{
  "completed": true
}

### Health Check

GET /health

Successful Response:

{
  "status": "healthy",
  "application": "Task Manager API",
  "version": "1.0.0",
  "database": "connected"
}

## Database

SQLite is used to store task records.
The database and tasks table are created automatically
when the application starts.

## License

MIT License
