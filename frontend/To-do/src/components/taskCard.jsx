import React from 'react';
import '../style/taskCardStyle.css';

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