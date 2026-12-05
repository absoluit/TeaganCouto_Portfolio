import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUser } from "../services/usersService";

function SignUp() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      await createUser(form);
      navigate("/signin");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="auth">
      <section className="emailSection authSection">
        <div className="emailTitleContainer">
          <h2 className="emailTitle">Sign up</h2>
        </div>

        <div className="emailContainer">
          {error && <p className="authError">{error}</p>}

          <form onSubmit={handleSubmit} className="contactForm">
            <div className="formField">
              <label htmlFor="firstname">First name:</label>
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
              <label htmlFor="lastname">Last name:</label>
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
              <label htmlFor="email">Email:</label>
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
              <label htmlFor="password">Password:</label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="formSubmitButton"
              disabled={saving}
            >
              {saving ? "Creating account..." : "Sign up"}
            </button>
          </form>

          <p className="authSwitch">
            Already have an account? <Link to="/signin">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default SignUp;
