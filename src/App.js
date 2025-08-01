// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AgentPage from './pages/AgentPage';
import ClientPage from './pages/ClientPage';
import CreditPage from './pages/CreditPage';
import './index.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/agents" element={<AgentPage />} />
        <Route path="/clients" element={<ClientPage />} />
        <Route path="/credits" element={<CreditPage />} />

      </Routes>
    </Router>
  );
}

export default App;
