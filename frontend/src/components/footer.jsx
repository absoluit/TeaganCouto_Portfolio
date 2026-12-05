import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer>
      <hr className="footerLine" />
      <h6 className="footer">
        &copy;&nbsp;&nbsp;Copyright Teagan Couto | 301543678 | COMP229 | Fall
        2026 |<Link to="/">&nbsp;Home</Link> |
        <Link to="/about">&nbsp;About</Link> |
        <Link to="/projects">&nbsp;Projects</Link> |
        <Link to="/services">&nbsp;Services</Link> |
        <Link to="/reviews">&nbsp;Reviews</Link> |
        <Link to="/contact">&nbsp;Contact</Link>
        {isAuthenticated && (
          <>
            {" "}
            | <Link to="/admin">&nbsp;Admin</Link>
          </>
        )}
      </h6>
    </footer>
  );
}

export default Footer;