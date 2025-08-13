import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import AgentPage from './pages/AgentPage';
import ClientPage from './pages/ClientPage';
import CreditPage from './pages/CreditPage';
import HomePage from './pages/HomePage';
import { isLoggedIn, getUserRoles } from './auth/keycloak';

function ProtectedRoute({ children, roles }) {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = isLoggedIn();
      setAuthenticated(loggedIn);
      setAuthChecked(true);
    };
    
    checkAuth();
  }, []);

  if (!authChecked) {
    return <div>Loading...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (roles && roles.length > 0) {
    const userRoles = getUserRoles();
    const hasRole = roles.some(r => userRoles.includes(r));
    if (!hasRole) return <Navigate to="/home" replace />;
  }
  
  return children;
}

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    setAuthenticated(isLoggedIn());
  }, [location]);

  return (
    <>
      {!isLoginPage && authenticated && <Navbar />}
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/agents"
          element={
            <ProtectedRoute roles={['ADMIN']}>
              <AgentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute roles={['CLIENT', 'ADMIN', 'AGENT']}>
              <ClientPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/credits"
          element={
            <ProtectedRoute roles={['ADMIN','AGENT']}>
              <CreditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        {/* Default route - redirect to login if not authenticated, otherwise go to home */}
        <Route
          path="/"
          element={
            isLoggedIn() ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />
          }
        />
        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}