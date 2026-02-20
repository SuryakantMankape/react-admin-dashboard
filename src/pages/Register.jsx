import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function Register() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(TaskContext);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');

  const handleRegister = () => {
    if (!username || !password) {
      alert('Fill all fields');
      return;
    }

    const user = { username, role };
    localStorage.setItem('user', JSON.stringify(user));

    setIsAuthenticated(true);
    navigate('/dashboard');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
        />

        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          style={styles.input}
        >
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    background: '#fff',
    padding: 30,
    borderRadius: 8,
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    width: 300
  },
  input: {
    width: '100%',
    padding: 8,
    marginBottom: 12
  }
};

export default Register;
