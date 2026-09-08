function JobForm({
  formData,
  setFormData,
  handleSubmit,
  editingId,
  resetForm,
}) {
  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>
        {editingId !== null ? "✏️ Update Job" : "➕ Add New Job"}
      </h2>

      <div className="form-grid">
        <input
          type="text"
          placeholder="Company Name *"
          value={formData.company}
          onChange={(e) =>
            setFormData({
              ...formData,
              company: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Job Role *"
          value={formData.role}
          onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Location"
          value={formData.location}
          onChange={(e) =>
            setFormData({
              ...formData,
              location: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Salary"
          value={formData.salary}
          onChange={(e) =>
            setFormData({
              ...formData,
              salary: e.target.value,
            })
          }
        />

        <select
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value,
            })
          }
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={formData.priority}
          onChange={(e) =>
            setFormData({
              ...formData,
              priority: e.target.value,
            })
          }
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          value={formData.date}
          onChange={(e) =>
            setFormData({
              ...formData,
              date: e.target.value,
            })
          }
        />

        <input
          type="url"
          placeholder="Job Link"
          value={formData.link}
          onChange={(e) =>
            setFormData({
              ...formData,
              link: e.target.value,
            })
          }
        />
      </div>

      <textarea
        placeholder="Notes about this job..."
        value={formData.notes}
        onChange={(e) =>
          setFormData({
            ...formData,
            notes: e.target.value,
          })
        }
      />

      <div className="form-buttons">
        <button type="submit">
          {editingId !== null ? "Update Job" : "Add Job"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default JobForm;