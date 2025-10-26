import React, { useState } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

const Settings = () => {
  const { departments, roles, setDepartments, setRoles, theme, toggleTheme } = useEmployeeContext();
  const [newDepartment, setNewDepartment] = useState('');
  const [newRole, setNewRole] = useState('');

  const addDepartment = () => {
    if (newDepartment && !departments.includes(newDepartment)) {
      setDepartments([...departments, newDepartment]);
      setNewDepartment('');
    }
  };

  const removeDepartment = (dep) => {
    setDepartments(departments.filter(d => d !== dep));
  };

  const addRole = () => {
    if (newRole && !roles.includes(newRole)) {
      setRoles([...roles, newRole]);
      setNewRole('');
    }
  };

  const removeRole = (role) => {
    setRoles(roles.filter(r => r !== role));
  };

  return (
    <div className="settings">
      <h1>Settings</h1>
      <div className="setting-section">
        <h2>Theme</h2>
        <button onClick={toggleTheme}>Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode</button>
      </div>
      <div className="setting-section">
        <h2>Departments</h2>
        <input
          type="text"
          value={newDepartment}
          onChange={(e) => setNewDepartment(e.target.value)}
          placeholder="New Department"
        />
        <button onClick={addDepartment}>Add</button>
        <ul>
          {departments.map(dep => (
            <li key={dep}>
              {dep} <button onClick={() => removeDepartment(dep)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="setting-section">
        <h2>Roles</h2>
        <input
          type="text"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          placeholder="New Role"
        />
        <button onClick={addRole}>Add</button>
        <ul>
          {roles.map(role => (
            <li key={role}>
              {role} <button onClick={() => removeRole(role)}>Remove</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Settings;
