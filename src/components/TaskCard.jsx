function TaskCard({ task, onToggle, onDelete }) {
  const isDone = task.status === "Completed";

  return (
    <div className={`card task ${isDone ? "done" : ""}`}>
      <div className="task-top">
        <h3>{task.title}</h3>
        <span className={`badge priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <p className="task-status">
        Status: <strong>{task.status}</strong>
      </p>

      <div className="task-actions">
        <button className="btn btn-primary" onClick={() => onToggle(task.id)}>
          {isDone ? "Mark as Pending" : "Mark as Completed"}
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
