import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return alert("All fields are required");
    }

    try {
      const res = await axios.post("https://task-manager-backend-w5ke.onrender.com/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      console.log("Login success:", res.data);

      navigate("/dashboard");

    } catch (error) {
      console.log("Login error:", error.response);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
  <div className="container">
    <h2>Login</h2>

    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        value={password}
        placeholder="Enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" className="primary-btn">
        Login
      </button>
    </form>

    <p style={{ textAlign: "center", marginTop: "15px" }}>
      Don’t have an account?{" "}
      <span
        style={{ color: "#2563eb", cursor: "pointer", fontWeight: "bold" }}
        onClick={() => navigate("/register")}
      >
        Register here
      </span>
    </p>
  </div>
);
}

export default Login;