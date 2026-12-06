import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  createProject,
  updateProject,
  getProjectById,
} from "../../services/projectsService";

function ProjectForm() {
  const [form, setForm] = useState({
    title: "",
    completion: "",
    description: "",
    image: "",
  });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;

    getProjectById(id)
      .then((response) => {
        const project = response.data;
        if (!project) {
          setError("Project not found.");
          return;
        }
        setForm({
          title: project.title ?? "",
          description: project.description ?? "",
          completion: project.completion?.slice(0, 10) ?? "",
          image: project.image ?? "",
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function handleChange(e) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      await (isEdit ? updateProject(id, form) : createProject(form));
      navigate("/admin/projects");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading..</p>;

  return (
    <main className="adminPage">
      <section className="emailSection">
        <div className="emailContainer">
          <form onSubmit={handleSubmit} className="contactForm adminForm">
            <h1>{isEdit ? "Edit project" : "Add project"}</h1>

            {error && <p>Could not save: {error}</p>}

            <div className="formField">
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

            <div className="formField">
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

            <div className="formField">
              <label htmlFor="completion">Completion date</label>
              <input
                id="completion"
                type="date"
                name="completion"
                value={form.completion}
                onChange={handleChange}
              />
            </div>

            <div className="formField">
              <label htmlFor="image">Image (optional)</label>
              <input
                id="image"
                type="text"
                name="image"
                value={form.image}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="formSubmitButton" disabled={saving}>
              {saving ? "Saving now." : isEdit ? "Save changes" : "Save project"}
            </button>
            <Link to="/admin/projects">Cancel</Link>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ProjectForm;
