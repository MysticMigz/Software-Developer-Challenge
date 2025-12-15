import React from 'react';
import TaskCard from './TaskCard';
import './TaskList.css';

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const pendingTasks = getTasksByStatus('pending');
  const inProgressTasks = getTasksByStatus('in-progress');
  const completedTasks = getTasksByStatus('completed');

  return (
    <div className="task-list">
      <div className="task-columns">
        <div className="task-column">
          <h2 className="column-header pending">Pending ({pendingTasks.length})</h2>
          {pendingTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>

        <div className="task-column">
          <h2 className="column-header in-progress">In Progress ({inProgressTasks.length})</h2>
          {inProgressTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>

        <div className="task-column">
          <h2 className="column-header completed">Completed ({completedTasks.length})</h2>
          {completedTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskList;


