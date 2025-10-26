import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import { Clock, UserPlus, Phone, TrendingUp } from 'lucide-react';

const RecentActivity = () => {
  const { employees, recalls } = useEmployeeContext();

  // Get recent activities (last 5)
  const recentEmployees = employees.slice(-3).reverse();
  const recentRecalls = recalls.slice(-2).reverse();

  const activities = [
    ...recentEmployees.map(emp => ({
      id: emp.id,
      type: 'employee',
      message: `New employee added: ${emp.name}`,
      time: '2 hours ago',
      icon: UserPlus
    })),
    ...recentRecalls.map(recall => ({
      id: recall.id,
      type: 'recall',
      message: `Recall initiated for ${recall.employeeName}`,
      time: '1 hour ago',
      icon: Phone
    }))
  ].slice(0, 5);

  return (
    <div className="recent-activity">
      <div className="activity-header">
        <h3>Recent Activity</h3>
        <TrendingUp size={20} />
      </div>
      <div className="activity-list">
        {activities.length > 0 ? (
          activities.map(activity => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  <Icon size={16} />
                </div>
                <div className="activity-content">
                  <p>{activity.message}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-activity">
            <Clock size={24} />
            <p>No recent activity</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
