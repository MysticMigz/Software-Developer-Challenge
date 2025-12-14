// Set test environment FIRST, before any other requires
process.env.NODE_ENV = 'test';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanagement_test';

const request = require('supertest');
const mongoose = require('mongoose');
const Task = require('../models/Task');
const app = require('../server');

describe('Task API', () => {
  beforeAll(async () => {
    // Close any existing connections
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    
    // Wait a bit to ensure connection is fully closed
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Connect to a test database
    const mongoUri = process.env.MONGODB_URI;
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    // Clean up: close database connection
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.dropDatabase();
      await mongoose.connection.close();
    }
  });

  beforeEach(async () => {
    // Clear tasks before each test
    await Task.deleteMany({});
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'This is a test task',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString() // Tomorrow
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.title).toBe(taskData.title);
      expect(response.body.description).toBe(taskData.description);
      expect(response.body.status).toBe(taskData.status);
    });

    it('should return 400 if title is missing', async () => {
      const taskData = {
        description: 'This is a test task',
        dueDate: new Date(Date.now() + 86400000).toISOString()
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });

    it('should return 400 if due date is missing', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'This is a test task'
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });

    it('should return 400 if due date is in the past', async () => {
      const taskData = {
        title: 'Test Task',
        dueDate: new Date(Date.now() - 86400000).toISOString() // Yesterday
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });

    it('should create task with default status if not provided', async () => {
      const taskData = {
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000).toISOString()
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.status).toBe('pending');
    });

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

    it('should return 400 if description exceeds 1000 characters', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'A'.repeat(1001), // 1001 characters
        dueDate: new Date(Date.now() + 86400000).toISOString()
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].msg).toContain('1000 characters');
    });

    it('should return 400 if invalid status is provided', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'invalid-status',
        dueDate: new Date(Date.now() + 86400000).toISOString()
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });

    it('should trim whitespace from title and description', async () => {
      const taskData = {
        title: '  Test Task  ',
        description: '  Test Description  ',
        dueDate: new Date(Date.now() + 86400000).toISOString()
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.title).toBe('Test Task');
      expect(response.body.description).toBe('Test Description');
    });
  });

  describe('GET /api/tasks', () => {
    it('should get all tasks', async () => {
      // Create test tasks
      await Task.create({
        title: 'Task 1',
        dueDate: new Date(Date.now() + 86400000)
      });
      await Task.create({
        title: 'Task 2',
        dueDate: new Date(Date.now() + 172800000)
      });

      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });

    it('should return empty array if no tasks exist', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should get a task by ID', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000)
      });

      const response = await request(app)
        .get(`/api/tasks/${task._id}`)
        .expect(200);

      expect(response.body._id).toBe(task._id.toString());
      expect(response.body.title).toBe('Test Task');
    });

    it('should return 404 if task not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .get(`/api/tasks/${fakeId}`)
        .expect(404);

      expect(response.body.message).toBe('Task not found');
    });

    it('should return 400 if invalid ID format', async () => {
      const response = await request(app)
        .get('/api/tasks/invalid-id')
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });
  });

  describe('PATCH /api/tasks/:id/status', () => {
    it('should update task status', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000),
        status: 'pending'
      });

      const response = await request(app)
        .patch(`/api/tasks/${task._id}/status`)
        .send({ status: 'in-progress' })
        .expect(200);

      expect(response.body.status).toBe('in-progress');
    });

    it('should return 404 if task not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .patch(`/api/tasks/${fakeId}/status`)
        .send({ status: 'completed' })
        .expect(404);

      expect(response.body.message).toBe('Task not found');
    });

    it('should return 400 if invalid status', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000)
      });

      const response = await request(app)
        .patch(`/api/tasks/${task._id}/status`)
        .send({ status: 'invalid-status' })
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });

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

    it('should return 400 if status is missing', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000)
      });

      const response = await request(app)
        .patch(`/api/tasks/${task._id}/status`)
        .send({})
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update a task', async () => {
      const task = await Task.create({
        title: 'Original Title',
        description: 'Original Description',
        dueDate: new Date(Date.now() + 86400000),
        status: 'pending'
      });

      const response = await request(app)
        .put(`/api/tasks/${task._id}`)
        .send({
          title: 'Updated Title',
          description: 'Updated Description',
          status: 'completed'
        })
        .expect(200);

      expect(response.body.title).toBe('Updated Title');
      expect(response.body.description).toBe('Updated Description');
      expect(response.body.status).toBe('completed');
    });

    it('should return 404 if task not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .put(`/api/tasks/${fakeId}`)
        .send({ title: 'Updated Title' })
        .expect(404);

      expect(response.body.message).toBe('Task not found');
    });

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
      expect(response.body.description).toBe('Original Description');
      expect(response.body.status).toBe('pending');
    });

    it('should return 400 if updating with invalid due date', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000)
      });

      const response = await request(app)
        .put(`/api/tasks/${task._id}`)
        .send({ dueDate: new Date(Date.now() - 86400000).toISOString() })
        .expect(400);

      expect(response.body.errors).toBeDefined();
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const task = await Task.create({
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000)
      });

      const response = await request(app)
        .delete(`/api/tasks/${task._id}`)
        .expect(200);

      expect(response.body.message).toBe('Task deleted successfully');

      // Verify task is deleted
      const deletedTask = await Task.findById(task._id);
      expect(deletedTask).toBeNull();
    });

    it('should return 404 if task not found', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .delete(`/api/tasks/${fakeId}`)
        .expect(404);

      expect(response.body.message).toBe('Task not found');
    });
  });
});

