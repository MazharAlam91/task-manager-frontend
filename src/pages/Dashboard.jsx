import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `https://task-manager-backend-w5ke.onrender.com/api/tasks?status=${statusFilter}&search=${search}&page=${page}&limit=3`,
        { withCredentials: true }
      );

      setTasks(res.data.tasks);
      setTotalPages(res.data.pages);
    } catch (error) {
      navigate("/");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  // Create task
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title) return alert("Task title required");

    await axios.post(
     "https://task-manager-backend-w5ke.onrender.com/api/tasks",
      { title },
      { withCredentials: true }
    );

    setTitle("");
    fetchTasks();
  };

  // Delete task
  const handleDelete = async (id) => {
    await axios.delete(
      `https://task-manager-backend-w5ke.onrender.com/api/tasks/${id}`,
      { withCredentials: true }
    );
    fetchTasks();
  };

  // Mark completed
  const markCompleted = async (id) => {
    await axios.put(
      `https://task-manager-backend-w5ke.onrender.com/api/tasks/${id}`,
      { status: "completed" },
      { withCredentials: true }
    );
    fetchTasks();
  };

  // Logout
  const handleLogout = async () => {
    await axios.post(
      "https://task-manager-backend-w5ke.onrender.com/api/auth/logout",
      {},
      { withCredentials: true }
    );
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Task Manager Dashboard</h2>

      <div style={{ textAlign: "right" }}>
        <button className="secondary-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <hr />

      {/* Create Task */}
      <h3>Create Task</h3>
      <form onSubmit={handleCreate}>
        <input
          value={title}
          placeholder="Enter task title"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="primary-btn">
          Add Task
        </button>
      </form>

      <hr />

      {/* Search & Filter */}
      <h3>Search & Filter</h3>

      <input
        placeholder="Search by title"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All Tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <button
        className="secondary-btn"
        onClick={() => {
          setPage(1);
          fetchTasks();
        }}
      >
        Apply
      </button>

      <hr />

      {/* Task List */}
      <h3>Your Tasks</h3>

      {tasks.length === 0 && (
        <p style={{ textAlign: "center" }}>No tasks found</p>
      )}

      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <div>
            <strong>{task.title}</strong>
            <div>
              Status:{" "}
              <span
                style={{
                  color:
                    task.status === "completed" ? "green" : "orange",
                  fontWeight: "bold",
                }}
              >
                {task.status}
              </span>
            </div>
          </div>

          <div>
            {task.status === "pending" && (
              <button
                className="success-btn"
                onClick={() => markCompleted(task._id)}
              >
                Complete
              </button>
            )}

            <button
              className="danger-btn"
              onClick={() => handleDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Pagination */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          disabled={page === 1}
          className="secondary-btn"
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          className="secondary-btn"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Dashboard;