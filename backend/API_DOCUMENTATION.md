# Task Management API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently, the API does not require authentication. This can be added in future iterations.

## Endpoints

### Health Check

#### GET /api/health
Check if the API is running.

**Response:**
```json
{
  "status": "OK",
  "message": "API is running"
}
```

---

### Tasks

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the project",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59.000Z"
}
```

**Validation Rules:**
- `title`: Required, string, 1-200 characters
- `description`: Optional, string, max 1000 characters
- `status`: Optional, must be one of: `pending`, `in-progress`, `completed` (default: `pending`)
- `dueDate`: Required, ISO 8601 date string, must be in the future

**Success Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the project",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Response:** `400 Bad Request`
```json
{
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

---

#### GET /api/tasks
Retrieve all tasks.

**Query Parameters:** None

**Success Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete project documentation",
    "description": "Write comprehensive documentation",
    "status": "pending",
    "dueDate": "2024-12-31T23:59:59.000Z",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Review code changes",
    "status": "in-progress",
    "dueDate": "2024-12-25T12:00:00.000Z",
    "createdAt": "2024-01-14T09:00:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
]
```

**Error Response:** `500 Internal Server Error`
```json
{
  "message": "Internal Server Error"
}
```

---

#### GET /api/tasks/:id
Retrieve a specific task by ID.

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Success Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation",
  "status": "pending",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Responses:**

`400 Bad Request` - Invalid ID format
```json
{
  "errors": [
    {
      "msg": "Invalid task ID",
      "param": "id",
      "location": "params"
    }
  ]
}
```

`404 Not Found` - Task not found
```json
{
  "message": "Task not found"
}
```

---

#### PATCH /api/tasks/:id/status
Update the status of a task.

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Request Body:**
```json
{
  "status": "in-progress"
}
```

**Validation Rules:**
- `status`: Required, must be one of: `pending`, `in-progress`, `completed`

**Success Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation",
  "status": "in-progress",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:30:00.000Z"
}
```

**Error Responses:**

`400 Bad Request` - Validation error
```json
{
  "errors": [
    {
      "msg": "Status must be one of: pending, in-progress, completed",
      "param": "status",
      "location": "body"
    }
  ]
}
```

`404 Not Found` - Task not found
```json
{
  "message": "Task not found"
}
```

---

#### PUT /api/tasks/:id
Update a task (all fields optional).

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Request Body:** (all fields optional)
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "status": "completed",
  "dueDate": "2024-12-31T23:59:59.000Z"
}
```

**Validation Rules:**
- `title`: Optional, if provided: string, 1-200 characters, cannot be empty
- `description`: Optional, if provided: string, max 1000 characters
- `status`: Optional, if provided: must be one of: `pending`, `in-progress`, `completed`
- `dueDate`: Optional, if provided: ISO 8601 date string, must be in the future

**Success Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Updated task title",
  "description": "Updated description",
  "status": "completed",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T12:00:00.000Z"
}
```

**Error Responses:**

`400 Bad Request` - Validation error
```json
{
  "errors": [
    {
      "msg": "Title cannot be empty",
      "param": "title",
      "location": "body"
    }
  ]
}
```

`404 Not Found` - Task not found
```json
{
  "message": "Task not found"
}
```

---

#### DELETE /api/tasks/:id
Delete a task.

**URL Parameters:**
- `id`: MongoDB ObjectId of the task

**Success Response:** `200 OK`
```json
{
  "message": "Task deleted successfully",
  "task": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Complete project documentation",
    "status": "pending",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }
}
```

**Error Responses:**

`400 Bad Request` - Invalid ID format
```json
{
  "errors": [
    {
      "msg": "Invalid task ID",
      "param": "id",
      "location": "params"
    }
  ]
}
```

`404 Not Found` - Task not found
```json
{
  "message": "Task not found"
}
```

---

## Error Handling

All endpoints follow consistent error handling:

1. **Validation Errors (400)**: Returned when request data fails validation
2. **Not Found (404)**: Returned when a resource doesn't exist
3. **Server Errors (500)**: Returned for unexpected server errors

Error response format:
```json
{
  "message": "Error message",
  "errors": [
    {
      "msg": "Validation error message",
      "param": "fieldName",
      "location": "body|params|query"
    }
  ]
}
```

## Status Values

The `status` field accepts the following values:
- `pending` - Task has not been started
- `in-progress` - Task is currently being worked on
- `completed` - Task has been finished

## Date Format

All dates should be provided in ISO 8601 format:
```
YYYY-MM-DDTHH:mm:ss.sssZ
```

Example: `2024-12-31T23:59:59.000Z`

## Rate Limiting

Currently, there is no rate limiting implemented. This can be added in production environments.

## CORS

The API is configured to accept requests from `http://localhost:3000` (React development server). For production, update CORS settings accordingly.

