# TechBridge Task Management API

## Project Overview

The TechBridge Task Management API is a RESTful backend built with Node.js and Express.js. It allows the frontend dashboard to retrieve tasks, view individual task details, and update task statuses.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON

## API Base URL

`http://localhost:3000`

## API Endpoints

### 1. Get All Tasks

- **Method:** GET
- **Endpoint:** `/api/tasks`
- **Description:** Retrieves all internship tasks.

### 2. Get a Single Task

- **Method:** GET
- **Endpoint:** `/api/tasks/:id`
- **Description:** Retrieves a specific task using its ID.

### 3. Update Task Status

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- **Description:** Updates the status of a specific task.

**Example request body:**

```json
{
  "status": "completed"
}
```

**Accepted statuses:**
- `completed`
- `in progress`
- `not started`

## Running the Project

1. Open the backend folder in your terminal.
2. Run `npm install`.
3. Run `node server.js`.
4. Open the frontend dashboard using Live Server.

## Project Structure

- `server.js` — Express server and API routes.
- `data/tasks.json` — Stores task information.
- `package.json` — Project dependencies and configuration.

## Developer

Marvellous Rufus  
TechBridge Web Development Internship — Task 7