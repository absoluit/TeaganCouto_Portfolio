import { useState, useEffect } from "react";
import { getProjects, deleteProject } from "../../services/projectsService.js";
import { Link } from "react-router-dom";

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getProjects()
      .then((response) => setProjects(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(project) {
    if (!window.confirm(`Delete "${project.title}"?`)) return;

    setDeleteError(null);
    setDeletingId(project.id);

    try {
      await deleteProject(project.id);
      setProjects((current) => current.filter((p) => p.id !== project.id));
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  }


  if (loading) return <p>One moment..</p>
  if (error) return <p>Something went wrong: {error}</p>


  return (
    <section>
      <h1>Projects</h1>

      {deleteError && <p>Could not delete: {deleteError}</p>}

      <Link to="/admin/projects/new">Add project</Link> 
      
      {projects.length === 0 ? (
        <p>No projects.</p>
      ) : (
        <ul>
          {projects.map((p) => (
            <li key={p.id}> 
              {p.title}{" "}
              
              <Link to={`/admin/projects/${p.id}/edit`}>Edit</Link>

              <button 
                onClick={() => handleDelete(p)}
                disabled={deletingId === p.id}
              >
                {deletingId === p.id ? "Deleting now" : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ProjectList;
