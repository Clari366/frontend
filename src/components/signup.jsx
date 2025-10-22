import React, { useState } from "react";

function Signup({ switchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    role: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirm) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Signup Data:", formData);
    alert("Signup successful! (Connect API here)");

    // Example placeholder:
    // fetch("https://your-backend-api/signup", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(formData),
    // })
    // .then(res => res.json())
    // .then(data => console.log(data))
    // .catch(err => console.error(err));
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>Create an Account</h1>
        <p>Fill in your details to get started</p>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          placeholder="Your full name"
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Your email"
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Your phone number"
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Create password"
          onChange={handleChange}
          required
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confirm"
          placeholder="Confirm password"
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

        <button type="submit">Sign Up</button>
      </form>

      <div className="toggle-link">
        <p>
          Already have an account?{" "}
          <a href="#" onClick={switchToLogin}>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
