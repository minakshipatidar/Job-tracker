function JobCard({ job, deleteJob, editJob }) {
  return (
    <div className="job-card">
      <div className="top">
        <h3>{job.company}</h3>
        <span className={`status ${job.status.toLowerCase()}`}>
          {job.status}
        </span>
      </div>

      <p>💼 {job.role}</p>
      <p>📍 {job.location}</p>
      <p>💰 {job.salary}</p>

      <div className="actions">
        <button className="edit" onClick={editJob}>Edit</button>
        <button className="delete" onClick={deleteJob}>Delete</button>
      </div>
    </div>
  );
}

export default JobCard;