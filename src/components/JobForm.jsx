function JobForm({ formData, setFormData, handleSubmit, editingIndex }) {
  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Company Name"
        value={formData.company}
        onChange={(e) =>
          setFormData({ ...formData, company: e.target.value })
        }
      />

      <input
        placeholder="Role"
        value={formData.role}
        onChange={(e) =>
          setFormData({ ...formData, role: e.target.value })
        }
      />

      <input
        placeholder="Location"
        value={formData.location}
        onChange={(e) =>
          setFormData({ ...formData, location: e.target.value })
        }
      />

      <input
        placeholder="Salary"
        value={formData.salary}
        onChange={(e) =>
          setFormData({ ...formData, salary: e.target.value })
        }
      />

      <select
        value={formData.status}
        onChange={(e) =>
          setFormData({ ...formData, status: e.target.value })
        }
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Selected</option>
        <option>Rejected</option>
      </select>

      <button type="submit">
        {editingIndex !== null ? "Update Job" : "Add Job"}
      </button>
    </form>
  );
}

export default JobForm;