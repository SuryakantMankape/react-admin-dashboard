import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function Login() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(TaskContext);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      alert('User not registered');
      return;
    }

    if (user.username === username) {
      setIsAuthenticated(true);
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>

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

        <button onClick={handleLogin}>Login</button>

        <p
          style={{ marginTop: 10, color: 'blue', cursor: 'pointer' }}
          onClick={() => navigate('/register')}
        >
          New user? Register
        </p>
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

export default Login;
