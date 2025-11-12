import React, { useState, useEffect } from "react";
import "./App.css";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [currentFilter, setCurrentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter tasks when filter changes
  useEffect(() => {
    filterTasks(currentFilter);
  }, [tasks, currentFilter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError(err.error || "Failed to fetch tasks");
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const filterTasks = (filter) => {
    if (filter === "All") {
      setFilteredTasks(tasks);
    } else {
      const filtered = tasks.filter((task) => task.status === filter);
      setFilteredTasks(filtered);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      await fetchTasks();
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError(err.error || "Failed to create task");
      console.error("Error creating task:", err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      await fetchTasks();
      setError(null);
    } catch (err) {
      setError(err.error || "Failed to update task status");
      console.error("Error updating task:", err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(taskId);
        await fetchTasks();
        setError(null);
      } catch (err) {
        setError(err.error || "Failed to delete task");
        console.error("Error deleting task:", err);
      }
    }
  };

  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📋 Project Management Dashboard</h1>
        <button className="btn-add-task" onClick={() => setShowForm(true)}>
          + Add New Task
        </button>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>✕</button>
          </div>
        )}

        <FilterBar
          currentFilter={currentFilter}
          onFilterChange={handleFilterChange}
        />

        <div className="tasks-stats">
          <div className="stat-card">
            <h4>Total Tasks</h4>
            <p>{tasks.length}</p>
          </div>
          <div className="stat-card">
            <h4>Pending</h4>
            <p>{tasks.filter((t) => t.status === "Pending").length}</p>
          </div>
          <div className="stat-card">
            <h4>In Progress</h4>
            <p>{tasks.filter((t) => t.status === "InProgress").length}</p>
          </div>
          <div className="stat-card">
            <h4>Completed</h4>
            <p>{tasks.filter((t) => t.status === "Completed").length}</p>
          </div>
        </div>

        <TaskList
          tasks={filteredTasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteTask}
          loading={loading}
        />
      </main>

      {showForm && (
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;
