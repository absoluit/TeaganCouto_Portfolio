import { useState, useEffect } from "react";
import { getUsers, deleteUser } from "../../services/usersService.js";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getUsers()
      .then((response) => setUsers(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(user) {
    if (!window.confirm(`Delete "${user.firstname} ${user.lastname}"?`)) return;

    setDeleteError(null);
    setDeletingId(user.id);

    try {
      await deleteUser(user.id);
      setUsers((current) => current.filter((p) => p.id !== user.id));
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
          <h1>Users</h1>

          {deleteError && <p>Could not delete: {deleteError}</p>}

          <Link className="adminAddLink" to="/admin/users/new">Add user</Link>

          {users.length === 0 ? (
            <p>No users.</p>
          ) : (
            <ul className="adminListItems">
              {users.map((p) => (
                <li className="adminListItem" key={p.id}>
                  <span>{p.firstname} {p.lastname}</span>
                  <div className="adminActions">
                    <Link to={`/admin/users/${p.id}/edit`}>Edit</Link>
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

export default UserList;
