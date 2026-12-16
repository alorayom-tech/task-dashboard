import { useState } from "react";
import DashboardSummary from "./components/DashboardSummary";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

const initialTasks = [
  { id: crypto.randomUUID(), title: "Finish research chapter", description: "Draft the methodology section", priority: "High", status: "Pending" },
  { id: crypto.randomUUID(), title: "Buy groceries", description: "", priority: "Low", status: "Completed" },
  { id: crypto.randomUUID(), title: "Revise for exam", description: "Chapters 3 and 4", priority: "Medium", status: "Pending" },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");

  const addTask = (task) => {
    setTasks([{ id: crypto.randomUUID(), ...task, status: "Pending" }, ...tasks]);
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Pending" ? "Completed" : "Pending" }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.length - completed;

  const visibleTasks =
    filter === "All" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="container">
      <h1>Task Management Dashboard</h1>
      <DashboardSummary total={tasks.length} pending={pending} completed={completed} />
      <div className="layout">
        <TaskForm onAddTask={addTask} />
        <section>
          <FilterBar current={filter} onChange={setFilter} />
          <TaskList tasks={visibleTasks} onToggle={toggleStatus} onDelete={deleteTask} />
        </section>
      </div>
    </div>
  );
}

export default App;
