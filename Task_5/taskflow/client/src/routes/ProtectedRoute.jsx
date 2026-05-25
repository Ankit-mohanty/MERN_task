// client/src/routes/ProtectedRoute.jsx
// In a real app this would check an auth token.
// For this assignment it demonstrates the pattern.
import { Navigate, useLocation } from 'react-router-dom';

const IS_AUTHED = true; // flip to false to test redirect behaviour

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  if (!IS_AUTHED) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  return children;
}
