import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute: React.FC<{
  isAllowed: boolean;
  redirectPath: string;
  children?: React.ReactNode;
}> = ({ isAllowed, redirectPath = "/login", children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }

  return children ? children : <Outlet />;
};

export default PrivateRoute;
