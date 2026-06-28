import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { getToken } from "../services/auth";

function EditGame() {
  const { id } = useParams();

  const [game, setGame] = useState({
    title: "",
    genre: ""
  });

  useEffect(() => {
    fetchGame();
  }, []);

  const fetchGame = async () => {
    try {
      const res = await API.get(`/games/${id}`);
      setGame(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setGame({
      ...game,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/games/${id}`, game, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

      alert("Game updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Edit Game</h2>

      <form onSubmit={handleSubmit} className="mt-3">

        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={game.title}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Genre</label>
          <input
            type="text"
            className="form-control"
            name="genre"
            value={game.genre}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-primary">
          Update Game
        </button>

      </form>

    </div>
  );
}

export default EditGame;