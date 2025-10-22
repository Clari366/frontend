import React from "react";

export default function Dashboard({ role }) {
  return (
    <div className="dashboard-container">
      <h1>{role} Dashboard</h1>
      <p>Welcome, {role}! You have access to the system features below.</p>

      <section>
        <h2>Project Overview</h2>
        <p>
          This system has <strong>three major user roles</strong>:
        </p>
        <ul>
          <li><strong>Master Admin</strong> → Full control (user management, loan management, dashboard insights, etc.)</li>
          <li><strong>Collection Agent</strong> → Handles daily loan collection and field entries.</li>
          <li><strong>Other Staff/Admin roles</strong> → Optional future roles with limited permissions.</li>
        </ul>
      </section>

      <section>
        <h2>Major Modules</h2>
        <ol>
          <li>Authentication & Roles</li>
          <li>User Management</li>
          <li>Customer Management</li>
          <li>Loan Management</li>
          <li>Collection Management</li>
          <li>Dashboard</li>
          <li>Notifications</li>
          <li>Settings</li>
          <li>Reports (Excel/PDF export)</li>
        </ol>
      </section>

      <section>
        <h2>Database Structure (SQL-style)</h2>
        <p><strong>Users & Roles:</strong></p>
        <pre>
{`TABLE users (
  user_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120),
  username VARCHAR(80) UNIQUE,
  email VARCHAR(120) UNIQUE,
  password_hash VARCHAR(255),
  role_id BIGINT,
  phone VARCHAR(20),
  status ENUM('active','inactive') DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);`}
        </pre>
        <p>Other tables: customers, loan_types, loans, loan_dues, daily_collections, attendance, notifications</p>
      </section>

      <section>
        <h2>API Endpoints</h2>
        <p>Example REST APIs:</p>
        <ul>
          <li><strong>POST</strong> /api/auth/login → Login</li>
          <li><strong>POST</strong> /api/auth/logout → Logout</li>
          <li><strong>GET</strong> /api/users → List all users</li>
          <li><strong>POST</strong> /api/customers → Create customer</li>
          <li><strong>GET</strong> /api/dashboard/overview → Dashboard metrics</li>
        </ul>
      </section>

      <section>
        <h2>Dashboard Metrics Example</h2>
        <ul>
          <li>Total Loans: 120</li>
          <li>Recovered Today: $45,000</li>
          <li>Not Recovered Today: $10,000</li>
          <li>Total Customers: 300</li>
          <li>Total Agents: 15</li>
          <li>Overdue Loans: 12</li>
        </ul>
      </section>
    </div>
  );
}
