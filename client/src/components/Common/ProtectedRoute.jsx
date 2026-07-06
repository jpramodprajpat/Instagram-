import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../Loader/Loader';

/**
 * Wraps routes that require an authenticated user. Redirects to /login
 * otherwise. Once real JWT auth exists, `isAuthenticated` will reflect
 * a verified token instead of the mock localStorage flag.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <Loader fullScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}
