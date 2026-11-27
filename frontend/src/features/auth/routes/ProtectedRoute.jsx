import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth.jsx";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="text-center p-5 text-light">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
