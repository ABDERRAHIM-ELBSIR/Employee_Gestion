import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { EmployeeProvider, useEmployeeContext } from './context/EmployeeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Recalls from './pages/Recalls';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';
import './App.css';

const AppContent = () => {
  const { isLoggedIn } = useEmployeeContext();

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/recalls" element={<Recalls />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <EmployeeProvider>
      <Router>
        <AppContent />
      </Router>
    </EmployeeProvider>
  );
}

export default App;
