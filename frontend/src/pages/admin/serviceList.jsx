import { useState, useEffect } from "react";
import { getServices, deleteService } from "../../services/servicesService.js";
import { Link } from "react-router-dom";

function ServiceList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getServices()
      .then((response) => setServices(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(service) {
    if (!window.confirm(`Delete "${service.title}"?`)) return;

    setDeleteError(null);
    setDeletingId(service.id);

    try {
      await deleteService(service.id);
      setServices((current) => current.filter((p) => p.id !== service.id));
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) return <p>One moment..</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
    <main className="adminPage">
      <section className="emailSection">
        <div className="emailContainer adminList">
          <h1>Services</h1>

          {deleteError && <p>Could not delete: {deleteError}</p>}

          <Link className="adminAddLink" to="/admin/services/new">Add service</Link>

          {services.length === 0 ? (
            <p>No services.</p>
          ) : (
            <ul className="adminListItems">
              {services.map((p) => (
                <li className="adminListItem" key={p.id}>
                  <span>{p.title}</span>
                  <div className="adminActions">
                    <Link to={`/admin/services/${p.id}/edit`}>Edit</Link>
                    <button
                      className="adminActionButton"
                      onClick={() => handleDelete(p)}
                      disabled={deletingId === p.id}
                    >
                      {deletingId === p.id ? "Deleting now" : "Delete"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

export default ServiceList;
