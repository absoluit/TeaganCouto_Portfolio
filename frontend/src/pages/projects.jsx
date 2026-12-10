import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../services/projectsService";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProjects()
      .then((response) => setProjects(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="projects">
      {/* Display every project from the shared project data. */}
      <section className="projectsSection">
        <div className="projectsTitleContainer">
          <h2 className="projectsTitle">Projects</h2>
        </div>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && projects.length === 0 && <p>No projects yet.</p>}

        <div className="projectsContainer">
          {projects.map((project) => (
            <div className="projectCard" key={project.id}>
              {project.image && (
                <img
                  className="projectImage"
                  src={project.image}
                  alt={project.title}
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3 className="projectName">{project.title}</h3>
              <p className="projectDescription">{project.description}</p>
              {project.completion && (
                <p className="projectCompletion">
                  {project.completion.slice(0, 10)}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="reachOut">
        <div className="reachOutTitleContainer">
          <h2 className="reachOutTitle">Like what you see?</h2>
        </div>
        <p className="reachOutMessage">
          Unfortunately this is the end of the list! But feel free to{" "}
          <Link to="/contact">reach out</Link> and we can create something
          together!
        </p>
      </section>
    </main>
  );
}

export default Projects;
