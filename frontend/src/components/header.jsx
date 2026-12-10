import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header({ projects, isAdminPage }) {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [projectsExpanded, setProjectsExpanded] = useState(
    location.pathname === "/" || location.pathname.startsWith("/projects"),
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = location.pathname;

  function handleSignOut() {
    logout();
    setMenuOpen(false);
    navigate("/");
  }

  function isActive(path) {
    return currentPath === path;
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <button
        className="menuToggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="siteSidebar"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close menu" : "Menu"}
      </button>
      {menuOpen && (
        <button
          className="sidebarBackdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
      <aside
        className={`sidebar${menuOpen ? " sidebarOpen" : ""}`}
        id="siteSidebar"
      >
        <Link className="sidebarBrand" to="/" onClick={closeMenu}>
          Teagan Couto
        </Link>

        <nav className="fileTree" aria-label="Main navigation">
          <Link className="treeRoot" to="/" onClick={closeMenu}>
            <span aria-hidden="true">▾</span> teagan-couto
          </Link>
          <ul className="treeItems">
            <li>
              <Link
                className={`treeLink${isActive("/about") ? " active" : ""}`}
                to="/about"
                onClick={closeMenu}
              >
                about.md
              </Link>
            </li>
            <li>
              <button
                className={`treeLink treeFolder${currentPath.startsWith("/projects") ? " active" : ""}`}
                type="button"
                aria-expanded={projectsExpanded}
                onClick={() => setProjectsExpanded((expanded) => !expanded)}
              >
                <span aria-hidden="true">{projectsExpanded ? "▾" : "▸"}</span>
                projects/
              </button>
              {projectsExpanded && !isAdminPage && (
                <ul className="treeChildren">
                  {projects.map((project) => (
                    <li key={project.id}>
                      <Link
                        to="/projects"
                        state={{ selectedProjectId: project.id }}
                        onClick={closeMenu}
                      >
                        {project.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                className={`treeLink${isActive("/services") ? " active" : ""}`}
                to="/services"
                onClick={closeMenu}
              >
                services/
              </Link>
            </li>
            <li>
              <Link
                className={`treeLink${isActive("/reviews") ? " active" : ""}`}
                to="/reviews"
                onClick={closeMenu}
              >
                reviews/
              </Link>
            </li>
            <li>
              <Link
                className={`treeLink${isActive("/contact") ? " active" : ""}`}
                to="/contact"
                onClick={closeMenu}
              >
                contact.txt
              </Link>
            </li>
          </ul>
        </nav>

        <nav className="sidebarAuth" aria-label="Account navigation">
          {isAuthenticated ? (
            <>
              <Link to="/admin" onClick={closeMenu}>Admin</Link>
              <button type="button" onClick={handleSignOut}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/signin" onClick={closeMenu}>Sign in</Link>
              <Link to="/signup" onClick={closeMenu}>Sign up</Link>
            </>
          )}
        </nav>
      </aside>
    </>
  );
}

export default Header;
