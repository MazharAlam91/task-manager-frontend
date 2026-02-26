import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      return alert("All fields are required");
    }

    try {
      await axios.post("https://task-manager-backend-w5ke.onrender.com/api/auth/register",
        { name, email, password }
      );

      alert("Registration successful. Please login.");
      navigate("/");

    } catch (error) {
      console.log("Register error:", error.response);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

 return (
  <div className="container">
    <h2>Create Account</h2>

    <form onSubmit={handleRegister}>
      <input
        type="text"
        value={name}
        placeholder="Full Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        value={email}
        placeholder="Email address"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        value={password}
        placeholder="Create password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" className="primary-btn">
        Register
      </button>
    </form>

    <p style={{ textAlign: "center", marginTop: "15px" }}>
      Already have an account?{" "}
      <span
        style={{ color: "#2563eb", cursor: "pointer", fontWeight: "bold" }}
        onClick={() => navigate("/")}
      >
        Login here
      </span>
    </p>
  </div>
);
}

export default Register;