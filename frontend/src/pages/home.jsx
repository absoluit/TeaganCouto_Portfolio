import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../services/projectsService";

function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProjects()
      .then((response) => setProjects(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="home">
      {/* Welcome message introducing the portfolio. */}
      <section className="introduction">
        <div className="intro_tit">
          <div className="title_text">
            <h2 className="introTitle">Hello !</h2>
            <p className="introText">
              Thank you for visiting my portfolio! I'm a passionate and
              dedicated software developer with a love for creating innovative
              and efficient solutions. Throughout this site, you will find a few
              of my <Link to="/projects">projects</Link> and some information{" "}
              <Link to="/about">about me</Link>. I hope you enjoy your time
              here and feel free to <Link to="/contact">reach out</Link> to me
              if you have any questions or comments!
            </p>
          </div>
        </div>
      </section>

      {/* A small selection of projects gives visitors a quick preview. */}
      <section className="featuredProjects">
        <div className="featuredProjectsTitleContainer">
          <h2 className="featuredProjectsTitle">Featured Projects</h2>
        </div>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && featuredProjects.length === 0 && (
          <p>No projects yet.</p>
        )}

        <div className="featuredProjectsContainer">
          {featuredProjects.map((project) => (
            <div className="featuredProjectCard" key={project.id}>
              {project.image && (
                <img
                  className="featuredProjectImage"
                  src={project.image}
                  alt={project.title}
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3 className="featuredProjectName">{project.title}</h3>
              <p className="featuredProjectDescription">
                {project.description}
              </p>
              {project.completion && (
                <p className="featuredProjectLanguages">
                  {project.completion.slice(0, 10)}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Visitors can open the full project list from here. */}
        <div className="viewAllProjectsButtonContainer">
          <Link to="/projects" className="viewAllProjectsButton">
            View All Projects
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;