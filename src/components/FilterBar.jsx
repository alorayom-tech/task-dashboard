const filters = ["All", "Pending", "Completed"];

function FilterBar({ current, onChange }) {
  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f}
          className={`btn filter-btn ${current === f ? "active" : ""}`}
          onClick={() => onChange(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
