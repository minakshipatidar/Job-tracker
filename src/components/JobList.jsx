import JobCard from "./JobCard";

function JobList({ jobs, deleteJob, editJob }) {
  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <h3>📭 No Jobs Found</h3>
        <p>Add your first job application to get started.</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          deleteJob={deleteJob}
          editJob={editJob}
        />
      ))}
    </div>
  );
}

export default JobList;