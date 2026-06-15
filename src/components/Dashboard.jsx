function Dashboard({ jobs }) {
  const total = jobs.length;
  const interview = jobs.filter(j => j.status === "Interview").length;
  const selected = jobs.filter(j => j.status === "Selected").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;

  return (
    <div className="dashboard">
      <div className="dash-card blue">
        <h3>{total}</h3>
        <p>Total Applications</p>
      </div>

      <div className="dash-card orange">
        <h3>{interview}</h3>
        <p>Interview</p>
      </div>

      <div className="dash-card green">
        <h3>{selected}</h3>
        <p>Selected</p>
      </div>

      <div className="dash-card red">
        <h3>{rejected}</h3>
        <p>Rejected</p>
      </div>
    </div>
  );
}

export default Dashboard;