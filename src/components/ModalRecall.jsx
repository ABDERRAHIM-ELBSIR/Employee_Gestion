import React, { useState } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

const ModalRecall = ({ employee, onClose }) => {
  const { addRecall } = useEmployeeContext();
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addRecall({
      employeeId: employee.id,
      employeeName: employee.name,
      message,
      date: new Date().toISOString()
    });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Recall {employee.name}</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Recall message"
            required
          />
          <button type="submit">Send Recall</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default ModalRecall;
