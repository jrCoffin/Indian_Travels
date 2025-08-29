import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // First try backend login
      await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      // Now login through context to set session
      const success = login(username, password);
      if (success) {
        navigate("/home");
      } else {
        setError("Login failed from local state.");
      }
    } catch (err) {
      const msg = err.response?.data?.message;
      if (msg === "User not found") {
        alert("New User. Please sign up first.");
      } else if (msg === "Invalid credentials") {
        setError("Invalid username or password.");
      } else {
        setError("Login failed. Server error.");
      }
    }
  };

  return (
    <div className="login-page">
      <h1 className="login-welcome">Welcome to the Indian Travel Site</h1>
      <p className="login-subtext">
        Please log in with your credentials to explore beautiful destinations across India.
      </p>

      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          required
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
        {error && <p>{error}</p>}
        <p>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
