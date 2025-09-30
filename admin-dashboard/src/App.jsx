import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { Users } from './pages/Users';
import { Login } from './pages/Login';
import { ToastProvider } from './contexts/ToastContext';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    // Check if user is authenticated (check localStorage or session)
    const token = localStorage.getItem('admin_token');
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <ToastProvider>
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
                <div className="flex h-screen bg-light">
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
                        <Route path="/ratings" element={<div className="p-6"><h1 className="text-2xl font-bold">Ratings Page</h1></div>} />
                        <Route path="/schools" element={<div className="p-6"><h1 className="text-2xl font-bold">Schools Page</h1></div>} />
                        <Route path="/degrees" element={<div className="p-6"><h1 className="text-2xl font-bold">Degrees Page</h1></div>} />
                        <Route path="/analytics" element={<div className="p-6"><h1 className="text-2xl font-bold">Analytics Page</h1></div>} />
                        <Route path="/settings" element={<div className="p-6"><h1 className="text-2xl font-bold">Settings Page</h1></div>} />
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
    </ToastProvider>
  );
}

export default App;
