import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createProject } from "../../services/projectsService";

function ProjectForm() {
const [form, setForm] = useState({
  title: "",
  completion: "",
  description: "",
  image: ""
})
const [error, setError] = useState(null);
const [saving, setSaving] = useState(false);
const navigate = useNavigate();

function handleChange(e) {
  setForm((current) => 
    ({ ...current, [e.target.name]: e.target.value }));
}

async function handleSubmit(e) {
  e.preventDefault();
  setError(null);
  setSaving(true);

  try {
    await createProject(form);
        navigate("/admin/projects");
      } catch (err) {
        setError(err.message);
      } finally {
        setSaving(false);
      }
    }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p>Could not save: {error}</p>}

      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="4"
          required
        />
      </div>

      <div>
        <label htmlFor="completion">Completion date</label>
        <input
          id="completion"
          type="date"
          name="completion"
          value={form.completion}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="image">Image (optional)</label>
        <input
          id="image"
          type="file"
          name="image"
          value={form.image}
          onChange={handleChange}
        />
      </div>

      <button type="submit" disabled={saving}>
        {saving ? "Saving now." : "Save project"}
      </button>
      <Link to="/admin/projects">Cancel</Link>
    </form>
  );
}

export default ProjectForm;
