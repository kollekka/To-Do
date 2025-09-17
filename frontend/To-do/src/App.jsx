import { useEffect, useState } from 'react'
import TaskCard from './components/taskCard'
import './style/App.css';

function App() {
  const [tasks, setTasks] = useState([])

useEffect(() => {
      fetch('http://localhost:5000/api/tasks')
        .then(response => {
          if (!response.ok) throw new Error('Network response was not ok');
          return response.json();
        })
        .then(data => setTasks(data))
        .catch(error => console.error('Error fetching tasks:', error));
  }, [])

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const title = e.target.task.value.trim();
    const description = e.target.description.value.trim();
    if (!title) return; 

    const response = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, completed: false, description }),
    });

    const newTask = await response.json();
    setTasks([...tasks, newTask]);
    e.target.task.value = '';
  }

  const handleDeleteTask = (index) => {
    event.preventDefault();
    const taskId = tasks[index]._id;
    fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: 'DELETE',
    })
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);
    })
    .catch(error => console.error('Error deleting task:', error));
  }

  const handleToggleTask = (index) => {
    event.preventDefault();
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  }
  return (
    <>
      <h1>To-Do List</h1>
      <form onSubmit={handleFormSubmit}>
        <input type="text" id="task" placeholder="Enter a task" /><br />
        <input type="text" id="description" placeholder='description' /><br />
        <button type="submit">Add Task</button>
      </form>
        <ul>
          {tasks.map((task, index) => (
            <TaskCard key={task._id || index} task={task} onDelete={() => handleDeleteTask(index)} onToggle={() => handleToggleTask(index)} />
          ))}
        </ul>
      </>
  )
}

export default App
