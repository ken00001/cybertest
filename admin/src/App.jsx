import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { Dashboard } from "./pages/Dashboard";
import { Users } from "./pages/Users";
import { Schools } from "./pages/Schools";
import { Degrees } from "./pages/Degrees";
import { Ratings } from "./pages/Ratings";
import { RatingDetail } from "./pages/RatingDetail";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute, PublicRoute } from "./components/auth/RouteGuards";

const AppContent = () => {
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
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-50">
                {/* Sidebar */}
                <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

                {/* Main Content */}
                <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
                  {/* Header */}
                  <Header onMenuToggle={toggleSidebar} />

                  {/* Page Content */}
                  <main className="flex-1 overflow-y-auto">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/users" element={<Users />} />
                      <Route path="/ratings" element={<Ratings />} />
                      <Route path="/ratings/:id" element={<RatingDetail />} />
                      <Route path="/schools" element={<Schools />} />
                      <Route path="/degrees" element={<Degrees />} />
                      <Route path="/profile" element={<Profile />} />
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
};

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
