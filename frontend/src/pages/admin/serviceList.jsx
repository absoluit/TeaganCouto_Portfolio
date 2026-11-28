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
    <section>
      <h1>Services</h1>

      {deleteError && <p>Could not delete: {deleteError}</p>}

      <Link to="/admin/services/new">Add services</Link>

      {services.length === 0 ? (
        <p>No services.</p>
      ) : (
        <ul>
          {services.map((p) => (
            <li key={p.id}>
              {p.title} <Link to={`/admin/services/${p.id}/edit`}>Edit</Link>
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

export default ServiceList;
