import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  createReference,
  updateReference,
  getReferenceById,
} from "../../services/referencesService";

function ReferenceForm() {
  const [form, setForm] = useState({
    name: "",
    testimonial: "",
    position: "",
    company: "",
  });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;

    getReferenceById(id)
      .then((response) => {
        const reference = response.data;
        if (!reference) {
          setError("Reference not found.");
          return;
        }
        setForm({
          name: reference.name ?? "",
          testimonial: reference.testimonial ?? "",
          position: reference.position ?? "",
          company: reference.company ?? "",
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
      await (isEdit ? updateReference(id, form) : createReference(form));
      navigate("/admin/references");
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
            <h1>{isEdit ? "Edit reference" : "Add reference"}</h1>

            {error && <p>Could not save: {error}</p>}

            <div className="formField">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formField">
              <label htmlFor="position">Position</label>
              <input
                id="position"
                type="text"
                name="position"
                value={form.position}
                onChange={handleChange}
              />
            </div>

            <div className="formField">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
              />
            </div>

            <div className="formField">
              <label htmlFor="testimonial">Testimonial</label>
              <textarea
                id="testimonial"
                name="testimonial"
                value={form.testimonial}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            <button type="submit" className="formSubmitButton" disabled={saving}>
              {saving ? "Saving now." : isEdit ? "Save changes" : "Save reference"}
            </button>
            <Link to="/admin/references">Cancel</Link>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ReferenceForm;
