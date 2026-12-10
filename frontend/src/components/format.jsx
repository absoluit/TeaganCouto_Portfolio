import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./header.jsx";
import Footer from "./footer.jsx";
import { getProjects } from "../services/projectsService.js";

function Format() {
  const location = useLocation();
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(null);
  const isAdminPage = location.pathname.startsWith("/admin");
  const breadcrumb = location.pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, " "));

  useEffect(() => {
    if (isAdminPage) return undefined;

    let active = true;
    getProjects()
      .then((response) => {
        if (!active) return;
        setProjects(response.data);
        setProjectsError(null);
      })
      .catch((error) => {
        if (active) setProjectsError(error.message);
      })
      .finally(() => {
        if (active) setProjectsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAdminPage]);

  return (
    <div className="appShell">
      <Header projects={projects} isAdminPage={isAdminPage} />
      <div className="mainShell">
        <div className="mainTopbar">
          <nav aria-label="Breadcrumb">
            <span>teagan-couto</span>
            {breadcrumb.map((part, index) => (
              <span className="breadcrumbPart" key={`${part}-${index}`}>
                <span aria-hidden="true"> / </span>
                {part}
              </span>
            ))}
          </nav>
        </div>
        <Outlet context={{ projects, projectsLoading, projectsError }} />
        <Footer />
      </div>
    </div>
  );
}

export default Format;