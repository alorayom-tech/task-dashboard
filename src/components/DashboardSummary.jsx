function DashboardSummary({ total, pending, completed }) {
  return (
    <div className="summary">
      <div className="summary-box">
        <span className="summary-number">{total}</span>
        <span>Total Tasks</span>
      </div>
      <div className="summary-box">
        <span className="summary-number">{pending}</span>
        <span>Pending Tasks</span>
      </div>
      <div className="summary-box">
        <span className="summary-number">{completed}</span>
        <span>Completed Tasks</span>
      </div>
    </div>
  );
}

export default DashboardSummary;
