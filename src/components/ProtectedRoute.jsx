import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(TaskContext);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
