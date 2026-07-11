import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../app/src/components/Sidebar";
import TopBar from "../app/src/components/TopBar";
import "../app/src/App.css";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppLayouts({ user, updateUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="app-container">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="main-content">
          <TopBar
            user={user}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            onUserUpdate={updateUser}
          />
          <div className="page-content">
            <Outlet />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
