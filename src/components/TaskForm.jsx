import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") {
      setError("Task title is required.");
      return;
    }
    onAddTask({ title: title.trim(), description: description.trim(), priority });
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setError("");
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add Task</h2>

      <label htmlFor="title">Task Title *</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Submit assignment"
      />
      {error && <p className="error">{error}</p>}

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Optional"
      />

      <label htmlFor="priority">Priority</label>
      <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit" className="btn btn-primary">Add Task</button>
    </form>
  );
}

export default TaskForm;
