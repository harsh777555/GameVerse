import { useState } from "react";
import API from "../services/api";
import { getToken } from "../services/auth";

function AddGame() {
  const [game, setGame] = useState({
    title: "",
    genre: "",
  });

  const handleChange = (e) => {
    setGame({
      ...game,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/games",
        game,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      alert("Game added successfully!");

      setGame({ title: "", genre: "" });

    } catch (err) {
      alert(err.response?.data?.message || "Error adding game");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Add Game</h2>

      <form onSubmit={handleSubmit} className="mt-3">

        <div className="mb-3">
          <label>Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={game.title}
            onChange={handleChange}
            required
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
            required
          />
        </div>

        <button className="btn btn-success">
          Add Game
        </button>

      </form>

    </div>
  );
}

export default AddGame;