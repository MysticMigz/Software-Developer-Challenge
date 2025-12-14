# Quick Test Guide

## How to Run Tests

### 1. Install Dependencies (if not already done)
```bash
npm install
```

### 2. Make sure MongoDB is running
The tests need MongoDB to be running. Start it with:
```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### 3. Run All Tests
```bash
npm test
```

### 4. Run Tests with Coverage Report
```bash
npm test -- --coverage
```

This will show you:
- Which lines of code are covered by tests
- Percentage of code coverage
- Uncovered lines

## Example Test Output

When you run `npm test`, you'll see output like:

```
 PASS  tests/tasks.test.js
  Task API
    POST /api/tasks
      ✓ should create a new task (45ms)
      ✓ should return 400 if title is missing (12ms)
      ✓ should return 400 if due date is missing (8ms)
      ...
    GET /api/tasks
      ✓ should get all tasks (23ms)
      ✓ should return empty array if no tasks exist (5ms)
    ...

Test Suites: 1 passed, 1 total
Tests:       20 passed, 20 total
Snapshots:   0 total
Time:        2.345 s
```

## Adding a New Test Case

Here's a simple example of adding a new test:

```javascript
// In backend/tests/tasks.test.js

describe('POST /api/tasks', () => {
  // ... existing tests ...

  it('should create task with optional description', async () => {
    // Arrange: Set up test data
    const taskData = {
      title: 'Task without description',
      dueDate: new Date(Date.now() + 86400000).toISOString()
    };

    // Act: Make the API call
    const response = await request(app)
      .post('/api/tasks')
      .send(taskData)
      .expect(201);

    // Assert: Check the result
    expect(response.body.title).toBe(taskData.title);
    expect(response.body.description).toBeUndefined();
  });
});
```

## Test Structure Explained

Each test follows this pattern:

1. **Arrange** - Set up the test data
2. **Act** - Make the API request
3. **Assert** - Verify the response

## Common Commands

```bash
# Run tests once
npm test

# Run tests and watch for changes
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run a specific test file
npm test -- tests/tasks.test.js

# Run tests matching a pattern
npm test -- --testNamePattern="should create"
```

## What Gets Tested?

The test suite covers:
- ✅ Creating tasks (success and validation errors)
- ✅ Getting all tasks
- ✅ Getting a task by ID
- ✅ Updating task status
- ✅ Updating task details
- ✅ Deleting tasks
- ✅ Error handling (404, 400, etc.)
- ✅ Input validation
- ✅ Edge cases

## Troubleshooting

**Problem:** Tests fail with "MongoDB connection error"
- **Solution:** Make sure MongoDB is running

**Problem:** Tests are slow
- **Solution:** This is normal for integration tests. They test the full API including database operations.

**Problem:** Coverage is low
- **Solution:** Add more test cases for edge cases and error scenarios

