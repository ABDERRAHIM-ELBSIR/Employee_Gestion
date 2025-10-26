import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';

const Recalls = () => {
  const { recalls } = useEmployeeContext();

  return (
    <div className="recalls">
      <h1>Recall History</h1>
      <table className="recall-table">
        <thead>
          <tr>
            <th>Employee Name</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {recalls.map(recall => (
            <tr key={recall.id}>
              <td>{recall.employeeName}</td>
              <td>{recall.message}</td>
              <td>{new Date(recall.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Recalls;
