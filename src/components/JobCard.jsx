function JobCard({ job, deleteJob, editJob }) {
  return (
    <div className="job-card">
      <div className="job-top">
        <div>
          <h3>{job.company}</h3>
          <p className="role">💼 {job.role}</p>
        </div>

        <span className={`status ${job.status.toLowerCase()}`}>
          {job.status}
        </span>
      </div>

      <div className="job-details">
        <p>📍 {job.location || "Not specified"}</p>
        <p>💰 {job.salary || "Not specified"}</p>
        <p>📅 {job.date || "No date"}</p>

        <p>
          🎯 Priority:
          <strong> {job.priority}</strong>
        </p>
      </div>

      {job.notes && (
        <div className="notes">
          <strong>📝 Notes:</strong>
          <p>{job.notes}</p>
        </div>
      )}

      <div className="actions">
        {job.link && (
          <a
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            className="apply-btn"
          >
            🔗 View Job
          </a>
        )}

        <button
          className="edit"
          onClick={() => editJob(job.id)}
        >
          Edit
        </button>

        <button
          className="delete"
          onClick={() => deleteJob(job.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;