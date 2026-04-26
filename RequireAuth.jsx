import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getAuthUser } from "./auth.js";

export function RequireAuth({ children }) {
  const user = getAuthUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
}

