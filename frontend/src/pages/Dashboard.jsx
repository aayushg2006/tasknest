import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api"; //

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  // UI State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
    else fetchTasks();
  }, [navigate]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (error) {
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const token = localStorage.getItem("token");
    try {
      const res = await API.post(
        "/tasks",
        { title, description, priority, dueDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks([res.data, ...tasks]);
      resetForm();
    } catch (err) {
      console.error("Task creation failed");
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  const getAiSuggestion = async () => {
    if (!title) return alert("Enter a title first!");
    setIsAiLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await API.post("/ai/suggest", { title }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDescription(res.data.suggestion);
    } catch (err) {
      alert("AI Service currently unavailable");
    } finally {
      setIsAiLoading(false);
    }
  };

  const toggleComplete = async (task) => {
    const token = localStorage.getItem("token");
    const res = await API.put(`/tasks/${task._id}`, 
      { completed: !task.completed },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
  };

  const deleteTask = async (id) => {
    const token = localStorage.getItem("token");
    await API.delete(`/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">TaskNest</h1>
            <p className="text-slate-500">Manage your goals efficiently</p>
          </div>
          <button 
            onClick={logout}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
          >
            Logout
          </button>
        </div>

        {/* Advanced Add Task Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <form onSubmit={addTask} className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="What is the task?"
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <button 
                type="button"
                onClick={getAiSuggestion}
                disabled={isAiLoading}
                className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium hover:bg-purple-200 disabled:opacity-50 flex items-center gap-2"
              >
                {isAiLoading ? "..." : "✨ Magic Suggest"}
              </button>
            </div>

            <textarea
              placeholder="Task description (AI can generate this for you...)"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Priority</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Due Date</label>
                <input 
                  type="date"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <button 
                  type="submit"
                  className="px-8 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition"
                >
                  Create Task
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-slate-400 italic">No tasks yet. Start by creating one above!</div>
          ) : (
            tasks.map((task) => (
              <div 
                key={task._id} 
                className={`group bg-white p-5 rounded-xl border transition-all ${
                  task.completed ? "border-slate-100 opacity-75" : "border-slate-200 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    checked={task.completed}
                    onChange={() => toggleComplete(task)}
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`font-bold text-lg ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
                        {task.title}
                      </h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        task.priority === "High" ? "bg-red-100 text-red-600" :
                        task.priority === "Medium" ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-sm text-slate-600 mb-3 line-clamp-2">{task.description}</p>
                    )}
                    {task.dueDate && (
                      <div className="text-xs text-slate-400 flex items-center gap-1">
                        📅 Due: {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => deleteTask(task._id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-600 transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;