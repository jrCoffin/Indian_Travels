import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        username,
        password,
      });

      if (res.status === 201) {
        alert("Signup successful! You will be logged in now.");
        const success = await login(username, password);
        if (success) {
          navigate("/");
        } else {
          setError("Signup successful, but login failed.");
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed.");
    }
  };

  return (
    <div className="login-page">
      <h1 className="login-welcome">Create Your Account</h1>
      <p className="login-subtext">
        Sign up to explore top Indian travel destinations!
      </p>

      <form onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value.trim())}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign Up</button>

        {error && <p>{error}</p>}
      </form>
    </div>
  );
};

export default Signup;
