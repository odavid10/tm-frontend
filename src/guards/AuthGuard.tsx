import { Navigate, Outlet } from "react-router-dom";

import { useAuthContext } from "../context";

export const AuthGuard = () => {
  const { isAuthenticated } = useAuthContext();

  // Si no está autenticado, redirige al login
  return isAuthenticated ? <Outlet /> : <Navigate replace to="/login" />;
};
