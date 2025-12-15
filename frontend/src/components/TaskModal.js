import React from 'react';
import TaskForm from './TaskForm';
import './TaskModal.css';

const TaskModal = ({ task, onClose, onSave }) => {
  const handleSave = (taskData) => {
    onSave(taskData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
        <TaskForm
          task={task}
          onSave={handleSave}
          onCancel={onClose}
        />
      </div>
    </div>
  );
};

export default TaskModal;


