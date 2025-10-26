import React, { useState } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useEmployeeContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <LogIn size={48} color="#3498db" style={{ margin: '0 auto 20px', display: 'block' }} />
        <h2>Welcome Back</h2>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute',
              right: '15px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button type="submit">
          <LogIn size={20} style={{ marginRight: '10px' }} />
          Login
        </button>
        {error && <p className="error">{error}</p>}
        <div style={{ marginTop: '20px', fontSize: '0.9em', color: '#666' }}>
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin / admin</p>
          <p>Viewer: viewer / viewer</p>
        </div>
      </form>
    </div>
  );
};

export default Login;
