# Task Management System

A full-stack task management application built for HMCTS caseworkers to efficiently manage their tasks.

## Features

### Backend API
- ✅ Create tasks with title, description (optional), status, and due date/time
- ✅ Retrieve all tasks
- ✅ Retrieve a task by ID
- ✅ Update task status
- ✅ Update task details
- ✅ Delete tasks
- ✅ Comprehensive validation and error handling
- ✅ Unit tests with Jest
- ✅ MongoDB database integration

### Frontend Application
- ✅ Create, view, update, and delete tasks
- ✅ User-friendly interface with modern design
- ✅ Task organization by status (Pending, In Progress, Completed)
- ✅ Real-time status updates
- ✅ Overdue task highlighting
- ✅ Responsive design

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Jest** - Testing framework
- **Supertest** - HTTP assertion library
- **Express Validator** - Input validation

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd "Software Developer Challenge"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start MongoDB

Make sure MongoDB is running on your system. If installed locally:

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
# or
mongod
```

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

### Start Frontend Application

```bash
cd frontend
npm start
```

The frontend application will start on `http://localhost:3000` and automatically open in your browser.

## Running Tests

### Backend Tests

```bash
cd backend
npm test
```

To run tests with coverage:

```bash
npm test -- --coverage
```

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Health Check
- **GET** `/api/health`
- Returns API status

#### Create Task
- **POST** `/api/tasks`
- **Request Body:**
  ```json
  {
    "title": "Task title (required, max 200 chars)",
    "description": "Task description (optional, max 1000 chars)",
    "status": "pending|in-progress|completed (optional, default: pending)",
    "dueDate": "2024-12-31T23:59:59.000Z (required, ISO 8601 format, must be future date)"
  }
  ```
- **Response:** 201 Created with task object

#### Get All Tasks
- **GET** `/api/tasks`
- **Response:** 200 OK with array of tasks

#### Get Task by ID
- **GET** `/api/tasks/:id`
- **Response:** 200 OK with task object or 404 Not Found

#### Update Task Status
- **PATCH** `/api/tasks/:id/status`
- **Request Body:**
  ```json
  {
    "status": "pending|in-progress|completed"
  }
  ```
- **Response:** 200 OK with updated task object

#### Update Task
- **PUT** `/api/tasks/:id`
- **Request Body:** (all fields optional)
  ```json
  {
    "title": "Updated title",
    "description": "Updated description",
    "status": "completed",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }
  ```
- **Response:** 200 OK with updated task object

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Response:** 200 OK with deletion confirmation

### Error Responses

All endpoints may return the following error responses:

- **400 Bad Request** - Validation errors
  ```json
  {
    "errors": [
      {
        "msg": "Error message",
        "param": "fieldName",
        "location": "body"
      }
    ]
  }
  ```

- **404 Not Found** - Resource not found
  ```json
  {
    "message": "Task not found"
  }
  ```

- **500 Internal Server Error** - Server errors
  ```json
  {
    "message": "Error message"
  }
  ```

## Project Structure

```
Software Developer Challenge/
├── backend/
│   ├── models/
│   │   └── Task.js          # Task model/schema
│   ├── routes/
│   │   └── tasks.js         # Task routes
│   ├── tests/
│   │   └── tasks.test.js    # Unit tests
│   ├── server.js            # Express server
│   ├── package.json
│   └── jest.config.js       # Jest configuration
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.js      # Task list component
│   │   │   ├── TaskCard.js      # Individual task card
│   │   │   ├── TaskForm.js      # Task form component
│   │   │   └── TaskModal.js     # Modal wrapper
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Global styles
│   └── package.json
│
└── README.md
```

## Task Model

```javascript
{
  _id: ObjectId,
  title: String (required, max 200 chars),
  description: String (optional, max 1000 chars),
  status: String (required, enum: ['pending', 'in-progress', 'completed']),
  dueDate: Date (required),
  createdAt: Date,
  updatedAt: Date
}
```

## Validation Rules

### Task Creation/Update
- **Title**: Required, 1-200 characters
- **Description**: Optional, max 1000 characters
- **Status**: Must be one of: `pending`, `in-progress`, `completed`
- **Due Date**: Required, must be a valid ISO 8601 date, cannot be in the past

## Development

### Backend Development
- Uses `nodemon` for auto-reloading during development
- Run `npm run dev` to start development server

### Frontend Development
- Uses Create React App
- Hot reloading enabled
- Proxy configured to backend API

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)

### Frontend
- `REACT_APP_API_URL` - Backend API URL (optional, defaults to http://localhost:5000/api)

## Future Enhancements

Potential improvements for future iterations:
- User authentication and authorization
- Task filtering and sorting
- Task search functionality
- Task categories/tags
- Task priorities
- Email notifications for due tasks
- Task assignment to multiple users
- Task comments and activity log
- Export tasks to CSV/PDF
- Dark mode theme

## License

This project is created for the DTS Developer Technical Test.

## Author

Developed as part of the HMCTS technical assessment.

