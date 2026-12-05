import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInRequest } from "../services/authService.js";
import { useAuth } from "../context/AuthContext.jsx";

function SignIn() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const response = await signInRequest(form);
      login(response.token);
      navigate("/admin");
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="auth">
      <section className="emailSection authSection">
        <div className="emailTitleContainer">
          <h2 className="emailTitle">Sign in</h2>
        </div>

        <div className="emailContainer">
          {error && <p className="authError">{error}</p>}

          <form onSubmit={handleSubmit} className="contactForm">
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
              {saving ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="authSwitch">
            No account yet? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default SignIn;
