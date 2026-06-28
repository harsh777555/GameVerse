import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="container mt-5">

      <h2>Admin Dashboard</h2>

      <div className="mt-4">

        <Link to="/add-game" className="btn btn-success me-2">
          ➕ Add Game
        </Link>

      </div>

    </div>
  );
}

export default AdminDashboard;