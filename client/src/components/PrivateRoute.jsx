import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Wrapper route: renders the child route only if the user is logged in,
// otherwise redirects to /login (and remembers where the user wanted to go).
export default function PrivateRoute() {
  const token = useSelector((state) => state.auth.token);
  const location = useLocation();
  return token ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
}
