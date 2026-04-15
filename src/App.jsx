import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Home from './pages/Home';
import AuthPage from './pages/AuthCard';
import Overview from './pages/Overview';
import Links from './pages/Links';
import ProfileEdit from './pages/ProfileEdit';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import DashboardLayout from './components/layout/DashboardLayout';
import PublicProfile from './pages/PublicProfile';
import Pricing from './pages/Pricing';
import Templates from './pages/Templates';
import Showcase from './pages/Showcase';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      
      {/* Dashboard Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardLayout><Overview /></DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/links" 
        element={
          <ProtectedRoute>
            <DashboardLayout><Links /></DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/profile" 
        element={
          <ProtectedRoute>
            <DashboardLayout><ProfileEdit /></DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/analytics" 
        element={
          <ProtectedRoute>
            <DashboardLayout><Analytics /></DashboardLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard/settings" 
        element={
          <ProtectedRoute>
            <DashboardLayout><Settings /></DashboardLayout>
          </ProtectedRoute>
        } 
      />

      <Route path="/pricing" element={<Pricing />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/showcase" element={<Showcase />} />
      <Route path="/u/:username" element={<PublicProfile />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen">
          <AppRoutes />
          <ToastContainer position="bottom-right" theme="dark" />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
