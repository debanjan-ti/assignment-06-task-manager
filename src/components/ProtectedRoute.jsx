import { Navigate, useLocation } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';

function ProtectedRoute({ children }) {
  const { hasAccess } = useTasks();
  const location = useLocation();

  if (!hasAccess) {
    return (
      <Navigate
        to="/access"
        state={{ from: `${location.pathname}${location.search}` }}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
