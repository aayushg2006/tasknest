import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  // 📥 Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/tasks", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTasks(res.data);
      } catch (error) {
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [navigate]);

  // ➕ Add task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const token = localStorage.getItem("token");

    const res = await API.post(
      "/tasks",
      { title },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTasks([...tasks, res.data]);
    setTitle("");
  };

  // ❌ Delete task
  const deleteTask = async (id) => {
    const token = localStorage.getItem("token");

    await API.delete(`/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setTasks(tasks.filter((task) => task._id !== id));
  };

  // 🔁 Toggle complete
  const toggleComplete = async (task) => {
    const token = localStorage.getItem("token");

    const res = await API.put(
      `/tasks/${task._id}`,
      { completed: !task.completed },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
  };

  // ✏️ Save edited task
  const saveEdit = async (taskId) => {
    const token = localStorage.getItem("token");

    const res = await API.put(
      `/tasks/${taskId}`,
      { title: editTitle },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTasks(tasks.map((t) => (t._id === taskId ? res.data : t)));
    setEditingId(null);
    setEditTitle("");
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>My Tasks</h2>
      <button onClick={logout}>Logout</button>

      {/* Add Task */}
      <form onSubmit={addTask} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="New task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Task List */}
      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task._id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(task)}
            />

            {editingId === task._id ? (
              <>
                <input
                  style={{ marginLeft: "10px" }}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <button onClick={() => saveEdit(task._id)}>💾</button>
              </>
            ) : (
              <span
                style={{
                  marginLeft: "10px",
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {task.title}
              </span>
            )}

            <button
              style={{ marginLeft: "auto" }}
              onClick={() => {
                setEditingId(task._id);
                setEditTitle(task.title);
              }}
            >
              ✏️
            </button>

            <button onClick={() => deleteTask(task._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
