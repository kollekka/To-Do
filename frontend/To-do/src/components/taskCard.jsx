import React from 'react';
import '../style/taskCardStyle.css';

/**
 * A component that displays a single task.
 * @param {object} props - The component's props.
 * @param {object} props.task - The task to display.
 * @param {Function} props.onDelete - The function to call when the delete button is clicked.
 * @param {Function} props.onToggle - The function to call when the toggle button is clicked.
 * @returns {JSX.Element} The rendered TaskCard component.
 */
function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div className="task-card">
      <div style={{flex: 1}}>
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-desc">{task.description}</p>}
      </div>
      <div className="task-btns">
        <button className="task-tick-btn" onClick={onToggle} title="Oznacz jako zrobione">
          {task.completed ? '✔️' : '❌'}
        </button>
        <button className="task-delete-btn" onClick={onDelete}>Usuń</button>
      </div>
    </div>
  );
}
export default TaskCard;