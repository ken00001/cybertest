import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { Dashboard } from "./pages/Dashboard";
import { Users } from "./pages/Users";
import { Schools } from "./pages/Schools";
import { Login } from "./pages/Login";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { FullScreenLoader } from "./components/common/Loader";

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (isLoading) {
    return <FullScreenLoader text="Initializing..." />;
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />}
        />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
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
                      <Route
                        path="/ratings"
                        element={
                          <div className="p-6">
                            <h1 className="text-2xl font-bold">Ratings Page</h1>
                          </div>
                        }
                      />
                      <Route path="/schools" element={<Schools />} />
                      <Route
                        path="/degrees"
                        element={
                          <div className="p-6">
                            <h1 className="text-2xl font-bold">Degrees Page</h1>
                          </div>
                        }
                      />
                      <Route
                        path="/analytics"
                        element={
                          <div className="p-6">
                            <h1 className="text-2xl font-bold">
                              Analytics Page
                            </h1>
                          </div>
                        }
                      />
                      <Route
                        path="/settings"
                        element={
                          <div className="p-6">
                            <h1 className="text-2xl font-bold">
                              Settings Page
                            </h1>
                          </div>
                        }
                      />
                    </Routes>
                  </main>
                </div>
              </div>
            ) : (
              <Navigate to="/login" replace />
            )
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
