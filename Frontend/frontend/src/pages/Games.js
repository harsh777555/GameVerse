import { useEffect, useState } from "react";
import API from "../services/api";
import { getToken } from "../services/auth";
import { Link } from "react-router-dom";

function Games() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const res = await API.get("/games");
      setGames(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteGame = async (id) => {
    try {
      await API.delete(`/games/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      alert("Game deleted successfully 🎮");
      fetchGames();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h4>Loading games... 🎮</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>🎮 Games Collection</h2>

        <Link to="/add-game" className="btn btn-success">
          ➕ Add Game
        </Link>
      </div>

      <div className="row">

        {games.length === 0 ? (
          <div className="text-center mt-5">
            <h4>No games found 🎮</h4>
            <p>Add your first game from Admin panel</p>
          </div>
        ) : (
          games.map((game) => (
            <div className="col-md-4 mb-4" key={game._id}>

              <div className="card shadow h-100">

                <div className="card-body">

                  <h4 className="mb-2">{game.title}</h4>

                  <p>
                    <b>Genre:</b> {game.genre}
                  </p>

                  <div className="d-flex gap-2 mt-3">

                    <Link
                      to={`/edit-game/${game._id}`}
                      className="btn btn-warning btn-sm"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteGame(game._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Games;