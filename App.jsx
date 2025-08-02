import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Employees from './pages/Employees';
import Inventory from './pages/Inventory';
import Procurement from './pages/Procurement';
import Finance from './pages/Finance';
import Documents from './pages/Documents';
import NotFound from './pages/NotFound';

// Future placeholder for authentication-based route guarding
// const isAuthenticated = true;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/procurement" element={<Procurement />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/documents" element={<Documents />} />

        {/* Catch-all route for undefined pages */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
