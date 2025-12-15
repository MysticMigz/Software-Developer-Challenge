import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskModal from './components/TaskModal';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks. Please make sure the backend server is running.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      setError(null);
      const response = await axios.post(`${API_URL}/tasks`, taskData);
      setTasks([response.data, ...tasks]);
      setShowModal(false);
      setSuccess('Task created successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.errors?.[0]?.msg || 
                          err.response?.data?.message || 
                          'Failed to create task';
      setError(errorMessage);
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      setError(null);
      const response = await axios.put(`${API_URL}/tasks/${taskId}`, taskData);
      setTasks(tasks.map(task => task._id === taskId ? response.data : task));
      setEditingTask(null);
      setShowModal(false);
      setSuccess('Task updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.errors?.[0]?.msg || 
                          err.response?.data?.message || 
                          'Failed to update task';
      setError(errorMessage);
    }
  };

  const handleUpdateStatus = async (taskId, newStatus) => {
    try {
      setError(null);
      const response = await axios.patch(`${API_URL}/tasks/${taskId}/status`, {
        status: newStatus
      });
      setTasks(tasks.map(task => task._id === taskId ? response.data : task));
      setSuccess('Task status updated successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.errors?.[0]?.msg || 
                          err.response?.data?.message || 
                          'Failed to update task status';
      setError(errorMessage);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setError(null);
      await axios.delete(`${API_URL}/tasks/${taskId}`);
      setTasks(tasks.filter(task => task._id !== taskId));
      setSuccess('Task deleted successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete task';
      setError(errorMessage);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setError(null);
  };

  const handleNewTaskClick = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>Task Management System</h1>
          <p>Manage your tasks efficiently</p>
        </div>
      </header>

      <div className="container">
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div style={{ marginBottom: '20px', textAlign: 'right' }}>
          <button className="btn btn-primary" onClick={handleNewTaskClick}>
            + New Task
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={handleEditClick}
            onDelete={handleDeleteTask}
            onStatusChange={handleUpdateStatus}
          />
        )}

        {showModal && (
          <TaskModal
            task={editingTask}
            onClose={handleCloseModal}
            onSave={editingTask ? 
              (taskData) => handleUpdateTask(editingTask._id, taskData) : 
              handleCreateTask
            }
          />
        )}
      </div>
    </div>
  );
}

export default App;


