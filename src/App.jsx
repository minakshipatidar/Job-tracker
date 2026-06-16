import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    status: "Applied",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  // ADD or UPDATE JOB
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.company || !formData.role) return;
   
    if (editingIndex !== null) {
      const updated = [...jobs];
      updated[editingIndex] = formData;
      setJobs(updated);
      setEditingIndex(null);
    } else {
      setJobs([...jobs, formData]);
    }

    setFormData({
      company: "",
      role: "",
      location: "",
      salary: "",
      status: "Applied",
    });
  };

  // DELETE
  const deleteJob = (index) => {
    setJobs(jobs.filter((_, i) => i !== index));
  };

  // EDIT
  const editJob = (index) => {
    setFormData(jobs[index]);
    setEditingIndex(index);
  };

  // FILTER
  const filteredJobs = jobs.filter((job) => {
    return (
      job.company.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter === "All" || job.status === statusFilter)
    );
  });

  return (
    <div className="app">
      <h1 className="title">🚀 Job Tracker Pro</h1>

      <Dashboard jobs={jobs} />

      <JobForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        editingIndex={editingIndex}
      />

      <div className="filters">
        <input
          placeholder="Search company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>
      </div>

      <JobList
        jobs={filteredJobs}
        deleteJob={deleteJob}
        editJob={editJob}
      />
    </div>
  );
}

export default App;