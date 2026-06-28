import { Link, useLocation } from "react-router-dom";
import { isLoggedIn, logout } from "../services/auth";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">

        <Link className="navbar-brand" to="/">
          🎮 GameVerse
        </Link>

        <div className="navbar-nav ms-auto">

          {/* Always visible (for new users also) */}
          {!isLoggedIn() && (
            <>
              <Link className="nav-link" to="/login">Login</Link>
              <Link className="nav-link" to="/register">Register</Link>
            </>
          )}

          {/* Only visible after login */}
          {isLoggedIn() && (
            <>
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link" to="/games">Games</Link>
              <Link className="nav-link" to="/admin">Admin</Link>

              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;