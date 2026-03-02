import React from "react";
import { Navigate } from "react-router";
import { isLoggedIn, ROUTES_LINK } from "../consts";

const PrivateRoute = ({ children }) => {
  if (isLoggedIn) {
    return <Navigate to={ROUTES_LINK.PROFILE} />;
  }

  return children;
};

export default PrivateRoute;
