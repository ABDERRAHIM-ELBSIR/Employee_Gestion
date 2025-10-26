import React, { createContext, useContext, useState, useEffect } from 'react';

const EmployeeContext = createContext();

export const useEmployeeContext = () => useContext(EmployeeContext);

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [recalls, setRecalls] = useState([]);
  const [departments, setDepartments] = useState(['HR', 'IT', 'Finance', 'Marketing']);
  const [roles, setRoles] = useState(['Manager', 'Developer', 'Analyst', 'Coordinator']);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('Viewer');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const storedEmployees = localStorage.getItem('employees');
    if (storedEmployees) {
      setEmployees(JSON.parse(storedEmployees));
    }
    const storedRecalls = localStorage.getItem('recalls');
    if (storedRecalls) {
      setRecalls(JSON.parse(storedRecalls));
    }
    const storedDepartments = localStorage.getItem('departments');
    if (storedDepartments) {
      setDepartments(JSON.parse(storedDepartments));
    }
    const storedRoles = localStorage.getItem('roles');
    if (storedRoles) {
      setRoles(JSON.parse(storedRoles));
    }
    const storedLogin = localStorage.getItem('isLoggedIn');
    if (storedLogin === 'true') {
      setIsLoggedIn(true);
      const storedRole = localStorage.getItem('userRole');
      if (storedRole) setUserRole(storedRole);
    }
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      setTheme(storedTheme);
      document.body.className = storedTheme;
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('recalls', JSON.stringify(recalls));
  }, [recalls]);

  useEffect(() => {
    localStorage.setItem('departments', JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    localStorage.setItem('roles', JSON.stringify(roles));
  }, [roles]);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
    localStorage.setItem('userRole', userRole);
  }, [isLoggedIn, userRole]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: Date.now() }]);
  };

  const updateEmployee = (id, updatedEmployee) => {
    setEmployees(employees.map(emp => emp.id === id ? { ...emp, ...updatedEmployee } : emp));
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const addRecall = (recall) => {
    setRecalls([...recalls, { ...recall, id: Date.now() }]);
  };

  const login = (username, password) => {
    // Fake auth: admin/admin for Admin, viewer/viewer for Viewer
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setUserRole('Admin');
    } else if (username === 'viewer' && password === 'viewer') {
      setIsLoggedIn(true);
      setUserRole('Viewer');
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserRole('Viewer');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.className = newTheme;
  };

  return (
    <EmployeeContext.Provider value={{
      employees,
      recalls,
      departments,
      roles,
      isLoggedIn,
      userRole,
      theme,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      addRecall,
      login,
      logout,
      toggleTheme,
      setDepartments,
      setRoles
    }}>
      {children}
    </EmployeeContext.Provider>
  );
};
