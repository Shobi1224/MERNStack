import React from "react";

const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "status-pending";
      case "InProgress":
        return "status-inprogress";
      case "Completed":
        return "status-completed";
      default:
        return "";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "priority-high";
      case "Medium":
        return "priority-medium";
      case "Low":
        return "priority-low";
      default:
        return "";
    }
  };

  const handleStatusChange = (e) => {
    onStatusChange(task._id, e.target.value);
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          ✕
        </button>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
          {task.priority}
        </span>
        <span className="due-date">Due: {formatDate(task.dueDate)}</span>
      </div>

      <div className="task-footer">
        <div className="assignee">
          <strong>Assignee:</strong> {task.assignee}
        </div>
        <div className="status-selector">
          <label htmlFor={`status-${task._id}`}>Status:</label>
          <select
            id={`status-${task._id}`}
            value={task.status}
            onChange={handleStatusChange}
            className={getStatusClass(task.status)}
          >
            <option value="Pending">Pending</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
