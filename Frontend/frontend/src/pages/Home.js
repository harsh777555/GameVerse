import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container mt-5 text-center">

      <h1 className="display-4 fw-bold">🎮 GameVerse</h1>

      <p className="lead mt-3">
        A Game Collection Platform built with MERN Stack
      </p>

      <Link to="/games" className="btn btn-primary btn-lg mt-3">
        Explore Games
      </Link>

      <hr className="my-5" />

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h4>🎮 Add Games</h4>
            <p>Admins can add new games easily</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h4>🔐 Secure Login</h4>
            <p>JWT authentication system</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h4>📦 MongoDB</h4>
            <p>All data stored in database</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Home;