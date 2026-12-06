import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <main className="adminPage">
      <section className="emailSection">
        <div className="emailContainer">
          <h1>Admin Dashboard</h1>
          <p>Manage your portfolio content.</p>

          <ul className="adminDashboardLinks">
            <li><Link to="/admin/projects">Projects</Link></li>
            <li><Link to="/admin/services">Services</Link></li>
            <li><Link to="/admin/references">References</Link></li>
            <li><Link to="/admin/users">Users</Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;