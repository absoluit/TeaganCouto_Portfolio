import { Link } from "react-router-dom";
import logo from "../assets/images/teagancouto_logo.png";

function Header() {
  return (
    <header>
      <nav>
        {/* The logo stays visible while the main page links sit beside it. */}
        <Link className="logoLink" to="/">
          <img
            className="logo"
            src= {logo}
            alt="Teagan Couto Logo"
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
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </nav>
      <hr className="nav_line" />
    </header>
  )
}

export default Header;
