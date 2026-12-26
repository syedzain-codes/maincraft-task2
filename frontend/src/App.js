import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/tasks`)
      .then((res) => setTasks(res.data))
      .catch(() => setError("Could not load tasks from backend."));
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      alert("Task cannot be empty!");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await axios.post(`${API_BASE_URL}/add`, { text: trimmed });
      setTasks((prev) => [...prev, res.data]);
      setText("");
    } catch (err) {
      setError("Failed to add task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>MERN To-Do App</h1>
      {error && <p className="error">{error}</p>}
      <form className="form-row" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>
      <ul>
        {tasks.map((t) => (
          <li key={t._id}>{t.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
