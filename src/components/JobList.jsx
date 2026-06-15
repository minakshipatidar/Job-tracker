import JobCard from "./JobCard";

function JobList({ jobs, deleteJob, editJob }) {
  return (
    <div className="job-list">
      {jobs.length === 0 ? (
        <p>No jobs added yet</p>
      ) : (
        jobs.map((job, index) => (
          <JobCard
            key={index}
            job={job}
            deleteJob={() => deleteJob(index)}
            editJob={() => editJob(index)}
          />
        ))
      )}
    </div>
  );
}

export default JobList;