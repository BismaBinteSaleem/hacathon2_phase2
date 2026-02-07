import React, { useState, useEffect } from 'react';

interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  owner_id: string;
}

interface TaskDetailProps {
  task: Task;
  onUpdateTask: (id: string, title: string, description: string | null, completed: boolean) => void;
  onDeleteTask: (id: string) => void;
}

const TaskDetail: React.FC<TaskDetailProps> = ({ task, onUpdateTask, onDeleteTask }) => {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [completed, setCompleted] = useState(task.completed);

  useEffect(() => {
    setTitle(task.title);
    setDescription(task.description || '');
    setCompleted(task.completed);
  }, [task]);

  const handleUpdate = () => {
    onUpdateTask(task.id, title, description || null, completed);
    setEditMode(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDeleteTask(task.id);
    }
  };

  return (
    <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '10px', backgroundColor: task.completed ? '#e6ffe6' : '#fff' }}>
      {editMode ? (
        <div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="editTitle" style={{ display: 'block', marginBottom: '5px' }}>Title:</label>
            <input
              type="text"
              id="editTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="editDescription" style={{ display: 'block', marginBottom: '5px' }}>Description:</label>
            <textarea
              id="editDescription"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="checkbox"
              id="editCompleted"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              style={{ marginRight: '5px' }}
            />
            <label htmlFor="editCompleted">Completed</label>
          </div>
          <button onClick={handleUpdate} style={{ padding: '8px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' }}>Save</button>
          <button onClick={() => setEditMode(false)} style={{ padding: '8px 12px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
        </div>
      ) : (
        <div>
          <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
          <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
          <button onClick={() => setEditMode(true)} style={{ padding: '8px 12px', backgroundColor: '#ffc107', color: '#212529', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' }}>Edit</button>
          <button onClick={handleDelete} style={{ padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
          {!task.completed && (
            <button 
              onClick={() => onUpdateTask(task.id, task.title, task.description, true)} 
              style={{ padding: '8px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: '5px' }}
            >
              Mark Complete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskDetail;
