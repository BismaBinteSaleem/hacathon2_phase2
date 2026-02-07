"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getToken, removeToken } from '../../lib/session';
import { getTasks, createTask, updateTask, deleteTask, completeTask } from '../../lib/tasks';
import TaskList from '../../components/TaskList';
import TaskForm from '../../components/TaskForm';
// import TaskDetail from '../../components/TaskDetail'; // Not directly used here, but good to have

interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  owner_id: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      if (!getToken()) {
        router.push('/login');
        return;
      }
      try {
        const fetchedTasks = await getTasks();
        setTasks(fetchedTasks);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch tasks.');
        if (err.message.includes('401')) { // If Unauthorized, redirect to login
          removeToken();
          router.push('/login');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [router]);

  const handleCreateTask = async (title: string, description: string | null) => {
    setError(null);
    try {
      const newTask = await createTask({ title, description });
      setTasks((prevTasks) => [...prevTasks, newTask]);
    } catch (err: any) {
      setError(err.message || 'Failed to create task.');
    }
  };

  const handleUpdateTask = async (id: string, title: string, description: string | null, completed: boolean) => {
    setError(null);
    try {
      const updatedTask = await updateTask(id, { title, description, completed });
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (err: any) {
      setError(err.message || 'Failed to update task.');
    }
  };

  const handleDeleteTask = async (id: string) => {
    setError(null);
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete task.');
    }
  };

  const handleMarkComplete = async (id: string) => {
    setError(null);
    try {
      const updatedTask = await completeTask(id);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task))
      );
    } catch (err: any) {
      setError(err.message || 'Failed to mark task complete.');
    }
  };

  const handleLogout = () => {
    removeToken();
    router.push('/login');
  };

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Your Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '8px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <TaskForm onTaskCreated={handleCreateTask} />
      
      <h2>Your Tasks</h2>
      <TaskList tasks={tasks} /> 
      {/* For individual task detail/edit:
      {tasks.map(task => (
        <TaskDetail 
          key={task.id} 
          task={task} 
          onUpdateTask={handleUpdateTask} 
          onDeleteTask={handleDeleteTask} 
          onMarkComplete={handleMarkComplete}
        />
      ))}
      */}
    </div>
  );
}
