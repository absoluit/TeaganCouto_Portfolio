import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <section>
      <h1>Admin Dashboard</h1>
      <p>Go crazy, bossman</p>

      <ul>
        <li><Link to="/admin/projects">Projects</Link></li>
        <li><Link to="/admin/services">Services</Link></li>
        <li><Link to="/admin/references">References</Link></li>
        <li><Link to="/admin/users">Users</Link></li>
      </ul>
    </section>
  );
}

export default AdminDashboard;