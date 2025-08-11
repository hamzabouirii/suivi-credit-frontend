import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import AgentPage from './pages/AgentPage';
import ClientPage from './pages/ClientPage';
import CreditPage from './pages/CreditPage';
import HomePage from './pages/HomePage';
import { isLoggedIn, getUserRoles } from './auth/keycloak';

function ProtectedRoute({ children, roles }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  if (roles && roles.length > 0) {
    const userRoles = getUserRoles();
    const hasRole = roles.some(r => userRoles.includes(r));
    if (!hasRole) return <Navigate to="/" replace />;
  }
  return children;
}

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      {!isLoginPage && <Navbar />}
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/agents"
          element={
            <ProtectedRoute roles={['ADMIN', 'AGENT']}>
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
          path="/"
          element={
            isLoggedIn() ? <HomePage /> : <Navigate to="/login" replace />
          }
        />
        {/* Optionnel: catch-all route */}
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
