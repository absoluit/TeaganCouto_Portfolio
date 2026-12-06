import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  createService,
  updateService,
  getServiceById,
} from "../../services/servicesService";

function ServiceForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;

    getServiceById(id)
      .then((response) => {
        const service = response.data;
        if (!service) {
          setError("Service not found.");
          return;
        }
        setForm({
          title: service.title ?? "",
          description: service.description ?? "",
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
      await (isEdit ? updateService(id, form) : createService(form));
      navigate("/admin/services");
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
            <h1>{isEdit ? "Edit service" : "Add service"}</h1>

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

            <button type="submit" className="formSubmitButton" disabled={saving}>
              {saving ? "Saving now." : isEdit ? "Save changes" : "Save service"}
            </button>
            <Link to="/admin/services">Cancel</Link>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ServiceForm;
