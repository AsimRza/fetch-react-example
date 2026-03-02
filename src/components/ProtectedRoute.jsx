import React from "react";
import { Navigate } from "react-router";
import { isLoggedIn, ROUTES_LINK } from "../consts";

const ProtectedRoute = ({ children }) => {
  if (!isLoggedIn) {
    return <Navigate to={ROUTES_LINK.LOGIN} />;
  }

  return children;
};

export default ProtectedRoute;
