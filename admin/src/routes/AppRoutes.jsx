import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sidebar } from "../components/layout/Sidebar";
import { AdminHeader } from "../components/layout/AdminHeader";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import NotFound from "../pages/NotFound";
import { Login } from "../pages/Login";
import { ResetPassword } from "../pages/ResetPassword";
import { Users } from "../pages/Users";
import { Schools } from "../pages/Schools";
import { Degrees } from "../pages/Degrees";
import { Ratings } from "../pages/Ratings";
import { Analytics } from "../pages/Analytics";
import { RatingDetail } from "../pages/RatingDetail";
import { AnalyticsDetail } from "../pages/AnalyticsDetail";
import { Dashboard } from "../pages/Dashboard";
import { Profile } from "../pages/Profile";

export default function AppRoutes() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router basename="/admin">
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <PublicRoute>
              <ResetPassword />
            </PublicRoute>
          }
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-50">
                {/* Sidebar */}
                <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
                  {/* Header */}
                  <AdminHeader onMenuToggle={toggleSidebar} />

                  {/* Page Content */}
                  <main className="flex-1 overflow-y-auto">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/users" element={<Users />} />
                      <Route path="/ratings" element={<Ratings />} />
                      <Route path="/ratings/:id" element={<RatingDetail />} />
                      <Route path="/analytics" element={<Analytics />} />
                      <Route path="/analytics/:id" element={<AnalyticsDetail />} />
                      <Route path="/schools" element={<Schools />} />
                      <Route path="/degrees" element={<Degrees />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
