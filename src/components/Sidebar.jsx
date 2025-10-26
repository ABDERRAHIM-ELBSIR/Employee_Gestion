import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEmployeeContext } from '../context/EmployeeContext';
import { Home, Users, Phone, Settings, LogOut, Menu, X } from 'lucide-react';

const Sidebar = () => {
  const { logout } = useEmployeeContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <button className="hamburger" onClick={toggleSidebar}>
        {isCollapsed ? <Menu size={24} /> : <X size={24} />}
      </button>
      <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="logo">Employee</div>
        <nav>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
            <Home size={20} /> {!isCollapsed && 'Dashboard'}
          </Link>
          <Link to="/employees" className={location.pathname === '/employees' ? 'active' : ''}>
            <Users size={20} /> {!isCollapsed && 'Employees'}
          </Link>
          <Link to="/recalls" className={location.pathname === '/recalls' ? 'active' : ''}>
            <Phone size={20} /> {!isCollapsed && 'Recalls'}
          </Link>
          <Link to="/settings" className={location.pathname === '/settings' ? 'active' : ''}>
            <Settings size={20} /> {!isCollapsed && 'Settings'}
          </Link>
          <button onClick={handleLogout}>
            <LogOut size={20} /> {!isCollapsed && 'Logout'}
          </button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
