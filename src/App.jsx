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

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    salary: "",
    status: "Applied",
    priority: "Medium",
    date: "",
    link: "",
    notes: "",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.company.trim() || !formData.role.trim()) {
    alert("Company name and role are required.");
    return;
  }

  if (editingId !== null) {
    setJobs(
      jobs.map((job) =>
        job.id === editingId
          ? { ...formData, id: editingId }
          : job
      )
    );
  } else {
    const newJob = {
      ...formData,
      id: Date.now(),
    };

    setJobs([...jobs, newJob]);
  }

  resetForm();
};

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      location: "",
      salary: "",
      status: "Applied",
      priority: "Medium",
      date: "",
      link: "",
      notes: "",
    });

    setEditingId(null);
  };

  const deleteJob = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (confirmDelete) {
      setJobs(jobs.filter((job) => job.id !== id));
    }
  };

  const editJob = (id) => {
    const jobToEdit = jobs.find((job) => job.id === id);

    if (jobToEdit) {
      setFormData(jobToEdit);
      setEditingId(id);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const filteredJobs = jobs
    .filter((job) => {
      const matchesSearch =
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.role.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        job.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return b.id - a.id;
      }

      return a.id - b.id;
    });

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Job Tracker Pro</h1>
        <p>Track your job applications in one place</p>
      </header>

      <Dashboard jobs={jobs} />

      <JobForm
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        editingId={editingId}
        resetForm={resetForm}
      />

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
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