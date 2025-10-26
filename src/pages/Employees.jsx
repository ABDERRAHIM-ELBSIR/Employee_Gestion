import React, { useState, useMemo } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeForm from '../components/EmployeeForm';
import { Plus, Search, Filter, Download, Printer, Users, Building, Calendar } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';

const Employees = () => {
  const { employees, userRole } = useEmployeeContext();
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const departments = useMemo(() => [...new Set(employees.map(emp => emp.department))], [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = selectedDepartment === '' || emp.department === selectedDepartment;
      const matchesDate = selectedDate === '' || emp.exitDate >= selectedDate;
      return matchesSearch && matchesDepartment && matchesDate;
    });
  }, [employees, searchTerm, selectedDepartment, selectedDate]);

  const handleExportExcel = async () => {
    setIsLoading(true);
    try {
      const ws = XLSX.utils.json_to_sheet(filteredEmployees);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Employees');
      XLSX.writeFile(wb, 'employees.xlsx');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportPDF = async () => {
    setIsLoading(true);
    try {
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text('Employee List', 20, 20);
      let y = 40;
      filteredEmployees.forEach((emp, index) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
        doc.setFontSize(12);
        doc.text(`${index + 1}. ${emp.name} - ${emp.department}`, 20, y);
        y += 10;
      });
      doc.save('employees.pdf');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="employees">
     
      <div className="employees-content">
        <div className="employees-header">
          <div className="header-content">
            <div className="header-icon">
              <Users size={32} />
            </div>
            <div className="header-text">
              <h1>Employee Management</h1>
              <p>Manage and track employee records efficiently</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{employees.length}</span>
              <span className="stat-label">Total Employees</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{departments.length}</span>
              <span className="stat-label">Departments</span>
            </div>
          </div>
        </div>

        <div className="employees-controls">
          <div className="search-section">
            <div className="search-input-wrapper">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="filters-section">
              <div className="filter-group">
                <Building size={16} />
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="filter-select"
                >
                  <option value="">All Departments</option>
                  {departments.map(dep => (
                    <option key={dep} value={dep}>{dep}</option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <Calendar size={16} />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="filter-date"
                />
              </div>
            </div>
          )}

          <div className="actions-section">
            {userRole === 'Admin' && (
              <button
                className="action-btn primary"
                onClick={() => setShowForm(true)}
              >
                <Plus size={20} />
                Add Employee
              </button>
            )}
            <button
              className="action-btn secondary"
              onClick={handleExportExcel}
              disabled={isLoading}
            >
              <Download size={20} />
              Excel
            </button>
            <button
              className="action-btn secondary"
              onClick={handleExportPDF}
              disabled={isLoading}
            >
              <Download size={20} />
              PDF
            </button>
            <button
              className="action-btn secondary"
              onClick={handlePrint}
            >
              <Printer size={20} />
              Print
            </button>
          </div>
        </div>

        <div className="employees-grid">
          {filteredEmployees.length === 0 ? (
            <div className="no-employees">
              <Users size={64} />
              <h3>No employees found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredEmployees.map(emp => (
              <EmployeeCard key={emp.id} employee={emp} />
            ))
          )}
        </div>

        {showForm && (
          <div className="modal-overlay">
            <div className="modal-content">
              <EmployeeForm
                onClose={() => {
                  setShowForm(false);
                  setEditingEmployee(null);
                }}
                employee={editingEmployee}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;
