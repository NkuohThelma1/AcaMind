import Loader from '@/components/common/Loader';
import { useAuth } from '@/context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole, requireAuth = true, fallback = '/login' }) => {
  const { isAuthenticated, isLoading, isAdmin, isStudent } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader fullScreen size="xl" text="Checking authentication..." />;
  }

  if (requireAuth && !isAuthenticated) {
    return <Navigate to={fallback} state={{ from: location }} replace />;
  }

  if (requiredRole) {
    const hasRole = (requiredRole === 'admin' && isAdmin) || (requiredRole === 'student' && isStudent);
    if (!hasRole) {
      return <Navigate to={isAdmin ? '/admin/dashboard' : '/dashboard'} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;