import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import { User, Bell, Moon, Sun, Settings } from 'lucide-react';

const Navbar = () => {
  const { userRole, theme, toggleTheme } = useEmployeeContext();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Dashboard</h2>
      </div>
      <div className="navbar-right">
        <div className="user-info">
          <User size={20} />
          <span>{userRole}</span>
        </div>
        <button className="nav-btn" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button className="nav-btn">
          <Bell size={20} />
        </button>
        <button className="nav-btn">
          <Settings size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
