import React from 'react';

interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  owner_id: string;
}

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #eee', borderRadius: '4px', backgroundColor: task.completed ? '#e6ffe6' : '#fff' }}>
              <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</h3>
              {task.description && <p>{task.description}</p>}
              <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
              {/* Add buttons for view/edit/delete later */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
