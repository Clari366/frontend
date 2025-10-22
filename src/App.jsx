import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Login from "./components/login";
import Signup from "./components/signup";
import MasterAdminDashboard from "./pages/MasterAdminDashboard";
import CollectionAgentDashboard from "./pages/CollectionAgentDashboard";
import StaffAdminDashboard from "./pages/StaffAdminDashboard";

function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [role, setRole] = useState("");

  const handleLogin = (userRole) => {
    setRole(userRole);
  };

  return (
    <Router>
      <div className="app-body">
        <div className="bg-circle circle-blue"></div>
        <div className="bg-circle circle-gray"></div>

        <Routes>
          <Route
            path="/"
            element={
              showLogin ? (
                <Login
                  switchToSignup={() => setShowLogin(false)}
                  onLogin={handleLogin}
                />
              ) : (
                <Signup switchToLogin={() => setShowLogin(true)} />
              )
            }
          />
          <Route
            path="/master-admin"
            element={role === "Master Admin" ? <MasterAdminDashboard /> : <Navigate to="/" />}
          />
          <Route
            path="/collection-agent"
            element={role === "Collection Agent" ? <CollectionAgentDashboard /> : <Navigate to="/" />}
          />
          <Route
            path="/staff-admin"
            element={role === "Staff Admin" ? <StaffAdminDashboard /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
