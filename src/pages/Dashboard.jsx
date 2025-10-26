import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';
import Navbar from '../components/Navbar';
import RecentActivity from '../components/RecentActivity';
import { Users, Phone, Building, TrendingUp, Activity } from 'lucide-react';

const Dashboard = () => {
  const { employees, recalls } = useEmployeeContext();

  const totalEmployees = employees.length;
  const totalRecalls = recalls.length;
  const departmentCounts = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  const departmentData = Object.entries(departmentCounts).map(([name, value]) => ({ name, value }));

  const yearCounts = employees.reduce((acc, emp) => {
    const year = new Date(emp.exitDate).getFullYear();
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {});

  const yearData = Object.entries(yearCounts).map(([name, value]) => ({ name, value }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Calculate monthly data for line chart
  const monthlyData = employees.reduce((acc, emp) => {
    const month = new Date(emp.exitDate).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const lineData = Object.entries(monthlyData).map(([name, value]) => ({ name, value }));

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Employee Dashboard</h1>
          <p>Welcome back! Here's your overview.</p>
        </div>

        <div className="overview-section">
          <div className="cards">
            <div className="card">
              <div className="card-icon">
                <Users size={24} />
              </div>
              <div className="card-content">
                <h3>Total Employees</h3>
                <p className="card-number">{totalEmployees}</p>
                <span className="card-trend">+12% from last month</span>
              </div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Phone size={24} />
              </div>
              <div className="card-content">
                <h3>Active Recalls</h3>
                <p className="card-number">{totalRecalls}</p>
                <span className="card-trend">+5% from last month</span>
              </div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Building size={24} />
              </div>
              <div className="card-content">
                <h3>Departments</h3>
                <p className="card-number">{Object.keys(departmentCounts).length}</p>
                <span className="card-trend">Stable</span>
              </div>
            </div>
            <div className="card">
              <div className="card-icon">
                <Activity size={24} />
              </div>
              <div className="card-content">
                <h3>Monthly Activity</h3>
                <p className="card-number">{lineData.length}</p>
                <span className="card-trend">+8% from last month</span>
              </div>
            </div>
          </div>
        </div>

        <div className="main-content-section">
          <div className="charts-section">
            <div className="chart-card">
              <div className="chart-header">
                <h3>Department Distribution</h3>
                <TrendingUp size={16} />
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3>Yearly Exits</h3>
                <TrendingUp size={16} />
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={yearData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3498db" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3>Monthly Trends</h3>
                <TrendingUp size={16} />
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#2ecc71"
                      strokeWidth={3}
                      dot={{ fill: '#2ecc71', strokeWidth: 2, r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <RecentActivity />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
