import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    logout();
    navigate("/");
  }

  return (
    <header>
      <nav>
        {/* The logo stays visible while the main page links sit beside it. */}
        <Link className="logoLink" to="/">
          <img
            className="logo"
            src="/images/teagancouto_logo.webp"
            alt="Teagan Couto Logo"
            width="128"
            height="128"
            decoding="async"
          />
        </Link>

        {/* These links match the routes configured in App.jsx. */}
        <ul className="navText">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/reviews">Reviews</Link></li>
          <li><Link to="/contact">Contact</Link></li>

          {isAuthenticated ? (
            <>
              <li><Link to="/admin">Admin</Link></li>
              <li>
                <button type="button" onClick={handleSignOut}>
                  Sign out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/signin">Sign in</Link></li>
              <li><Link to="/signup">Sign up</Link></li>
            </>
          )}
        </ul>
      </nav>
      <hr className="nav_line" />
    </header>
  );
}

export default Header;
