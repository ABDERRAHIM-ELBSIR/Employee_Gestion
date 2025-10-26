import React, { useState, useEffect } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

const EmployeeForm = ({ employee, onClose }) => {
  const { addEmployee, updateEmployee, departments, roles } = useEmployeeContext();
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    nationalNumber: '',
    phone: '',
    email: '',
    department: '',
    position: '',
    yearsOfService: '',
    exitDate: '',
    exitReason: '',
    documents: []
  });

  useEffect(() => {
    if (employee) {
      setFormData(employee);
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const fileURLs = files.map(file => URL.createObjectURL(file));
    setFormData({ ...formData, documents: fileURLs });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (employee) {
      updateEmployee(employee.id, formData);
    } else {
      addEmployee(formData);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="id" value={formData.id} onChange={handleChange} placeholder="ID" required />
      <input name="nationalNumber" value={formData.nationalNumber} onChange={handleChange} placeholder="National Number" required />
      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" required />
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
      <select name="department" value={formData.department} onChange={handleChange} required>
        <option value="">Select Department</option>
        {departments.map(dep => <option key={dep} value={dep}>{dep}</option>)}
      </select>
      <select name="position" value={formData.position} onChange={handleChange} required>
        <option value="">Select Position</option>
        {roles.map(role => <option key={role} value={role}>{role}</option>)}
      </select>
      <input name="yearsOfService" type="number" value={formData.yearsOfService} onChange={handleChange} placeholder="Years of Service" required />
      <input name="exitDate" type="date" value={formData.exitDate} onChange={handleChange} required />
      <textarea name="exitReason" value={formData.exitReason} onChange={handleChange} placeholder="Exit Reason" required />
      <input type="file" multiple onChange={handleFileChange} />
      {formData.documents.length > 0 && (
        <div className="document-preview">
          {formData.documents.map((url, index) => (
            <img key={index} src={url} alt={`Document ${index + 1}`} width="100" />
          ))}
        </div>
      )}
      <button type="submit">{employee ? 'Update' : 'Add'}</button>
      <button type="button" onClick={onClose}>Cancel</button>
    </form>
  );
};

export default EmployeeForm;
