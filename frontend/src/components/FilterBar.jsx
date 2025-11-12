import React from "react";

const FilterBar = ({ currentFilter, onFilterChange }) => {
  const filters = ["All", "Pending", "InProgress", "Completed"];

  return (
    <div className="filter-bar">
      <h3>Filter by Status:</h3>
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${currentFilter === filter ? "active" : ""}`}
            onClick={() => onFilterChange(filter)}
          >
            {filter === "InProgress" ? "In Progress" : filter}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
