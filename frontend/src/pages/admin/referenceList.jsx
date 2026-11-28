import { useState, useEffect } from "react";
import { getReferences, deleteReference } from "../../services/referencesService.js";
import { Link } from "react-router-dom";

function ReferenceList() {
  const [references, setReferences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getReferences()
      .then((response) => setReferences(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(reference) {
    if (!window.confirm(`Delete "${reference.name}"?`)) return;

    setDeleteError(null);
    setDeletingId(reference.id);

    try {
      await deleteReference(reference.id);
      setReferences((current) => current.filter((p) => p.id !== reference.id));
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
      <h1>References</h1>

      {deleteError && <p>Could not delete: {deleteError}</p>}

      <Link to="/admin/references/new">Add references</Link>

      {references.length === 0 ? (
        <p>No references.</p>
      ) : (
        <ul>
          {references.map((p) => (
            <li key={p.id}>
              {p.name} <Link to={`/admin/references/${p.id}/edit`}>Edit</Link>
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

export default ReferenceList;
