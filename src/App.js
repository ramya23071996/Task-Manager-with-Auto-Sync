import React, { useState, useContext } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { ThemeContext } from './context/ThemeContext';
import TaskTimer from './components/TaskTimer';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [newTask, setNewTask] = useState('');
  const { theme, toggleTheme } = useContext(ThemeContext);

  const addTask = () => {
    if (newTask.trim() === '') return;
    setTasks([...tasks, { id: Date.now(), text: newTask, editing: false }]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, editing: !task.editing } : task
      )
    );
  };

  const updateTaskText = (id, text) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text } : task))
    );
  };

  return (
    <div
      style={{
        background: theme === 'dark' ? '#333' : '#fff',
        minHeight: '100vh',
        color: theme === 'dark' ? '#fff' : '#000',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <button onClick={toggleTheme} style={{ marginBottom: '20px' }}>
        Toggle Theme
      </button>
      <h1>Task Manager with Auto-Sync</h1>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add new task"
        style={{ padding: '8px', width: '250px', marginRight: '10px' }}
      />
      <button onClick={addTask} style={{ padding: '8px' }}>
        Add Task
      </button>
      <ul style={{ listStyle: 'none', paddingLeft: 0, marginTop: '20px' }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: '15px' }}>
            {task.editing ? (
              <input
                type="text"
                value={task.text}
                onChange={(e) => updateTaskText(task.id, e.target.value)}
                style={{ padding: '6px', width: '250px' }}
              />
            ) : (
              <span>{task.text}</span>
            )}
            <button onClick={() => toggleEdit(task.id)} style={{ marginLeft: '10px' }}>
              {task.editing ? 'Save' : 'Edit'}
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
            <TaskTimer taskId={task.id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
