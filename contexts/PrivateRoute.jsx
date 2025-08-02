// src/components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

const PrivateRoute = ({ children }) => {
  const { session, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return session ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
