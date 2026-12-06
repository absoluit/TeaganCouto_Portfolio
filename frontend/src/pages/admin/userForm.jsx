import { useEffect, useState } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";
import {
  createUser,
  updateUser,
  getUserById,
} from "../../services/usersService";

function UserForm() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [loading, setLoading] = useState(isEdit);
  
  useEffect(() => {

    if (!isEdit) return;

    getUserById(id)
      .then((response) => {
        const user = response.data;
        if (!user) {
          setError("User not found.");
          return;
        }
        setForm({
          firstname: user.firstname ?? "",
          lastname: user.lastname ?? "",
          email: user.email ?? "",
          password: "",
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
      const data = { ...form };
      if (isEdit && !data.password) delete data.password;

      await (isEdit ? updateUser(id, data) : createUser(data));
      navigate("/admin/users");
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
            <h1>{isEdit ? "Edit user" : "Add user"}</h1>

            {error && <p>Could not save: {error}</p>}

            <div className="formField">
              <label htmlFor="firstname">Firstname</label>
              <input
                id="firstname"
                type="text"
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formField">
              <label htmlFor="lastname">Lastname</label>
              <input
                id="lastname"
                type="text"
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formField">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="formField">
              <label htmlFor="password">
                {isEdit ? "New password (leave blank to leave current)" : "Password"}
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required={!isEdit}
              />
            </div>

            <button type="submit" className="formSubmitButton" disabled={saving}>
              {saving ? "Saving now." : isEdit ? "Save changes" : "Save user"}
            </button>
            <Link to="/admin/users">Cancel</Link>
          </form>
        </div>
      </section>
    </main>
  );
}

export default UserForm;
