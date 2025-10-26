import React, { useState } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import ModalRecall from './ModalRecall';
import { Edit, Trash2, Phone } from 'lucide-react';

const EmployeeCard = ({ employee }) => {
  const { updateEmployee, deleteEmployee, userRole } = useEmployeeContext();
  const [showRecallModal, setShowRecallModal] = useState(false);

  const handleRecall = () => {
    setShowRecallModal(true);
  };

  return (
    <div className="employee-card">
      <h3>{employee.name}</h3>
      <p>ID: {employee.id}</p>
      <p>Department: {employee.department}</p>
      <p>Position: {employee.position}</p>
      <p>Exit Date: {employee.exitDate}</p>
      <p>Exit Reason: {employee.exitReason}</p>
      {employee.documents && employee.documents.length > 0 && (
        <div className="documents">
          <h4>Documents:</h4>
          {employee.documents.map((url, index) => (
            <img key={index} src={url} alt={`Document ${index + 1}`} width="50" />
          ))}
        </div>
      )}
      <div className="actions">
        {userRole === 'Admin' && (
          <>
            <button onClick={() => updateEmployee(employee.id, { ...employee, name: 'Updated' })}>
              <Edit size={16} /> Edit
            </button>
            <button onClick={() => deleteEmployee(employee.id)}>
              <Trash2 size={16} /> Delete
            </button>
          </>
        )}
        <button onClick={handleRecall}>
          <Phone size={16} /> Recall
        </button>
      </div>
      {showRecallModal && (
        <ModalRecall employee={employee} onClose={() => setShowRecallModal(false)} />
      )}
    </div>
  );
};

export default EmployeeCard;
