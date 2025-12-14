# Unit Testing Guide

This guide explains how to create and run unit tests for the Task Management API.

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests with coverage report:
```bash
npm test -- --coverage
```

### Run tests in watch mode (auto-rerun on file changes):
```bash
npm test -- --watch
```

### Run a specific test file:
```bash
npm test -- tests/tasks.test.js
```

## Test Structure

Tests are located in the `backend/tests/` directory. The test file uses:
- **Jest** - Testing framework
- **Supertest** - HTTP assertion library for testing Express routes

## Test File Structure

```javascript
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const Task = require('../models/Task');

describe('Task API', () => {
  // Setup: runs once before all tests
  beforeAll(async () => {
    // Connect to test database
  });

  // Cleanup: runs once after all tests
  afterAll(async () => {
    // Close database connection
  });

  // Setup: runs before each test
  beforeEach(async () => {
    // Clear test data
  });

  // Your test cases go here
  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      // Test implementation
    });
  });
});
```

## How to Write a Test Case

### Basic Test Case Structure

```javascript
it('should do something', async () => {
  // 1. Arrange: Set up test data
  const taskData = {
    title: 'Test Task',
    dueDate: new Date(Date.now() + 86400000).toISOString()
  };

  // 2. Act: Perform the action
  const response = await request(app)
    .post('/api/tasks')
    .send(taskData)
    .expect(201); // Expected status code

  // 3. Assert: Verify the result
  expect(response.body).toHaveProperty('_id');
  expect(response.body.title).toBe(taskData.title);
});
```

## Example Test Cases

### 1. Testing Successful Creation

```javascript
it('should create a task with all fields', async () => {
  const taskData = {
    title: 'Complete project',
    description: 'Finish the task management system',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 86400000).toISOString()
  };

  const response = await request(app)
    .post('/api/tasks')
    .send(taskData)
    .expect(201);

  expect(response.body.title).toBe(taskData.title);
  expect(response.body.description).toBe(taskData.description);
  expect(response.body.status).toBe(taskData.status);
  expect(response.body).toHaveProperty('createdAt');
  expect(response.body).toHaveProperty('updatedAt');
});
```

### 2. Testing Validation Errors

```javascript
it('should return 400 if title exceeds 200 characters', async () => {
  const taskData = {
    title: 'A'.repeat(201), // 201 characters
    dueDate: new Date(Date.now() + 86400000).toISOString()
  };

  const response = await request(app)
    .post('/api/tasks')
    .send(taskData)
    .expect(400);

  expect(response.body.errors).toBeDefined();
  expect(response.body.errors[0].msg).toContain('200 characters');
});
```

### 3. Testing Edge Cases

```javascript
it('should handle empty description', async () => {
  const taskData = {
    title: 'Task without description',
    description: '',
    dueDate: new Date(Date.now() + 86400000).toISOString()
  };

  const response = await request(app)
    .post('/api/tasks')
    .send(taskData)
    .expect(201);

  expect(response.body.description).toBe('');
});
```

### 4. Testing Status Updates

```javascript
it('should update status through all valid states', async () => {
  const task = await Task.create({
    title: 'Test Task',
    dueDate: new Date(Date.now() + 86400000),
    status: 'pending'
  });

  // Test pending -> in-progress
  let response = await request(app)
    .patch(`/api/tasks/${task._id}/status`)
    .send({ status: 'in-progress' })
    .expect(200);
  expect(response.body.status).toBe('in-progress');

  // Test in-progress -> completed
  response = await request(app)
    .patch(`/api/tasks/${task._id}/status`)
    .send({ status: 'completed' })
    .expect(200);
  expect(response.body.status).toBe('completed');
});
```

### 5. Testing Partial Updates

```javascript
it('should update only provided fields', async () => {
  const task = await Task.create({
    title: 'Original Title',
    description: 'Original Description',
    dueDate: new Date(Date.now() + 86400000),
    status: 'pending'
  });

  const response = await request(app)
    .put(`/api/tasks/${task._id}`)
    .send({ title: 'Updated Title Only' })
    .expect(200);

  expect(response.body.title).toBe('Updated Title Only');
  expect(response.body.description).toBe('Original Description'); // Unchanged
  expect(response.body.status).toBe('pending'); // Unchanged
});
```

## Common Jest Matchers

- `expect(value).toBe(expected)` - Exact equality (===)
- `expect(value).toEqual(expected)` - Deep equality
- `expect(value).toHaveProperty(prop)` - Check if object has property
- `expect(value).toBeDefined()` - Check if value is defined
- `expect(value).toBeNull()` - Check if value is null
- `expect(array).toHaveLength(n)` - Check array length
- `expect(string).toContain(substring)` - Check if string contains substring
- `expect(value).toBeGreaterThan(n)` - Check if number is greater

## Testing Best Practices

1. **One assertion per test** (when possible) - Makes it clear what failed
2. **Descriptive test names** - Use "should [expected behavior] when [condition]"
3. **Arrange-Act-Assert pattern** - Structure tests clearly
4. **Test edge cases** - Empty strings, null values, boundary conditions
5. **Test error cases** - Invalid input, missing fields, wrong types
6. **Clean up test data** - Use `beforeEach` to clear data between tests
7. **Use meaningful test data** - Make it clear what you're testing

## Adding New Test Cases

To add a new test case to the existing test file:

1. Open `backend/tests/tasks.test.js`
2. Find the appropriate `describe` block (e.g., `describe('POST /api/tasks', ...)`)
3. Add a new `it()` block:

```javascript
it('should handle your specific case', async () => {
  // Your test code here
});
```

## Test Database

Tests use a separate test database (`taskmanagement_test`) to avoid affecting development data. The test database is automatically cleaned:
- Before each test: All tasks are deleted
- After all tests: The database is dropped and connection is closed

## Troubleshooting

### Tests fail with connection error
- Make sure MongoDB is running
- Check that the connection string in the test file is correct

### Tests are slow
- Consider using an in-memory MongoDB for faster tests
- Use `--runInBand` flag to run tests serially if there are race conditions

### Coverage is low
- Add tests for error cases
- Test edge cases and boundary conditions
- Test all code paths in your routes

