import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ switchToSignup, onLogin }) {
  const [formData, setFormData] = useState({ email: "", password: "", role: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    onLogin(formData.role);

    // Navigate to dashboard based on role
    if (formData.role === "Master Admin") navigate("/master-admin");
    if (formData.role === "Collection Agent") navigate("/collection-agent");
    if (formData.role === "Staff Admin") navigate("/staff-admin");
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>WELCOME !</h1>
        <p>Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          onChange={handleChange}
          required
        />

        <label>Role</label>
        <select name="role" onChange={handleChange} required>
          <option value="">Select your role</option>
          <option>Master Admin</option>
          <option>Collection Agent</option>
          <option>Staff Admin</option>
        </select>

        <button type="submit">Login</button>
      </form>

      <div className="toggle-link">
        <p>
          Don’t have an account?{" "}
          <a href="#" onClick={switchToSignup}>
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}
